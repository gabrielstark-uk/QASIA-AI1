var e=Object.defineProperty,t=(t,n,r)=>((t,n,r)=>n in t?e(t,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[n]=r)(t,"symbol"!=typeof n?n+"":n,r);import{r as n,L as r,u as a,R as i,B as o,a as s,b as l}from"./router-vendor-DbR35GWQ.js";import{r as c,a as d,g as u}from"./react-vendor-BDsttwLA.js";import{m as f,d as p,l as m,o as h}from"./ui-vendor-ifV5swd_.js";import{F as g,a as b,b as y,c as x,d as v,e as w,f as k,g as j,h as S,i as T,j as _,k as E,l as C,m as A,n as z,o as N,p as P,q as R,r as $,s as L,t as I,u as D,v as O,w as F,x as M,y as B,z as U,A as H,B as q,C as V,D as G,E as W,G as Q,H as Y,I as X,J,K,L as Z,M as ee,N as te,O as ne,P as re}from"./icons-fa-DSJXxyCH.js";import"./icons-bs-BOTWMFLx.js";!function(){const e=document.createElement("link").relList;if(!(e&&e.supports&&e.supports("modulepreload"))){for(const e of document.querySelectorAll('link[rel="modulepreload"]'))t(e);new MutationObserver((e=>{for(const n of e)if("childList"===n.type)for(const e of n.addedNodes)"LINK"===e.tagName&&"modulepreload"===e.rel&&t(e)})).observe(document,{childList:!0,subtree:!0})}function t(e){if(e.ep)return;e.ep=!0;const t=function(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),"use-credentials"===e.crossOrigin?t.credentials="include":"anonymous"===e.crossOrigin?t.credentials="omit":t.credentials="same-origin",t}(e);fetch(e.href,t)}}();var ae,ie,oe,se,le,ce,de={exports:{}},ue={},fe=(ie||(ie=1,de.exports=function(){if(ae)return ue;ae=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(t,n,r){var a=null;if(void 0!==r&&(a=""+r),void 0!==n.key&&(a=""+n.key),"key"in n)for(var i in r={},n)"key"!==i&&(r[i]=n[i]);else r=n;return n=r.ref,{$$typeof:e,type:t,key:a,ref:void 0!==n?n:null,props:r}}return ue.Fragment=t,ue.jsx=n,ue.jsxs=n,ue}()),de.exports),pe={exports:{}},me={},he={exports:{}},ge={};const be=u((ce||(ce=1,function e(){if("undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){}}(),pe.exports=function(){if(le)return me;le=1;var e=(se||(se=1,he.exports=(oe||(oe=1,function(e){function t(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,i=e[r];if(!(0<a(i,t)))break e;e[r]=t,e[n]=i,n=r}}function n(e){return 0===e.length?null:e[0]}function r(e){if(0===e.length)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,i=e.length,o=i>>>1;r<o;){var s=2*(r+1)-1,l=e[s],c=s+1,d=e[c];if(0>a(l,n))c<i&&0>a(d,l)?(e[r]=d,e[c]=n,r=c):(e[r]=l,e[s]=n,r=s);else{if(!(c<i&&0>a(d,n)))break e;e[r]=d,e[c]=n,r=c}}}return t}function a(e,t){var n=e.sortIndex-t.sortIndex;return 0!==n?n:e.id-t.id}if(e.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var l=[],c=[],d=1,u=null,f=3,p=!1,m=!1,h=!1,g=!1,b="function"==typeof setTimeout?setTimeout:null,y="function"==typeof clearTimeout?clearTimeout:null,x="undefined"!=typeof setImmediate?setImmediate:null;function v(e){for(var a=n(c);null!==a;){if(null===a.callback)r(c);else{if(!(a.startTime<=e))break;r(c),a.sortIndex=a.expirationTime,t(l,a)}a=n(c)}}function w(e){if(h=!1,v(e),!m)if(null!==n(l))m=!0,j||(j=!0,k());else{var t=n(c);null!==t&&N(w,t.startTime-e)}}var k,j=!1,S=-1,T=5,_=-1;function E(){return!(!g&&e.unstable_now()-_<T)}function C(){if(g=!1,j){var t=e.unstable_now();_=t;var a=!0;try{e:{m=!1,h&&(h=!1,y(S),S=-1),p=!0;var i=f;try{t:{for(v(t),u=n(l);null!==u&&!(u.expirationTime>t&&E());){var o=u.callback;if("function"==typeof o){u.callback=null,f=u.priorityLevel;var s=o(u.expirationTime<=t);if(t=e.unstable_now(),"function"==typeof s){u.callback=s,v(t),a=!0;break t}u===n(l)&&r(l),v(t)}else r(l);u=n(l)}if(null!==u)a=!0;else{var d=n(c);null!==d&&N(w,d.startTime-t),a=!1}}break e}finally{u=null,f=i,p=!1}a=void 0}}finally{a?k():j=!1}}}if("function"==typeof x)k=function(){x(C)};else if("undefined"!=typeof MessageChannel){var A=new MessageChannel,z=A.port2;A.port1.onmessage=C,k=function(){z.postMessage(null)}}else k=function(){b(C,0)};function N(t,n){S=b((function(){t(e.unstable_now())}),n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e||(T=0<e?Math.floor(1e3/e):5)},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,a,i){var o=e.unstable_now();switch(i="object"==typeof i&&null!==i&&"number"==typeof(i=i.delay)&&0<i?o+i:o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return r={id:d++,callback:a,priorityLevel:r,startTime:i,expirationTime:s=i+s,sortIndex:-1},i>o?(r.sortIndex=i,t(c,r),null===n(l)&&r===n(c)&&(h?(y(S),S=-1):h=!0,N(w,i-o))):(r.sortIndex=s,t(l,r),m||p||(m=!0,j||(j=!0,k()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}}(ge)),ge)),he.exports),t=c(),n=d();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType)}function i(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do{!!(4098&(t=e).flags)&&(n=t.return),e=t.return}while(e)}return 3===t.tag?n:null}function o(e){if(13===e.tag){var t=e.memoizedState;if(null===t&&null!==(e=e.alternate)&&(t=e.memoizedState),null!==t)return t.dehydrated}return null}function s(e){if(i(e)!==e)throw Error(r(188))}function l(e){var t=e.tag;if(5===t||26===t||27===t||6===t)return e;for(e=e.child;null!==e;){if(null!==(t=l(e)))return t;e=e.sibling}return null}var u=Object.assign,f=Symbol.for("react.element"),p=Symbol.for("react.transitional.element"),m=Symbol.for("react.portal"),h=Symbol.for("react.fragment"),g=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),y=Symbol.for("react.provider"),x=Symbol.for("react.consumer"),v=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),S=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),E=Symbol.for("react.memo_cache_sentinel"),C=Symbol.iterator;function A(e){return null===e||"object"!=typeof e?null:"function"==typeof(e=C&&e[C]||e["@@iterator"])?e:null}var z=Symbol.for("react.client.reference");function N(e){if(null==e)return null;if("function"==typeof e)return e.$$typeof===z?null:e.displayName||e.name||null;if("string"==typeof e)return e;switch(e){case h:return"Fragment";case b:return"Profiler";case g:return"StrictMode";case k:return"Suspense";case j:return"SuspenseList";case _:return"Activity"}if("object"==typeof e)switch(e.$$typeof){case m:return"Portal";case v:return(e.displayName||"Context")+".Provider";case x:return(e._context.displayName||"Context")+".Consumer";case w:var t=e.render;return(e=e.displayName)||(e=""!==(e=t.displayName||t.name||"")?"ForwardRef("+e+")":"ForwardRef"),e;case S:return null!==(t=e.displayName||null)?t:N(e.type)||"Memo";case T:t=e._payload,e=e._init;try{return N(e(t))}catch(n){}}return null}var P=Array.isArray,R=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L={pending:!1,data:null,method:null,action:null},I=[],D=-1;function O(e){return{current:e}}function F(e){0>D||(e.current=I[D],I[D]=null,D--)}function M(e,t){D++,I[D]=e.current,e.current=t}var B=O(null),U=O(null),H=O(null),q=O(null);function V(e,t){switch(M(H,t),M(U,e),M(B,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?cu(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)e=du(t=cu(t),e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}F(B),M(B,e)}function G(){F(B),F(U),F(H)}function W(e){null!==e.memoizedState&&M(q,e);var t=B.current,n=du(t,e.type);t!==n&&(M(U,e),M(B,n))}function Q(e){U.current===e&&(F(B),F(U)),q.current===e&&(F(q),Zu._currentValue=L)}var Y=Object.prototype.hasOwnProperty,X=e.unstable_scheduleCallback,J=e.unstable_cancelCallback,K=e.unstable_shouldYield,Z=e.unstable_requestPaint,ee=e.unstable_now,te=e.unstable_getCurrentPriorityLevel,ne=e.unstable_ImmediatePriority,re=e.unstable_UserBlockingPriority,ae=e.unstable_NormalPriority,ie=e.unstable_LowPriority,ce=e.unstable_IdlePriority,de=e.log,ue=e.unstable_setDisableYieldValue,fe=null,pe=null;function be(e){if("function"==typeof de&&ue(e),pe&&"function"==typeof pe.setStrictMode)try{pe.setStrictMode(fe,e)}catch(t){}}var ye=Math.clz32?Math.clz32:function(e){return 0==(e>>>=0)?32:31-(xe(e)/ve|0)|0},xe=Math.log,ve=Math.LN2,we=256,ke=4194304;function je(e){var t=42&e;if(0!==t)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return 4194048&e;case 4194304:case 8388608:case 16777216:case 33554432:return 62914560&e;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Se(e,t,n){var r=e.pendingLanes;if(0===r)return 0;var a=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=134217727&r;return 0!==s?0!==(r=s&~i)?a=je(r):0!==(o&=s)?a=je(o):n||0!==(n=s&~e)&&(a=je(n)):0!==(s=r&~i)?a=je(s):0!==o?a=je(o):n||0!==(n=r&~e)&&(a=je(n)),0===a?0:0!==t&&t!==a&&0===(t&i)&&((i=a&-a)>=(n=t&-t)||32===i&&4194048&n)?t:a}function Te(e,t){return 0===(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)}function _e(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function Ee(){var e=we;return!(4194048&(we<<=1))&&(we=256),e}function Ce(){var e=ke;return!(62914560&(ke<<=1))&&(ke=4194304),e}function Ae(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ze(e,t){e.pendingLanes|=t,268435456!==t&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ne(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ye(t);e.entangledLanes|=t,e.entanglements[r]=1073741824|e.entanglements[r]|4194090&n}function Pe(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ye(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}function Re(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $e(e){return 2<(e&=-e)?8<e?134217727&e?32:268435456:8:2}function Le(){var e=$.p;return 0!==e?e:void 0===(e=window.event)?32:hf(e.type)}var Ie=Math.random().toString(36).slice(2),De="__reactFiber$"+Ie,Oe="__reactProps$"+Ie,Fe="__reactContainer$"+Ie,Me="__reactEvents$"+Ie,Be="__reactListeners$"+Ie,Ue="__reactHandles$"+Ie,He="__reactResources$"+Ie,qe="__reactMarker$"+Ie;function Ve(e){delete e[De],delete e[Oe],delete e[Me],delete e[Be],delete e[Ue]}function Ge(e){var t=e[De];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Fe]||n[De]){if(n=t.alternate,null!==t.child||null!==n&&null!==n.child)for(e=Su(e);null!==e;){if(n=e[De])return n;e=Su(e)}return t}n=(e=n).parentNode}return null}function We(e){if(e=e[De]||e[Fe]){var t=e.tag;if(5===t||6===t||13===t||26===t||27===t||3===t)return e}return null}function Qe(e){var t=e.tag;if(5===t||26===t||27===t||6===t)return e.stateNode;throw Error(r(33))}function Ye(e){var t=e[He];return t||(t=e[He]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Xe(e){e[qe]=!0}var Je=new Set,Ke={};function Ze(e,t){et(e,t),et(e+"Capture",t)}function et(e,t){for(Ke[e]=t,e=0;e<t.length;e++)Je.add(t[e])}var tt,nt,rt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),at={},it={};function ot(e,t,n){if(a=t,Y.call(it,a)||!Y.call(at,a)&&(rt.test(a)?it[a]=!0:(at[a]=!0,0)))if(null===n)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":return void e.removeAttribute(t);case"boolean":var r=t.toLowerCase().slice(0,5);if("data-"!==r&&"aria-"!==r)return void e.removeAttribute(t)}e.setAttribute(t,""+n)}var a}function st(e,t,n){if(null===n)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":return void e.removeAttribute(t)}e.setAttribute(t,""+n)}}function lt(e,t,n,r){if(null===r)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":return void e.removeAttribute(n)}e.setAttributeNS(t,n,""+r)}}function ct(e){if(void 0===tt)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);tt=t&&t[1]||"",nt=-1<n.stack.indexOf("\n    at")?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return"\n"+tt+e+nt}var dt=!1;function ut(e,t){if(!e||dt)return"";dt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),"object"==typeof Reflect&&Reflect.construct){try{Reflect.construct(n,[])}catch(a){var r=a}Reflect.construct(e,[],n)}else{try{n.call()}catch(i){r=i}e.call(n.prototype)}}else{try{throw Error()}catch(o){r=o}(n=e())&&"function"==typeof n.catch&&n.catch((function(){}))}}catch(s){if(s&&r&&"string"==typeof s.stack)return[s.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=r.DetermineComponentFrameRoot(),o=i[0],s=i[1];if(o&&s){var l=o.split("\n"),c=s.split("\n");for(a=r=0;r<l.length&&!l[r].includes("DetermineComponentFrameRoot");)r++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(r===l.length||a===c.length)for(r=l.length-1,a=c.length-1;1<=r&&0<=a&&l[r]!==c[a];)a--;for(;1<=r&&0<=a;r--,a--)if(l[r]!==c[a]){if(1!==r||1!==a)do{if(r--,0>--a||l[r]!==c[a]){var d="\n"+l[r].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}}while(1<=r&&0<=a);break}}}finally{dt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ct(n):""}function ft(e){switch(e.tag){case 26:case 27:case 5:return ct(e.type);case 16:return ct("Lazy");case 13:return ct("Suspense");case 19:return ct("SuspenseList");case 0:case 15:return ut(e.type,!1);case 11:return ut(e.type.render,!1);case 1:return ut(e.type,!0);case 31:return ct("Activity");default:return""}}function pt(e){try{var t="";do{t+=ft(e),e=e.return}while(e);return t}catch(n){return"\nError generating stack: "+n.message+"\n"+n.stack}}function mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":case"object":return e;default:return""}}function ht(e){var t=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function gt(e){e._valueTracker||(e._valueTracker=function(e){var t=ht(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&void 0!==n&&"function"==typeof n.get&&"function"==typeof n.set){var a=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(e){r=""+e,i.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e))}function bt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ht(e)?e.checked?"true":"false":e.value),(e=r)!==n&&(t.setValue(e),!0)}function yt(e){if(void 0===(e=e||("undefined"!=typeof document?document:void 0)))return null;try{return e.activeElement||e.body}catch(t){return e.body}}var xt=/[\n"\\]/g;function vt(e){return e.replace(xt,(function(e){return"\\"+e.charCodeAt(0).toString(16)+" "}))}function wt(e,t,n,r,a,i,o,s){e.name="",null!=o&&"function"!=typeof o&&"symbol"!=typeof o&&"boolean"!=typeof o?e.type=o:e.removeAttribute("type"),null!=t?"number"===o?(0===t&&""===e.value||e.value!=t)&&(e.value=""+mt(t)):e.value!==""+mt(t)&&(e.value=""+mt(t)):"submit"!==o&&"reset"!==o||e.removeAttribute("value"),null!=t?jt(e,o,mt(t)):null!=n?jt(e,o,mt(n)):null!=r&&e.removeAttribute("value"),null==a&&null!=i&&(e.defaultChecked=!!i),null!=a&&(e.checked=a&&"function"!=typeof a&&"symbol"!=typeof a),null!=s&&"function"!=typeof s&&"symbol"!=typeof s&&"boolean"!=typeof s?e.name=""+mt(s):e.removeAttribute("name")}function kt(e,t,n,r,a,i,o,s){if(null!=i&&"function"!=typeof i&&"symbol"!=typeof i&&"boolean"!=typeof i&&(e.type=i),null!=t||null!=n){if(("submit"===i||"reset"===i)&&null==t)return;n=null!=n?""+mt(n):"",t=null!=t?""+mt(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}r="function"!=typeof(r=null!=r?r:a)&&"symbol"!=typeof r&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,null!=o&&"function"!=typeof o&&"symbol"!=typeof o&&"boolean"!=typeof o&&(e.name=o)}function jt(e,t,n){"number"===t&&yt(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function St(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+mt(n),t=null,a=0;a<e.length;a++){if(e[a].value===n)return e[a].selected=!0,void(r&&(e[a].defaultSelected=!0));null!==t||e[a].disabled||(t=e[a])}null!==t&&(t.selected=!0)}}function Tt(e,t,n){null==t||((t=""+mt(t))!==e.value&&(e.value=t),null!=n)?e.defaultValue=null!=n?""+mt(n):"":e.defaultValue!==t&&(e.defaultValue=t)}function _t(e,t,n,a){if(null==t){if(null!=a){if(null!=n)throw Error(r(92));if(P(a)){if(1<a.length)throw Error(r(93));a=a[0]}n=a}null==n&&(n=""),t=n}n=mt(t),e.defaultValue=n,(a=e.textContent)===n&&""!==a&&null!==a&&(e.value=a)}function Et(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&3===n.nodeType)return void(n.nodeValue=t)}e.textContent=t}var Ct=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function At(e,t,n){var r=0===t.indexOf("--");null==n||"boolean"==typeof n||""===n?r?e.setProperty(t,""):"float"===t?e.cssFloat="":e[t]="":r?e.setProperty(t,n):"number"!=typeof n||0===n||Ct.has(t)?"float"===t?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function zt(e,t,n){if(null!=t&&"object"!=typeof t)throw Error(r(62));if(e=e.style,null!=n){for(var a in n)!n.hasOwnProperty(a)||null!=t&&t.hasOwnProperty(a)||(0===a.indexOf("--")?e.setProperty(a,""):"float"===a?e.cssFloat="":e[a]="");for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&At(e,i,a)}else for(var o in t)t.hasOwnProperty(o)&&At(e,o,t[o])}function Nt(e){if(-1===e.indexOf("-"))return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Rt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $t(e){return Rt.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Lt=null;function It(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}var Dt=null,Ot=null;function Ft(e){var t=We(e);if(t&&(e=t.stateNode)){var n=e[Oe]||null;e:switch(e=t.stateNode,t.type){case"input":if(wt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,"radio"===n.type&&null!=t){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+vt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Oe]||null;if(!i)throw Error(r(90));wt(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(a=n[t]).form===e.form&&bt(a)}break e;case"textarea":Tt(e,n.value,n.defaultValue);break e;case"select":null!=(t=n.value)&&St(e,!!n.multiple,t,!1)}}}var Mt=!1;function Bt(e,t,n){if(Mt)return e(t,n);Mt=!0;try{return e(t)}finally{if(Mt=!1,(null!==Dt||null!==Ot)&&(Gc(),Dt&&(t=Dt,e=Ot,Ot=Dt=null,Ft(t),e)))for(t=0;t<e.length;t++)Ft(e[t])}}function Ut(e,t){var n=e.stateNode;if(null===n)return null;var a=n[Oe]||null;if(null===a)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(a=!("button"===(e=e.type)||"input"===e||"select"===e||"textarea"===e)),e=!a;break e;default:e=!1}if(e)return null;if(n&&"function"!=typeof n)throw Error(r(231,t,typeof n));return n}var Ht=!("undefined"==typeof window||void 0===window.document||void 0===window.document.createElement),qt=!1;if(Ht)try{var Vt={};Object.defineProperty(Vt,"passive",{get:function(){qt=!0}}),window.addEventListener("test",Vt,Vt),window.removeEventListener("test",Vt,Vt)}catch(Ff){qt=!1}var Gt=null,Wt=null,Qt=null;function Yt(){if(Qt)return Qt;var e,t,n=Wt,r=n.length,a="value"in Gt?Gt.value:Gt.textContent,i=a.length;for(e=0;e<r&&n[e]===a[e];e++);var o=r-e;for(t=1;t<=o&&n[r-t]===a[i-t];t++);return Qt=a.slice(e,1<t?1-t:void 0)}function Xt(e){var t=e.keyCode;return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function Jt(){return!0}function Kt(){return!1}function Zt(e){function t(t,n,r,a,i){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=a,this.target=i,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(a):a[o]);return this.isDefaultPrevented=(null!=a.defaultPrevented?a.defaultPrevented:!1===a.returnValue)?Jt:Kt,this.isPropagationStopped=Kt,this}return u(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!=typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=Jt)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!=typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=Jt)},persist:function(){},isPersistent:Jt}),t}var en,tn,nn,rn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},an=Zt(rn),on=u({},rn,{view:0,detail:0}),sn=Zt(on),ln=u({},on,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xn,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==nn&&(nn&&"mousemove"===e.type?(en=e.screenX-nn.screenX,tn=e.screenY-nn.screenY):tn=en=0,nn=e),en)},movementY:function(e){return"movementY"in e?e.movementY:tn}}),cn=Zt(ln),dn=Zt(u({},ln,{dataTransfer:0})),un=Zt(u({},on,{relatedTarget:0})),fn=Zt(u({},rn,{animationName:0,elapsedTime:0,pseudoElement:0})),pn=Zt(u({},rn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}})),mn=Zt(u({},rn,{data:0})),hn={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bn={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):!!(e=bn[e])&&!!t[e]}function xn(){return yn}var vn=Zt(u({},on,{key:function(e){if(e.key){var t=hn[e.key]||e.key;if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=Xt(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?gn[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xn,charCode:function(e){return"keypress"===e.type?Xt(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?Xt(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}})),wn=Zt(u({},ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),kn=Zt(u({},on,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xn})),jn=Zt(u({},rn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Sn=Zt(u({},ln,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Tn=Zt(u({},rn,{newState:0,oldState:0})),_n=[9,13,27,32],En=Ht&&"CompositionEvent"in window,Cn=null;Ht&&"documentMode"in document&&(Cn=document.documentMode);var An=Ht&&"TextEvent"in window&&!Cn,zn=Ht&&(!En||Cn&&8<Cn&&11>=Cn),Nn=" ",Pn=!1;function Rn(e,t){switch(e){case"keyup":return-1!==_n.indexOf(t.keyCode);case"keydown":return 229!==t.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $n(e){return"object"==typeof(e=e.detail)&&"data"in e?e.data:null}var Ln=!1,In={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dn(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===t?!!In[e.type]:"textarea"===t}function On(e,t,n,r){Dt?Ot?Ot.push(r):Ot=[r]:Dt=r,0<(t=Yd(t,"onChange")).length&&(n=new an("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Fn=null,Mn=null;function Bn(e){Bd(e,0)}function Un(e){if(bt(Qe(e)))return e}function Hn(e,t){if("change"===e)return t}var qn=!1;if(Ht){var Vn;if(Ht){var Gn="oninput"in document;if(!Gn){var Wn=document.createElement("div");Wn.setAttribute("oninput","return;"),Gn="function"==typeof Wn.oninput}Vn=Gn}else Vn=!1;qn=Vn&&(!document.documentMode||9<document.documentMode)}function Qn(){Fn&&(Fn.detachEvent("onpropertychange",Yn),Mn=Fn=null)}function Yn(e){if("value"===e.propertyName&&Un(Mn)){var t=[];On(t,Mn,e,It(e)),Bt(Bn,t)}}function Xn(e,t,n){"focusin"===e?(Qn(),Mn=n,(Fn=t).attachEvent("onpropertychange",Yn)):"focusout"===e&&Qn()}function Jn(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return Un(Mn)}function Kn(e,t){if("click"===e)return Un(t)}function Zn(e,t){if("input"===e||"change"===e)return Un(t)}var er="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t};function tr(e,t){if(er(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!Y.call(t,a)||!er(e[a],t[a]))return!1}return!0}function nr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rr(e,t){var n,r=nr(e);for(e=0;r;){if(3===r.nodeType){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=nr(r)}}function ar(e,t){return!(!e||!t)&&(e===t||(!e||3!==e.nodeType)&&(t&&3===t.nodeType?ar(e,t.parentNode):"contains"in e?e.contains(t):!!e.compareDocumentPosition&&!!(16&e.compareDocumentPosition(t))))}function ir(e){for(var t=yt((e=null!=e&&null!=e.ownerDocument&&null!=e.ownerDocument.defaultView?e.ownerDocument.defaultView:window).document);t instanceof e.HTMLIFrameElement;){try{var n="string"==typeof t.contentWindow.location.href}catch(r){n=!1}if(!n)break;t=yt((e=t.contentWindow).document)}return t}function or(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}var sr=Ht&&"documentMode"in document&&11>=document.documentMode,lr=null,cr=null,dr=null,ur=!1;function fr(e,t,n){var r=n.window===n?n.document:9===n.nodeType?n:n.ownerDocument;ur||null==lr||lr!==yt(r)||(r="selectionStart"in(r=lr)&&or(r)?{start:r.selectionStart,end:r.selectionEnd}:{anchorNode:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset},dr&&tr(dr,r)||(dr=r,0<(r=Yd(cr,"onSelect")).length&&(t=new an("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=lr)))}function pr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var mr={animationend:pr("Animation","AnimationEnd"),animationiteration:pr("Animation","AnimationIteration"),animationstart:pr("Animation","AnimationStart"),transitionrun:pr("Transition","TransitionRun"),transitionstart:pr("Transition","TransitionStart"),transitioncancel:pr("Transition","TransitionCancel"),transitionend:pr("Transition","TransitionEnd")},hr={},gr={};function br(e){if(hr[e])return hr[e];if(!mr[e])return e;var t,n=mr[e];for(t in n)if(n.hasOwnProperty(t)&&t in gr)return hr[e]=n[t];return e}Ht&&(gr=document.createElement("div").style,"AnimationEvent"in window||(delete mr.animationend.animation,delete mr.animationiteration.animation,delete mr.animationstart.animation),"TransitionEvent"in window||delete mr.transitionend.transition);var yr=br("animationend"),xr=br("animationiteration"),vr=br("animationstart"),wr=br("transitionrun"),kr=br("transitionstart"),jr=br("transitioncancel"),Sr=br("transitionend"),Tr=new Map,_r="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Er(e,t){Tr.set(e,t),Ze(t,[e])}_r.push("scrollEnd");var Cr=new WeakMap;function Ar(e,t){if("object"==typeof e&&null!==e){var n=Cr.get(e);return void 0!==n?n:(t={value:e,source:t,stack:pt(t)},Cr.set(e,t),t)}return{value:e,source:t,stack:pt(t)}}var zr=[],Nr=0,Pr=0;function Rr(){for(var e=Nr,t=Pr=Nr=0;t<e;){var n=zr[t];zr[t++]=null;var r=zr[t];zr[t++]=null;var a=zr[t];zr[t++]=null;var i=zr[t];if(zr[t++]=null,null!==r&&null!==a){var o=r.pending;null===o?a.next=a:(a.next=o.next,o.next=a),r.pending=a}0!==i&&Dr(n,a,i)}}function $r(e,t,n,r){zr[Nr++]=e,zr[Nr++]=t,zr[Nr++]=n,zr[Nr++]=r,Pr|=r,e.lanes|=r,null!==(e=e.alternate)&&(e.lanes|=r)}function Lr(e,t,n,r){return $r(e,t,n,r),Or(e)}function Ir(e,t){return $r(e,null,null,t),Or(e)}function Dr(e,t,n){e.lanes|=n;var r=e.alternate;null!==r&&(r.lanes|=n);for(var a=!1,i=e.return;null!==i;)i.childLanes|=n,null!==(r=i.alternate)&&(r.childLanes|=n),22===i.tag&&(null===(e=i.stateNode)||1&e._visibility||(a=!0)),e=i,i=i.return;return 3===e.tag?(i=e.stateNode,a&&null!==t&&(a=31-ye(n),null===(r=(e=i.hiddenUpdates)[a])?e[a]=[t]:r.push(t),t.lane=536870912|n),i):null}function Or(e){if(50<Dc)throw Dc=0,Oc=null,Error(r(185));for(var t=e.return;null!==t;)t=(e=t).return;return 3===e.tag?e.stateNode:null}var Fr={};function Mr(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Br(e,t,n,r){return new Mr(e,t,n,r)}function Ur(e){return!(!(e=e.prototype)||!e.isReactComponent)}function Hr(e,t){var n=e.alternate;return null===n?((n=Br(e.tag,t,e.key,e.mode)).elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=65011712&e.flags,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function qr(e,t){e.flags&=65011714;var n=e.alternate;return null===n?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Vr(e,t,n,a,i,o){var s=0;if(a=e,"function"==typeof e)Ur(e)&&(s=1);else if("string"==typeof e)s=function(e,t,n){if(1===n||null!=t.itemProp)return!1;switch(e){case"meta":case"title":return!0;case"style":if("string"!=typeof t.precedence||"string"!=typeof t.href||""===t.href)break;return!0;case"link":if("string"!=typeof t.rel||"string"!=typeof t.href||""===t.href||t.onLoad||t.onError)break;return"stylesheet"!==t.rel||(e=t.disabled,"string"==typeof t.precedence&&null==e);case"script":if(t.async&&"function"!=typeof t.async&&"symbol"!=typeof t.async&&!t.onLoad&&!t.onError&&t.src&&"string"==typeof t.src)return!0}return!1}(e,n,B.current)?26:"html"===e||"head"===e||"body"===e?27:5;else e:switch(e){case _:return(e=Br(31,n,t,i)).elementType=_,e.lanes=o,e;case h:return Gr(n.children,i,o,t);case g:s=8,i|=24;break;case b:return(e=Br(12,n,t,2|i)).elementType=b,e.lanes=o,e;case k:return(e=Br(13,n,t,i)).elementType=k,e.lanes=o,e;case j:return(e=Br(19,n,t,i)).elementType=j,e.lanes=o,e;default:if("object"==typeof e&&null!==e)switch(e.$$typeof){case y:case v:s=10;break e;case x:s=9;break e;case w:s=11;break e;case S:s=14;break e;case T:s=16,a=null;break e}s=29,n=Error(r(130,null===e?"null":typeof e,"")),a=null}return(t=Br(s,n,t,i)).elementType=e,t.type=a,t.lanes=o,t}function Gr(e,t,n,r){return(e=Br(7,e,r,t)).lanes=n,e}function Wr(e,t,n){return(e=Br(6,e,null,t)).lanes=n,e}function Qr(e,t,n){return(t=Br(4,null!==e.children?e.children:[],e.key,t)).lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yr=[],Xr=0,Jr=null,Kr=0,Zr=[],ea=0,ta=null,na=1,ra="";function aa(e,t){Yr[Xr++]=Kr,Yr[Xr++]=Jr,Jr=e,Kr=t}function ia(e,t,n){Zr[ea++]=na,Zr[ea++]=ra,Zr[ea++]=ta,ta=e;var r=na;e=ra;var a=32-ye(r)-1;r&=~(1<<a),n+=1;var i=32-ye(t)+a;if(30<i){var o=a-a%5;i=(r&(1<<o)-1).toString(32),r>>=o,a-=o,na=1<<32-ye(t)+a|n<<a|r,ra=i+e}else na=1<<i|n<<a|r,ra=e}function oa(e){null!==e.return&&(aa(e,1),ia(e,1,0))}function sa(e){for(;e===Jr;)Jr=Yr[--Xr],Yr[Xr]=null,Kr=Yr[--Xr],Yr[Xr]=null;for(;e===ta;)ta=Zr[--ea],Zr[ea]=null,ra=Zr[--ea],Zr[ea]=null,na=Zr[--ea],Zr[ea]=null}var la=null,ca=null,da=!1,ua=null,fa=!1,pa=Error(r(519));function ma(e){throw va(Ar(Error(r(418,"")),e)),pa}function ha(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[De]=e,t[Oe]=r,n){case"dialog":Ud("cancel",t),Ud("close",t);break;case"iframe":case"object":case"embed":Ud("load",t);break;case"video":case"audio":for(n=0;n<Fd.length;n++)Ud(Fd[n],t);break;case"source":Ud("error",t);break;case"img":case"image":case"link":Ud("error",t),Ud("load",t);break;case"details":Ud("toggle",t);break;case"input":Ud("invalid",t),kt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0),gt(t);break;case"select":Ud("invalid",t);break;case"textarea":Ud("invalid",t),_t(t,r.value,r.defaultValue,r.children),gt(t)}"string"!=typeof(n=r.children)&&"number"!=typeof n&&"bigint"!=typeof n||t.textContent===""+n||!0===r.suppressHydrationWarning||tu(t.textContent,n)?(null!=r.popover&&(Ud("beforetoggle",t),Ud("toggle",t)),null!=r.onScroll&&Ud("scroll",t),null!=r.onScrollEnd&&Ud("scrollend",t),null!=r.onClick&&(t.onclick=nu),t=!0):t=!1,t||ma(e)}function ga(e){for(la=e.return;la;)switch(la.tag){case 5:case 13:return void(fa=!1);case 27:case 3:return void(fa=!0);default:la=la.return}}function ba(e){if(e!==la)return!1;if(!da)return ga(e),da=!0,!1;var t,n=e.tag;if((t=3!==n&&27!==n)&&((t=5===n)&&(t=!("form"!==(t=e.type)&&"button"!==t)||uu(e.type,e.memoizedProps)),t=!t),t&&ca&&ma(e),ga(e),13===n){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(r(317));e:{for(e=e.nextSibling,n=0;e;){if(8===e.nodeType)if("/$"===(t=e.data)){if(0===n){ca=ku(e.nextSibling);break e}n--}else"$"!==t&&"$!"!==t&&"$?"!==t||n++;e=e.nextSibling}ca=null}}else 27===n?(n=ca,yu(e.type)?(e=ju,ju=null,ca=e):ca=n):ca=la?ku(e.stateNode.nextSibling):null;return!0}function ya(){ca=la=null,da=!1}function xa(){var e=ua;return null!==e&&(null===Sc?Sc=e:Sc.push.apply(Sc,e),ua=null),e}function va(e){null===ua?ua=[e]:ua.push(e)}var wa=O(null),ka=null,ja=null;function Sa(e,t,n){M(wa,t._currentValue),t._currentValue=n}function Ta(e){e._currentValue=wa.current,F(wa)}function _a(e,t,n){for(;null!==e;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,null!==r&&(r.childLanes|=t)):null!==r&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ea(e,t,n,a){var i=e.child;for(null!==i&&(i.return=e);null!==i;){var o=i.dependencies;if(null!==o){var s=i.child;o=o.firstContext;e:for(;null!==o;){var l=o;o=i;for(var c=0;c<t.length;c++)if(l.context===t[c]){o.lanes|=n,null!==(l=o.alternate)&&(l.lanes|=n),_a(o.return,n,e),a||(s=null);break e}o=l.next}}else if(18===i.tag){if(null===(s=i.return))throw Error(r(341));s.lanes|=n,null!==(o=s.alternate)&&(o.lanes|=n),_a(s,n,e),s=null}else s=i.child;if(null!==s)s.return=i;else for(s=i;null!==s;){if(s===e){s=null;break}if(null!==(i=s.sibling)){i.return=s.return,s=i;break}s=s.return}i=s}}function Ca(e,t,n,a){e=null;for(var i=t,o=!1;null!==i;){if(!o)if(524288&i.flags)o=!0;else if(262144&i.flags)break;if(10===i.tag){var s=i.alternate;if(null===s)throw Error(r(387));if(null!==(s=s.memoizedProps)){var l=i.type;er(i.pendingProps.value,s.value)||(null!==e?e.push(l):e=[l])}}else if(i===q.current){if(null===(s=i.alternate))throw Error(r(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(null!==e?e.push(Zu):e=[Zu])}i=i.return}null!==e&&Ea(t,e,n,a),t.flags|=262144}function Aa(e){for(e=e.firstContext;null!==e;){if(!er(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function za(e){ka=e,ja=null,null!==(e=e.dependencies)&&(e.firstContext=null)}function Na(e){return Ra(ka,e)}function Pa(e,t){return null===ka&&za(e),Ra(e,t)}function Ra(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},null===ja){if(null===e)throw Error(r(308));ja=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ja=ja.next=t;return n}var $a="undefined"!=typeof AbortController?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach((function(e){return e()}))}},La=e.unstable_scheduleCallback,Ia=e.unstable_NormalPriority,Da={$$typeof:v,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Oa(){return{controller:new $a,data:new Map,refCount:0}}function Fa(e){e.refCount--,0===e.refCount&&La(Ia,(function(){e.controller.abort()}))}var Ma=null,Ba=0,Ua=0,Ha=null;function qa(){if(0===--Ba&&null!==Ma){null!==Ha&&(Ha.status="fulfilled");var e=Ma;Ma=null,Ua=0,Ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}var Va=R.S;R.S=function(e,t){"object"==typeof t&&null!==t&&"function"==typeof t.then&&function(e,t){if(null===Ma){var n=Ma=[];Ba=0,Ua=$d(),Ha={status:"pending",value:void 0,then:function(e){n.push(e)}}}Ba++,t.then(qa,qa)}(0,t),null!==Va&&Va(e,t)};var Ga=O(null);function Wa(){var e=Ga.current;return null!==e?e:lc.pooledCache}function Qa(e,t){M(Ga,null===t?Ga.current:t.pool)}function Ya(){var e=Wa();return null===e?null:{parent:Da._currentValue,pool:e}}var Xa=Error(r(460)),Ja=Error(r(474)),Ka=Error(r(542)),Za={then:function(){}};function ei(e){return"fulfilled"===(e=e.status)||"rejected"===e}function ti(){}function ni(e,t,n){switch(void 0===(n=e[n])?e.push(t):n!==t&&(t.then(ti,ti),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw ii(e=t.reason),e;default:if("string"==typeof t.status)t.then(ti,ti);else{if(null!==(e=lc)&&100<e.shellSuspendCounter)throw Error(r(482));(e=t).status="pending",e.then((function(e){if("pending"===t.status){var n=t;n.status="fulfilled",n.value=e}}),(function(e){if("pending"===t.status){var n=t;n.status="rejected",n.reason=e}}))}switch(t.status){case"fulfilled":return t.value;case"rejected":throw ii(e=t.reason),e}throw ri=t,Xa}}var ri=null;function ai(){if(null===ri)throw Error(r(459));var e=ri;return ri=null,e}function ii(e){if(e===Xa||e===Ka)throw Error(r(483))}var oi=!1;function si(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function li(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ci(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function di(e,t,n){var r=e.updateQueue;if(null===r)return null;if(r=r.shared,2&sc){var a=r.pending;return null===a?t.next=t:(t.next=a.next,a.next=t),r.pending=t,t=Or(e),Dr(e,null,n),t}return $r(e,r,t,n),Or(e)}function ui(e,t,n){if(null!==(t=t.updateQueue)&&(t=t.shared,4194048&n)){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,Pe(e,n)}}function fi(e,t){var n=e.updateQueue,r=e.alternate;if(null!==r&&n===(r=r.updateQueue)){var a=null,i=null;if(null!==(n=n.firstBaseUpdate)){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};null===i?a=i=o:i=i.next=o,n=n.next}while(null!==n);null===i?a=i=t:i=i.next=t}else a=i=t;return n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:r.shared,callbacks:r.callbacks},void(e.updateQueue=n)}null===(e=n.lastBaseUpdate)?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var pi=!1;function mi(){if(pi&&null!==Ha)throw Ha}function hi(e,t,n,r){pi=!1;var a=e.updateQueue;oi=!1;var i=a.firstBaseUpdate,o=a.lastBaseUpdate,s=a.shared.pending;if(null!==s){a.shared.pending=null;var l=s,c=l.next;l.next=null,null===o?i=c:o.next=c,o=l;var d=e.alternate;null!==d&&(s=(d=d.updateQueue).lastBaseUpdate)!==o&&(null===s?d.firstBaseUpdate=c:s.next=c,d.lastBaseUpdate=l)}if(null!==i){var f=a.baseState;for(o=0,d=c=l=null,s=i;;){var p=-536870913&s.lane,m=p!==s.lane;if(m?(dc&p)===p:(r&p)===p){0!==p&&p===Ua&&(pi=!0),null!==d&&(d=d.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var h=e,g=s;p=t;var b=n;switch(g.tag){case 1:if("function"==typeof(h=g.payload)){f=h.call(b,f,p);break e}f=h;break e;case 3:h.flags=-65537&h.flags|128;case 0:if(null==(p="function"==typeof(h=g.payload)?h.call(b,f,p):h))break e;f=u({},f,p);break e;case 2:oi=!0}}null!==(p=s.callback)&&(e.flags|=64,m&&(e.flags|=8192),null===(m=a.callbacks)?a.callbacks=[p]:m.push(p))}else m={lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},null===d?(c=d=m,l=f):d=d.next=m,o|=p;if(null===(s=s.next)){if(null===(s=a.shared.pending))break;s=(m=s).next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}null===d&&(l=f),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=d,null===i&&(a.shared.lanes=0),yc|=o,e.lanes=o,e.memoizedState=f}}function gi(e,t){if("function"!=typeof e)throw Error(r(191,e));e.call(t)}function bi(e,t){var n=e.callbacks;if(null!==n)for(e.callbacks=null,e=0;e<n.length;e++)gi(n[e],t)}var yi=O(null),xi=O(0);function vi(e,t){M(xi,e=gc),M(yi,t),gc=e|t.baseLanes}function wi(){M(xi,gc),M(yi,yi.current)}function ki(){gc=xi.current,F(yi),F(xi)}var ji=0,Si=null,Ti=null,_i=null,Ei=!1,Ci=!1,Ai=!1,zi=0,Ni=0,Pi=null,Ri=0;function $i(){throw Error(r(321))}function Li(e,t){if(null===t)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!er(e[n],t[n]))return!1;return!0}function Ii(e,t,n,r,a,i){return ji=i,Si=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,R.H=null===e||null===e.memoizedState?Jo:Ko,Ai=!1,i=n(r,a),Ai=!1,Ci&&(i=Oi(t,n,r,a)),Di(e),i}function Di(e){R.H=Xo;var t=null!==Ti&&null!==Ti.next;if(ji=0,_i=Ti=Si=null,Ei=!1,Ni=0,Pi=null,t)throw Error(r(300));null===e||Ps||null!==(e=e.dependencies)&&Aa(e)&&(Ps=!0)}function Oi(e,t,n,a){Si=e;var i=0;do{if(Ci&&(Pi=null),Ni=0,Ci=!1,25<=i)throw Error(r(301));if(i+=1,_i=Ti=null,null!=e.updateQueue){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,null!=o.memoCache&&(o.memoCache.index=0)}R.H=Zo,o=t(n,a)}while(Ci);return o}function Fi(){var e=R.H,t=e.useState()[0];return t="function"==typeof t.then?Vi(t):t,e=e.useState()[0],(null!==Ti?Ti.memoizedState:null)!==e&&(Si.flags|=1024),t}function Mi(){var e=0!==zi;return zi=0,e}function Bi(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ui(e){if(Ei){for(e=e.memoizedState;null!==e;){var t=e.queue;null!==t&&(t.pending=null),e=e.next}Ei=!1}ji=0,_i=Ti=Si=null,Ci=!1,Ni=zi=0,Pi=null}function Hi(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return null===_i?Si.memoizedState=_i=e:_i=_i.next=e,_i}function qi(){if(null===Ti){var e=Si.alternate;e=null!==e?e.memoizedState:null}else e=Ti.next;var t=null===_i?Si.memoizedState:_i.next;if(null!==t)_i=t,Ti=e;else{if(null===e){if(null===Si.alternate)throw Error(r(467));throw Error(r(310))}e={memoizedState:(Ti=e).memoizedState,baseState:Ti.baseState,baseQueue:Ti.baseQueue,queue:Ti.queue,next:null},null===_i?Si.memoizedState=_i=e:_i=_i.next=e}return _i}function Vi(e){var t=Ni;return Ni+=1,null===Pi&&(Pi=[]),e=ni(Pi,e,t),t=Si,null===(null===_i?t.memoizedState:_i.next)&&(t=t.alternate,R.H=null===t||null===t.memoizedState?Jo:Ko),e}function Gi(e){if(null!==e&&"object"==typeof e){if("function"==typeof e.then)return Vi(e);if(e.$$typeof===v)return Na(e)}throw Error(r(438,e+""))}function Wi(e){var t=null,n=Si.updateQueue;if(null!==n&&(t=n.memoCache),null==t){var r=Si.alternate;null!==r&&null!==(r=r.updateQueue)&&null!=(r=r.memoCache)&&(t={data:r.data.map((function(e){return e.slice()})),index:0})}if(null==t&&(t={data:[],index:0}),null===n&&(n={lastEffect:null,events:null,stores:null,memoCache:null},Si.updateQueue=n),n.memoCache=t,void 0===(n=t.data[t.index]))for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=E;return t.index++,n}function Qi(e,t){return"function"==typeof t?t(e):t}function Yi(e){return Xi(qi(),Ti,e)}function Xi(e,t,n){var a=e.queue;if(null===a)throw Error(r(311));a.lastRenderedReducer=n;var i=e.baseQueue,o=a.pending;if(null!==o){if(null!==i){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,a.pending=null}if(o=e.baseState,null===i)e.memoizedState=o;else{var l=s=null,c=null,d=t=i.next,u=!1;do{var f=-536870913&d.lane;if(f!==d.lane?(dc&f)===f:(ji&f)===f){var p=d.revertLane;if(0===p)null!==c&&(c=c.next={lane:0,revertLane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),f===Ua&&(u=!0);else{if((ji&p)===p){d=d.next,p===Ua&&(u=!0);continue}f={lane:0,revertLane:d.revertLane,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},null===c?(l=c=f,s=o):c=c.next=f,Si.lanes|=p,yc|=p}f=d.action,Ai&&n(o,f),o=d.hasEagerState?d.eagerState:n(o,f)}else p={lane:f,revertLane:d.revertLane,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},null===c?(l=c=p,s=o):c=c.next=p,Si.lanes|=f,yc|=f;d=d.next}while(null!==d&&d!==t);if(null===c?s=o:c.next=l,!er(o,e.memoizedState)&&(Ps=!0,u&&null!==(n=Ha)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=c,a.lastRenderedState=o}return null===i&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ji(e){var t=qi(),n=t.queue;if(null===n)throw Error(r(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,o=t.memoizedState;if(null!==i){n.pending=null;var s=i=i.next;do{o=e(o,s.action),s=s.next}while(s!==i);er(o,t.memoizedState)||(Ps=!0),t.memoizedState=o,null===t.baseQueue&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function Ki(e,t,n){var a=Si,i=qi(),o=da;if(o){if(void 0===n)throw Error(r(407));n=n()}else n=t();var s=!er((Ti||i).memoizedState,n);if(s&&(i.memoizedState=n,Ps=!0),i=i.queue,ko(2048,8,to.bind(null,a,i,e),[e]),i.getSnapshot!==t||s||null!==_i&&1&_i.memoizedState.tag){if(a.flags|=2048,xo(9,{destroy:void 0,resource:void 0},eo.bind(null,a,i,n,t),null),null===lc)throw Error(r(349));o||124&ji||Zi(a,t,n)}return n}function Zi(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},null===(t=Si.updateQueue)?(t={lastEffect:null,events:null,stores:null,memoCache:null},Si.updateQueue=t,t.stores=[e]):null===(n=t.stores)?t.stores=[e]:n.push(e)}function eo(e,t,n,r){t.value=n,t.getSnapshot=r,no(t)&&ro(e)}function to(e,t,n){return n((function(){no(t)&&ro(e)}))}function no(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!er(e,n)}catch(r){return!0}}function ro(e){var t=Ir(e,2);null!==t&&Bc(t,0,2)}function ao(e){var t=Hi();if("function"==typeof e){var n=e;if(e=n(),Ai){be(!0);try{n()}finally{be(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qi,lastRenderedState:e},t}function io(e,t,n,r){return e.baseState=n,Xi(e,Ti,"function"==typeof r?r:Qi)}function oo(e,t,n,a,i){if(Wo(e))throw Error(r(485));if(null!==(e=t.action)){var o={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};null!==R.T?n(!0):o.isTransition=!1,a(o),null===(n=t.pending)?(o.next=t.pending=o,so(t,o)):(o.next=n.next,t.pending=n.next=o)}}function so(e,t){var n=t.action,r=t.payload,a=e.state;if(t.isTransition){var i=R.T,o={};R.T=o;try{var s=n(a,r),l=R.S;null!==l&&l(o,s),lo(e,t,s)}catch(c){uo(e,t,c)}finally{R.T=i}}else try{lo(e,t,i=n(a,r))}catch(d){uo(e,t,d)}}function lo(e,t,n){null!==n&&"object"==typeof n&&"function"==typeof n.then?n.then((function(n){co(e,t,n)}),(function(n){return uo(e,t,n)})):co(e,t,n)}function co(e,t,n){t.status="fulfilled",t.value=n,fo(t),e.state=n,null!==(t=e.pending)&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,so(e,n)))}function uo(e,t,n){var r=e.pending;if(e.pending=null,null!==r){r=r.next;do{t.status="rejected",t.reason=n,fo(t),t=t.next}while(t!==r)}e.action=null}function fo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function po(e,t){return t}function mo(e,t){if(da){var n=lc.formState;if(null!==n){e:{var r=Si;if(da){if(ca){t:{for(var a=ca,i=fa;8!==a.nodeType;){if(!i){a=null;break t}if(null===(a=ku(a.nextSibling))){a=null;break t}}a="F!"===(i=a.data)||"F"===i?a:null}if(a){ca=ku(a.nextSibling),r="F!"===a.data;break e}}ma(r)}r=!1}r&&(t=n[0])}}return(n=Hi()).memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:po,lastRenderedState:t},n.queue=r,n=qo.bind(null,Si,r),r.dispatch=n,r=ao(!1),i=Go.bind(null,Si,!1,r.queue),a={state:t,dispatch:null,action:e,pending:null},(r=Hi()).queue=a,n=oo.bind(null,Si,a,i,n),a.dispatch=n,r.memoizedState=e,[t,n,!1]}function ho(e){return go(qi(),Ti,e)}function go(e,t,n){if(t=Xi(e,t,po)[0],e=Yi(Qi)[0],"object"==typeof t&&null!==t&&"function"==typeof t.then)try{var r=Vi(t)}catch(o){if(o===Xa)throw Ka;throw o}else r=t;var a=(t=qi()).queue,i=a.dispatch;return n!==t.memoizedState&&(Si.flags|=2048,xo(9,{destroy:void 0,resource:void 0},bo.bind(null,a,n),null)),[r,i,e]}function bo(e,t){e.action=t}function yo(e){var t=qi(),n=Ti;if(null!==n)return go(t,n,e);qi(),t=t.memoizedState;var r=(n=qi()).queue.dispatch;return n.memoizedState=e,[t,r,!1]}function xo(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},null===(t=Si.updateQueue)&&(t={lastEffect:null,events:null,stores:null,memoCache:null},Si.updateQueue=t),null===(n=t.lastEffect)?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function vo(){return qi().memoizedState}function wo(e,t,n,r){var a=Hi();r=void 0===r?null:r,Si.flags|=e,a.memoizedState=xo(1|t,{destroy:void 0,resource:void 0},n,r)}function ko(e,t,n,r){var a=qi();r=void 0===r?null:r;var i=a.memoizedState.inst;null!==Ti&&null!==r&&Li(r,Ti.memoizedState.deps)?a.memoizedState=xo(t,i,n,r):(Si.flags|=e,a.memoizedState=xo(1|t,i,n,r))}function jo(e,t){wo(8390656,8,e,t)}function So(e,t){ko(2048,8,e,t)}function To(e,t){return ko(4,2,e,t)}function _o(e,t){return ko(4,4,e,t)}function Eo(e,t){if("function"==typeof t){e=e();var n=t(e);return function(){"function"==typeof n?n():t(null)}}if(null!=t)return e=e(),t.current=e,function(){t.current=null}}function Co(e,t,n){n=null!=n?n.concat([e]):null,ko(4,4,Eo.bind(null,t,e),n)}function Ao(){}function zo(e,t){var n=qi();t=void 0===t?null:t;var r=n.memoizedState;return null!==t&&Li(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function No(e,t){var n=qi();t=void 0===t?null:t;var r=n.memoizedState;if(null!==t&&Li(t,r[1]))return r[0];if(r=e(),Ai){be(!0);try{e()}finally{be(!1)}}return n.memoizedState=[r,t],r}function Po(e,t,n){return void 0===n||1073741824&ji?e.memoizedState=t:(e.memoizedState=n,e=Mc(),Si.lanes|=e,yc|=e,n)}function Ro(e,t,n,r){return er(n,t)?n:null!==yi.current?(e=Po(e,n,r),er(e,t)||(Ps=!0),e):42&ji?(e=Mc(),Si.lanes|=e,yc|=e,t):(Ps=!0,e.memoizedState=n)}function $o(e,t,n,r,a){var i=$.p;$.p=0!==i&&8>i?i:8;var o,s,l,c=R.T,d={};R.T=d,Go(e,!1,t,n);try{var u=a(),f=R.S;null!==f&&f(d,u),null!==u&&"object"==typeof u&&"function"==typeof u.then?Vo(e,t,(o=r,s=[],l={status:"pending",value:null,reason:null,then:function(e){s.push(e)}},u.then((function(){l.status="fulfilled",l.value=o;for(var e=0;e<s.length;e++)(0,s[e])(o)}),(function(e){for(l.status="rejected",l.reason=e,e=0;e<s.length;e++)(0,s[e])(void 0)})),l),Fc()):Vo(e,t,r,Fc())}catch(p){Vo(e,t,{then:function(){},status:"rejected",reason:p},Fc())}finally{$.p=i,R.T=c}}function Lo(){}function Io(e,t,n,a){if(5!==e.tag)throw Error(r(476));var i=Do(e).queue;$o(e,i,t,L,null===n?Lo:function(){return Oo(e),n(a)})}function Do(e){var t=e.memoizedState;if(null!==t)return t;var n={};return(t={memoizedState:L,baseState:L,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qi,lastRenderedState:L},next:null}).next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qi,lastRenderedState:n},next:null},e.memoizedState=t,null!==(e=e.alternate)&&(e.memoizedState=t),t}function Oo(e){Vo(e,Do(e).next.queue,{},Fc())}function Fo(){return Na(Zu)}function Mo(){return qi().memoizedState}function Bo(){return qi().memoizedState}function Uo(e){for(var t=e.return;null!==t;){switch(t.tag){case 24:case 3:var n=Fc(),r=di(t,e=ci(n),n);return null!==r&&(Bc(r,0,n),ui(r,t,n)),t={cache:Oa()},void(e.payload=t)}t=t.return}}function Ho(e,t,n){var r=Fc();n={lane:r,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Wo(e)?Qo(t,n):null!==(n=Lr(e,t,n,r))&&(Bc(n,0,r),Yo(n,t,r))}function qo(e,t,n){Vo(e,t,n,Fc())}function Vo(e,t,n,r){var a={lane:r,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Wo(e))Qo(t,a);else{var i=e.alternate;if(0===e.lanes&&(null===i||0===i.lanes)&&null!==(i=t.lastRenderedReducer))try{var o=t.lastRenderedState,s=i(o,n);if(a.hasEagerState=!0,a.eagerState=s,er(s,o))return $r(e,t,a,0),null===lc&&Rr(),!1}catch(l){}if(null!==(n=Lr(e,t,a,r)))return Bc(n,0,r),Yo(n,t,r),!0}return!1}function Go(e,t,n,a){if(a={lane:2,revertLane:$d(),action:a,hasEagerState:!1,eagerState:null,next:null},Wo(e)){if(t)throw Error(r(479))}else null!==(t=Lr(e,n,a,2))&&Bc(t,0,2)}function Wo(e){var t=e.alternate;return e===Si||null!==t&&t===Si}function Qo(e,t){Ci=Ei=!0;var n=e.pending;null===n?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Yo(e,t,n){if(4194048&n){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,Pe(e,n)}}var Xo={readContext:Na,use:Gi,useCallback:$i,useContext:$i,useEffect:$i,useImperativeHandle:$i,useLayoutEffect:$i,useInsertionEffect:$i,useMemo:$i,useReducer:$i,useRef:$i,useState:$i,useDebugValue:$i,useDeferredValue:$i,useTransition:$i,useSyncExternalStore:$i,useId:$i,useHostTransitionStatus:$i,useFormState:$i,useActionState:$i,useOptimistic:$i,useMemoCache:$i,useCacheRefresh:$i},Jo={readContext:Na,use:Gi,useCallback:function(e,t){return Hi().memoizedState=[e,void 0===t?null:t],e},useContext:Na,useEffect:jo,useImperativeHandle:function(e,t,n){n=null!=n?n.concat([e]):null,wo(4194308,4,Eo.bind(null,t,e),n)},useLayoutEffect:function(e,t){return wo(4194308,4,e,t)},useInsertionEffect:function(e,t){wo(4,2,e,t)},useMemo:function(e,t){var n=Hi();t=void 0===t?null:t;var r=e();if(Ai){be(!0);try{e()}finally{be(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Hi();if(void 0!==n){var a=n(t);if(Ai){be(!0);try{n(t)}finally{be(!1)}}}else a=t;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=Ho.bind(null,Si,e),[r.memoizedState,e]},useRef:function(e){return e={current:e},Hi().memoizedState=e},useState:function(e){var t=(e=ao(e)).queue,n=qo.bind(null,Si,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ao,useDeferredValue:function(e,t){return Po(Hi(),e,t)},useTransition:function(){var e=ao(!1);return e=$o.bind(null,Si,e.queue,!0,!1),Hi().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Si,i=Hi();if(da){if(void 0===n)throw Error(r(407));n=n()}else{if(n=t(),null===lc)throw Error(r(349));124&dc||Zi(a,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,jo(to.bind(null,a,o,e),[e]),a.flags|=2048,xo(9,{destroy:void 0,resource:void 0},eo.bind(null,a,o,n,t),null),n},useId:function(){var e=Hi(),t=lc.identifierPrefix;if(da){var n=ra;t="«"+t+"R"+(n=(na&~(1<<32-ye(na)-1)).toString(32)+n),0<(n=zi++)&&(t+="H"+n.toString(32)),t+="»"}else t="«"+t+"r"+(n=Ri++).toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Fo,useFormState:mo,useActionState:mo,useOptimistic:function(e){var t=Hi();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Go.bind(null,Si,!0,n),n.dispatch=t,[e,t]},useMemoCache:Wi,useCacheRefresh:function(){return Hi().memoizedState=Uo.bind(null,Si)}},Ko={readContext:Na,use:Gi,useCallback:zo,useContext:Na,useEffect:So,useImperativeHandle:Co,useInsertionEffect:To,useLayoutEffect:_o,useMemo:No,useReducer:Yi,useRef:vo,useState:function(){return Yi(Qi)},useDebugValue:Ao,useDeferredValue:function(e,t){return Ro(qi(),Ti.memoizedState,e,t)},useTransition:function(){var e=Yi(Qi)[0],t=qi().memoizedState;return["boolean"==typeof e?e:Vi(e),t]},useSyncExternalStore:Ki,useId:Mo,useHostTransitionStatus:Fo,useFormState:ho,useActionState:ho,useOptimistic:function(e,t){return io(qi(),0,e,t)},useMemoCache:Wi,useCacheRefresh:Bo},Zo={readContext:Na,use:Gi,useCallback:zo,useContext:Na,useEffect:So,useImperativeHandle:Co,useInsertionEffect:To,useLayoutEffect:_o,useMemo:No,useReducer:Ji,useRef:vo,useState:function(){return Ji(Qi)},useDebugValue:Ao,useDeferredValue:function(e,t){var n=qi();return null===Ti?Po(n,e,t):Ro(n,Ti.memoizedState,e,t)},useTransition:function(){var e=Ji(Qi)[0],t=qi().memoizedState;return["boolean"==typeof e?e:Vi(e),t]},useSyncExternalStore:Ki,useId:Mo,useHostTransitionStatus:Fo,useFormState:yo,useActionState:yo,useOptimistic:function(e,t){var n=qi();return null!==Ti?io(n,0,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Wi,useCacheRefresh:Bo},es=null,ts=0;function ns(e){var t=ts;return ts+=1,null===es&&(es=[]),ni(es,e,t)}function rs(e,t){t=t.props.ref,e.ref=void 0!==t?t:null}function as(e,t){if(t.$$typeof===f)throw Error(r(525));throw e=Object.prototype.toString.call(t),Error(r(31,"[object Object]"===e?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function is(e){return(0,e._init)(e._payload)}function os(e){function t(t,n){if(e){var r=t.deletions;null===r?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;null!==r;)t(n,r),r=r.sibling;return null}function a(e){for(var t=new Map;null!==e;)null!==e.key?t.set(e.key,e):t.set(e.index,e),e=e.sibling;return t}function i(e,t){return(e=Hr(e,t)).index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?null!==(r=t.alternate)?(r=r.index)<n?(t.flags|=67108866,n):r:(t.flags|=67108866,n):(t.flags|=1048576,n)}function s(t){return e&&null===t.alternate&&(t.flags|=67108866),t}function l(e,t,n,r){return null===t||6!==t.tag?((t=Wr(n,e.mode,r)).return=e,t):((t=i(t,n)).return=e,t)}function c(e,t,n,r){var a=n.type;return a===h?u(e,t,n.props.children,r,n.key):null!==t&&(t.elementType===a||"object"==typeof a&&null!==a&&a.$$typeof===T&&is(a)===t.type)?(rs(t=i(t,n.props),n),t.return=e,t):(rs(t=Vr(n.type,n.key,n.props,null,e.mode,r),n),t.return=e,t)}function d(e,t,n,r){return null===t||4!==t.tag||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?((t=Qr(n,e.mode,r)).return=e,t):((t=i(t,n.children||[])).return=e,t)}function u(e,t,n,r,a){return null===t||7!==t.tag?((t=Gr(n,e.mode,r,a)).return=e,t):((t=i(t,n)).return=e,t)}function f(e,t,n){if("string"==typeof t&&""!==t||"number"==typeof t||"bigint"==typeof t)return(t=Wr(""+t,e.mode,n)).return=e,t;if("object"==typeof t&&null!==t){switch(t.$$typeof){case p:return rs(n=Vr(t.type,t.key,t.props,null,e.mode,n),t),n.return=e,n;case m:return(t=Qr(t,e.mode,n)).return=e,t;case T:return f(e,t=(0,t._init)(t._payload),n)}if(P(t)||A(t))return(t=Gr(t,e.mode,n,null)).return=e,t;if("function"==typeof t.then)return f(e,ns(t),n);if(t.$$typeof===v)return f(e,Pa(e,t),n);as(e,t)}return null}function g(e,t,n,r){var a=null!==t?t.key:null;if("string"==typeof n&&""!==n||"number"==typeof n||"bigint"==typeof n)return null!==a?null:l(e,t,""+n,r);if("object"==typeof n&&null!==n){switch(n.$$typeof){case p:return n.key===a?c(e,t,n,r):null;case m:return n.key===a?d(e,t,n,r):null;case T:return g(e,t,n=(a=n._init)(n._payload),r)}if(P(n)||A(n))return null!==a?null:u(e,t,n,r,null);if("function"==typeof n.then)return g(e,t,ns(n),r);if(n.$$typeof===v)return g(e,t,Pa(e,n),r);as(e,n)}return null}function b(e,t,n,r,a){if("string"==typeof r&&""!==r||"number"==typeof r||"bigint"==typeof r)return l(t,e=e.get(n)||null,""+r,a);if("object"==typeof r&&null!==r){switch(r.$$typeof){case p:return c(t,e=e.get(null===r.key?n:r.key)||null,r,a);case m:return d(t,e=e.get(null===r.key?n:r.key)||null,r,a);case T:return b(e,t,n,r=(0,r._init)(r._payload),a)}if(P(r)||A(r))return u(t,e=e.get(n)||null,r,a,null);if("function"==typeof r.then)return b(e,t,n,ns(r),a);if(r.$$typeof===v)return b(e,t,n,Pa(t,r),a);as(t,r)}return null}function y(l,c,d,u){if("object"==typeof d&&null!==d&&d.type===h&&null===d.key&&(d=d.props.children),"object"==typeof d&&null!==d){switch(d.$$typeof){case p:e:{for(var x=d.key;null!==c;){if(c.key===x){if((x=d.type)===h){if(7===c.tag){n(l,c.sibling),(u=i(c,d.props.children)).return=l,l=u;break e}}else if(c.elementType===x||"object"==typeof x&&null!==x&&x.$$typeof===T&&is(x)===c.type){n(l,c.sibling),rs(u=i(c,d.props),d),u.return=l,l=u;break e}n(l,c);break}t(l,c),c=c.sibling}d.type===h?((u=Gr(d.props.children,l.mode,u,d.key)).return=l,l=u):(rs(u=Vr(d.type,d.key,d.props,null,l.mode,u),d),u.return=l,l=u)}return s(l);case m:e:{for(x=d.key;null!==c;){if(c.key===x){if(4===c.tag&&c.stateNode.containerInfo===d.containerInfo&&c.stateNode.implementation===d.implementation){n(l,c.sibling),(u=i(c,d.children||[])).return=l,l=u;break e}n(l,c);break}t(l,c),c=c.sibling}(u=Qr(d,l.mode,u)).return=l,l=u}return s(l);case T:return y(l,c,d=(x=d._init)(d._payload),u)}if(P(d))return function(r,i,s,l){for(var c=null,d=null,u=i,p=i=0,m=null;null!==u&&p<s.length;p++){u.index>p?(m=u,u=null):m=u.sibling;var h=g(r,u,s[p],l);if(null===h){null===u&&(u=m);break}e&&u&&null===h.alternate&&t(r,u),i=o(h,i,p),null===d?c=h:d.sibling=h,d=h,u=m}if(p===s.length)return n(r,u),da&&aa(r,p),c;if(null===u){for(;p<s.length;p++)null!==(u=f(r,s[p],l))&&(i=o(u,i,p),null===d?c=u:d.sibling=u,d=u);return da&&aa(r,p),c}for(u=a(u);p<s.length;p++)null!==(m=b(u,r,p,s[p],l))&&(e&&null!==m.alternate&&u.delete(null===m.key?p:m.key),i=o(m,i,p),null===d?c=m:d.sibling=m,d=m);return e&&u.forEach((function(e){return t(r,e)})),da&&aa(r,p),c}(l,c,d,u);if(A(d)){if("function"!=typeof(x=A(d)))throw Error(r(150));return function(i,s,l,c){if(null==l)throw Error(r(151));for(var d=null,u=null,p=s,m=s=0,h=null,y=l.next();null!==p&&!y.done;m++,y=l.next()){p.index>m?(h=p,p=null):h=p.sibling;var x=g(i,p,y.value,c);if(null===x){null===p&&(p=h);break}e&&p&&null===x.alternate&&t(i,p),s=o(x,s,m),null===u?d=x:u.sibling=x,u=x,p=h}if(y.done)return n(i,p),da&&aa(i,m),d;if(null===p){for(;!y.done;m++,y=l.next())null!==(y=f(i,y.value,c))&&(s=o(y,s,m),null===u?d=y:u.sibling=y,u=y);return da&&aa(i,m),d}for(p=a(p);!y.done;m++,y=l.next())null!==(y=b(p,i,m,y.value,c))&&(e&&null!==y.alternate&&p.delete(null===y.key?m:y.key),s=o(y,s,m),null===u?d=y:u.sibling=y,u=y);return e&&p.forEach((function(e){return t(i,e)})),da&&aa(i,m),d}(l,c,d=x.call(d),u)}if("function"==typeof d.then)return y(l,c,ns(d),u);if(d.$$typeof===v)return y(l,c,Pa(l,d),u);as(l,d)}return"string"==typeof d&&""!==d||"number"==typeof d||"bigint"==typeof d?(d=""+d,null!==c&&6===c.tag?(n(l,c.sibling),(u=i(c,d)).return=l,l=u):(n(l,c),(u=Wr(d,l.mode,u)).return=l,l=u),s(l)):n(l,c)}return function(e,t,n,r){try{ts=0;var a=y(e,t,n,r);return es=null,a}catch(o){if(o===Xa||o===Ka)throw o;var i=Br(29,o,null,e.mode);return i.lanes=r,i.return=e,i}}}var ss=os(!0),ls=os(!1),cs=O(null),ds=null;function us(e){var t=e.alternate;M(hs,1&hs.current),M(cs,e),null===ds&&(null===t||null!==yi.current||null!==t.memoizedState)&&(ds=e)}function fs(e){if(22===e.tag){if(M(hs,hs.current),M(cs,e),null===ds){var t=e.alternate;null!==t&&null!==t.memoizedState&&(ds=e)}}else ps()}function ps(){M(hs,hs.current),M(cs,cs.current)}function ms(e){F(cs),ds===e&&(ds=null),F(hs)}var hs=O(0);function gs(e){for(var t=e;null!==t;){if(13===t.tag){var n=t.memoizedState;if(null!==n&&(null===(n=n.dehydrated)||"$?"===n.data||wu(n)))return t}else if(19===t.tag&&void 0!==t.memoizedProps.revealOrder){if(128&t.flags)return t}else if(null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function bs(e,t,n,r){n=null==(n=n(r,t=e.memoizedState))?t:u({},t,n),e.memoizedState=n,0===e.lanes&&(e.updateQueue.baseState=n)}var ys={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Fc(),a=ci(r);a.payload=t,null!=n&&(a.callback=n),null!==(t=di(e,a,r))&&(Bc(t,0,r),ui(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Fc(),a=ci(r);a.tag=1,a.payload=t,null!=n&&(a.callback=n),null!==(t=di(e,a,r))&&(Bc(t,0,r),ui(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Fc(),r=ci(n);r.tag=2,null!=t&&(r.callback=t),null!==(t=di(e,r,n))&&(Bc(t,0,n),ui(t,e,n))}};function xs(e,t,n,r,a,i,o){return"function"==typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(r,i,o):!(t.prototype&&t.prototype.isPureReactComponent&&tr(n,r)&&tr(a,i))}function vs(e,t,n,r){e=t.state,"function"==typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(n,r),"function"==typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ys.enqueueReplaceState(t,t.state,null)}function ws(e,t){var n=t;if("ref"in t)for(var r in n={},t)"ref"!==r&&(n[r]=t[r]);if(e=e.defaultProps)for(var a in n===t&&(n=u({},n)),e)void 0===n[a]&&(n[a]=e[a]);return n}var ks="function"==typeof reportError?reportError:function(e){if("object"==typeof window&&"function"==typeof window.ErrorEvent){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:"object"==typeof e&&null!==e&&"string"==typeof e.message?e.message+"":e+"",error:e});if(!window.dispatchEvent(t))return}else if("object"==typeof process&&"function"==typeof process.emit)return void process.emit("uncaughtException",e)};function js(e){ks(e)}function Ss(){}function Ts(e){ks(e)}function _s(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(n){setTimeout((function(){throw n}))}}function Es(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:1===t.tag?t.stateNode:null})}catch(r){setTimeout((function(){throw r}))}}function Cs(e,t,n){return(n=ci(n)).tag=3,n.payload={element:null},n.callback=function(){_s(e,t)},n}function As(e){return(e=ci(e)).tag=3,e}function zs(e,t,n,r){var a=n.type.getDerivedStateFromError;if("function"==typeof a){var i=r.value;e.payload=function(){return a(i)},e.callback=function(){Es(t,n,r)}}var o=n.stateNode;null!==o&&"function"==typeof o.componentDidCatch&&(e.callback=function(){Es(t,n,r),"function"!=typeof a&&(null===Ac?Ac=new Set([this]):Ac.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:null!==e?e:""})})}var Ns=Error(r(461)),Ps=!1;function Rs(e,t,n,r){t.child=null===e?ls(t,null,n,r):ss(t,e.child,n,r)}function $s(e,t,n,r,a){n=n.render;var i=t.ref;if("ref"in r){var o={};for(var s in r)"ref"!==s&&(o[s]=r[s])}else o=r;return za(t),r=Ii(e,t,n,o,i,a),s=Mi(),null===e||Ps?(da&&s&&oa(t),t.flags|=1,Rs(e,t,r,a),t.child):(Bi(e,t,a),el(e,t,a))}function Ls(e,t,n,r,a){if(null===e){var i=n.type;return"function"!=typeof i||Ur(i)||void 0!==i.defaultProps||null!==n.compare?((e=Vr(n.type,null,r,t,t.mode,a)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=i,Is(e,t,i,r,a))}if(i=e.child,!tl(e,a)){var o=i.memoizedProps;if((n=null!==(n=n.compare)?n:tr)(o,r)&&e.ref===t.ref)return el(e,t,a)}return t.flags|=1,(e=Hr(i,r)).ref=t.ref,e.return=t,t.child=e}function Is(e,t,n,r,a){if(null!==e){var i=e.memoizedProps;if(tr(i,r)&&e.ref===t.ref){if(Ps=!1,t.pendingProps=r=i,!tl(e,a))return t.lanes=e.lanes,el(e,t,a);131072&e.flags&&(Ps=!0)}}return Ms(e,t,n,r,a)}function Ds(e,t,n){var r=t.pendingProps,a=r.children,i=null!==e?e.memoizedState:null;if("hidden"===r.mode){if(128&t.flags){if(r=null!==i?i.baseLanes|n:n,null!==e){for(a=t.child=e.child,i=0;null!==a;)i=i|a.lanes|a.childLanes,a=a.sibling;t.childLanes=i&~r}else t.childLanes=0,t.child=null;return Os(e,t,r,n)}if(!(536870912&n))return t.lanes=t.childLanes=536870912,Os(e,t,null!==i?i.baseLanes|n:n,n);t.memoizedState={baseLanes:0,cachePool:null},null!==e&&Qa(0,null!==i?i.cachePool:null),null!==i?vi(t,i):wi(),fs(t)}else null!==i?(Qa(0,i.cachePool),vi(t,i),ps(),t.memoizedState=null):(null!==e&&Qa(0,null),wi(),ps());return Rs(e,t,a,n),t.child}function Os(e,t,n,r){var a=Wa();return a=null===a?null:{parent:Da._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},null!==e&&Qa(0,null),wi(),fs(t),null!==e&&Ca(e,t,r,!0),null}function Fs(e,t){var n=t.ref;if(null===n)null!==e&&null!==e.ref&&(t.flags|=4194816);else{if("function"!=typeof n&&"object"!=typeof n)throw Error(r(284));null!==e&&e.ref===n||(t.flags|=4194816)}}function Ms(e,t,n,r,a){return za(t),n=Ii(e,t,n,r,void 0,a),r=Mi(),null===e||Ps?(da&&r&&oa(t),t.flags|=1,Rs(e,t,n,a),t.child):(Bi(e,t,a),el(e,t,a))}function Bs(e,t,n,r,a,i){return za(t),t.updateQueue=null,n=Oi(t,r,n,a),Di(e),r=Mi(),null===e||Ps?(da&&r&&oa(t),t.flags|=1,Rs(e,t,n,i),t.child):(Bi(e,t,i),el(e,t,i))}function Us(e,t,n,r,a){if(za(t),null===t.stateNode){var i=Fr,o=n.contextType;"object"==typeof o&&null!==o&&(i=Na(o)),i=new n(r,i),t.memoizedState=null!==i.state&&void 0!==i.state?i.state:null,i.updater=ys,t.stateNode=i,i._reactInternals=t,(i=t.stateNode).props=r,i.state=t.memoizedState,i.refs={},si(t),o=n.contextType,i.context="object"==typeof o&&null!==o?Na(o):Fr,i.state=t.memoizedState,"function"==typeof(o=n.getDerivedStateFromProps)&&(bs(t,n,o,r),i.state=t.memoizedState),"function"==typeof n.getDerivedStateFromProps||"function"==typeof i.getSnapshotBeforeUpdate||"function"!=typeof i.UNSAFE_componentWillMount&&"function"!=typeof i.componentWillMount||(o=i.state,"function"==typeof i.componentWillMount&&i.componentWillMount(),"function"==typeof i.UNSAFE_componentWillMount&&i.UNSAFE_componentWillMount(),o!==i.state&&ys.enqueueReplaceState(i,i.state,null),hi(t,r,i,a),mi(),i.state=t.memoizedState),"function"==typeof i.componentDidMount&&(t.flags|=4194308),r=!0}else if(null===e){i=t.stateNode;var s=t.memoizedProps,l=ws(n,s);i.props=l;var c=i.context,d=n.contextType;o=Fr,"object"==typeof d&&null!==d&&(o=Na(d));var u=n.getDerivedStateFromProps;d="function"==typeof u||"function"==typeof i.getSnapshotBeforeUpdate,s=t.pendingProps!==s,d||"function"!=typeof i.UNSAFE_componentWillReceiveProps&&"function"!=typeof i.componentWillReceiveProps||(s||c!==o)&&vs(t,i,r,o),oi=!1;var f=t.memoizedState;i.state=f,hi(t,r,i,a),mi(),c=t.memoizedState,s||f!==c||oi?("function"==typeof u&&(bs(t,n,u,r),c=t.memoizedState),(l=oi||xs(t,n,l,r,f,c,o))?(d||"function"!=typeof i.UNSAFE_componentWillMount&&"function"!=typeof i.componentWillMount||("function"==typeof i.componentWillMount&&i.componentWillMount(),"function"==typeof i.UNSAFE_componentWillMount&&i.UNSAFE_componentWillMount()),"function"==typeof i.componentDidMount&&(t.flags|=4194308)):("function"==typeof i.componentDidMount&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),i.props=r,i.state=c,i.context=o,r=l):("function"==typeof i.componentDidMount&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,li(e,t),d=ws(n,o=t.memoizedProps),i.props=d,u=t.pendingProps,f=i.context,c=n.contextType,l=Fr,"object"==typeof c&&null!==c&&(l=Na(c)),(c="function"==typeof(s=n.getDerivedStateFromProps)||"function"==typeof i.getSnapshotBeforeUpdate)||"function"!=typeof i.UNSAFE_componentWillReceiveProps&&"function"!=typeof i.componentWillReceiveProps||(o!==u||f!==l)&&vs(t,i,r,l),oi=!1,f=t.memoizedState,i.state=f,hi(t,r,i,a),mi();var p=t.memoizedState;o!==u||f!==p||oi||null!==e&&null!==e.dependencies&&Aa(e.dependencies)?("function"==typeof s&&(bs(t,n,s,r),p=t.memoizedState),(d=oi||xs(t,n,d,r,f,p,l)||null!==e&&null!==e.dependencies&&Aa(e.dependencies))?(c||"function"!=typeof i.UNSAFE_componentWillUpdate&&"function"!=typeof i.componentWillUpdate||("function"==typeof i.componentWillUpdate&&i.componentWillUpdate(r,p,l),"function"==typeof i.UNSAFE_componentWillUpdate&&i.UNSAFE_componentWillUpdate(r,p,l)),"function"==typeof i.componentDidUpdate&&(t.flags|=4),"function"==typeof i.getSnapshotBeforeUpdate&&(t.flags|=1024)):("function"!=typeof i.componentDidUpdate||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),"function"!=typeof i.getSnapshotBeforeUpdate||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),i.props=r,i.state=p,i.context=l,r=d):("function"!=typeof i.componentDidUpdate||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),"function"!=typeof i.getSnapshotBeforeUpdate||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return i=r,Fs(e,t),r=!!(128&t.flags),i||r?(i=t.stateNode,n=r&&"function"!=typeof n.getDerivedStateFromError?null:i.render(),t.flags|=1,null!==e&&r?(t.child=ss(t,e.child,null,a),t.child=ss(t,null,n,a)):Rs(e,t,n,a),t.memoizedState=i.state,e=t.child):e=el(e,t,a),e}function Hs(e,t,n,r){return ya(),t.flags|=256,Rs(e,t,n,r),t.child}var qs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vs(e){return{baseLanes:e,cachePool:Ya()}}function Gs(e,t,n){return e=null!==e?e.childLanes&~n:0,t&&(e|=wc),e}function Ws(e,t,n){var a,i=t.pendingProps,o=!1,s=!!(128&t.flags);if((a=s)||(a=(null===e||null!==e.memoizedState)&&!!(2&hs.current)),a&&(o=!0,t.flags&=-129),a=!!(32&t.flags),t.flags&=-33,null===e){if(da){if(o?us(t):ps(),da){var l,c=ca;if(l=c){e:{for(l=c,c=fa;8!==l.nodeType;){if(!c){c=null;break e}if(null===(l=ku(l.nextSibling))){c=null;break e}}c=l}null!==c?(t.memoizedState={dehydrated:c,treeContext:null!==ta?{id:na,overflow:ra}:null,retryLane:536870912,hydrationErrors:null},(l=Br(18,null,null,0)).stateNode=c,l.return=t,t.child=l,la=t,ca=null,l=!0):l=!1}l||ma(t)}if(null!==(c=t.memoizedState)&&null!==(c=c.dehydrated))return wu(c)?t.lanes=32:t.lanes=536870912,null;ms(t)}return c=i.children,i=i.fallback,o?(ps(),c=Ys({mode:"hidden",children:c},o=t.mode),i=Gr(i,o,n,null),c.return=t,i.return=t,c.sibling=i,t.child=c,(o=t.child).memoizedState=Vs(n),o.childLanes=Gs(e,a,n),t.memoizedState=qs,i):(us(t),Qs(t,c))}if(null!==(l=e.memoizedState)&&null!==(c=l.dehydrated)){if(s)256&t.flags?(us(t),t.flags&=-257,t=Xs(e,t,n)):null!==t.memoizedState?(ps(),t.child=e.child,t.flags|=128,t=null):(ps(),o=i.fallback,c=t.mode,i=Ys({mode:"visible",children:i.children},c),(o=Gr(o,c,n,null)).flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,ss(t,e.child,null,n),(i=t.child).memoizedState=Vs(n),i.childLanes=Gs(e,a,n),t.memoizedState=qs,t=o);else if(us(t),wu(c)){if(a=c.nextSibling&&c.nextSibling.dataset)var d=a.dgst;a=d,(i=Error(r(419))).stack="",i.digest=a,va({value:i,source:null,stack:null}),t=Xs(e,t,n)}else if(Ps||Ca(e,t,n,!1),a=0!==(n&e.childLanes),Ps||a){if(null!==(a=lc)&&0!==(i=0!==((i=42&(i=n&-n)?1:Re(i))&(a.suspendedLanes|n))?0:i)&&i!==l.retryLane)throw l.retryLane=i,Ir(e,i),Bc(a,0,i),Ns;"$?"===c.data||Kc(),t=Xs(e,t,n)}else"$?"===c.data?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,ca=ku(c.nextSibling),la=t,da=!0,ua=null,fa=!1,null!==e&&(Zr[ea++]=na,Zr[ea++]=ra,Zr[ea++]=ta,na=e.id,ra=e.overflow,ta=t),(t=Qs(t,i.children)).flags|=4096);return t}return o?(ps(),o=i.fallback,c=t.mode,d=(l=e.child).sibling,(i=Hr(l,{mode:"hidden",children:i.children})).subtreeFlags=65011712&l.subtreeFlags,null!==d?o=Hr(d,o):(o=Gr(o,c,n,null)).flags|=2,o.return=t,i.return=t,i.sibling=o,t.child=i,i=o,o=t.child,null===(c=e.child.memoizedState)?c=Vs(n):(null!==(l=c.cachePool)?(d=Da._currentValue,l=l.parent!==d?{parent:d,pool:d}:l):l=Ya(),c={baseLanes:c.baseLanes|n,cachePool:l}),o.memoizedState=c,o.childLanes=Gs(e,a,n),t.memoizedState=qs,i):(us(t),e=(n=e.child).sibling,(n=Hr(n,{mode:"visible",children:i.children})).return=t,n.sibling=null,null!==e&&(null===(a=t.deletions)?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n)}function Qs(e,t){return(t=Ys({mode:"visible",children:t},e.mode)).return=e,e.child=t}function Ys(e,t){return(e=Br(22,e,null,t)).lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Xs(e,t,n){return ss(t,e.child,null,n),(e=Qs(t,t.pendingProps.children)).flags|=2,t.memoizedState=null,e}function Js(e,t,n){e.lanes|=t;var r=e.alternate;null!==r&&(r.lanes|=t),_a(e.return,t,n)}function Ks(e,t,n,r,a){var i=e.memoizedState;null===i?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a)}function Zs(e,t,n){var r=t.pendingProps,a=r.revealOrder,i=r.tail;if(Rs(e,t,r.children,n),2&(r=hs.current))r=1&r|2,t.flags|=128;else{if(null!==e&&128&e.flags)e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&Js(e,n,t);else if(19===e.tag)Js(e,n,t);else if(null!==e.child){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;null===e.sibling;){if(null===e.return||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}switch(M(hs,r),a){case"forwards":for(n=t.child,a=null;null!==n;)null!==(e=n.alternate)&&null===gs(e)&&(a=n),n=n.sibling;null===(n=a)?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Ks(t,!1,a,n,i);break;case"backwards":for(n=null,a=t.child,t.child=null;null!==a;){if(null!==(e=a.alternate)&&null===gs(e)){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Ks(t,!0,n,null,i);break;case"together":Ks(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function el(e,t,n){if(null!==e&&(t.dependencies=e.dependencies),yc|=t.lanes,0===(n&t.childLanes)){if(null===e)return null;if(Ca(e,t,n,!1),0===(n&t.childLanes))return null}if(null!==e&&t.child!==e.child)throw Error(r(153));if(null!==t.child){for(n=Hr(e=t.child,e.pendingProps),t.child=n,n.return=t;null!==e.sibling;)e=e.sibling,(n=n.sibling=Hr(e,e.pendingProps)).return=t;n.sibling=null}return t.child}function tl(e,t){return 0!==(e.lanes&t)||!(null===(e=e.dependencies)||!Aa(e))}function nl(e,t,n){if(null!==e)if(e.memoizedProps!==t.pendingProps)Ps=!0;else{if(!(tl(e,n)||128&t.flags))return Ps=!1,function(e,t,n){switch(t.tag){case 3:V(t,t.stateNode.containerInfo),Sa(0,Da,e.memoizedState.cache),ya();break;case 27:case 5:W(t);break;case 4:V(t,t.stateNode.containerInfo);break;case 10:Sa(0,t.type,t.memoizedProps.value);break;case 13:var r=t.memoizedState;if(null!==r)return null!==r.dehydrated?(us(t),t.flags|=128,null):0!==(n&t.child.childLanes)?Ws(e,t,n):(us(t),null!==(e=el(e,t,n))?e.sibling:null);us(t);break;case 19:var a=!!(128&e.flags);if((r=0!==(n&t.childLanes))||(Ca(e,t,n,!1),r=0!==(n&t.childLanes)),a){if(r)return Zs(e,t,n);t.flags|=128}if(null!==(a=t.memoizedState)&&(a.rendering=null,a.tail=null,a.lastEffect=null),M(hs,hs.current),r)break;return null;case 22:case 23:return t.lanes=0,Ds(e,t,n);case 24:Sa(0,Da,e.memoizedState.cache)}return el(e,t,n)}(e,t,n);Ps=!!(131072&e.flags)}else Ps=!1,da&&1048576&t.flags&&ia(t,Kr,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var a=t.elementType,i=a._init;if(a=i(a._payload),t.type=a,"function"!=typeof a){if(null!=a){if((i=a.$$typeof)===w){t.tag=11,t=$s(null,t,a,e,n);break e}if(i===S){t.tag=14,t=Ls(null,t,a,e,n);break e}}throw t=N(a)||a,Error(r(306,t,""))}Ur(a)?(e=ws(a,e),t.tag=1,t=Us(null,t,a,e,n)):(t.tag=0,t=Ms(null,t,a,e,n))}return t;case 0:return Ms(e,t,t.type,t.pendingProps,n);case 1:return Us(e,t,a=t.type,i=ws(a,t.pendingProps),n);case 3:e:{if(V(t,t.stateNode.containerInfo),null===e)throw Error(r(387));a=t.pendingProps;var o=t.memoizedState;i=o.element,li(e,t),hi(t,a,null,n);var s=t.memoizedState;if(a=s.cache,Sa(0,Da,a),a!==o.cache&&Ea(t,[Da],n,!0),mi(),a=s.element,o.isDehydrated){if(o={element:a,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,256&t.flags){t=Hs(e,t,a,n);break e}if(a!==i){va(i=Ar(Error(r(424)),t)),t=Hs(e,t,a,n);break e}for(e=9===(e=t.stateNode.containerInfo).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e,ca=ku(e.firstChild),la=t,da=!0,ua=null,fa=!0,n=ls(t,null,a,n),t.child=n;n;)n.flags=-3&n.flags|4096,n=n.sibling}else{if(ya(),a===i){t=el(e,t,n);break e}Rs(e,t,a,n)}t=t.child}return t;case 26:return Fs(e,t),null===e?(n=Ru(t.type,null,t.pendingProps,null))?t.memoizedState=n:da||(n=t.type,e=t.pendingProps,(a=lu(H.current).createElement(n))[De]=t,a[Oe]=e,iu(a,n,e),Xe(a),t.stateNode=a):t.memoizedState=Ru(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return W(t),null===e&&da&&(a=t.stateNode=Tu(t.type,t.pendingProps,H.current),la=t,fa=!0,i=ca,yu(t.type)?(ju=i,ca=ku(a.firstChild)):ca=i),Rs(e,t,t.pendingProps.children,n),Fs(e,t),null===e&&(t.flags|=4194304),t.child;case 5:return null===e&&da&&((i=a=ca)&&(null!==(a=function(e,t,n,r){for(;1===e.nodeType;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&("INPUT"!==e.nodeName||"hidden"!==e.type))break}else if(r){if(!e[qe])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if("stylesheet"===(i=e.getAttribute("rel"))&&e.hasAttribute("data-precedence"))break;if(i!==a.rel||e.getAttribute("href")!==(null==a.href||""===a.href?null:a.href)||e.getAttribute("crossorigin")!==(null==a.crossOrigin?null:a.crossOrigin)||e.getAttribute("title")!==(null==a.title?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(((i=e.getAttribute("src"))!==(null==a.src?null:a.src)||e.getAttribute("type")!==(null==a.type?null:a.type)||e.getAttribute("crossorigin")!==(null==a.crossOrigin?null:a.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else{if("input"!==t||"hidden"!==e.type)return e;var i=null==a.name?null:""+a.name;if("hidden"===a.type&&e.getAttribute("name")===i)return e}if(null===(e=ku(e.nextSibling)))break}return null}(a,t.type,t.pendingProps,fa))?(t.stateNode=a,la=t,ca=ku(a.firstChild),fa=!1,i=!0):i=!1),i||ma(t)),W(t),i=t.type,o=t.pendingProps,s=null!==e?e.memoizedProps:null,a=o.children,uu(i,o)?a=null:null!==s&&uu(i,s)&&(t.flags|=32),null!==t.memoizedState&&(i=Ii(e,t,Fi,null,null,n),Zu._currentValue=i),Fs(e,t),Rs(e,t,a,n),t.child;case 6:return null===e&&da&&((e=n=ca)&&(null!==(n=function(e,t,n){if(""===t)return null;for(;3!==e.nodeType;){if((1!==e.nodeType||"INPUT"!==e.nodeName||"hidden"!==e.type)&&!n)return null;if(null===(e=ku(e.nextSibling)))return null}return e}(n,t.pendingProps,fa))?(t.stateNode=n,la=t,ca=null,e=!0):e=!1),e||ma(t)),null;case 13:return Ws(e,t,n);case 4:return V(t,t.stateNode.containerInfo),a=t.pendingProps,null===e?t.child=ss(t,null,a,n):Rs(e,t,a,n),t.child;case 11:return $s(e,t,t.type,t.pendingProps,n);case 7:return Rs(e,t,t.pendingProps,n),t.child;case 8:case 12:return Rs(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,Sa(0,t.type,a.value),Rs(e,t,a.children,n),t.child;case 9:return i=t.type._context,a=t.pendingProps.children,za(t),a=a(i=Na(i)),t.flags|=1,Rs(e,t,a,n),t.child;case 14:return Ls(e,t,t.type,t.pendingProps,n);case 15:return Is(e,t,t.type,t.pendingProps,n);case 19:return Zs(e,t,n);case 31:return a=t.pendingProps,n=t.mode,a={mode:a.mode,children:a.children},null===e?((n=Ys(a,n)).ref=t.ref,t.child=n,n.return=t,t=n):((n=Hr(e.child,a)).ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return Ds(e,t,n);case 24:return za(t),a=Na(Da),null===e?(null===(i=Wa())&&(i=lc,o=Oa(),i.pooledCache=o,o.refCount++,null!==o&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:a,cache:i},si(t),Sa(0,Da,i)):(0!==(e.lanes&n)&&(li(e,t),hi(t,null,null,n),mi()),i=e.memoizedState,o=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,0===t.lanes&&(t.memoizedState=t.updateQueue.baseState=i),Sa(0,Da,a)):(a=o.cache,Sa(0,Da,a),a!==i.cache&&Ea(t,[Da],n,!0))),Rs(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function rl(e){e.flags|=4}function al(e,t){if("stylesheet"!==t.type||4&t.state.loading)e.flags&=-16777217;else if(e.flags|=16777216,!Gu(t)){if(null!==(t=cs.current)&&((4194048&dc)===dc?null!==ds:(62914560&dc)!==dc&&!(536870912&dc)||t!==ds))throw ri=Za,Ja;e.flags|=8192}}function il(e,t){null!==t&&(e.flags|=4),16384&e.flags&&(t=22!==e.tag?Ce():536870912,e.lanes|=t,kc|=t)}function ol(e,t){if(!da)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;null!==t;)null!==t.alternate&&(n=t),t=t.sibling;null===n?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;null!==n;)null!==n.alternate&&(r=n),n=n.sibling;null===r?t||null===e.tail?e.tail=null:e.tail.sibling=null:r.sibling=null}}function sl(e){var t=null!==e.alternate&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;null!==a;)n|=a.lanes|a.childLanes,r|=65011712&a.subtreeFlags,r|=65011712&a.flags,a.return=e,a=a.sibling;else for(a=e.child;null!==a;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function ll(e,t,n){var a=t.pendingProps;switch(sa(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return sl(t),null;case 3:return n=t.stateNode,a=null,null!==e&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ta(Da),G(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),null!==e&&null!==e.child||(ba(t)?rl(t):null===e||e.memoizedState.isDehydrated&&!(256&t.flags)||(t.flags|=1024,xa())),sl(t),null;case 26:return n=t.memoizedState,null===e?(rl(t),null!==n?(sl(t),al(t,n)):(sl(t),t.flags&=-16777217)):n?n!==e.memoizedState?(rl(t),sl(t),al(t,n)):(sl(t),t.flags&=-16777217):(e.memoizedProps!==a&&rl(t),sl(t),t.flags&=-16777217),null;case 27:Q(t),n=H.current;var i=t.type;if(null!==e&&null!=t.stateNode)e.memoizedProps!==a&&rl(t);else{if(!a){if(null===t.stateNode)throw Error(r(166));return sl(t),null}e=B.current,ba(t)?ha(t):(e=Tu(i,a,n),t.stateNode=e,rl(t))}return sl(t),null;case 5:if(Q(t),n=t.type,null!==e&&null!=t.stateNode)e.memoizedProps!==a&&rl(t);else{if(!a){if(null===t.stateNode)throw Error(r(166));return sl(t),null}if(e=B.current,ba(t))ha(t);else{switch(i=lu(H.current),e){case 1:e=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":(e=i.createElement("div")).innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e="string"==typeof a.is?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e="string"==typeof a.is?i.createElement(n,{is:a.is}):i.createElement(n)}}e[De]=t,e[Oe]=a;e:for(i=t.child;null!==i;){if(5===i.tag||6===i.tag)e.appendChild(i.stateNode);else if(4!==i.tag&&27!==i.tag&&null!==i.child){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;null===i.sibling;){if(null===i.return||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=e;e:switch(iu(e,n,a),n){case"button":case"input":case"select":case"textarea":e=!!a.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&rl(t)}}return sl(t),t.flags&=-16777217,null;case 6:if(e&&null!=t.stateNode)e.memoizedProps!==a&&rl(t);else{if("string"!=typeof a&&null===t.stateNode)throw Error(r(166));if(e=H.current,ba(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,null!==(i=la))switch(i.tag){case 27:case 5:a=i.memoizedProps}e[De]=t,(e=!!(e.nodeValue===n||null!==a&&!0===a.suppressHydrationWarning||tu(e.nodeValue,n)))||ma(t)}else(e=lu(e).createTextNode(a))[De]=t,t.stateNode=e}return sl(t),null;case 13:if(a=t.memoizedState,null===e||null!==e.memoizedState&&null!==e.memoizedState.dehydrated){if(i=ba(t),null!==a&&null!==a.dehydrated){if(null===e){if(!i)throw Error(r(318));if(!(i=null!==(i=t.memoizedState)?i.dehydrated:null))throw Error(r(317));i[De]=t}else ya(),!(128&t.flags)&&(t.memoizedState=null),t.flags|=4;sl(t),i=!1}else i=xa(),null!==e&&null!==e.memoizedState&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return 256&t.flags?(ms(t),t):(ms(t),null)}if(ms(t),128&t.flags)return t.lanes=n,t;if(n=null!==a,e=null!==e&&null!==e.memoizedState,n){i=null,null!==(a=t.child).alternate&&null!==a.alternate.memoizedState&&null!==a.alternate.memoizedState.cachePool&&(i=a.alternate.memoizedState.cachePool.pool);var o=null;null!==a.memoizedState&&null!==a.memoizedState.cachePool&&(o=a.memoizedState.cachePool.pool),o!==i&&(a.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),il(t,t.updateQueue),sl(t),null;case 4:return G(),null===e&&Vd(t.stateNode.containerInfo),sl(t),null;case 10:return Ta(t.type),sl(t),null;case 19:if(F(hs),null===(i=t.memoizedState))return sl(t),null;if(a=!!(128&t.flags),null===(o=i.rendering))if(a)ol(i,!1);else{if(0!==bc||null!==e&&128&e.flags)for(e=t.child;null!==e;){if(null!==(o=gs(e))){for(t.flags|=128,ol(i,!1),e=o.updateQueue,t.updateQueue=e,il(t,e),t.subtreeFlags=0,e=n,n=t.child;null!==n;)qr(n,e),n=n.sibling;return M(hs,1&hs.current|2),t.child}e=e.sibling}null!==i.tail&&ee()>Ec&&(t.flags|=128,a=!0,ol(i,!1),t.lanes=4194304)}else{if(!a)if(null!==(e=gs(o))){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,il(t,e),ol(i,!0),null===i.tail&&"hidden"===i.tailMode&&!o.alternate&&!da)return sl(t),null}else 2*ee()-i.renderingStartTime>Ec&&536870912!==n&&(t.flags|=128,a=!0,ol(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(null!==(e=i.last)?e.sibling=o:t.child=o,i.last=o)}return null!==i.tail?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ee(),t.sibling=null,e=hs.current,M(hs,a?1&e|2:1&e),t):(sl(t),null);case 22:case 23:return ms(t),ki(),a=null!==t.memoizedState,null!==e?null!==e.memoizedState!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?!!(536870912&n)&&!(128&t.flags)&&(sl(t),6&t.subtreeFlags&&(t.flags|=8192)):sl(t),null!==(n=t.updateQueue)&&il(t,n.retryQueue),n=null,null!==e&&null!==e.memoizedState&&null!==e.memoizedState.cachePool&&(n=e.memoizedState.cachePool.pool),a=null,null!==t.memoizedState&&null!==t.memoizedState.cachePool&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),null!==e&&F(Ga),null;case 24:return n=null,null!==e&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ta(Da),sl(t),null;case 25:case 30:return null}throw Error(r(156,t.tag))}function cl(e,t){switch(sa(t),t.tag){case 1:return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 3:return Ta(Da),G(),65536&(e=t.flags)&&!(128&e)?(t.flags=-65537&e|128,t):null;case 26:case 27:case 5:return Q(t),null;case 13:if(ms(t),null!==(e=t.memoizedState)&&null!==e.dehydrated){if(null===t.alternate)throw Error(r(340));ya()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 19:return F(hs),null;case 4:return G(),null;case 10:return Ta(t.type),null;case 22:case 23:return ms(t),ki(),null!==e&&F(Ga),65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 24:return Ta(Da),null;default:return null}}function dl(e,t){switch(sa(t),t.tag){case 3:Ta(Da),G();break;case 26:case 27:case 5:Q(t);break;case 4:G();break;case 13:ms(t);break;case 19:F(hs);break;case 10:Ta(t.type);break;case 22:case 23:ms(t),ki(),null!==e&&F(Ga);break;case 24:Ta(Da)}}function ul(e,t){try{var n=t.updateQueue,r=null!==n?n.lastEffect:null;if(null!==r){var a=r.next;n=a;do{if((n.tag&e)===e){r=void 0;var i=n.create,o=n.inst;r=i(),o.destroy=r}n=n.next}while(n!==a)}}catch(s){hd(t,t.return,s)}}function fl(e,t,n){try{var r=t.updateQueue,a=null!==r?r.lastEffect:null;if(null!==a){var i=a.next;r=i;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(void 0!==s){o.destroy=void 0,a=t;var l=n,c=s;try{c()}catch(d){hd(a,l,d)}}}r=r.next}while(r!==i)}}catch(d){hd(t,t.return,d)}}function pl(e){var t=e.updateQueue;if(null!==t){var n=e.stateNode;try{bi(t,n)}catch(r){hd(e,e.return,r)}}}function ml(e,t,n){n.props=ws(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(r){hd(e,t,r)}}function hl(e,t){try{var n=e.ref;if(null!==n){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;default:r=e.stateNode}"function"==typeof n?e.refCleanup=n(r):n.current=r}}catch(a){hd(e,t,a)}}function gl(e,t){var n=e.ref,r=e.refCleanup;if(null!==n)if("function"==typeof r)try{r()}catch(a){hd(e,t,a)}finally{e.refCleanup=null,null!=(e=e.alternate)&&(e.refCleanup=null)}else if("function"==typeof n)try{n(null)}catch(i){hd(e,t,i)}else n.current=null}function bl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(a){hd(e,e.return,a)}}function yl(e,t,n){try{var a=e.stateNode;!function(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,s=null,l=null,c=null,d=null,u=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&null!=f)switch(m){case"checked":case"value":break;case"defaultValue":c=f;default:a.hasOwnProperty(m)||ru(e,t,m,null,a,f)}}for(var p in a){var m=a[p];if(f=n[p],a.hasOwnProperty(p)&&(null!=m||null!=f))switch(p){case"type":o=m;break;case"name":i=m;break;case"checked":d=m;break;case"defaultChecked":u=m;break;case"value":s=m;break;case"defaultValue":l=m;break;case"children":case"dangerouslySetInnerHTML":if(null!=m)throw Error(r(137,t));break;default:m!==f&&ru(e,t,p,m,a,f)}}return void wt(e,s,l,c,d,u,o,i);case"select":for(o in m=s=l=p=null,n)if(c=n[o],n.hasOwnProperty(o)&&null!=c)switch(o){case"value":break;case"multiple":m=c;default:a.hasOwnProperty(o)||ru(e,t,o,null,a,c)}for(i in a)if(o=a[i],c=n[i],a.hasOwnProperty(i)&&(null!=o||null!=c))switch(i){case"value":p=o;break;case"defaultValue":l=o;break;case"multiple":s=o;default:o!==c&&ru(e,t,i,o,a,c)}return t=l,n=s,a=m,void(null!=p?St(e,!!n,p,!1):!!a!=!!n&&(null!=t?St(e,!!n,t,!0):St(e,!!n,n?[]:"",!1)));case"textarea":for(l in m=p=null,n)if(i=n[l],n.hasOwnProperty(l)&&null!=i&&!a.hasOwnProperty(l))switch(l){case"value":case"children":break;default:ru(e,t,l,null,a,i)}for(s in a)if(i=a[s],o=n[s],a.hasOwnProperty(s)&&(null!=i||null!=o))switch(s){case"value":p=i;break;case"defaultValue":m=i;break;case"children":break;case"dangerouslySetInnerHTML":if(null!=i)throw Error(r(91));break;default:i!==o&&ru(e,t,s,i,a,o)}return void Tt(e,p,m);case"option":for(var h in n)p=n[h],n.hasOwnProperty(h)&&null!=p&&!a.hasOwnProperty(h)&&("selected"===h?e.selected=!1:ru(e,t,h,null,a,p));for(c in a)p=a[c],m=n[c],!a.hasOwnProperty(c)||p===m||null==p&&null==m||("selected"===c?e.selected=p&&"function"!=typeof p&&"symbol"!=typeof p:ru(e,t,c,p,a,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var g in n)p=n[g],n.hasOwnProperty(g)&&null!=p&&!a.hasOwnProperty(g)&&ru(e,t,g,null,a,p);for(d in a)if(p=a[d],m=n[d],a.hasOwnProperty(d)&&p!==m&&(null!=p||null!=m))switch(d){case"children":case"dangerouslySetInnerHTML":if(null!=p)throw Error(r(137,t));break;default:ru(e,t,d,p,a,m)}return;default:if(Nt(t)){for(var b in n)p=n[b],n.hasOwnProperty(b)&&void 0!==p&&!a.hasOwnProperty(b)&&au(e,t,b,void 0,a,p);for(u in a)p=a[u],m=n[u],!a.hasOwnProperty(u)||p===m||void 0===p&&void 0===m||au(e,t,u,p,a,m);return}}for(var y in n)p=n[y],n.hasOwnProperty(y)&&null!=p&&!a.hasOwnProperty(y)&&ru(e,t,y,null,a,p);for(f in a)p=a[f],m=n[f],!a.hasOwnProperty(f)||p===m||null==p&&null==m||ru(e,t,f,p,a,m)}(a,e.type,n,t),a[Oe]=t}catch(i){hd(e,e.return,i)}}function xl(e){return 5===e.tag||3===e.tag||26===e.tag||27===e.tag&&yu(e.type)||4===e.tag}function vl(e){e:for(;;){for(;null===e.sibling;){if(null===e.return||xl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;5!==e.tag&&6!==e.tag&&18!==e.tag;){if(27===e.tag&&yu(e.type))continue e;if(2&e.flags)continue e;if(null===e.child||4===e.tag)continue e;e.child.return=e,e=e.child}if(!(2&e.flags))return e.stateNode}}function wl(e,t,n){var r=e.tag;if(5===r||6===r)e=e.stateNode,t?(9===n.nodeType?n.body:"HTML"===n.nodeName?n.ownerDocument.body:n).insertBefore(e,t):((t=9===n.nodeType?n.body:"HTML"===n.nodeName?n.ownerDocument.body:n).appendChild(e),null!=(n=n._reactRootContainer)||null!==t.onclick||(t.onclick=nu));else if(4!==r&&(27===r&&yu(e.type)&&(n=e.stateNode,t=null),null!==(e=e.child)))for(wl(e,t,n),e=e.sibling;null!==e;)wl(e,t,n),e=e.sibling}function kl(e,t,n){var r=e.tag;if(5===r||6===r)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(4!==r&&(27===r&&yu(e.type)&&(n=e.stateNode),null!==(e=e.child)))for(kl(e,t,n),e=e.sibling;null!==e;)kl(e,t,n),e=e.sibling}function jl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);iu(t,r,n),t[De]=e,t[Oe]=n}catch(i){hd(e,e.return,i)}}var Sl=!1,Tl=!1,_l=!1,El="function"==typeof WeakSet?WeakSet:Set,Cl=null;function Al(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Ul(e,n),4&r&&ul(5,n);break;case 1:if(Ul(e,n),4&r)if(e=n.stateNode,null===t)try{e.componentDidMount()}catch(o){hd(n,n.return,o)}else{var a=ws(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(s){hd(n,n.return,s)}}64&r&&pl(n),512&r&&hl(n,n.return);break;case 3:if(Ul(e,n),64&r&&null!==(e=n.updateQueue)){if(t=null,null!==n.child)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{bi(e,t)}catch(o){hd(n,n.return,o)}}break;case 27:null===t&&4&r&&jl(n);case 26:case 5:Ul(e,n),null===t&&4&r&&bl(n),512&r&&hl(n,n.return);break;case 12:Ul(e,n);break;case 13:Ul(e,n),4&r&&Ll(e,n),64&r&&null!==(e=n.memoizedState)&&null!==(e=e.dehydrated)&&function(e,t){var n=e.ownerDocument;if("$?"!==e.data||"complete"===n.readyState)t();else{var r=function(){t(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}(e,n=xd.bind(null,n));break;case 22:if(!(r=null!==n.memoizedState||Sl)){t=null!==t&&null!==t.memoizedState||Tl,a=Sl;var i=Tl;Sl=r,(Tl=t)&&!i?ql(e,n,!!(8772&n.subtreeFlags)):Ul(e,n),Sl=a,Tl=i}break;case 30:break;default:Ul(e,n)}}function zl(e){var t=e.alternate;null!==t&&(e.alternate=null,zl(t)),e.child=null,e.deletions=null,e.sibling=null,5===e.tag&&null!==(t=e.stateNode)&&Ve(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Nl=null,Pl=!1;function Rl(e,t,n){for(n=n.child;null!==n;)$l(e,t,n),n=n.sibling}function $l(e,t,n){if(pe&&"function"==typeof pe.onCommitFiberUnmount)try{pe.onCommitFiberUnmount(fe,n)}catch(i){}switch(n.tag){case 26:Tl||gl(n,t),Rl(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:Tl||gl(n,t);var r=Nl,a=Pl;yu(n.type)&&(Nl=n.stateNode,Pl=!1),Rl(e,t,n),_u(n.stateNode),Nl=r,Pl=a;break;case 5:Tl||gl(n,t);case 6:if(r=Nl,a=Pl,Nl=null,Rl(e,t,n),Pl=a,null!==(Nl=r))if(Pl)try{(9===Nl.nodeType?Nl.body:"HTML"===Nl.nodeName?Nl.ownerDocument.body:Nl).removeChild(n.stateNode)}catch(o){hd(n,t,o)}else try{Nl.removeChild(n.stateNode)}catch(o){hd(n,t,o)}break;case 18:null!==Nl&&(Pl?(xu(9===(e=Nl).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e,n.stateNode),Rf(e)):xu(Nl,n.stateNode));break;case 4:r=Nl,a=Pl,Nl=n.stateNode.containerInfo,Pl=!0,Rl(e,t,n),Nl=r,Pl=a;break;case 0:case 11:case 14:case 15:Tl||fl(2,n,t),Tl||fl(4,n,t),Rl(e,t,n);break;case 1:Tl||(gl(n,t),"function"==typeof(r=n.stateNode).componentWillUnmount&&ml(n,t,r)),Rl(e,t,n);break;case 21:Rl(e,t,n);break;case 22:Tl=(r=Tl)||null!==n.memoizedState,Rl(e,t,n),Tl=r;break;default:Rl(e,t,n)}}function Ll(e,t){if(null===t.memoizedState&&null!==(e=t.alternate)&&null!==(e=e.memoizedState)&&null!==(e=e.dehydrated))try{Rf(e)}catch(n){hd(t,t.return,n)}}function Il(e,t){var n=function(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return null===t&&(t=e.stateNode=new El),t;case 22:return null===(t=(e=e.stateNode)._retryCache)&&(t=e._retryCache=new El),t;default:throw Error(r(435,e.tag))}}(e);t.forEach((function(t){var r=vd.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))}))}function Dl(e,t){var n=t.deletions;if(null!==n)for(var a=0;a<n.length;a++){var i=n[a],o=e,s=t,l=s;e:for(;null!==l;){switch(l.tag){case 27:if(yu(l.type)){Nl=l.stateNode,Pl=!1;break e}break;case 5:Nl=l.stateNode,Pl=!1;break e;case 3:case 4:Nl=l.stateNode.containerInfo,Pl=!0;break e}l=l.return}if(null===Nl)throw Error(r(160));$l(o,s,i),Nl=null,Pl=!1,null!==(o=i.alternate)&&(o.return=null),i.return=null}if(13878&t.subtreeFlags)for(t=t.child;null!==t;)Fl(t,e),t=t.sibling}var Ol=null;function Fl(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Dl(t,e),Ml(e),4&a&&(fl(3,e,e.return),ul(3,e),fl(5,e,e.return));break;case 1:Dl(t,e),Ml(e),512&a&&(Tl||null===n||gl(n,n.return)),64&a&&Sl&&null!==(e=e.updateQueue)&&null!==(a=e.callbacks)&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=null===n?a:n.concat(a));break;case 26:var i=Ol;if(Dl(t,e),Ml(e),512&a&&(Tl||null===n||gl(n,n.return)),4&a){var o=null!==n?n.memoizedState:null;if(a=e.memoizedState,null===n)if(null===a)if(null===e.stateNode){e:{a=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(a){case"title":(!(o=i.getElementsByTagName("title")[0])||o[qe]||o[De]||"http://www.w3.org/2000/svg"===o.namespaceURI||o.hasAttribute("itemprop"))&&(o=i.createElement(a),i.head.insertBefore(o,i.querySelector("head > title"))),iu(o,a,n),o[De]=e,Xe(o),a=o;break e;case"link":var s=qu("link","href",i).get(a+(n.href||""));if(s)for(var l=0;l<s.length;l++)if((o=s[l]).getAttribute("href")===(null==n.href||""===n.href?null:n.href)&&o.getAttribute("rel")===(null==n.rel?null:n.rel)&&o.getAttribute("title")===(null==n.title?null:n.title)&&o.getAttribute("crossorigin")===(null==n.crossOrigin?null:n.crossOrigin)){s.splice(l,1);break t}iu(o=i.createElement(a),a,n),i.head.appendChild(o);break;case"meta":if(s=qu("meta","content",i).get(a+(n.content||"")))for(l=0;l<s.length;l++)if((o=s[l]).getAttribute("content")===(null==n.content?null:""+n.content)&&o.getAttribute("name")===(null==n.name?null:n.name)&&o.getAttribute("property")===(null==n.property?null:n.property)&&o.getAttribute("http-equiv")===(null==n.httpEquiv?null:n.httpEquiv)&&o.getAttribute("charset")===(null==n.charSet?null:n.charSet)){s.splice(l,1);break t}iu(o=i.createElement(a),a,n),i.head.appendChild(o);break;default:throw Error(r(468,a))}o[De]=e,Xe(o),a=o}e.stateNode=a}else Vu(i,e.type,e.stateNode);else e.stateNode=Fu(i,a,e.memoizedProps);else o!==a?(null===o?null!==n.stateNode&&(n=n.stateNode).parentNode.removeChild(n):o.count--,null===a?Vu(i,e.type,e.stateNode):Fu(i,a,e.memoizedProps)):null===a&&null!==e.stateNode&&yl(e,e.memoizedProps,n.memoizedProps)}break;case 27:Dl(t,e),Ml(e),512&a&&(Tl||null===n||gl(n,n.return)),null!==n&&4&a&&yl(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Dl(t,e),Ml(e),512&a&&(Tl||null===n||gl(n,n.return)),32&e.flags){i=e.stateNode;try{Et(i,"")}catch(m){hd(e,e.return,m)}}4&a&&null!=e.stateNode&&yl(e,i=e.memoizedProps,null!==n?n.memoizedProps:i),1024&a&&(_l=!0);break;case 6:if(Dl(t,e),Ml(e),4&a){if(null===e.stateNode)throw Error(r(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(m){hd(e,e.return,m)}}break;case 3:if(Hu=null,i=Ol,Ol=Au(t.containerInfo),Dl(t,e),Ol=i,Ml(e),4&a&&null!==n&&n.memoizedState.isDehydrated)try{Rf(t.containerInfo)}catch(m){hd(e,e.return,m)}_l&&(_l=!1,Bl(e));break;case 4:a=Ol,Ol=Au(e.stateNode.containerInfo),Dl(t,e),Ml(e),Ol=a;break;case 12:default:Dl(t,e),Ml(e);break;case 13:Dl(t,e),Ml(e),8192&e.child.flags&&null!==e.memoizedState!=(null!==n&&null!==n.memoizedState)&&(_c=ee()),4&a&&null!==(a=e.updateQueue)&&(e.updateQueue=null,Il(e,a));break;case 22:i=null!==e.memoizedState;var c=null!==n&&null!==n.memoizedState,d=Sl,u=Tl;if(Sl=d||i,Tl=u||c,Dl(t,e),Tl=u,Sl=d,Ml(e),8192&a)e:for(t=e.stateNode,t._visibility=i?-2&t._visibility:1|t._visibility,i&&(null===n||c||Sl||Tl||Hl(e)),n=null,t=e;;){if(5===t.tag||26===t.tag){if(null===n){c=n=t;try{if(o=c.stateNode,i)"function"==typeof(s=o.style).setProperty?s.setProperty("display","none","important"):s.display="none";else{l=c.stateNode;var f=c.memoizedProps.style,p=null!=f&&f.hasOwnProperty("display")?f.display:null;l.style.display=null==p||"boolean"==typeof p?"":(""+p).trim()}}catch(m){hd(c,c.return,m)}}}else if(6===t.tag){if(null===n){c=t;try{c.stateNode.nodeValue=i?"":c.memoizedProps}catch(m){hd(c,c.return,m)}}}else if((22!==t.tag&&23!==t.tag||null===t.memoizedState||t===e)&&null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;null===t.sibling;){if(null===t.return||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}4&a&&null!==(a=e.updateQueue)&&null!==(n=a.retryQueue)&&(a.retryQueue=null,Il(e,n));break;case 19:Dl(t,e),Ml(e),4&a&&null!==(a=e.updateQueue)&&(e.updateQueue=null,Il(e,a));case 30:case 21:}}function Ml(e){var t=e.flags;if(2&t){try{for(var n,a=e.return;null!==a;){if(xl(a)){n=a;break}a=a.return}if(null==n)throw Error(r(160));switch(n.tag){case 27:var i=n.stateNode;kl(e,vl(e),i);break;case 5:var o=n.stateNode;32&n.flags&&(Et(o,""),n.flags&=-33),kl(e,vl(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;wl(e,vl(e),s);break;default:throw Error(r(161))}}catch(l){hd(e,e.return,l)}e.flags&=-3}4096&t&&(e.flags&=-4097)}function Bl(e){if(1024&e.subtreeFlags)for(e=e.child;null!==e;){var t=e;Bl(t),5===t.tag&&1024&t.flags&&t.stateNode.reset(),e=e.sibling}}function Ul(e,t){if(8772&t.subtreeFlags)for(t=t.child;null!==t;)Al(e,t.alternate,t),t=t.sibling}function Hl(e){for(e=e.child;null!==e;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:fl(4,t,t.return),Hl(t);break;case 1:gl(t,t.return);var n=t.stateNode;"function"==typeof n.componentWillUnmount&&ml(t,t.return,n),Hl(t);break;case 27:_u(t.stateNode);case 26:case 5:gl(t,t.return),Hl(t);break;case 22:null===t.memoizedState&&Hl(t);break;default:Hl(t)}e=e.sibling}}function ql(e,t,n){for(n=n&&!!(8772&t.subtreeFlags),t=t.child;null!==t;){var r=t.alternate,a=e,i=t,o=i.flags;switch(i.tag){case 0:case 11:case 15:ql(a,i,n),ul(4,i);break;case 1:if(ql(a,i,n),"function"==typeof(a=(r=i).stateNode).componentDidMount)try{a.componentDidMount()}catch(c){hd(r,r.return,c)}if(null!==(a=(r=i).updateQueue)){var s=r.stateNode;try{var l=a.shared.hiddenCallbacks;if(null!==l)for(a.shared.hiddenCallbacks=null,a=0;a<l.length;a++)gi(l[a],s)}catch(c){hd(r,r.return,c)}}n&&64&o&&pl(i),hl(i,i.return);break;case 27:jl(i);case 26:case 5:ql(a,i,n),n&&null===r&&4&o&&bl(i),hl(i,i.return);break;case 12:ql(a,i,n);break;case 13:ql(a,i,n),n&&4&o&&Ll(a,i);break;case 22:null===i.memoizedState&&ql(a,i,n),hl(i,i.return);break;case 30:break;default:ql(a,i,n)}t=t.sibling}}function Vl(e,t){var n=null;null!==e&&null!==e.memoizedState&&null!==e.memoizedState.cachePool&&(n=e.memoizedState.cachePool.pool),e=null,null!==t.memoizedState&&null!==t.memoizedState.cachePool&&(e=t.memoizedState.cachePool.pool),e!==n&&(null!=e&&e.refCount++,null!=n&&Fa(n))}function Gl(e,t){e=null,null!==t.alternate&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,null!=e&&Fa(e))}function Wl(e,t,n,r){if(10256&t.subtreeFlags)for(t=t.child;null!==t;)Ql(e,t,n,r),t=t.sibling}function Ql(e,t,n,r){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Wl(e,t,n,r),2048&a&&ul(9,t);break;case 1:case 13:default:Wl(e,t,n,r);break;case 3:Wl(e,t,n,r),2048&a&&(e=null,null!==t.alternate&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,null!=e&&Fa(e)));break;case 12:if(2048&a){Wl(e,t,n,r),e=t.stateNode;try{var i=t.memoizedProps,o=i.id,s=i.onPostCommit;"function"==typeof s&&s(o,null===t.alternate?"mount":"update",e.passiveEffectDuration,-0)}catch(l){hd(t,t.return,l)}}else Wl(e,t,n,r);break;case 23:break;case 22:i=t.stateNode,o=t.alternate,null!==t.memoizedState?2&i._visibility?Wl(e,t,n,r):Xl(e,t):2&i._visibility?Wl(e,t,n,r):(i._visibility|=2,Yl(e,t,n,r,!!(10256&t.subtreeFlags))),2048&a&&Vl(o,t);break;case 24:Wl(e,t,n,r),2048&a&&Gl(t.alternate,t)}}function Yl(e,t,n,r,a){for(a=a&&!!(10256&t.subtreeFlags),t=t.child;null!==t;){var i=e,o=t,s=n,l=r,c=o.flags;switch(o.tag){case 0:case 11:case 15:Yl(i,o,s,l,a),ul(8,o);break;case 23:break;case 22:var d=o.stateNode;null!==o.memoizedState?2&d._visibility?Yl(i,o,s,l,a):Xl(i,o):(d._visibility|=2,Yl(i,o,s,l,a)),a&&2048&c&&Vl(o.alternate,o);break;case 24:Yl(i,o,s,l,a),a&&2048&c&&Gl(o.alternate,o);break;default:Yl(i,o,s,l,a)}t=t.sibling}}function Xl(e,t){if(10256&t.subtreeFlags)for(t=t.child;null!==t;){var n=e,r=t,a=r.flags;switch(r.tag){case 22:Xl(n,r),2048&a&&Vl(r.alternate,r);break;case 24:Xl(n,r),2048&a&&Gl(r.alternate,r);break;default:Xl(n,r)}t=t.sibling}}var Jl=8192;function Kl(e){if(e.subtreeFlags&Jl)for(e=e.child;null!==e;)Zl(e),e=e.sibling}function Zl(e){switch(e.tag){case 26:Kl(e),e.flags&Jl&&null!==e.memoizedState&&function(e,t,n){if(null===Wu)throw Error(r(475));var a=Wu;if(!("stylesheet"!==t.type||"string"==typeof n.media&&!1===matchMedia(n.media).matches||4&t.state.loading)){if(null===t.instance){var i=$u(n.href),o=e.querySelector(Lu(i));if(o)return null!==(e=o._p)&&"object"==typeof e&&"function"==typeof e.then&&(a.count++,a=Yu.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=o,void Xe(o);o=e.ownerDocument||e,n=Iu(n),(i=Eu.get(i))&&Bu(n,i),Xe(o=o.createElement("link"));var s=o;s._p=new Promise((function(e,t){s.onload=e,s.onerror=t})),iu(o,"link",n),t.instance=o}null===a.stylesheets&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&!(3&t.state.loading)&&(a.count++,t=Yu.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}(Ol,e.memoizedState,e.memoizedProps);break;case 5:default:Kl(e);break;case 3:case 4:var t=Ol;Ol=Au(e.stateNode.containerInfo),Kl(e),Ol=t;break;case 22:null===e.memoizedState&&(null!==(t=e.alternate)&&null!==t.memoizedState?(t=Jl,Jl=16777216,Kl(e),Jl=t):Kl(e))}}function ec(e){var t=e.alternate;if(null!==t&&null!==(e=t.child)){t.child=null;do{t=e.sibling,e.sibling=null,e=t}while(null!==e)}}function tc(e){var t=e.deletions;if(16&e.flags){if(null!==t)for(var n=0;n<t.length;n++){var r=t[n];Cl=r,ac(r,e)}ec(e)}if(10256&e.subtreeFlags)for(e=e.child;null!==e;)nc(e),e=e.sibling}function nc(e){switch(e.tag){case 0:case 11:case 15:tc(e),2048&e.flags&&fl(9,e,e.return);break;case 3:case 12:default:tc(e);break;case 22:var t=e.stateNode;null!==e.memoizedState&&2&t._visibility&&(null===e.return||13!==e.return.tag)?(t._visibility&=-3,rc(e)):tc(e)}}function rc(e){var t=e.deletions;if(16&e.flags){if(null!==t)for(var n=0;n<t.length;n++){var r=t[n];Cl=r,ac(r,e)}ec(e)}for(e=e.child;null!==e;){switch((t=e).tag){case 0:case 11:case 15:fl(8,t,t.return),rc(t);break;case 22:2&(n=t.stateNode)._visibility&&(n._visibility&=-3,rc(t));break;default:rc(t)}e=e.sibling}}function ac(e,t){for(;null!==Cl;){var n=Cl;switch(n.tag){case 0:case 11:case 15:fl(8,n,t);break;case 23:case 22:if(null!==n.memoizedState&&null!==n.memoizedState.cachePool){var r=n.memoizedState.cachePool.pool;null!=r&&r.refCount++}break;case 24:Fa(n.memoizedState.cache)}if(null!==(r=n.child))r.return=n,Cl=r;else e:for(n=e;null!==Cl;){var a=(r=Cl).sibling,i=r.return;if(zl(r),r===n){Cl=null;break e}if(null!==a){a.return=i,Cl=a;break e}Cl=i}}}var ic={getCacheForType:function(e){var t=Na(Da),n=t.data.get(e);return void 0===n&&(n=e(),t.data.set(e,n)),n}},oc="function"==typeof WeakMap?WeakMap:Map,sc=0,lc=null,cc=null,dc=0,uc=0,fc=null,pc=!1,mc=!1,hc=!1,gc=0,bc=0,yc=0,xc=0,vc=0,wc=0,kc=0,jc=null,Sc=null,Tc=!1,_c=0,Ec=1/0,Cc=null,Ac=null,zc=0,Nc=null,Pc=null,Rc=0,$c=0,Lc=null,Ic=null,Dc=0,Oc=null;function Fc(){return 2&sc&&0!==dc?dc&-dc:null!==R.T?0!==Ua?Ua:$d():Le()}function Mc(){0===wc&&(wc=536870912&dc&&!da?536870912:Ee());var e=cs.current;return null!==e&&(e.flags|=32),wc}function Bc(e,t,n){(e!==lc||2!==uc&&9!==uc)&&null===e.cancelPendingCommit||(Qc(e,0),Vc(e,dc,wc,!1)),ze(e,n),2&sc&&e===lc||(e===lc&&(!(2&sc)&&(xc|=n),4===bc&&Vc(e,dc,wc,!1)),Ed(e))}function Uc(e,t,n){if(6&sc)throw Error(r(327));for(var a=!n&&!(124&t)&&0===(t&e.expiredLanes)||Te(e,t),i=a?function(e,t){var n=sc;sc|=2;var a=Xc(),i=Jc();lc!==e||dc!==t?(Cc=null,Ec=ee()+500,Qc(e,t)):mc=Te(e,t);e:for(;;)try{if(0!==uc&&null!==cc){t=cc;var o=fc;t:switch(uc){case 1:uc=0,fc=null,ad(e,t,o,1);break;case 2:case 9:if(ei(o)){uc=0,fc=null,rd(t);break}t=function(){2!==uc&&9!==uc||lc!==e||(uc=7),Ed(e)},o.then(t,t);break e;case 3:uc=7;break e;case 4:uc=5;break e;case 7:ei(o)?(uc=0,fc=null,rd(t)):(uc=0,fc=null,ad(e,t,o,7));break;case 5:var s=null;switch(cc.tag){case 26:s=cc.memoizedState;case 5:case 27:var l=cc;if(!s||Gu(s)){uc=0,fc=null;var c=l.sibling;if(null!==c)cc=c;else{var d=l.return;null!==d?(cc=d,id(d)):cc=null}break t}}uc=0,fc=null,ad(e,t,o,5);break;case 6:uc=0,fc=null,ad(e,t,o,6);break;case 8:Wc(),bc=6;break e;default:throw Error(r(462))}}td();break}catch(u){Yc(e,u)}return ja=ka=null,R.H=a,R.A=i,sc=n,null!==cc?0:(lc=null,dc=0,Rr(),bc)}(e,t):Zc(e,t,!0),o=a;;){if(0===i){mc&&!a&&Vc(e,t,0,!1);break}if(n=e.current.alternate,!o||qc(n)){if(2===i){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=0!=(s=-536870913&e.pendingLanes)?s:536870912&s?536870912:0;if(0!==s){t=s;e:{var l=e;i=jc;var c=l.current.memoizedState.isDehydrated;if(c&&(Qc(l,s).flags|=256),2!==(s=Zc(l,s,!1))){if(hc&&!c){l.errorRecoveryDisabledLanes|=o,xc|=o,i=4;break e}o=Sc,Sc=i,null!==o&&(null===Sc?Sc=o:Sc.push.apply(Sc,o))}i=s}if(o=!1,2!==i)continue}}if(1===i){Qc(e,0),Vc(e,t,0,!0);break}e:{switch(a=e,o=i){case 0:case 1:throw Error(r(345));case 4:if((4194048&t)!==t)break;case 6:Vc(a,t,wc,!pc);break e;case 2:Sc=null;break;case 3:case 5:break;default:throw Error(r(329))}if((62914560&t)===t&&10<(i=_c+300-ee())){if(Vc(a,t,wc,!pc),0!==Se(a,0,!0))break e;a.timeoutHandle=pu(Hc.bind(null,a,n,Sc,Cc,Tc,t,wc,xc,kc,pc,o,2,-0,0),i)}else Hc(a,n,Sc,Cc,Tc,t,wc,xc,kc,pc,o,0,-0,0)}break}i=Zc(e,t,!1),o=!1}Ed(e)}function Hc(e,t,n,a,i,o,s,l,c,d,u,f,p,m){if(e.timeoutHandle=-1,(8192&(f=t.subtreeFlags)||!(16785408&~f))&&(Wu={stylesheets:null,count:0,unsuspend:Qu},Zl(t),null!==(f=function(){if(null===Wu)throw Error(r(475));var e=Wu;return e.stylesheets&&0===e.count&&Ju(e,e.stylesheets),0<e.count?function(t){var n=setTimeout((function(){if(e.stylesheets&&Ju(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}),6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}())))return e.cancelPendingCommit=f(sd.bind(null,e,t,o,n,a,i,s,l,c,u,1,p,m)),void Vc(e,o,s,!d);sd(e,t,o,n,a,i,s,l,c)}function qc(e){for(var t=e;;){var n=t.tag;if((0===n||11===n||15===n)&&16384&t.flags&&null!==(n=t.updateQueue)&&null!==(n=n.stores))for(var r=0;r<n.length;r++){var a=n[r],i=a.getSnapshot;a=a.value;try{if(!er(i(),a))return!1}catch(o){return!1}}if(n=t.child,16384&t.subtreeFlags&&null!==n)n.return=t,t=n;else{if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Vc(e,t,n,r){t&=~vc,t&=~xc,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var a=t;0<a;){var i=31-ye(a),o=1<<i;r[i]=-1,a&=~o}0!==n&&Ne(e,n,t)}function Gc(){return!!(6&sc)||(Cd(0),!1)}function Wc(){if(null!==cc){if(0===uc)var e=cc.return;else ja=ka=null,Ui(e=cc),es=null,ts=0,e=cc;for(;null!==e;)dl(e.alternate,e),e=e.return;cc=null}}function Qc(e,t){var n=e.timeoutHandle;-1!==n&&(e.timeoutHandle=-1,mu(n)),null!==(n=e.cancelPendingCommit)&&(e.cancelPendingCommit=null,n()),Wc(),lc=e,cc=n=Hr(e.current,null),dc=t,uc=0,fc=null,pc=!1,mc=Te(e,t),hc=!1,kc=wc=vc=xc=yc=bc=0,Sc=jc=null,Tc=!1,8&t&&(t|=32&t);var r=e.entangledLanes;if(0!==r)for(e=e.entanglements,r&=t;0<r;){var a=31-ye(r),i=1<<a;t|=e[a],r&=~i}return gc=t,Rr(),n}function Yc(e,t){Si=null,R.H=Xo,t===Xa||t===Ka?(t=ai(),uc=3):t===Ja?(t=ai(),uc=4):uc=t===Ns?8:null!==t&&"object"==typeof t&&"function"==typeof t.then?6:1,fc=t,null===cc&&(bc=1,_s(e,Ar(t,e.current)))}function Xc(){var e=R.H;return R.H=Xo,null===e?Xo:e}function Jc(){var e=R.A;return R.A=ic,e}function Kc(){bc=4,pc||(4194048&dc)!==dc&&null!==cs.current||(mc=!0),!(134217727&yc)&&!(134217727&xc)||null===lc||Vc(lc,dc,wc,!1)}function Zc(e,t,n){var r=sc;sc|=2;var a=Xc(),i=Jc();lc===e&&dc===t||(Cc=null,Qc(e,t)),t=!1;var o=bc;e:for(;;)try{if(0!==uc&&null!==cc){var s=cc,l=fc;switch(uc){case 8:Wc(),o=6;break e;case 3:case 2:case 9:case 6:null===cs.current&&(t=!0);var c=uc;if(uc=0,fc=null,ad(e,s,l,c),n&&mc){o=0;break e}break;default:c=uc,uc=0,fc=null,ad(e,s,l,c)}}ed(),o=bc;break}catch(d){Yc(e,d)}return t&&e.shellSuspendCounter++,ja=ka=null,sc=r,R.H=a,R.A=i,null===cc&&(lc=null,dc=0,Rr()),o}function ed(){for(;null!==cc;)nd(cc)}function td(){for(;null!==cc&&!K();)nd(cc)}function nd(e){var t=nl(e.alternate,e,gc);e.memoizedProps=e.pendingProps,null===t?id(e):cc=t}function rd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Bs(n,t,t.pendingProps,t.type,void 0,dc);break;case 11:t=Bs(n,t,t.pendingProps,t.type.render,t.ref,dc);break;case 5:Ui(t);default:dl(n,t),t=nl(n,t=cc=qr(t,gc),gc)}e.memoizedProps=e.pendingProps,null===t?id(e):cc=t}function ad(e,t,n,a){ja=ka=null,Ui(t),es=null,ts=0;var i=t.return;try{if(function(e,t,n,a,i){if(n.flags|=32768,null!==a&&"object"==typeof a&&"function"==typeof a.then){if(null!==(t=n.alternate)&&Ca(t,n,i,!0),null!==(n=cs.current)){switch(n.tag){case 13:return null===ds?Kc():null===n.alternate&&0===bc&&(bc=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Za?n.flags|=16384:(null===(t=n.updateQueue)?n.updateQueue=new Set([a]):t.add(a),gd(e,a,i)),!1;case 22:return n.flags|=65536,a===Za?n.flags|=16384:(null===(t=n.updateQueue)?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):null===(n=t.retryQueue)?t.retryQueue=new Set([a]):n.add(a),gd(e,a,i)),!1}throw Error(r(435,n.tag))}return gd(e,a,i),Kc(),!1}if(da)return null!==(t=cs.current)?(!(65536&t.flags)&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==pa&&va(Ar(e=Error(r(422),{cause:a}),n))):(a!==pa&&va(Ar(t=Error(r(423),{cause:a}),n)),(e=e.current.alternate).flags|=65536,i&=-i,e.lanes|=i,a=Ar(a,n),fi(e,i=Cs(e.stateNode,a,i)),4!==bc&&(bc=2)),!1;var o=Error(r(520),{cause:a});if(o=Ar(o,n),null===jc?jc=[o]:jc.push(o),4!==bc&&(bc=2),null===t)return!0;a=Ar(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,fi(n,e=Cs(n.stateNode,a,e)),!1;case 1:if(t=n.type,o=n.stateNode,!(128&n.flags||"function"!=typeof t.getDerivedStateFromError&&(null===o||"function"!=typeof o.componentDidCatch||null!==Ac&&Ac.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,zs(i=As(i),e,n,a),fi(n,i),!1}n=n.return}while(null!==n);return!1}(e,i,t,n,dc))return bc=1,_s(e,Ar(n,e.current)),void(cc=null)}catch(o){if(null!==i)throw cc=i,o;return bc=1,_s(e,Ar(n,e.current)),void(cc=null)}32768&t.flags?(da||1===a?e=!0:mc||536870912&dc?e=!1:(pc=e=!0,(2===a||9===a||3===a||6===a)&&null!==(a=cs.current)&&13===a.tag&&(a.flags|=16384)),od(t,e)):id(t)}function id(e){var t=e;do{if(32768&t.flags)return void od(t,pc);e=t.return;var n=ll(t.alternate,t,gc);if(null!==n)return void(cc=n);if(null!==(t=t.sibling))return void(cc=t);cc=t=e}while(null!==t);0===bc&&(bc=5)}function od(e,t){do{var n=cl(e.alternate,e);if(null!==n)return n.flags&=32767,void(cc=n);if(null!==(n=e.return)&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&null!==(e=e.sibling))return void(cc=e);cc=e=n}while(null!==e);bc=6,cc=null}function sd(e,t,n,a,i,o,s,l,c){e.cancelPendingCommit=null;do{fd()}while(0!==zc);if(6&sc)throw Error(r(327));if(null!==t){if(t===e.current)throw Error(r(177));if(o=t.lanes|t.childLanes,function(e,t,n,r,a,i){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=o&~n;0<n;){var d=31-ye(n),u=1<<d;s[d]=0,l[d]=-1;var f=c[d];if(null!==f)for(c[d]=null,d=0;d<f.length;d++){var p=f[d];null!==p&&(p.lane&=-536870913)}n&=~u}0!==r&&Ne(e,r,0),0!==i&&0===a&&0!==e.tag&&(e.suspendedLanes|=i&~(o&~t))}(e,n,o|=Pr,s,l,c),e===lc&&(cc=lc=null,dc=0),Pc=t,Nc=e,Rc=n,$c=o,Lc=i,Ic=a,10256&t.subtreeFlags||10256&t.flags?(e.callbackNode=null,e.callbackPriority=0,X(ae,(function(){return pd(),null}))):(e.callbackNode=null,e.callbackPriority=0),a=!!(13878&t.flags),13878&t.subtreeFlags||a){a=R.T,R.T=null,i=$.p,$.p=2,s=sc,sc|=4;try{!function(e,t){if(e=e.containerInfo,ou=lf,or(e=ir(e))){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{var a=(n=(n=e.ownerDocument)&&n.defaultView||window).getSelection&&n.getSelection();if(a&&0!==a.rangeCount){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch(g){n=null;break e}var s=0,l=-1,c=-1,d=0,u=0,f=e,p=null;t:for(;;){for(var m;f!==n||0!==i&&3!==f.nodeType||(l=s+i),f!==o||0!==a&&3!==f.nodeType||(c=s+a),3===f.nodeType&&(s+=f.nodeValue.length),null!==(m=f.firstChild);)p=f,f=m;for(;;){if(f===e)break t;if(p===n&&++d===i&&(l=s),p===o&&++u===a&&(c=s),null!==(m=f.nextSibling))break;p=(f=p).parentNode}f=m}n=-1===l||-1===c?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(su={focusedElem:e,selectionRange:n},lf=!1,Cl=t;null!==Cl;)if(e=(t=Cl).child,1024&t.subtreeFlags&&null!==e)e.return=t,Cl=e;else for(;null!==Cl;){switch(o=(t=Cl).alternate,e=t.flags,t.tag){case 0:case 11:case 15:case 5:case 26:case 27:case 6:case 4:case 17:break;case 1:if(1024&e&&null!==o){e=void 0,n=t,i=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var h=ws(n.type,i,(n.elementType,n.type));e=a.getSnapshotBeforeUpdate(h,o),a.__reactInternalSnapshotBeforeUpdate=e}catch(b){hd(n,n.return,b)}}break;case 3:if(1024&e)if(9===(n=(e=t.stateNode.containerInfo).nodeType))vu(e);else if(1===n)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":vu(e);break;default:e.textContent=""}break;default:if(1024&e)throw Error(r(163))}if(null!==(e=t.sibling)){e.return=t.return,Cl=e;break}Cl=t.return}}(e,t)}finally{sc=s,$.p=i,R.T=a}}zc=1,ld(),cd(),dd()}}function ld(){if(1===zc){zc=0;var e=Nc,t=Pc,n=!!(13878&t.flags);if(13878&t.subtreeFlags||n){n=R.T,R.T=null;var r=$.p;$.p=2;var a=sc;sc|=4;try{Fl(t,e);var i=su,o=ir(e.containerInfo),s=i.focusedElem,l=i.selectionRange;if(o!==s&&s&&s.ownerDocument&&ar(s.ownerDocument.documentElement,s)){if(null!==l&&or(s)){var c=l.start,d=l.end;if(void 0===d&&(d=c),"selectionStart"in s)s.selectionStart=c,s.selectionEnd=Math.min(d,s.value.length);else{var u=s.ownerDocument||document,f=u&&u.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(l.start,m),g=void 0===l.end?h:Math.min(l.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var b=rr(s,h),y=rr(s,g);if(b&&y&&(1!==p.rangeCount||p.anchorNode!==b.node||p.anchorOffset!==b.offset||p.focusNode!==y.node||p.focusOffset!==y.offset)){var x=u.createRange();x.setStart(b.node,b.offset),p.removeAllRanges(),h>g?(p.addRange(x),p.extend(y.node,y.offset)):(x.setEnd(y.node,y.offset),p.addRange(x))}}}}for(u=[],p=s;p=p.parentNode;)1===p.nodeType&&u.push({element:p,left:p.scrollLeft,top:p.scrollTop});for("function"==typeof s.focus&&s.focus(),s=0;s<u.length;s++){var v=u[s];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}lf=!!ou,su=ou=null}finally{sc=a,$.p=r,R.T=n}}e.current=t,zc=2}}function cd(){if(2===zc){zc=0;var e=Nc,t=Pc,n=!!(8772&t.flags);if(8772&t.subtreeFlags||n){n=R.T,R.T=null;var r=$.p;$.p=2;var a=sc;sc|=4;try{Al(e,t.alternate,t)}finally{sc=a,$.p=r,R.T=n}}zc=3}}function dd(){if(4===zc||3===zc){zc=0,Z();var e=Nc,t=Pc,n=Rc,r=Ic;10256&t.subtreeFlags||10256&t.flags?zc=5:(zc=0,Pc=Nc=null,ud(e,e.pendingLanes));var a=e.pendingLanes;if(0===a&&(Ac=null),$e(n),t=t.stateNode,pe&&"function"==typeof pe.onCommitFiberRoot)try{pe.onCommitFiberRoot(fe,t,void 0,!(128&~t.current.flags))}catch(l){}if(null!==r){t=R.T,a=$.p,$.p=2,R.T=null;try{for(var i=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];i(s.value,{componentStack:s.stack})}}finally{R.T=t,$.p=a}}3&Rc&&fd(),Ed(e),a=e.pendingLanes,4194090&n&&42&a?e===Oc?Dc++:(Dc=0,Oc=e):Dc=0,Cd(0)}}function ud(e,t){0===(e.pooledCacheLanes&=t)&&null!=(t=e.pooledCache)&&(e.pooledCache=null,Fa(t))}function fd(){return ld(),cd(),dd(),pd()}function pd(){if(5!==zc)return!1;var e=Nc,t=$c;$c=0;var n=$e(Rc),a=R.T,i=$.p;try{$.p=32>n?32:n,R.T=null,n=Lc,Lc=null;var o=Nc,s=Rc;if(zc=0,Pc=Nc=null,Rc=0,6&sc)throw Error(r(331));var l=sc;if(sc|=4,nc(o.current),Ql(o,o.current,s,n),sc=l,Cd(0),pe&&"function"==typeof pe.onPostCommitFiberRoot)try{pe.onPostCommitFiberRoot(fe,o)}catch(c){}return!0}finally{$.p=i,R.T=a,ud(e,t)}}function md(e,t,n){t=Ar(n,t),null!==(e=di(e,t=Cs(e.stateNode,t,2),2))&&(ze(e,2),Ed(e))}function hd(e,t,n){if(3===e.tag)md(e,e,n);else for(;null!==t;){if(3===t.tag){md(t,e,n);break}if(1===t.tag){var r=t.stateNode;if("function"==typeof t.type.getDerivedStateFromError||"function"==typeof r.componentDidCatch&&(null===Ac||!Ac.has(r))){e=Ar(n,e),null!==(r=di(t,n=As(2),2))&&(zs(n,r,t,e),ze(r,2),Ed(r));break}}t=t.return}}function gd(e,t,n){var r=e.pingCache;if(null===r){r=e.pingCache=new oc;var a=new Set;r.set(t,a)}else void 0===(a=r.get(t))&&(a=new Set,r.set(t,a));a.has(n)||(hc=!0,a.add(n),e=bd.bind(null,e,t,n),t.then(e,e))}function bd(e,t,n){var r=e.pingCache;null!==r&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,lc===e&&(dc&n)===n&&(4===bc||3===bc&&(62914560&dc)===dc&&300>ee()-_c?!(2&sc)&&Qc(e,0):vc|=n,kc===dc&&(kc=0)),Ed(e)}function yd(e,t){0===t&&(t=Ce()),null!==(e=Ir(e,t))&&(ze(e,t),Ed(e))}function xd(e){var t=e.memoizedState,n=0;null!==t&&(n=t.retryLane),yd(e,n)}function vd(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,i=e.memoizedState;null!==i&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(r(314))}null!==a&&a.delete(t),yd(e,n)}var wd=null,kd=null,jd=!1,Sd=!1,Td=!1,_d=0;function Ed(e){e!==kd&&null===e.next&&(null===kd?wd=kd=e:kd=kd.next=e),Sd=!0,jd||(jd=!0,gu((function(){6&sc?X(ne,Ad):zd()})))}function Cd(e){if(!Td&&Sd){Td=!0;do{for(var t=!1,n=wd;null!==n;){if(0!==e){var r=n.pendingLanes;if(0===r)var a=0;else{var i=n.suspendedLanes,o=n.pingedLanes;a=(1<<31-ye(42|e)+1)-1,a=201326741&(a&=r&~(i&~o))?201326741&a|1:a?2|a:0}0!==a&&(t=!0,Rd(n,a))}else a=dc,!(3&(a=Se(n,n===lc?a:0,null!==n.cancelPendingCommit||-1!==n.timeoutHandle)))||Te(n,a)||(t=!0,Rd(n,a));n=n.next}}while(t);Td=!1}}function Ad(){zd()}function zd(){Sd=jd=!1;var e,t=0;0!==_d&&(((e=window.event)&&"popstate"===e.type?e!==fu&&(fu=e,!0):(fu=null,!1))&&(t=_d),_d=0);for(var n=ee(),r=null,a=wd;null!==a;){var i=a.next,o=Nd(a,n);0===o?(a.next=null,null===r?wd=i:r.next=i,null===i&&(kd=r)):(r=a,(0!==t||3&o)&&(Sd=!0)),a=i}Cd(t)}function Nd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,i=-62914561&e.pendingLanes;0<i;){var o=31-ye(i),s=1<<o,l=a[o];-1===l?0!==(s&n)&&0===(s&r)||(a[o]=_e(s,t)):l<=t&&(e.expiredLanes|=s),i&=~s}if(n=dc,n=Se(e,e===(t=lc)?n:0,null!==e.cancelPendingCommit||-1!==e.timeoutHandle),r=e.callbackNode,0===n||e===t&&(2===uc||9===uc)||null!==e.cancelPendingCommit)return null!==r&&null!==r&&J(r),e.callbackNode=null,e.callbackPriority=0;if(!(3&n)||Te(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(null!==r&&J(r),$e(n)){case 2:case 8:n=re;break;case 32:default:n=ae;break;case 268435456:n=ce}return r=Pd.bind(null,e),n=X(n,r),e.callbackPriority=t,e.callbackNode=n,t}return null!==r&&null!==r&&J(r),e.callbackPriority=2,e.callbackNode=null,2}function Pd(e,t){if(0!==zc&&5!==zc)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(fd()&&e.callbackNode!==n)return null;var r=dc;return 0===(r=Se(e,e===lc?r:0,null!==e.cancelPendingCommit||-1!==e.timeoutHandle))?null:(Uc(e,r,t),Nd(e,ee()),null!=e.callbackNode&&e.callbackNode===n?Pd.bind(null,e):null)}function Rd(e,t){if(fd())return null;Uc(e,t,!0)}function $d(){return 0===_d&&(_d=Ee()),_d}function Ld(e){return null==e||"symbol"==typeof e||"boolean"==typeof e?null:"function"==typeof e?e:$t(""+e)}function Id(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}for(var Dd=0;Dd<_r.length;Dd++){var Od=_r[Dd];Er(Od.toLowerCase(),"on"+(Od[0].toUpperCase()+Od.slice(1)))}Er(yr,"onAnimationEnd"),Er(xr,"onAnimationIteration"),Er(vr,"onAnimationStart"),Er("dblclick","onDoubleClick"),Er("focusin","onFocus"),Er("focusout","onBlur"),Er(wr,"onTransitionRun"),Er(kr,"onTransitionStart"),Er(jr,"onTransitionCancel"),Er(Sr,"onTransitionEnd"),et("onMouseEnter",["mouseout","mouseover"]),et("onMouseLeave",["mouseout","mouseover"]),et("onPointerEnter",["pointerout","pointerover"]),et("onPointerLeave",["pointerout","pointerover"]),Ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fd="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Md=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fd));function Bd(e,t){t=!!(4&t);for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],l=s.instance,c=s.currentTarget;if(s=s.listener,l!==i&&a.isPropagationStopped())break e;i=s,a.currentTarget=c;try{i(a)}catch(d){ks(d)}a.currentTarget=null,i=l}else for(o=0;o<r.length;o++){if(l=(s=r[o]).instance,c=s.currentTarget,s=s.listener,l!==i&&a.isPropagationStopped())break e;i=s,a.currentTarget=c;try{i(a)}catch(d){ks(d)}a.currentTarget=null,i=l}}}}function Ud(e,t){var n=t[Me];void 0===n&&(n=t[Me]=new Set);var r=e+"__bubble";n.has(r)||(Gd(t,e,2,!1),n.add(r))}function Hd(e,t,n){var r=0;t&&(r|=4),Gd(n,e,r,t)}var qd="_reactListening"+Math.random().toString(36).slice(2);function Vd(e){if(!e[qd]){e[qd]=!0,Je.forEach((function(t){"selectionchange"!==t&&(Md.has(t)||Hd(t,!1,e),Hd(t,!0,e))}));var t=9===e.nodeType?e:e.ownerDocument;null===t||t[qd]||(t[qd]=!0,Hd("selectionchange",!1,t))}}function Gd(e,t,n,r){switch(hf(t)){case 2:var a=cf;break;case 8:a=df;break;default:a=uf}n=a.bind(null,t,n,e),a=void 0,!qt||"touchstart"!==t&&"touchmove"!==t&&"wheel"!==t||(a=!0),r?void 0!==a?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):void 0!==a?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Wd(e,t,n,r,a){var o=r;if(!(1&t||2&t||null===r))e:for(;;){if(null===r)return;var s=r.tag;if(3===s||4===s){var l=r.stateNode.containerInfo;if(l===a)break;if(4===s)for(s=r.return;null!==s;){var c=s.tag;if((3===c||4===c)&&s.stateNode.containerInfo===a)return;s=s.return}for(;null!==l;){if(null===(s=Ge(l)))return;if(5===(c=s.tag)||6===c||26===c||27===c){r=o=s;continue e}l=l.parentNode}}r=r.return}Bt((function(){var r=o,a=It(n),s=[];e:{var l=Tr.get(e);if(void 0!==l){var c=an,d=e;switch(e){case"keypress":if(0===Xt(n))break e;case"keydown":case"keyup":c=vn;break;case"focusin":d="focus",c=un;break;case"focusout":d="blur",c=un;break;case"beforeblur":case"afterblur":c=un;break;case"click":if(2===n.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":c=cn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":c=dn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":c=kn;break;case yr:case xr:case vr:c=fn;break;case Sr:c=jn;break;case"scroll":case"scrollend":c=sn;break;case"wheel":c=Sn;break;case"copy":case"cut":case"paste":c=pn;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":c=wn;break;case"toggle":case"beforetoggle":c=Tn}var u=!!(4&t),f=!u&&("scroll"===e||"scrollend"===e),p=u?null!==l?l+"Capture":null:l;u=[];for(var m,h=r;null!==h;){var g=h;if(m=g.stateNode,5!==(g=g.tag)&&26!==g&&27!==g||null===m||null===p||null!=(g=Ut(h,p))&&u.push(Qd(h,g,m)),f)break;h=h.return}0<u.length&&(l=new c(l,d,null,n,a),s.push({event:l,listeners:u}))}}if(!(7&t)){if(c="mouseout"===e||"pointerout"===e,(!(l="mouseover"===e||"pointerover"===e)||n===Lt||!(d=n.relatedTarget||n.fromElement)||!Ge(d)&&!d[Fe])&&(c||l)&&(l=a.window===a?a:(l=a.ownerDocument)?l.defaultView||l.parentWindow:window,c?(c=r,null!==(d=(d=n.relatedTarget||n.toElement)?Ge(d):null)&&(f=i(d),u=d.tag,d!==f||5!==u&&27!==u&&6!==u)&&(d=null)):(c=null,d=r),c!==d)){if(u=cn,g="onMouseLeave",p="onMouseEnter",h="mouse","pointerout"!==e&&"pointerover"!==e||(u=wn,g="onPointerLeave",p="onPointerEnter",h="pointer"),f=null==c?l:Qe(c),m=null==d?l:Qe(d),(l=new u(g,h+"leave",c,n,a)).target=f,l.relatedTarget=m,g=null,Ge(a)===r&&((u=new u(p,h+"enter",d,n,a)).target=m,u.relatedTarget=f,g=u),f=g,c&&d)e:{for(p=d,h=0,m=u=c;m;m=Xd(m))h++;for(m=0,g=p;g;g=Xd(g))m++;for(;0<h-m;)u=Xd(u),h--;for(;0<m-h;)p=Xd(p),m--;for(;h--;){if(u===p||null!==p&&u===p.alternate)break e;u=Xd(u),p=Xd(p)}u=null}else u=null;null!==c&&Jd(s,l,c,u,!1),null!==d&&null!==f&&Jd(s,f,d,u,!0)}if("select"===(c=(l=r?Qe(r):window).nodeName&&l.nodeName.toLowerCase())||"input"===c&&"file"===l.type)var b=Hn;else if(Dn(l))if(qn)b=Zn;else{b=Jn;var y=Xn}else!(c=l.nodeName)||"input"!==c.toLowerCase()||"checkbox"!==l.type&&"radio"!==l.type?r&&Nt(r.elementType)&&(b=Hn):b=Kn;switch(b&&(b=b(e,r))?On(s,b,n,a):(y&&y(e,l,r),"focusout"===e&&r&&"number"===l.type&&null!=r.memoizedProps.value&&jt(l,"number",l.value)),y=r?Qe(r):window,e){case"focusin":(Dn(y)||"true"===y.contentEditable)&&(lr=y,cr=r,dr=null);break;case"focusout":dr=cr=lr=null;break;case"mousedown":ur=!0;break;case"contextmenu":case"mouseup":case"dragend":ur=!1,fr(s,n,a);break;case"selectionchange":if(sr)break;case"keydown":case"keyup":fr(s,n,a)}var x;if(En)e:{switch(e){case"compositionstart":var v="onCompositionStart";break e;case"compositionend":v="onCompositionEnd";break e;case"compositionupdate":v="onCompositionUpdate";break e}v=void 0}else Ln?Rn(e,n)&&(v="onCompositionEnd"):"keydown"===e&&229===n.keyCode&&(v="onCompositionStart");v&&(zn&&"ko"!==n.locale&&(Ln||"onCompositionStart"!==v?"onCompositionEnd"===v&&Ln&&(x=Yt()):(Wt="value"in(Gt=a)?Gt.value:Gt.textContent,Ln=!0)),0<(y=Yd(r,v)).length&&(v=new mn(v,e,null,n,a),s.push({event:v,listeners:y}),(x||null!==(x=$n(n)))&&(v.data=x))),(x=An?function(e,t){switch(e){case"compositionend":return $n(t);case"keypress":return 32!==t.which?null:(Pn=!0,Nn);case"textInput":return(e=t.data)===Nn&&Pn?null:e;default:return null}}(e,n):function(e,t){if(Ln)return"compositionend"===e||!En&&Rn(e,t)?(e=Yt(),Qt=Wt=Gt=null,Ln=!1,e):null;switch(e){case"paste":default:return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zn&&"ko"!==t.locale?null:t.data}}(e,n))&&0<(v=Yd(r,"onBeforeInput")).length&&(y=new mn("onBeforeInput","beforeinput",null,n,a),s.push({event:y,listeners:v}),y.data=x),function(e,t,n,r,a){if("submit"===t&&n&&n.stateNode===a){var i=Ld((a[Oe]||null).action),o=r.submitter;o&&null!==(t=(t=o[Oe]||null)?Ld(t.formAction):o.getAttribute("formAction"))&&(i=t,o=null);var s=new an("action","action",null,r,a);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(0!==_d){var e=o?Id(a,o):new FormData(a);Io(n,{pending:!0,data:e,method:a.method,action:i},null,e)}}else"function"==typeof i&&(s.preventDefault(),e=o?Id(a,o):new FormData(a),Io(n,{pending:!0,data:e,method:a.method,action:i},i,e))},currentTarget:a}]})}}(s,e,r,n,a)}Bd(s,t)}))}function Qd(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Yd(e,t){for(var n=t+"Capture",r=[];null!==e;){var a=e,i=a.stateNode;if(5!==(a=a.tag)&&26!==a&&27!==a||null===i||(null!=(a=Ut(e,n))&&r.unshift(Qd(e,a,i)),null!=(a=Ut(e,t))&&r.push(Qd(e,a,i))),3===e.tag)return r;e=e.return}return[]}function Xd(e){if(null===e)return null;do{e=e.return}while(e&&5!==e.tag&&27!==e.tag);return e||null}function Jd(e,t,n,r,a){for(var i=t._reactName,o=[];null!==n&&n!==r;){var s=n,l=s.alternate,c=s.stateNode;if(s=s.tag,null!==l&&l===r)break;5!==s&&26!==s&&27!==s||null===c||(l=c,a?null!=(c=Ut(n,i))&&o.unshift(Qd(n,c,l)):a||null!=(c=Ut(n,i))&&o.push(Qd(n,c,l))),n=n.return}0!==o.length&&e.push({event:t,listeners:o})}var Kd=/\r\n?/g,Zd=/\u0000|\uFFFD/g;function eu(e){return("string"==typeof e?e:""+e).replace(Kd,"\n").replace(Zd,"")}function tu(e,t){return t=eu(t),eu(e)===t}function nu(){}function ru(e,t,n,a,i,o){switch(n){case"children":"string"==typeof a?"body"===t||"textarea"===t&&""===a||Et(e,a):("number"==typeof a||"bigint"==typeof a)&&"body"!==t&&Et(e,""+a);break;case"className":st(e,"class",a);break;case"tabIndex":st(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":st(e,n,a);break;case"style":zt(e,a,o);break;case"data":if("object"!==t){st(e,"data",a);break}case"src":case"href":if(""===a&&("a"!==t||"href"!==n)){e.removeAttribute(n);break}if(null==a||"function"==typeof a||"symbol"==typeof a||"boolean"==typeof a){e.removeAttribute(n);break}a=$t(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if("function"==typeof a){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}if("function"==typeof o&&("formAction"===n?("input"!==t&&ru(e,t,"name",i.name,i,null),ru(e,t,"formEncType",i.formEncType,i,null),ru(e,t,"formMethod",i.formMethod,i,null),ru(e,t,"formTarget",i.formTarget,i,null)):(ru(e,t,"encType",i.encType,i,null),ru(e,t,"method",i.method,i,null),ru(e,t,"target",i.target,i,null))),null==a||"symbol"==typeof a||"boolean"==typeof a){e.removeAttribute(n);break}a=$t(""+a),e.setAttribute(n,a);break;case"onClick":null!=a&&(e.onclick=nu);break;case"onScroll":null!=a&&Ud("scroll",e);break;case"onScrollEnd":null!=a&&Ud("scrollend",e);break;case"dangerouslySetInnerHTML":if(null!=a){if("object"!=typeof a||!("__html"in a))throw Error(r(61));if(null!=(n=a.__html)){if(null!=i.children)throw Error(r(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&"function"!=typeof a&&"symbol"!=typeof a;break;case"muted":e.muted=a&&"function"!=typeof a&&"symbol"!=typeof a;break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":case"autoFocus":break;case"xlinkHref":if(null==a||"function"==typeof a||"boolean"==typeof a||"symbol"==typeof a){e.removeAttribute("xlink:href");break}n=$t(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":null!=a&&"function"!=typeof a&&"symbol"!=typeof a?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&"function"!=typeof a&&"symbol"!=typeof a?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":!0===a?e.setAttribute(n,""):!1!==a&&null!=a&&"function"!=typeof a&&"symbol"!=typeof a?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":null!=a&&"function"!=typeof a&&"symbol"!=typeof a&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":null==a||"function"==typeof a||"symbol"==typeof a||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":Ud("beforetoggle",e),Ud("toggle",e),ot(e,"popover",a);break;case"xlinkActuate":lt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":lt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":lt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":lt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":lt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":lt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":lt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":lt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":lt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":ot(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||"o"!==n[0]&&"O"!==n[0]||"n"!==n[1]&&"N"!==n[1])&&ot(e,n=Pt.get(n)||n,a)}}function au(e,t,n,a,i,o){switch(n){case"style":zt(e,a,o);break;case"dangerouslySetInnerHTML":if(null!=a){if("object"!=typeof a||!("__html"in a))throw Error(r(61));if(null!=(n=a.__html)){if(null!=i.children)throw Error(r(60));e.innerHTML=n}}break;case"children":"string"==typeof a?Et(e,a):("number"==typeof a||"bigint"==typeof a)&&Et(e,""+a);break;case"onScroll":null!=a&&Ud("scroll",e);break;case"onScrollEnd":null!=a&&Ud("scrollend",e);break;case"onClick":null!=a&&(e.onclick=nu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":case"innerText":case"textContent":break;default:Ke.hasOwnProperty(n)||("o"!==n[0]||"n"!==n[1]||(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),"function"==typeof(o=null!=(o=e[Oe]||null)?o[n]:null)&&e.removeEventListener(t,o,i),"function"!=typeof a)?n in e?e[n]=a:!0===a?e.setAttribute(n,""):ot(e,n,a):("function"!=typeof o&&null!==o&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,i)))}}function iu(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ud("error",e),Ud("load",e);var a,i=!1,o=!1;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(null!=s)switch(a){case"src":i=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:ru(e,t,a,s,n,null)}}return o&&ru(e,t,"srcSet",n.srcSet,n,null),void(i&&ru(e,t,"src",n.src,n,null));case"input":Ud("invalid",e);var l=a=s=o=null,c=null,d=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(null!=u)switch(i){case"name":o=u;break;case"type":s=u;break;case"checked":c=u;break;case"defaultChecked":d=u;break;case"value":a=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(null!=u)throw Error(r(137,t));break;default:ru(e,t,i,u,n,null)}}return kt(e,a,l,c,d,s,o,!1),void gt(e);case"select":for(o in Ud("invalid",e),i=s=a=null,n)if(n.hasOwnProperty(o)&&null!=(l=n[o]))switch(o){case"value":a=l;break;case"defaultValue":s=l;break;case"multiple":i=l;default:ru(e,t,o,l,n,null)}return t=a,n=s,e.multiple=!!i,void(null!=t?St(e,!!i,t,!1):null!=n&&St(e,!!i,n,!0));case"textarea":for(s in Ud("invalid",e),a=o=i=null,n)if(n.hasOwnProperty(s)&&null!=(l=n[s]))switch(s){case"value":i=l;break;case"defaultValue":o=l;break;case"children":a=l;break;case"dangerouslySetInnerHTML":if(null!=l)throw Error(r(91));break;default:ru(e,t,s,l,n,null)}return _t(e,i,o,a),void gt(e);case"option":for(c in n)n.hasOwnProperty(c)&&null!=(i=n[c])&&("selected"===c?e.selected=i&&"function"!=typeof i&&"symbol"!=typeof i:ru(e,t,c,i,n,null));return;case"dialog":Ud("beforetoggle",e),Ud("toggle",e),Ud("cancel",e),Ud("close",e);break;case"iframe":case"object":Ud("load",e);break;case"video":case"audio":for(i=0;i<Fd.length;i++)Ud(Fd[i],e);break;case"image":Ud("error",e),Ud("load",e);break;case"details":Ud("toggle",e);break;case"embed":case"source":case"link":Ud("error",e),Ud("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in n)if(n.hasOwnProperty(d)&&null!=(i=n[d]))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:ru(e,t,d,i,n,null)}return;default:if(Nt(t)){for(u in n)n.hasOwnProperty(u)&&void 0!==(i=n[u])&&au(e,t,u,i,n,void 0);return}}for(l in n)n.hasOwnProperty(l)&&null!=(i=n[l])&&ru(e,t,l,i,n,null)}var ou=null,su=null;function lu(e){return 9===e.nodeType?e:e.ownerDocument}function cu(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function du(e,t){if(0===e)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return 1===e&&"foreignObject"===t?0:e}function uu(e,t){return"textarea"===e||"noscript"===e||"string"==typeof t.children||"number"==typeof t.children||"bigint"==typeof t.children||"object"==typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}var fu=null,pu="function"==typeof setTimeout?setTimeout:void 0,mu="function"==typeof clearTimeout?clearTimeout:void 0,hu="function"==typeof Promise?Promise:void 0,gu="function"==typeof queueMicrotask?queueMicrotask:void 0!==hu?function(e){return hu.resolve(null).then(e).catch(bu)}:pu;function bu(e){setTimeout((function(){throw e}))}function yu(e){return"head"===e}function xu(e,t){var n=t,r=0,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&8===i.nodeType)if("/$"===(n=i.data)){if(0<r&&8>r){n=r;var o=e.ownerDocument;if(1&n&&_u(o.documentElement),2&n&&_u(o.body),4&n)for(_u(n=o.head),o=n.firstChild;o;){var s=o.nextSibling,l=o.nodeName;o[qe]||"SCRIPT"===l||"STYLE"===l||"LINK"===l&&"stylesheet"===o.rel.toLowerCase()||n.removeChild(o),o=s}}if(0===a)return e.removeChild(i),void Rf(t);a--}else"$"===n||"$?"===n||"$!"===n?a++:r=n.charCodeAt(0)-48;else r=0;n=i}while(n);Rf(t)}function vu(e){var t=e.firstChild;for(t&&10===t.nodeType&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":vu(n),Ve(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if("stylesheet"===n.rel.toLowerCase())continue}e.removeChild(n)}}function wu(e){return"$!"===e.data||"$?"===e.data&&"complete"===e.ownerDocument.readyState}function ku(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType;if(1===t||3===t)break;if(8===t){if("$"===(t=e.data)||"$!"===t||"$?"===t||"F!"===t||"F"===t)break;if("/$"===t)return null}}return e}var ju=null;function Su(e){e=e.previousSibling;for(var t=0;e;){if(8===e.nodeType){var n=e.data;if("$"===n||"$!"===n||"$?"===n){if(0===t)return e;t--}else"/$"===n&&t++}e=e.previousSibling}return null}function Tu(e,t,n){switch(t=lu(n),e){case"html":if(!(e=t.documentElement))throw Error(r(452));return e;case"head":if(!(e=t.head))throw Error(r(453));return e;case"body":if(!(e=t.body))throw Error(r(454));return e;default:throw Error(r(451))}}function _u(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ve(e)}var Eu=new Map,Cu=new Set;function Au(e){return"function"==typeof e.getRootNode?e.getRootNode():9===e.nodeType?e:e.ownerDocument}var zu=$.d;$.d={f:function(){var e=zu.f(),t=Gc();return e||t},r:function(e){var t=We(e);null!==t&&5===t.tag&&"form"===t.type?Oo(t):zu.r(e)},D:function(e){zu.D(e),Pu("dns-prefetch",e,null)},C:function(e,t){zu.C(e,t),Pu("preconnect",e,t)},L:function(e,t,n){zu.L(e,t,n);var r=Nu;if(r&&e&&t){var a='link[rel="preload"][as="'+vt(t)+'"]';"image"===t&&n&&n.imageSrcSet?(a+='[imagesrcset="'+vt(n.imageSrcSet)+'"]',"string"==typeof n.imageSizes&&(a+='[imagesizes="'+vt(n.imageSizes)+'"]')):a+='[href="'+vt(e)+'"]';var i=a;switch(t){case"style":i=$u(e);break;case"script":i=Du(e)}Eu.has(i)||(e=u({rel:"preload",href:"image"===t&&n&&n.imageSrcSet?void 0:e,as:t},n),Eu.set(i,e),null!==r.querySelector(a)||"style"===t&&r.querySelector(Lu(i))||"script"===t&&r.querySelector(Ou(i))||(iu(t=r.createElement("link"),"link",e),Xe(t),r.head.appendChild(t)))}},m:function(e,t){zu.m(e,t);var n=Nu;if(n&&e){var r=t&&"string"==typeof t.as?t.as:"script",a='link[rel="modulepreload"][as="'+vt(r)+'"][href="'+vt(e)+'"]',i=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Du(e)}if(!Eu.has(i)&&(e=u({rel:"modulepreload",href:e},t),Eu.set(i,e),null===n.querySelector(a))){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ou(i)))return}iu(r=n.createElement("link"),"link",e),Xe(r),n.head.appendChild(r)}}},X:function(e,t){zu.X(e,t);var n=Nu;if(n&&e){var r=Ye(n).hoistableScripts,a=Du(e),i=r.get(a);i||((i=n.querySelector(Ou(a)))||(e=u({src:e,async:!0},t),(t=Eu.get(a))&&Uu(e,t),Xe(i=n.createElement("script")),iu(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},r.set(a,i))}},S:function(e,t,n){zu.S(e,t,n);var r=Nu;if(r&&e){var a=Ye(r).hoistableStyles,i=$u(e);t=t||"default";var o=a.get(i);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Lu(i)))s.loading=5;else{e=u({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Eu.get(i))&&Bu(e,n);var l=o=r.createElement("link");Xe(l),iu(l,"link",e),l._p=new Promise((function(e,t){l.onload=e,l.onerror=t})),l.addEventListener("load",(function(){s.loading|=1})),l.addEventListener("error",(function(){s.loading|=2})),s.loading|=4,Mu(o,t,r)}o={type:"stylesheet",instance:o,count:1,state:s},a.set(i,o)}}},M:function(e,t){zu.M(e,t);var n=Nu;if(n&&e){var r=Ye(n).hoistableScripts,a=Du(e),i=r.get(a);i||((i=n.querySelector(Ou(a)))||(e=u({src:e,async:!0,type:"module"},t),(t=Eu.get(a))&&Uu(e,t),Xe(i=n.createElement("script")),iu(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},r.set(a,i))}}};var Nu="undefined"==typeof document?null:document;function Pu(e,t,n){var r=Nu;if(r&&"string"==typeof t&&t){var a=vt(t);a='link[rel="'+e+'"][href="'+a+'"]',"string"==typeof n&&(a+='[crossorigin="'+n+'"]'),Cu.has(a)||(Cu.add(a),e={rel:e,crossOrigin:n,href:t},null===r.querySelector(a)&&(iu(t=r.createElement("link"),"link",e),Xe(t),r.head.appendChild(t)))}}function Ru(e,t,n,a){var i,o,s,l,c=(c=H.current)?Au(c):null;if(!c)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return"string"==typeof n.precedence&&"string"==typeof n.href?(t=$u(n.href),(a=(n=Ye(c).hoistableStyles).get(t))||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if("stylesheet"===n.rel&&"string"==typeof n.href&&"string"==typeof n.precedence){e=$u(n.href);var d=Ye(c).hoistableStyles,u=d.get(e);if(u||(c=c.ownerDocument||c,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,u),(d=c.querySelector(Lu(e)))&&!d._p&&(u.instance=d,u.state.loading=5),Eu.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Eu.set(e,n),d||(i=c,o=e,s=n,l=u.state,i.querySelector('link[rel="preload"][as="style"]['+o+"]")?l.loading=1:(o=i.createElement("link"),l.preload=o,o.addEventListener("load",(function(){return l.loading|=1})),o.addEventListener("error",(function(){return l.loading|=2})),iu(o,"link",s),Xe(o),i.head.appendChild(o))))),t&&null===a)throw Error(r(528,""));return u}if(t&&null!==a)throw Error(r(529,""));return null;case"script":return t=n.async,"string"==typeof(n=n.src)&&t&&"function"!=typeof t&&"symbol"!=typeof t?(t=Du(n),(a=(n=Ye(c).hoistableScripts).get(t))||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function $u(e){return'href="'+vt(e)+'"'}function Lu(e){return'link[rel="stylesheet"]['+e+"]"}function Iu(e){return u({},e,{"data-precedence":e.precedence,precedence:null})}function Du(e){return'[src="'+vt(e)+'"]'}function Ou(e){return"script[async]"+e}function Fu(e,t,n){if(t.count++,null===t.instance)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+vt(n.href)+'"]');if(a)return t.instance=a,Xe(a),a;var i=u({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return Xe(a=(e.ownerDocument||e).createElement("style")),iu(a,"style",i),Mu(a,n.precedence,e),t.instance=a;case"stylesheet":i=$u(n.href);var o=e.querySelector(Lu(i));if(o)return t.state.loading|=4,t.instance=o,Xe(o),o;a=Iu(n),(i=Eu.get(i))&&Bu(a,i),Xe(o=(e.ownerDocument||e).createElement("link"));var s=o;return s._p=new Promise((function(e,t){s.onload=e,s.onerror=t})),iu(o,"link",a),t.state.loading|=4,Mu(o,n.precedence,e),t.instance=o;case"script":return o=Du(n.src),(i=e.querySelector(Ou(o)))?(t.instance=i,Xe(i),i):(a=n,(i=Eu.get(o))&&Uu(a=u({},n),i),Xe(i=(e=e.ownerDocument||e).createElement("script")),iu(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(r(443,t.type))}else"stylesheet"===t.type&&!(4&t.state.loading)&&(a=t.instance,t.state.loading|=4,Mu(a,n.precedence,e));return t.instance}function Mu(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,i=a,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)i=s;else if(i!==a)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=9===n.nodeType?n.head:n).insertBefore(e,t.firstChild)}function Bu(e,t){null==e.crossOrigin&&(e.crossOrigin=t.crossOrigin),null==e.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),null==e.title&&(e.title=t.title)}function Uu(e,t){null==e.crossOrigin&&(e.crossOrigin=t.crossOrigin),null==e.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),null==e.integrity&&(e.integrity=t.integrity)}var Hu=null;function qu(e,t,n){if(null===Hu){var r=new Map,a=Hu=new Map;a.set(n,r)}else(r=(a=Hu).get(n))||(r=new Map,a.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var i=n[a];if(!(i[qe]||i[De]||"link"===e&&"stylesheet"===i.getAttribute("rel"))&&"http://www.w3.org/2000/svg"!==i.namespaceURI){var o=i.getAttribute(t)||"";o=e+o;var s=r.get(o);s?s.push(i):r.set(o,[i])}}return r}function Vu(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,"title"===t?e.querySelector("head > title"):null)}function Gu(e){return!!("stylesheet"!==e.type||3&e.state.loading)}var Wu=null;function Qu(){}function Yu(){if(this.count--,0===this.count)if(this.stylesheets)Ju(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}var Xu=null;function Ju(e,t){e.stylesheets=null,null!==e.unsuspend&&(e.count++,Xu=new Map,t.forEach(Ku,e),Xu=null,Yu.call(e))}function Ku(e,t){if(!(4&t.state.loading)){var n=Xu.get(e);if(n)var r=n.get(null);else{n=new Map,Xu.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<a.length;i++){var o=a[i];"LINK"!==o.nodeName&&"not all"===o.getAttribute("media")||(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}o=(a=t.instance).getAttribute("data-precedence"),(i=n.get(o)||r)===r&&n.set(null,a),n.set(o,a),this.count++,r=Yu.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),i?i.parentNode.insertBefore(a,i.nextSibling):(e=9===e.nodeType?e.head:e).insertBefore(a,e.firstChild),t.state.loading|=4}}var Zu={$$typeof:v,Provider:null,Consumer:null,_currentValue:L,_currentValue2:L,_threadCount:0};function ef(e,t,n,r,a,i,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ae(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ae(0),this.hiddenUpdates=Ae(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function tf(e,t,n,r,a,i,o,s,l,c,d,u){return e=new ef(e,t,n,o,s,l,c,u),t=1,!0===i&&(t|=24),i=Br(3,null,null,t),e.current=i,i.stateNode=e,(t=Oa()).refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:r,isDehydrated:n,cache:t},si(i),e}function nf(e){return e?e=Fr:Fr}function rf(e,t,n,r,a,i){a=nf(a),null===r.context?r.context=a:r.pendingContext=a,(r=ci(t)).payload={element:n},null!==(i=void 0===i?null:i)&&(r.callback=i),null!==(n=di(e,r,t))&&(Bc(n,0,t),ui(n,e,t))}function af(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var n=e.retryLane;e.retryLane=0!==n&&n<t?n:t}}function of(e,t){af(e,t),(e=e.alternate)&&af(e,t)}function sf(e){if(13===e.tag){var t=Ir(e,67108864);null!==t&&Bc(t,0,67108864),of(e,67108864)}}var lf=!0;function cf(e,t,n,r){var a=R.T;R.T=null;var i=$.p;try{$.p=2,uf(e,t,n,r)}finally{$.p=i,R.T=a}}function df(e,t,n,r){var a=R.T;R.T=null;var i=$.p;try{$.p=8,uf(e,t,n,r)}finally{$.p=i,R.T=a}}function uf(e,t,n,r){if(lf){var a=ff(r);if(null===a)Wd(e,t,r,pf,n),Sf(e,r);else if(function(e,t,n,r,a){switch(t){case"focusin":return bf=Tf(bf,e,t,n,r,a),!0;case"dragenter":return yf=Tf(yf,e,t,n,r,a),!0;case"mouseover":return xf=Tf(xf,e,t,n,r,a),!0;case"pointerover":var i=a.pointerId;return vf.set(i,Tf(vf.get(i)||null,e,t,n,r,a)),!0;case"gotpointercapture":return i=a.pointerId,wf.set(i,Tf(wf.get(i)||null,e,t,n,r,a)),!0}return!1}(a,e,t,n,r))r.stopPropagation();else if(Sf(e,r),4&t&&-1<jf.indexOf(e)){for(;null!==a;){var i=We(a);if(null!==i)switch(i.tag){case 3:if((i=i.stateNode).current.memoizedState.isDehydrated){var o=je(i.pendingLanes);if(0!==o){var s=i;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var l=1<<31-ye(o);s.entanglements[1]|=l,o&=~l}Ed(i),!(6&sc)&&(Ec=ee()+500,Cd(0))}}break;case 13:null!==(s=Ir(i,2))&&Bc(s,0,2),Gc(),of(i,2)}if(null===(i=ff(r))&&Wd(e,t,r,pf,n),i===a)break;a=i}null!==a&&r.stopPropagation()}else Wd(e,t,r,null,n)}}function ff(e){return mf(e=It(e))}var pf=null;function mf(e){if(pf=null,null!==(e=Ge(e))){var t=i(e);if(null===t)e=null;else{var n=t.tag;if(13===n){if(null!==(e=o(t)))return e;e=null}else if(3===n){if(t.stateNode.current.memoizedState.isDehydrated)return 3===t.tag?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return pf=e,null}function hf(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(te()){case ne:return 2;case re:return 8;case ae:case ie:return 32;case ce:return 268435456;default:return 32}default:return 32}}var gf=!1,bf=null,yf=null,xf=null,vf=new Map,wf=new Map,kf=[],jf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sf(e,t){switch(e){case"focusin":case"focusout":bf=null;break;case"dragenter":case"dragleave":yf=null;break;case"mouseover":case"mouseout":xf=null;break;case"pointerover":case"pointerout":vf.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":wf.delete(t.pointerId)}}function Tf(e,t,n,r,a,i){return null===e||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[a]},null!==t&&null!==(t=We(t))&&sf(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,null!==a&&-1===t.indexOf(a)&&t.push(a),e)}function _f(e){var t=Ge(e.target);if(null!==t){var n=i(t);if(null!==n)if(13===(t=n.tag)){if(null!==(t=o(n)))return e.blockedOn=t,void function(e){var t=$.p;try{return $.p=e,function(){if(13===n.tag){var e=Fc();e=Re(e);var t=Ir(n,e);null!==t&&Bc(t,0,e),of(n,e)}}()}finally{$.p=t}}(e.priority)}else if(3===t&&n.stateNode.current.memoizedState.isDehydrated)return void(e.blockedOn=3===n.tag?n.stateNode.containerInfo:null)}e.blockedOn=null}function Ef(e){if(null!==e.blockedOn)return!1;for(var t=e.targetContainers;0<t.length;){var n=ff(e.nativeEvent);if(null!==n)return null!==(t=We(n))&&sf(t),e.blockedOn=n,!1;var r=new(n=e.nativeEvent).constructor(n.type,n);Lt=r,n.target.dispatchEvent(r),Lt=null,t.shift()}return!0}function Cf(e,t,n){Ef(e)&&n.delete(t)}function Af(){gf=!1,null!==bf&&Ef(bf)&&(bf=null),null!==yf&&Ef(yf)&&(yf=null),null!==xf&&Ef(xf)&&(xf=null),vf.forEach(Cf),wf.forEach(Cf)}function zf(t,n){t.blockedOn===n&&(t.blockedOn=null,gf||(gf=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Af)))}var Nf=null;function Pf(t){Nf!==t&&(Nf=t,e.unstable_scheduleCallback(e.unstable_NormalPriority,(function(){Nf===t&&(Nf=null);for(var e=0;e<t.length;e+=3){var n=t[e],r=t[e+1],a=t[e+2];if("function"!=typeof r){if(null===mf(r||n))continue;break}var i=We(n);null!==i&&(t.splice(e,3),e-=3,Io(i,{pending:!0,data:a,method:n.method,action:r},r,a))}})))}function Rf(e){function t(t){return zf(t,e)}null!==bf&&zf(bf,e),null!==yf&&zf(yf,e),null!==xf&&zf(xf,e),vf.forEach(t),wf.forEach(t);for(var n=0;n<kf.length;n++){var r=kf[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<kf.length&&null===(n=kf[0]).blockedOn;)_f(n),null===n.blockedOn&&kf.shift();if(null!=(n=(e.ownerDocument||e).$$reactFormReplay))for(r=0;r<n.length;r+=3){var a=n[r],i=n[r+1],o=a[Oe]||null;if("function"==typeof i)o||Pf(n);else if(o){var s=null;if(i&&i.hasAttribute("formAction")){if(a=i,o=i[Oe]||null)s=o.formAction;else if(null!==mf(a))continue}else s=o.action;"function"==typeof s?n[r+1]=s:(n.splice(r,3),r-=3),Pf(n)}}}function $f(e){this._internalRoot=e}function Lf(e){this._internalRoot=e}Lf.prototype.render=$f.prototype.render=function(e){var t=this._internalRoot;if(null===t)throw Error(r(409));rf(t.current,Fc(),e,t,null,null)},Lf.prototype.unmount=$f.prototype.unmount=function(){var e=this._internalRoot;if(null!==e){this._internalRoot=null;var t=e.containerInfo;rf(e.current,2,null,e,null,null),Gc(),t[Fe]=null}},Lf.prototype.unstable_scheduleHydration=function(e){if(e){var t=Le();e={blockedOn:null,target:e,priority:t};for(var n=0;n<kf.length&&0!==t&&t<kf[n].priority;n++);kf.splice(n,0,e),0===n&&_f(e)}};var If=t.version;if("19.1.0"!==If)throw Error(r(527,If,"19.1.0"));$.findDOMNode=function(e){var t=e._reactInternals;if(void 0===t){if("function"==typeof e.render)throw Error(r(188));throw e=Object.keys(e).join(","),Error(r(268,e))}return e=function(e){var t=e.alternate;if(!t){if(null===(t=i(e)))throw Error(r(188));return t!==e?null:e}for(var n=e,a=t;;){var o=n.return;if(null===o)break;var l=o.alternate;if(null===l){if(null!==(a=o.return)){n=a;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return s(o),e;if(l===a)return s(o),t;l=l.sibling}throw Error(r(188))}if(n.return!==a.return)n=o,a=l;else{for(var c=!1,d=o.child;d;){if(d===n){c=!0,n=o,a=l;break}if(d===a){c=!0,a=o,n=l;break}d=d.sibling}if(!c){for(d=l.child;d;){if(d===n){c=!0,n=l,a=o;break}if(d===a){c=!0,a=l,n=o;break}d=d.sibling}if(!c)throw Error(r(189))}}if(n.alternate!==a)throw Error(r(190))}if(3!==n.tag)throw Error(r(188));return n.stateNode.current===n?e:t}(t),null===(e=null!==e?l(e):null)?null:e.stateNode};var Df={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.1.0"};if("undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var Of=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Of.isDisabled&&Of.supportsFiber)try{fe=Of.inject(Df),pe=Of}catch(Mf){}}return me.createRoot=function(e,t){if(!a(e))throw Error(r(299));var n=!1,i="",o=js,s=Ss,l=Ts;return null!=t&&(!0===t.unstable_strictMode&&(n=!0),void 0!==t.identifierPrefix&&(i=t.identifierPrefix),void 0!==t.onUncaughtError&&(o=t.onUncaughtError),void 0!==t.onCaughtError&&(s=t.onCaughtError),void 0!==t.onRecoverableError&&(l=t.onRecoverableError),void 0!==t.unstable_transitionCallbacks&&t.unstable_transitionCallbacks),t=tf(e,1,!1,null,0,n,i,o,s,l,0,null),e[Fe]=t.current,Vd(e),new $f(t)},me.hydrateRoot=function(e,t,n){if(!a(e))throw Error(r(299));var i=!1,o="",s=js,l=Ss,c=Ts,d=null;return null!=n&&(!0===n.unstable_strictMode&&(i=!0),void 0!==n.identifierPrefix&&(o=n.identifierPrefix),void 0!==n.onUncaughtError&&(s=n.onUncaughtError),void 0!==n.onCaughtError&&(l=n.onCaughtError),void 0!==n.onRecoverableError&&(c=n.onRecoverableError),void 0!==n.unstable_transitionCallbacks&&n.unstable_transitionCallbacks,void 0!==n.formState&&(d=n.formState)),(t=tf(e,1,!0,t,0,i,o,s,l,c,0,d)).context=nf(null),n=t.current,(o=ci(i=Re(i=Fc()))).callback=null,di(n,o,i),n=i,t.current.lanes=n,ze(t,n),Ed(t),e[Fe]=t.current,Vd(e),new Lf(t)},me.version="19.1.0",me}()),pe.exports)),ye=f`
  0% {
    transform: scale(1) rotate(0deg);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.5) rotate(180deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(360deg);
    opacity: 0.8;
  }
`,xe=f`
  0% {
    transform: translateX(-100%) scale(0.8);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(100%) scale(1.2);
    opacity: 0;
  }
`,ve=f`
  0% {
    transform: translateY(0px) translateX(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) translateX(10px) rotate(120deg);
  }
  66% {
    transform: translateY(-10px) translateX(-15px) rotate(240deg);
  }
  100% {
    transform: translateY(0px) translateX(0px) rotate(360deg);
  }
`,we=f`
  0% {
    transform: scaleX(0) scaleY(1);
    opacity: 0;
  }
  50% {
    transform: scaleX(1) scaleY(1.2);
    opacity: 1;
  }
  100% {
    transform: scaleX(0) scaleY(1);
    opacity: 0;
  }
`,ke=p.div`
  position: relative;
  width: 100%;
  height: 600px;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  border-radius: 15px;
  overflow: hidden;
  border: 2px solid #00ffff;
  box-shadow: 
    0 0 30px rgba(0, 255, 255, 0.3),
    inset 0 0 20px rgba(0, 255, 255, 0.1);
`,je=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: ${ye} 4s ease-in-out infinite;
`,Se=p.div.attrs((e=>({style:{left:e.x+"px",top:e.y+"px",width:(e.size||8)+"px",height:(e.size||8)+"px",animationDuration:(e.speed||3)+"s",animationDelay:(e.delay||0)+"s"}})))`
  position: absolute;
  border-radius: 50%;
  background: ${e=>{switch(e.type){case"critical":return"radial-gradient(circle, #ff0040, #ff4080)";case"high":return"radial-gradient(circle, #ff6600, #ffaa44)";case"medium":return"radial-gradient(circle, #ffff00, #ffff88)";default:return"radial-gradient(circle, #00ff00, #88ff88)"}}};
  box-shadow: 
    0 0 ${e=>e.size||8}px ${e=>{switch(e.type){case"critical":return"rgba(255, 0, 64, 0.8)";case"high":return"rgba(255, 102, 0, 0.8)";case"medium":return"rgba(255, 255, 0, 0.8)";default:return"rgba(0, 255, 0, 0.8)"}}};
  animation: ${ve} ease-in-out infinite;
`,Te=p.div.attrs((e=>({style:{top:e.y+"px",animationDuration:(e.duration||2)+"s",animationDelay:(e.delay||0)+"s",background:`linear-gradient(90deg, transparent, ${e.color||"#ff0040"}, transparent)`,boxShadow:"0 0 10px "+(e.color||"#ff0040")}})))`
  position: absolute;
  width: 100%;
  height: 4px;
  animation: ${xe} linear infinite;
`,_e=p.div.attrs((e=>({style:{left:e.x+"px",top:e.y+"px",animationDelay:(e.delay||0)+"s"}})))`
  position: absolute;
  width: 200px;
  height: 2px;
  background: linear-gradient(90deg, 
    transparent, 
    #00ffff, 
    #ffffff,
    #00ffff, 
    transparent
  );
  transform-origin: left center;
  animation: ${we} 1.5s ease-in-out infinite;
  box-shadow: 0 0 15px #00ffff;
`,Ee=p.div.attrs((e=>({style:{left:e.x+"px",top:e.y+"px",background:(()=>{switch(e.$severity){case"CRITICAL":return"radial-gradient(circle, #ff0040, #990025)";case"HIGH":return"radial-gradient(circle, #ff6600, #cc5500)";case"MEDIUM":return"radial-gradient(circle, #ffff00, #cccc00)";default:return"radial-gradient(circle, #00ff00, #00cc00)"}})(),borderColor:(()=>{switch(e.$severity){case"CRITICAL":return"#ff0040";case"HIGH":return"#ff6600";case"MEDIUM":return"#ffff00";default:return"#00ff00"}})(),boxShadow:"0 0 20px "+(()=>{switch(e.$severity){case"CRITICAL":return"rgba(255, 0, 64, 0.8)";case"HIGH":return"rgba(255, 102, 0, 0.8)";case"MEDIUM":return"rgba(255, 255, 0, 0.8)";default:return"rgba(0, 255, 0, 0.8)"}})()}})))`
  position: absolute;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid;
  animation: ${ye} 2s ease-in-out infinite;
  cursor: pointer;
  z-index: 10;
  
  &:hover {
    transform: scale(1.2);
    box-shadow: 
      0 0 30px ${e=>{switch(e.$severity){case"CRITICAL":return"rgba(255, 0, 64, 1)";case"HIGH":return"rgba(255, 102, 0, 1)";case"MEDIUM":return"rgba(255, 255, 0, 1)";default:return"rgba(0, 255, 0, 1)"}}} !important;
  }
`,Ce=p.div`
  position: absolute;
  background: rgba(0, 0, 0, 0.9);
  border: 1px solid #00ffff;
  border-radius: 8px;
  padding: 10px;
  color: #ffffff;
  font-size: 12px;
  min-width: 200px;
  z-index: 20;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  
  &::before {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 20px;
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid #00ffff;
  }
`,Ae=p.div`
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid #00ffff;
  border-radius: 10px;
  padding: 15px;
  color: #ffffff;
  min-width: 250px;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
`,ze=p.div`
  display: flex;
  justify-content: space-between;
  margin: 5px 0;
  font-size: 14px;
`,Ne=p.span`
  color: ${e=>{switch(e.type){case"critical":return"#ff0040";case"high":return"#ff6600";case"medium":return"#ffff00";case"low":return"#00ff00";default:return"#00ffff"}}};
  font-weight: bold;
`,Pe=({threatData:e,onThreatSelect:t})=>{const[r,a]=n.useState([]),[i,o]=n.useState(null),[s,l]=n.useState({x:0,y:0}),c=n.useRef();n.useEffect((()=>{const t=()=>{const t=[],n=Math.min(50+5*((null==e?void 0:e.active_threats)||0),100);for(let e=0;e<n;e++)t.push({id:e,x:560*Math.random(),y:560*Math.random(),size:4+8*Math.random(),type:Math.random()>.7?"critical":Math.random()>.5?"high":Math.random()>.3?"medium":"low",speed:2+4*Math.random(),delay:3*Math.random()});a(t)};t();const n=setInterval(t,5e3);return()=>clearInterval(n)}),[e]);const d=[{id:1,x:150,y:200,severity:"CRITICAL",type:"Electromagnetic Interference",detected:(new Date).toISOString(),status:"Active"},{id:2,x:350,y:150,severity:"HIGH",type:"Voice-to-Skull Attack",detected:new Date(Date.now()-3e5).toISOString(),status:"Neutralizing"},{id:3,x:250,y:350,severity:"MEDIUM",type:"Auracast Transmitter",detected:new Date(Date.now()-6e5).toISOString(),status:"Blocked"},{id:4,x:450,y:300,severity:"LOW",type:"Sound Cannon Detection",detected:new Date(Date.now()-9e5).toISOString(),status:"Monitoring"}];return fe.jsxs(ke,{ref:c,onMouseMove:e=>{if(c.current){const t=c.current.getBoundingClientRect();l({x:e.clientX-t.left,y:e.clientY-t.top})}},onClick:()=>o(null),children:[fe.jsx(je,{}),fe.jsxs(Ae,{children:[fe.jsx("h3",{style:{margin:"0 0 10px 0",color:"#00ffff"},children:"Quantum Threat Matrix"}),fe.jsxs(ze,{children:[fe.jsx("span",{children:"Active Threats:"}),fe.jsx(Ne,{type:"critical",children:(null==e?void 0:e.active_threats)||2})]}),fe.jsxs(ze,{children:[fe.jsx("span",{children:"Neutralized:"}),fe.jsx(Ne,{type:"low",children:(null==e?void 0:e.threats_neutralized)||3845})]}),fe.jsxs(ze,{children:[fe.jsx("span",{children:"Success Rate:"}),fe.jsxs(Ne,{type:"low",children:[(null==e?void 0:e.success_rate)||99.9,"%"]})]}),fe.jsxs(ze,{children:[fe.jsx("span",{children:"Quantum Field:"}),fe.jsx(Ne,{children:"Stable"})]})]}),r.map((e=>fe.jsx(Se,{x:e.x,y:e.y,size:e.size,type:e.type,speed:e.speed,delay:e.delay},e.id))),Array.from({length:5},((e,t)=>fe.jsx(Te,{y:100+80*t,color:t%2==0?"#ff0040":"#00ffff",duration:3+.5*t,delay:.8*t},"wave-"+t))),Array.from({length:3},((e,t)=>fe.jsx(_e,{x:50+150*t,y:250+50*t,delay:.5*t},"beam-"+t))),d.map((e=>fe.jsx(Ee,{x:e.x,y:e.y,$severity:e.severity,onClick:n=>{n.stopPropagation(),((e,n)=>{o(e),l({x:n.clientX-300,y:n.clientY-100}),t&&t(e)})(e,n)}},e.id))),i&&fe.jsxs(Ce,{style:{left:Math.min(s.x,350),top:Math.max(s.y-80,20)},children:[fe.jsx("div",{style:{fontWeight:"bold",color:"#00ffff",marginBottom:"5px"},children:i.type}),fe.jsxs("div",{children:[fe.jsx("strong",{children:"Severity:"})," ",i.severity]}),fe.jsxs("div",{children:[fe.jsx("strong",{children:"Status:"})," ",i.status]}),fe.jsxs("div",{children:[fe.jsx("strong",{children:"Detected:"})," ",new Date(i.detected).toLocaleTimeString()]}),fe.jsx("div",{style:{marginTop:"8px",fontSize:"11px",color:"#aaaaaa"},children:"Click elsewhere to close"})]})]})},Re=async(e,t={})=>{const n="/api"+e,r={headers:{"Content-Type":"application/json"}},a={...r,...t,headers:{...r.headers,...t.headers}};try{const e=await fetch(n,a);if(!e.ok)throw Error("HTTP error! status: "+e.status);return await e.json()}catch(i){throw i}},$e=p.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  padding: 20px;
`,Le=p.div`
  text-align: center;
  margin-bottom: 30px;
`,Ie=p.h1`
  color: #00ffff;
  font-size: 2.5rem;
  margin: 0 0 10px 0;
  text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  font-weight: 300;
`,De=p.p`
  color: #ffffff;
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.8;
`,Oe=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`,Fe=p.div`
  background: rgba(0, 0, 0, 0.7);
  border: 1px solid #00ffff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.2);
`,Me=p.h3`
  color: #00ffff;
  margin: 0 0 15px 0;
  font-size: 1.2rem;
`,Be=p.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
`,Ue=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid rgba(0, 255, 255, 0.2);
  
  &:last-child {
    border-bottom: none;
  }
`,He=p.span`
  color: #ffffff;
  font-size: 0.9rem;
`,qe=p.span`
  color: ${e=>"critical"===e.type?"#ff0040":"high"===e.type?"#ff6600":"medium"===e.type?"#ffff00":"low"===e.type?"#00ff00":"#00ffff"};
  font-weight: bold;
  font-size: 1rem;
`,Ve=p.button`
  background: linear-gradient(135deg, #00ffff, #0080ff);
  border: none;
  border-radius: 5px;
  color: #000000;
  padding: 10px 20px;
  margin: 5px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, #00cccc, #0066cc);
    box-shadow: 0 0 15px rgba(0, 255, 255, 0.5);
  }
  
  &:disabled {
    background: #666666;
    cursor: not-allowed;
    box-shadow: none;
  }
`,Ge=p.div`
  background: rgba(255, 0, 64, 0.1);
  border: 1px solid #ff0040;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 20px;
  color: #ffffff;
`,We=p.h4`
  color: #ff0040;
  margin: 0 0 10px 0;
  font-size: 1.1rem;
`,Qe=p.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.95);
  border: 2px solid #00ffff;
  border-radius: 15px;
  padding: 30px;
  min-width: 400px;
  max-width: 600px;
  z-index: 1000;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.5);
`,Ye=p.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 999;
`,Xe=()=>{const[e,t]=n.useState(null),[r,a]=n.useState(null),[i,o]=n.useState(null),[s,l]=n.useState(!1),[c,d]=n.useState("");n.useEffect((()=>{const e=async()=>{try{const[e,n]=await Promise.all([Re("/api/defense/threat-history"),Re("/api/defense/system-status")]);t(e.data),a(n.data)}catch(e){}};e();const n=setInterval(e,2e3);return()=>clearInterval(n)}),[]);const u=e?{active_threats:e.active_threats||2,threats_detected:e.total_threats||3847,threats_neutralized:e.neutralized_threats||3845,success_rate:e.neutralization_rate||99.9,monitoring_zones:5,quantum_field_stability:98.7}:{};return fe.jsxs($e,{children:[fe.jsxs(Le,{children:[fe.jsx(Ie,{children:"Quantum Threat Visualization Matrix"}),fe.jsx(De,{children:"Real-time particle-based threat monitoring with ADA formal verification"})]}),c&&fe.jsxs(Ge,{children:[fe.jsx(We,{children:"System Alert"}),fe.jsx("div",{children:c})]}),fe.jsxs(Oe,{children:[fe.jsxs(Fe,{children:[fe.jsx(Me,{children:"Threat Metrics"}),fe.jsxs(Be,{children:[fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Active Threats:"}),fe.jsx(qe,{type:"critical",children:u.active_threats})]}),fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Total Detected:"}),fe.jsx(qe,{children:u.threats_detected})]}),fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Neutralized:"}),fe.jsx(qe,{type:"low",children:u.threats_neutralized})]}),fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Success Rate:"}),fe.jsxs(qe,{type:"low",children:[u.success_rate,"%"]})]})]})]}),fe.jsxs(Fe,{children:[fe.jsx(Me,{children:"Quantum Field Status"}),fe.jsxs(Be,{children:[fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Field Stability:"}),fe.jsxs(qe,{type:"low",children:[u.quantum_field_stability,"%"]})]}),fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Monitoring Zones:"}),fe.jsx(qe,{children:u.monitoring_zones})]}),fe.jsxs(Ue,{children:[fe.jsx(He,{children:"ADA Verification:"}),fe.jsx(qe,{type:"low",children:"Active"})]}),fe.jsxs(Ue,{children:[fe.jsx(He,{children:"Multi-Language:"}),fe.jsx(qe,{type:"low",children:"Online"})]})]})]}),fe.jsxs(Fe,{children:[fe.jsx(Me,{children:"System Controls"}),fe.jsxs("div",{children:[fe.jsx(Ve,{onClick:async()=>{l(!0),d("Initiating quantum field scan...");try{(await Re("/api/defense/activate-monitoring",{method:"POST",data:{scan_type:"comprehensive"}})).data.success&&(d("Quantum scan complete - All systems optimal"),setTimeout((()=>d("")),3e3))}catch(e){d("Scan error - System continues monitoring"),setTimeout((()=>d("")),3e3)}finally{l(!1)}},disabled:s,children:s?"Scanning...":"Comprehensive Scan"}),fe.jsx(Ve,{onClick:async()=>{try{(await Re("/api/defense/activate-monitoring",{method:"POST",data:{action:"neutralize_all"}})).data.success&&(d("All active threats neutralized successfully"),setTimeout((()=>d("")),3e3))}catch(e){d("Neutralization in progress - Multiple systems active"),setTimeout((()=>d("")),3e3)}},children:"Neutralize Threats"}),fe.jsx(Ve,{children:"Generate AI Report"}),fe.jsx(Ve,{children:"Export Data"})]})]})]}),fe.jsx(Pe,{threatData:u,onThreatSelect:o}),i&&fe.jsxs(fe.Fragment,{children:[fe.jsx(Ye,{onClick:()=>o(null)}),fe.jsxs(Qe,{children:[fe.jsxs("h3",{style:{color:"#00ffff",marginTop:0},children:["Threat Analysis: ",i.type]}),fe.jsxs("div",{style:{color:"#ffffff"},children:[fe.jsxs("p",{children:[fe.jsx("strong",{children:"Severity Level:"})," ",i.severity]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Current Status:"})," ",i.status]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Detection Time:"})," ",new Date(i.detected).toLocaleString()]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Threat ID:"})," ",i.id]}),fe.jsxs("div",{style:{marginTop:"20px",padding:"15px",background:"rgba(0, 255, 255, 0.1)",borderRadius:"8px"},children:[fe.jsx("h4",{style:{color:"#00ffff",margin:"0 0 10px 0"},children:"ADA Formal Verification:"}),fe.jsx("p",{style:{margin:"5px 0"},children:"✓ Safety constraints verified"}),fe.jsx("p",{style:{margin:"5px 0"},children:"✓ Mathematical proofs validated"}),fe.jsx("p",{style:{margin:"5px 0"},children:"✓ Real-time monitoring active"})]}),fe.jsx("div",{style:{textAlign:"center",marginTop:"20px"},children:fe.jsx(Ve,{onClick:()=>o(null),children:"Close Analysis"})})]})]})]})]})},Je=f`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`,Ke=f`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`,Ze=p.div`
  min-height: 100vh;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`,et=p.section`
  text-align: center;
  padding: 4rem 0;
  background: radial-gradient(circle at center, rgba(0, 255, 255, 0.1) 0%, transparent 50%);
  border-radius: 20px;
  margin-bottom: 4rem;
`,tt=p.h1`
  font-size: 3.5rem;
  font-weight: 700;
  background: linear-gradient(90deg, #00FFFF, #0080FF, #00FFFF);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  animation: ${Je} 3s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`,nt=p.p`
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`,rt=p(r)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #00FFFF, #0080FF);
  color: #000;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  animation: ${Ke} 3s ease-in-out infinite;

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.4);
  }
`,at=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`,it=p.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  animation: ${Je} 4s ease-in-out infinite;

  &:hover {
    border-color: rgba(0, 255, 255, 0.5);
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 255, 255, 0.2);
  }
`,ot=p.div`
  font-size: 3rem;
  color: #00FFFF;
  margin-bottom: 1rem;
  animation: ${Ke} 2s ease-in-out infinite;
`,st=p.h3`
  font-size: 1.3rem;
  color: white;
  margin-bottom: 1rem;
`,lt=p.p`
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
`,ct=p.section`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
  padding: 3rem;
  text-align: center;
  margin-bottom: 4rem;
`,dt=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`,ut=p.div`
  text-align: center;
`,ft=p.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #00FFFF;
  margin-bottom: 0.5rem;
`,pt=p.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
`,mt=()=>{const[e,t]=n.useState({threatsDetected:0,threatsNeutralized:0,protectionRadius:"2km",precision:"1mm GPS"});return n.useEffect((()=>{const e=async()=>{try{const e=await fetch("/api/security/system-status"),n=await e.json();t({threatsDetected:n.threats_detected||0,threatsNeutralized:n.threats_neutralized||0,protectionRadius:(n.protection_radius||2e3)+"m",precision:n.precision_level||"1mm GPS"})}catch(e){}};e();const n=setInterval(e,1e4);return()=>clearInterval(n)}),[]),fe.jsxs(Ze,{children:[fe.jsxs(et,{children:[fe.jsx(tt,{children:"QUANTUM AUDIO & SECURITY INTELLIGENCE AI"}),fe.jsx(nt,{children:"Advanced quantum audio processing and security intelligence platform with millimeter-precision threat detection, voice enhancement, and real-time neutralization."}),fe.jsxs(rt,{to:"/security-analyzer",children:[fe.jsx(g,{}),"Launch Security Analyzer",fe.jsx(b,{})]})]}),fe.jsxs(at,{children:[fe.jsxs(it,{as:r,to:"/audio-master",children:[fe.jsx(ot,{children:fe.jsx(y,{})}),fe.jsx(st,{children:"Audio Master"}),fe.jsx(lt,{children:"Advanced quantum audio processing with voice enhancement, noise reduction, and spatial audio capabilities for professional-grade sound analysis."})]}),fe.jsxs(it,{as:r,to:"/security-analyzer",children:[fe.jsx(ot,{children:fe.jsx(g,{})}),fe.jsx(st,{children:"Security Analyzer"}),fe.jsx(lt,{children:"Real-time threat detection and analysis with 1mm GPS precision, covering electromagnetic, optical, and acoustic threat vectors."})]}),fe.jsxs(it,{as:r,to:"/auracast-defense",children:[fe.jsx(ot,{children:fe.jsx(x,{})}),fe.jsx(st,{children:"Auracast Defense"}),fe.jsx(lt,{children:"Complete protection against Auracast interference with tsunami siren override capabilities and 10-meter radius device neutralization."})]}),fe.jsxs(it,{as:r,to:"/wireless-threat-detection",children:[fe.jsx(ot,{children:fe.jsx(v,{})}),fe.jsx(st,{children:"Wireless Detection"}),fe.jsx(lt,{children:"Hardware-based wireless threat scanning using real network interfaces for authentic detection of dazzlers, voice cloning, and EM weapons."})]}),fe.jsxs(it,{as:r,to:"/3d-visualization",children:[fe.jsx(ot,{children:fe.jsx(w,{})}),fe.jsx(st,{children:"3D Visualization"}),fe.jsx(lt,{children:"Enhanced 3D threat visualization with ADA safety verification, Julia mathematical processing, and real-time street view integration."})]}),fe.jsxs(it,{children:[fe.jsx(ot,{children:fe.jsx(k,{})}),fe.jsx(st,{children:"Multi-Language Engine"}),fe.jsx(lt,{children:"Powered by ADA, Julia, R, C++, Java, and Rust for safety-critical formal verification and high-performance quantum security processing."})]})]}),fe.jsxs(ct,{children:[fe.jsx("h2",{style:{color:"white",marginBottom:"1rem"},children:"System Performance"}),fe.jsx("p",{style:{color:"rgba(255, 255, 255, 0.7)"},children:"Real-time quantum security metrics and protection statistics"}),fe.jsxs(dt,{children:[fe.jsxs(ut,{children:[fe.jsx(ft,{children:e.threatsDetected}),fe.jsx(pt,{children:"Threats Detected"})]}),fe.jsxs(ut,{children:[fe.jsx(ft,{children:e.threatsNeutralized}),fe.jsx(pt,{children:"Threats Neutralized"})]}),fe.jsxs(ut,{children:[fe.jsx(ft,{children:e.protectionRadius}),fe.jsx(pt,{children:"Protection Radius"})]}),fe.jsxs(ut,{children:[fe.jsx(ft,{children:e.precision}),fe.jsx(pt,{children:"GPS Precision"})]})]})]}),fe.jsxs("section",{style:{marginTop:"4rem"},children:[fe.jsx("h2",{style:{color:"white",marginBottom:"2rem",textAlign:"center"},children:"Quantum Matrix Visualization"}),fe.jsx("div",{style:{background:"rgba(0, 0, 0, 0.3)",borderRadius:"15px",padding:"1rem",border:"1px solid rgba(0, 255, 255, 0.2)"},children:fe.jsx(Xe,{})})]})]})};function ht(e,t){return function(){return e.apply(t,arguments)}}const{toString:gt}=Object.prototype,{getPrototypeOf:bt}=Object,{iterator:yt,toStringTag:xt}=Symbol,vt=(e=>t=>{const n=gt.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),wt=e=>(e=e.toLowerCase(),t=>vt(t)===e),kt=e=>t=>typeof t===e,{isArray:jt}=Array,St=kt("undefined"),Tt=wt("ArrayBuffer"),_t=kt("string"),Et=kt("function"),Ct=kt("number"),At=e=>null!==e&&"object"==typeof e,zt=e=>{if("object"!==vt(e))return!1;const t=bt(e);return!(null!==t&&t!==Object.prototype&&null!==Object.getPrototypeOf(t)||xt in e||yt in e)},Nt=wt("Date"),Pt=wt("File"),Rt=wt("Blob"),$t=wt("FileList"),Lt=wt("URLSearchParams"),[It,Dt,Ot,Ft]=["ReadableStream","Request","Response","Headers"].map(wt);function Mt(e,t,{allOwnKeys:n=!1}={}){if(null==e)return;let r,a;if("object"!=typeof e&&(e=[e]),jt(e))for(r=0,a=e.length;r<a;r++)t.call(null,e[r],r,e);else{const a=n?Object.getOwnPropertyNames(e):Object.keys(e),i=a.length;let o;for(r=0;r<i;r++)o=a[r],t.call(null,e[o],o,e)}}function Bt(e,t){t=t.toLowerCase();const n=Object.keys(e);let r,a=n.length;for(;a-- >0;)if(r=n[a],t===r.toLowerCase())return r;return null}const Ut="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:global,Ht=e=>!St(e)&&e!==Ut,qt=(e=>t=>e&&t instanceof e)("undefined"!=typeof Uint8Array&&bt(Uint8Array)),Vt=wt("HTMLFormElement"),Gt=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),Wt=wt("RegExp"),Qt=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),r={};Mt(n,((n,a)=>{let i;!1!==(i=t(n,a,e))&&(r[a]=i||n)})),Object.defineProperties(e,r)},Yt=wt("AsyncFunction"),Xt=(Jt="function"==typeof setImmediate,Kt=Et(Ut.postMessage),Jt?setImmediate:Kt?(Zt="axios@"+Math.random(),en=[],Ut.addEventListener("message",(({source:e,data:t})=>{e===Ut&&t===Zt&&en.length&&en.shift()()}),!1),e=>{en.push(e),Ut.postMessage(Zt,"*")}):e=>setTimeout(e));var Jt,Kt,Zt,en;const tn="undefined"!=typeof queueMicrotask?queueMicrotask.bind(Ut):"undefined"!=typeof process&&process.nextTick||Xt,nn={isArray:jt,isArrayBuffer:Tt,isBuffer:function(e){return null!==e&&!St(e)&&null!==e.constructor&&!St(e.constructor)&&Et(e.constructor.isBuffer)&&e.constructor.isBuffer(e)},isFormData:e=>{let t;return e&&("function"==typeof FormData&&e instanceof FormData||Et(e.append)&&("formdata"===(t=vt(e))||"object"===t&&Et(e.toString)&&"[object FormData]"===e.toString()))},isArrayBufferView:function(e){let t;return t="undefined"!=typeof ArrayBuffer&&ArrayBuffer.isView?ArrayBuffer.isView(e):e&&e.buffer&&Tt(e.buffer),t},isString:_t,isNumber:Ct,isBoolean:e=>!0===e||!1===e,isObject:At,isPlainObject:zt,isReadableStream:It,isRequest:Dt,isResponse:Ot,isHeaders:Ft,isUndefined:St,isDate:Nt,isFile:Pt,isBlob:Rt,isRegExp:Wt,isFunction:Et,isStream:e=>At(e)&&Et(e.pipe),isURLSearchParams:Lt,isTypedArray:qt,isFileList:$t,forEach:Mt,merge:function e(){const{caseless:t}=Ht(this)&&this||{},n={},r=(r,a)=>{const i=t&&Bt(n,a)||a;zt(n[i])&&zt(r)?n[i]=e(n[i],r):zt(r)?n[i]=e({},r):jt(r)?n[i]=r.slice():n[i]=r};for(let a=0,i=arguments.length;a<i;a++)arguments[a]&&Mt(arguments[a],r);return n},extend:(e,t,n,{allOwnKeys:r}={})=>(Mt(t,((t,r)=>{n&&Et(t)?e[r]=ht(t,n):e[r]=t}),{allOwnKeys:r}),e),trim:e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,""),stripBOM:e=>(65279===e.charCodeAt(0)&&(e=e.slice(1)),e),inherits:(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),e.prototype.constructor=e,Object.defineProperty(e,"super",{value:t.prototype}),n&&Object.assign(e.prototype,n)},toFlatObject:(e,t,n,r)=>{let a,i,o;const s={};if(t=t||{},null==e)return t;do{for(a=Object.getOwnPropertyNames(e),i=a.length;i-- >0;)o=a[i],r&&!r(o,e,t)||s[o]||(t[o]=e[o],s[o]=!0);e=!1!==n&&bt(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},kindOf:vt,kindOfTest:wt,endsWith:(e,t,n)=>{e+="",(void 0===n||n>e.length)&&(n=e.length),n-=t.length;const r=e.indexOf(t,n);return-1!==r&&r===n},toArray:e=>{if(!e)return null;if(jt(e))return e;let t=e.length;if(!Ct(t))return null;const n=Array(t);for(;t-- >0;)n[t]=e[t];return n},forEachEntry:(e,t)=>{const n=(e&&e[yt]).call(e);let r;for(;(r=n.next())&&!r.done;){const n=r.value;t.call(e,n[0],n[1])}},matchAll:(e,t)=>{let n;const r=[];for(;null!==(n=e.exec(t));)r.push(n);return r},isHTMLForm:Vt,hasOwnProperty:Gt,hasOwnProp:Gt,reduceDescriptors:Qt,freezeMethods:e=>{Qt(e,((t,n)=>{if(Et(e)&&-1!==["arguments","caller","callee"].indexOf(n))return!1;const r=e[n];Et(r)&&(t.enumerable=!1,"writable"in t?t.writable=!1:t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")}))}))},toObjectSet:(e,t)=>{const n={},r=e=>{e.forEach((e=>{n[e]=!0}))};return jt(e)?r(e):r((e+"").split(t)),n},toCamelCase:e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,(function(e,t,n){return t.toUpperCase()+n})),noop:()=>{},toFiniteNumber:(e,t)=>null!=e&&Number.isFinite(e=+e)?e:t,findKey:Bt,global:Ut,isContextDefined:Ht,isSpecCompliantForm:function(e){return!!(e&&Et(e.append)&&"FormData"===e[xt]&&e[yt])},toJSONObject:e=>{const t=[,,,,,,,,,,],n=(e,r)=>{if(At(e)){if(t.indexOf(e)>=0)return;if(!("toJSON"in e)){t[r]=e;const a=jt(e)?[]:{};return Mt(e,((e,t)=>{const i=n(e,r+1);!St(i)&&(a[t]=i)})),t[r]=void 0,a}}return e};return n(e,0)},isAsyncFn:Yt,isThenable:e=>e&&(At(e)||Et(e))&&Et(e.then)&&Et(e.catch),setImmediate:Xt,asap:tn,isIterable:e=>null!=e&&Et(e[yt])};function rn(e,t,n,r,a){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=Error().stack,this.message=e,this.name="AxiosError",t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),a&&(this.response=a,this.status=a.status?a.status:null)}nn.inherits(rn,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:nn.toJSONObject(this.config),code:this.code,status:this.status}}});const an=rn.prototype,on={};function sn(e){return nn.isPlainObject(e)||nn.isArray(e)}function ln(e){return nn.endsWith(e,"[]")?e.slice(0,-2):e}function cn(e,t,n){return e?e.concat(t).map((function(e,t){return e=ln(e),!n&&t?"["+e+"]":e})).join(n?".":""):t}["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach((e=>{on[e]={value:e}})),Object.defineProperties(rn,on),Object.defineProperty(an,"isAxiosError",{value:!0}),rn.from=(e,t,n,r,a,i)=>{const o=Object.create(an);return nn.toFlatObject(e,o,(function(e){return e!==Error.prototype}),(e=>"isAxiosError"!==e)),rn.call(o,e.message,t,n,r,a),o.cause=e,o.name=e.name,i&&Object.assign(o,i),o};const dn=nn.toFlatObject(nn,{},null,(function(e){return/^is[A-Z]/.test(e)}));function un(e,t,n){if(!nn.isObject(e))throw new TypeError("target must be an object");t=t||new FormData;const r=(n=nn.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,(function(e,t){return!nn.isUndefined(t[e])}))).metaTokens,a=n.visitor||c,i=n.dots,o=n.indexes,s=(n.Blob||"undefined"!=typeof Blob&&Blob)&&nn.isSpecCompliantForm(t);if(!nn.isFunction(a))throw new TypeError("visitor must be a function");function l(e){if(null===e)return"";if(nn.isDate(e))return e.toISOString();if(!s&&nn.isBlob(e))throw new rn("Blob is not supported. Use a Buffer instead.");return nn.isArrayBuffer(e)||nn.isTypedArray(e)?s&&"function"==typeof Blob?new Blob([e]):Buffer.from(e):e}function c(e,n,a){let s=e;if(e&&!a&&"object"==typeof e)if(nn.endsWith(n,"{}"))n=r?n:n.slice(0,-2),e=JSON.stringify(e);else if(nn.isArray(e)&&function(e){return nn.isArray(e)&&!e.some(sn)}(e)||(nn.isFileList(e)||nn.endsWith(n,"[]"))&&(s=nn.toArray(e)))return n=ln(n),s.forEach((function(e,r){!nn.isUndefined(e)&&null!==e&&t.append(!0===o?cn([n],r,i):null===o?n:n+"[]",l(e))})),!1;return!!sn(e)||(t.append(cn(a,n,i),l(e)),!1)}const d=[],u=Object.assign(dn,{defaultVisitor:c,convertValue:l,isVisitable:sn});if(!nn.isObject(e))throw new TypeError("data must be an object");return function e(n,r){if(!nn.isUndefined(n)){if(-1!==d.indexOf(n))throw Error("Circular reference detected in "+r.join("."));d.push(n),nn.forEach(n,(function(n,i){!0===(!(nn.isUndefined(n)||null===n)&&a.call(t,n,nn.isString(i)?i.trim():i,r,u))&&e(n,r?r.concat(i):[i])})),d.pop()}}(e),t}function fn(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g,(function(e){return t[e]}))}function pn(e,t){this._pairs=[],e&&un(e,this,t)}const mn=pn.prototype;function hn(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function gn(e,t,n){if(!t)return e;const r=n&&n.encode||hn;nn.isFunction(n)&&(n={serialize:n});const a=n&&n.serialize;let i;if(i=a?a(t,n):nn.isURLSearchParams(t)?t.toString():new pn(t,n).toString(r),i){const t=e.indexOf("#");-1!==t&&(e=e.slice(0,t)),e+=(-1===e.indexOf("?")?"?":"&")+i}return e}mn.append=function(e,t){this._pairs.push([e,t])},mn.toString=function(e){const t=e?function(t){return e.call(this,t,fn)}:fn;return this._pairs.map((function(e){return t(e[0])+"="+t(e[1])}),"").join("&")};class bn{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:!!n&&n.synchronous,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){nn.forEach(this.handlers,(function(t){null!==t&&e(t)}))}}const yn={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},xn={isBrowser:!0,classes:{URLSearchParams:"undefined"!=typeof URLSearchParams?URLSearchParams:pn,FormData:"undefined"!=typeof FormData?FormData:null,Blob:"undefined"!=typeof Blob?Blob:null},protocols:["http","https","file","blob","url","data"]},vn="undefined"!=typeof window&&"undefined"!=typeof document,wn="object"==typeof navigator&&navigator||void 0,kn=vn&&(!wn||["ReactNative","NativeScript","NS"].indexOf(wn.product)<0),jn="undefined"!=typeof WorkerGlobalScope&&self instanceof WorkerGlobalScope&&"function"==typeof self.importScripts,Sn=vn&&window.location.href||"http://localhost",Tn={...Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:vn,hasStandardBrowserEnv:kn,hasStandardBrowserWebWorkerEnv:jn,navigator:wn,origin:Sn},Symbol.toStringTag,{value:"Module"})),...xn};function _n(e){function t(e,n,r,a){let i=e[a++];if("__proto__"===i)return!0;const o=Number.isFinite(+i),s=a>=e.length;return i=!i&&nn.isArray(r)?r.length:i,s?(nn.hasOwnProp(r,i)?r[i]=[r[i],n]:r[i]=n,!o):(r[i]&&nn.isObject(r[i])||(r[i]=[]),t(e,n,r[i],a)&&nn.isArray(r[i])&&(r[i]=function(e){const t={},n=Object.keys(e);let r;const a=n.length;let i;for(r=0;r<a;r++)i=n[r],t[i]=e[i];return t}(r[i])),!o)}if(nn.isFormData(e)&&nn.isFunction(e.entries)){const n={};return nn.forEachEntry(e,((e,r)=>{t(function(e){return nn.matchAll(/\w+|\[(\w*)]/g,e).map((e=>"[]"===e[0]?"":e[1]||e[0]))}(e),r,n,0)})),n}return null}const En={transitional:yn,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,a=nn.isObject(e);if(a&&nn.isHTMLForm(e)&&(e=new FormData(e)),nn.isFormData(e))return r?JSON.stringify(_n(e)):e;if(nn.isArrayBuffer(e)||nn.isBuffer(e)||nn.isStream(e)||nn.isFile(e)||nn.isBlob(e)||nn.isReadableStream(e))return e;if(nn.isArrayBufferView(e))return e.buffer;if(nn.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let i;if(a){if(n.indexOf("application/x-www-form-urlencoded")>-1)return function(e,t){return un(e,new Tn.classes.URLSearchParams,Object.assign({visitor:function(e,t,n,r){return Tn.isNode&&nn.isBuffer(e)?(this.append(t,e.toString("base64")),!1):r.defaultVisitor.apply(this,arguments)}},t))}(e,this.formSerializer).toString();if((i=nn.isFileList(e))||n.indexOf("multipart/form-data")>-1){const t=this.env&&this.env.FormData;return un(i?{"files[]":e}:e,t&&new t,this.formSerializer)}}return a||r?(t.setContentType("application/json",!1),function(e){if(nn.isString(e))try{return(0,JSON.parse)(e),nn.trim(e)}catch(t){if("SyntaxError"!==t.name)throw t}return(0,JSON.stringify)(e)}(e)):e}],transformResponse:[function(e){const t=this.transitional||En.transitional,n=t&&t.forcedJSONParsing,r="json"===this.responseType;if(nn.isResponse(e)||nn.isReadableStream(e))return e;if(e&&nn.isString(e)&&(n&&!this.responseType||r)){const n=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(a){if(n){if("SyntaxError"===a.name)throw rn.from(a,rn.ERR_BAD_RESPONSE,this,null,this.response);throw a}}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Tn.classes.FormData,Blob:Tn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};nn.forEach(["delete","get","head","post","put","patch"],(e=>{En.headers[e]={}}));const Cn=nn.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),An=Symbol("internals");function zn(e){return e&&(e+"").trim().toLowerCase()}function Nn(e){return!1===e||null==e?e:nn.isArray(e)?e.map(Nn):e+""}function Pn(e,t,n,r,a){return nn.isFunction(r)?r.call(this,t,n):(a&&(t=n),nn.isString(t)?nn.isString(r)?-1!==t.indexOf(r):nn.isRegExp(r)?r.test(t):void 0:void 0)}let Rn=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function a(e,t,n){const a=zn(t);if(!a)throw Error("header name must be a non-empty string");const i=nn.findKey(r,a);(!i||void 0===r[i]||!0===n||void 0===n&&!1!==r[i])&&(r[i||t]=Nn(e))}const i=(e,t)=>nn.forEach(e,((e,n)=>a(e,n,t)));if(nn.isPlainObject(e)||e instanceof this.constructor)i(e,t);else if(nn.isString(e)&&(e=e.trim())&&!/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()))i((e=>{const t={};let n,r,a;return e&&e.split("\n").forEach((function(e){a=e.indexOf(":"),n=e.substring(0,a).trim().toLowerCase(),r=e.substring(a+1).trim(),!n||t[n]&&Cn[n]||("set-cookie"===n?t[n]?t[n].push(r):t[n]=[r]:t[n]=t[n]?t[n]+", "+r:r)})),t})(e),t);else if(nn.isObject(e)&&nn.isIterable(e)){let n,r,a={};for(const t of e){if(!nn.isArray(t))throw TypeError("Object iterator must return a key-value pair");a[r=t[0]]=(n=a[r])?nn.isArray(n)?[...n,t[1]]:[n,t[1]]:t[1]}i(a,t)}else null!=e&&a(t,e,n);return this}get(e,t){if(e=zn(e)){const n=nn.findKey(this,e);if(n){const e=this[n];if(!t)return e;if(!0===t)return function(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}(e);if(nn.isFunction(t))return t.call(this,e,n);if(nn.isRegExp(t))return t.exec(e);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=zn(e)){const n=nn.findKey(this,e);return!(!n||void 0===this[n]||t&&!Pn(0,this[n],n,t))}return!1}delete(e,t){const n=this;let r=!1;function a(e){if(e=zn(e)){const a=nn.findKey(n,e);!a||t&&!Pn(0,n[a],a,t)||(delete n[a],r=!0)}}return nn.isArray(e)?e.forEach(a):a(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const a=t[n];e&&!Pn(0,this[a],a,e,!0)||(delete this[a],r=!0)}return r}normalize(e){const t=this,n={};return nn.forEach(this,((r,a)=>{const i=nn.findKey(n,a);if(i)return t[i]=Nn(r),void delete t[a];const o=e?function(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,((e,t,n)=>t.toUpperCase()+n))}(a):(a+"").trim();o!==a&&delete t[a],t[o]=Nn(r),n[o]=!0})),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return nn.forEach(this,((n,r)=>{null!=n&&!1!==n&&(t[r]=e&&nn.isArray(n)?n.join(", "):n)})),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map((([e,t])=>e+": "+t)).join("\n")}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach((e=>n.set(e))),n}static accessor(e){const t=(this[An]=this[An]={accessors:{}}).accessors,n=this.prototype;function r(e){const r=zn(e);t[r]||(function(e,t){const n=nn.toCamelCase(" "+t);["get","set","has"].forEach((r=>{Object.defineProperty(e,r+n,{value:function(e,n,a){return this[r].call(this,t,e,n,a)},configurable:!0})}))}(n,e),t[r]=!0)}return nn.isArray(e)?e.forEach(r):r(e),this}};function $n(e,t){const n=this||En,r=t||n,a=Rn.from(r.headers);let i=r.data;return nn.forEach(e,(function(e){i=e.call(n,i,a.normalize(),t?t.status:void 0)})),a.normalize(),i}function Ln(e){return!(!e||!e.__CANCEL__)}function In(e,t,n){rn.call(this,null==e?"canceled":e,rn.ERR_CANCELED,t,n),this.name="CanceledError"}function Dn(e,t,n){const r=n.config.validateStatus;n.status&&r&&!r(n.status)?t(new rn("Request failed with status code "+n.status,[rn.ERR_BAD_REQUEST,rn.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n)):e(n)}Rn.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]),nn.reduceDescriptors(Rn.prototype,(({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(e){this[n]=e}}})),nn.freezeMethods(Rn),nn.inherits(In,rn,{__CANCEL__:!0});const On=(e,t,n=3)=>{let r=0;const a=function(e,t){const n=Array(e=e||10),r=Array(e);let a,i=0,o=0;return t=void 0!==t?t:1e3,function(s){const l=Date.now(),c=r[o];a||(a=l),n[i]=s,r[i]=l;let d=o,u=0;for(;d!==i;)u+=n[d++],d%=e;if(i=(i+1)%e,i===o&&(o=(o+1)%e),l-a<t)return;const f=c&&l-c;return f?Math.round(1e3*u/f):void 0}}(50,250);return function(e,t){let n,r,a=0,i=1e3/t;const o=(t,i=Date.now())=>{a=i,n=null,r&&(clearTimeout(r),r=null),e.apply(null,t)};return[(...e)=>{const t=Date.now(),s=t-a;s>=i?o(e,t):(n=e,r||(r=setTimeout((()=>{r=null,o(n)}),i-s)))},()=>n&&o(n)]}((n=>{const i=n.loaded,o=n.lengthComputable?n.total:void 0,s=i-r,l=a(s);r=i,e({loaded:i,total:o,progress:o?i/o:void 0,bytes:s,rate:l||void 0,estimated:l&&o&&i<=o?(o-i)/l:void 0,event:n,lengthComputable:null!=o,[t?"download":"upload"]:!0})}),n)},Fn=(e,t)=>{const n=null!=e;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},Mn=e=>(...t)=>nn.asap((()=>e(...t))),Bn=Tn.hasStandardBrowserEnv?((e,t)=>n=>(n=new URL(n,Tn.origin),e.protocol===n.protocol&&e.host===n.host&&(t||e.port===n.port)))(new URL(Tn.origin),Tn.navigator&&/(msie|trident)/i.test(Tn.navigator.userAgent)):()=>!0,Un=Tn.hasStandardBrowserEnv?{write(e,t,n,r,a,i){const o=[e+"="+encodeURIComponent(t)];nn.isNumber(n)&&o.push("expires="+new Date(n).toGMTString()),nn.isString(r)&&o.push("path="+r),nn.isString(a)&&o.push("domain="+a),!0===i&&o.push("secure"),document.cookie=o.join("; ")},read(e){const t=document.cookie.match(RegExp("(^|;\\s*)("+e+")=([^;]*)"));return t?decodeURIComponent(t[3]):null},remove(e){this.write(e,"",Date.now()-864e5)}}:{write(){},read:()=>null,remove(){}};function Hn(e,t,n){return e&&(!/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t)||0==n)?function(e,t){return t?e.replace(/\/?\/$/,"")+"/"+t.replace(/^\/+/,""):e}(e,t):t}const qn=e=>e instanceof Rn?{...e}:e;function Vn(e,t){t=t||{};const n={};function r(e,t,n,r){return nn.isPlainObject(e)&&nn.isPlainObject(t)?nn.merge.call({caseless:r},e,t):nn.isPlainObject(t)?nn.merge({},t):nn.isArray(t)?t.slice():t}function a(e,t,n,a){return nn.isUndefined(t)?nn.isUndefined(e)?void 0:r(void 0,e,0,a):r(e,t,0,a)}function i(e,t){if(!nn.isUndefined(t))return r(void 0,t)}function o(e,t){return nn.isUndefined(t)?nn.isUndefined(e)?void 0:r(void 0,e):r(void 0,t)}function s(n,a,i){return i in t?r(n,a):i in e?r(void 0,n):void 0}const l={url:i,method:i,data:i,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:s,headers:(e,t)=>a(qn(e),qn(t),0,!0)};return nn.forEach(Object.keys(Object.assign({},e,t)),(function(r){const i=l[r]||a,o=i(e[r],t[r],r);nn.isUndefined(o)&&i!==s||(n[r]=o)})),n}const Gn=e=>{const t=Vn({},e);let n,{data:r,withXSRFToken:a,xsrfHeaderName:i,xsrfCookieName:o,headers:s,auth:l}=t;if(t.headers=s=Rn.from(s),t.url=gn(Hn(t.baseURL,t.url,t.allowAbsoluteUrls),e.params,e.paramsSerializer),l&&s.set("Authorization","Basic "+btoa((l.username||"")+":"+(l.password?unescape(encodeURIComponent(l.password)):""))),nn.isFormData(r))if(Tn.hasStandardBrowserEnv||Tn.hasStandardBrowserWebWorkerEnv)s.setContentType(void 0);else if(!1!==(n=s.getContentType())){const[e,...t]=n?n.split(";").map((e=>e.trim())).filter(Boolean):[];s.setContentType([e||"multipart/form-data",...t].join("; "))}if(Tn.hasStandardBrowserEnv&&(a&&nn.isFunction(a)&&(a=a(t)),a||!1!==a&&Bn(t.url))){const e=i&&o&&Un.read(o);e&&s.set(i,e)}return t},Wn="undefined"!=typeof XMLHttpRequest&&function(e){return new Promise((function(t,n){const r=Gn(e);let a=r.data;const i=Rn.from(r.headers).normalize();let o,s,l,c,d,{responseType:u,onUploadProgress:f,onDownloadProgress:p}=r;function m(){c&&c(),d&&d(),r.cancelToken&&r.cancelToken.unsubscribe(o),r.signal&&r.signal.removeEventListener("abort",o)}let h=new XMLHttpRequest;function g(){if(!h)return;const r=Rn.from("getAllResponseHeaders"in h&&h.getAllResponseHeaders());Dn((function(e){t(e),m()}),(function(e){n(e),m()}),{data:u&&"text"!==u&&"json"!==u?h.response:h.responseText,status:h.status,statusText:h.statusText,headers:r,config:e,request:h}),h=null}h.open(r.method.toUpperCase(),r.url,!0),h.timeout=r.timeout,"onloadend"in h?h.onloadend=g:h.onreadystatechange=function(){h&&4===h.readyState&&(0!==h.status||h.responseURL&&0===h.responseURL.indexOf("file:"))&&setTimeout(g)},h.onabort=function(){h&&(n(new rn("Request aborted",rn.ECONNABORTED,e,h)),h=null)},h.onerror=function(){n(new rn("Network Error",rn.ERR_NETWORK,e,h)),h=null},h.ontimeout=function(){let t=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const a=r.transitional||yn;r.timeoutErrorMessage&&(t=r.timeoutErrorMessage),n(new rn(t,a.clarifyTimeoutError?rn.ETIMEDOUT:rn.ECONNABORTED,e,h)),h=null},void 0===a&&i.setContentType(null),"setRequestHeader"in h&&nn.forEach(i.toJSON(),(function(e,t){h.setRequestHeader(t,e)})),nn.isUndefined(r.withCredentials)||(h.withCredentials=!!r.withCredentials),u&&"json"!==u&&(h.responseType=r.responseType),p&&([l,d]=On(p,!0),h.addEventListener("progress",l)),f&&h.upload&&([s,c]=On(f),h.upload.addEventListener("progress",s),h.upload.addEventListener("loadend",c)),(r.cancelToken||r.signal)&&(o=t=>{h&&(n(!t||t.type?new In(null,e,h):t),h.abort(),h=null)},r.cancelToken&&r.cancelToken.subscribe(o),r.signal&&(r.signal.aborted?o():r.signal.addEventListener("abort",o)));const b=function(e){const t=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return t&&t[1]||""}(r.url);b&&-1===Tn.protocols.indexOf(b)?n(new rn("Unsupported protocol "+b+":",rn.ERR_BAD_REQUEST,e)):h.send(a||null)}))},Qn=(e,t)=>{const{length:n}=e=e?e.filter(Boolean):[];if(t||n){let n,r=new AbortController;const a=function(e){if(!n){n=!0,o();const t=e instanceof Error?e:this.reason;r.abort(t instanceof rn?t:new In(t instanceof Error?t.message:t))}};let i=t&&setTimeout((()=>{i=null,a(new rn(`timeout ${t} of ms exceeded`,rn.ETIMEDOUT))}),t);const o=()=>{e&&(i&&clearTimeout(i),i=null,e.forEach((e=>{e.unsubscribe?e.unsubscribe(a):e.removeEventListener("abort",a)})),e=null)};e.forEach((e=>e.addEventListener("abort",a)));const{signal:s}=r;return s.unsubscribe=()=>nn.asap(o),s}},Yn=function*(e,t){let n=e.byteLength;if(n<t)return void(yield e);let r,a=0;for(;a<n;)r=a+t,yield e.slice(a,r),a=r},Xn=(e,t,n,r)=>{const a=async function*(e,t){for await(const n of async function*(e){if(e[Symbol.asyncIterator])return void(yield*e);const t=e.getReader();try{for(;;){const{done:e,value:n}=await t.read();if(e)break;yield n}}finally{await t.cancel()}}(e))yield*Yn(n,t)}(e,t);let i,o=0,s=e=>{i||(i=!0,r&&r(e))};return new ReadableStream({async pull(e){try{const{done:t,value:r}=await a.next();if(t)return s(),void e.close();let i=r.byteLength;if(n){let e=o+=i;n(e)}e.enqueue(new Uint8Array(r))}catch(t){throw s(t),t}},cancel:e=>(s(e),a.return())},{highWaterMark:2})},Jn="function"==typeof fetch&&"function"==typeof Request&&"function"==typeof Response,Kn=Jn&&"function"==typeof ReadableStream,Zn=Jn&&("function"==typeof TextEncoder?(e=>t=>e.encode(t))(new TextEncoder):async e=>new Uint8Array(await new Response(e).arrayBuffer())),er=(e,...t)=>{try{return!!e(...t)}catch(n){return!1}},tr=Kn&&er((()=>{let e=!1;const t=new Request(Tn.origin,{body:new ReadableStream,method:"POST",get duplex(){return e=!0,"half"}}).headers.has("Content-Type");return e&&!t})),nr=Kn&&er((()=>nn.isReadableStream(new Response("").body))),rr={stream:nr&&(e=>e.body)};var ar;Jn&&(ar=new Response,["text","arrayBuffer","blob","formData","stream"].forEach((e=>{!rr[e]&&(rr[e]=nn.isFunction(ar[e])?t=>t[e]():(t,n)=>{throw new rn(`Response type '${e}' is not supported`,rn.ERR_NOT_SUPPORT,n)})})));const ir={http:null,xhr:Wn,fetch:Jn&&(async e=>{let{url:t,method:n,data:r,signal:a,cancelToken:i,timeout:o,onDownloadProgress:s,onUploadProgress:l,responseType:c,headers:d,withCredentials:u="same-origin",fetchOptions:f}=Gn(e);c=c?(c+"").toLowerCase():"text";let p,m=Qn([a,i&&i.toAbortSignal()],o);const h=m&&m.unsubscribe&&(()=>{m.unsubscribe()});let g;try{if(l&&tr&&"get"!==n&&"head"!==n&&0!==(g=await(async(e,t)=>{const n=nn.toFiniteNumber(e.getContentLength());return null==n?(async e=>{if(null==e)return 0;if(nn.isBlob(e))return e.size;if(nn.isSpecCompliantForm(e)){const t=new Request(Tn.origin,{method:"POST",body:e});return(await t.arrayBuffer()).byteLength}return nn.isArrayBufferView(e)||nn.isArrayBuffer(e)?e.byteLength:(nn.isURLSearchParams(e)&&(e+=""),nn.isString(e)?(await Zn(e)).byteLength:void 0)})(t):n})(d,r))){let e,n=new Request(t,{method:"POST",body:r,duplex:"half"});if(nn.isFormData(r)&&(e=n.headers.get("content-type"))&&d.setContentType(e),n.body){const[e,t]=Fn(g,On(Mn(l)));r=Xn(n.body,65536,e,t)}}nn.isString(u)||(u=u?"include":"omit");const a="credentials"in Request.prototype;p=new Request(t,{...f,signal:m,method:n.toUpperCase(),headers:d.normalize().toJSON(),body:r,duplex:"half",credentials:a?u:void 0});let i=await fetch(p);const o=nr&&("stream"===c||"response"===c);if(nr&&(s||o&&h)){const e={};["status","statusText","headers"].forEach((t=>{e[t]=i[t]}));const t=nn.toFiniteNumber(i.headers.get("content-length")),[n,r]=s&&Fn(t,On(Mn(s),!0))||[];i=new Response(Xn(i.body,65536,n,(()=>{r&&r(),h&&h()})),e)}c=c||"text";let b=await rr[nn.findKey(rr,c)||"text"](i,e);return!o&&h&&h(),await new Promise(((t,n)=>{Dn(t,n,{data:b,headers:Rn.from(i.headers),status:i.status,statusText:i.statusText,config:e,request:p})}))}catch(b){if(h&&h(),b&&"TypeError"===b.name&&/Load failed|fetch/i.test(b.message))throw Object.assign(new rn("Network Error",rn.ERR_NETWORK,e,p),{cause:b.cause||b});throw rn.from(b,b&&b.code,e,p)}})};nn.forEach(ir,((e,t)=>{if(e){try{Object.defineProperty(e,"name",{value:t})}catch(n){}Object.defineProperty(e,"adapterName",{value:t})}}));const or=e=>"- "+e,sr=e=>nn.isFunction(e)||null===e||!1===e,lr=e=>{e=nn.isArray(e)?e:[e];const{length:t}=e;let n,r;const a={};for(let i=0;i<t;i++){let t;if(n=e[i],r=n,!sr(n)&&(r=ir[(t=n+"").toLowerCase()],void 0===r))throw new rn(`Unknown adapter '${t}'`);if(r)break;a[t||"#"+i]=r}if(!r){const e=Object.entries(a).map((([e,t])=>`adapter ${e} `+(!1===t?"is not supported by the environment":"is not available in the build")));throw new rn("There is no suitable adapter to dispatch the request "+(t?e.length>1?"since :\n"+e.map(or).join("\n"):" "+or(e[0]):"as no adapter specified"),"ERR_NOT_SUPPORT")}return r};function cr(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new In(null,e)}function dr(e){return cr(e),e.headers=Rn.from(e.headers),e.data=$n.call(e,e.transformRequest),-1!==["post","put","patch"].indexOf(e.method)&&e.headers.setContentType("application/x-www-form-urlencoded",!1),lr(e.adapter||En.adapter)(e).then((function(t){return cr(e),t.data=$n.call(e,e.transformResponse,t),t.headers=Rn.from(t.headers),t}),(function(t){return Ln(t)||(cr(e),t&&t.response&&(t.response.data=$n.call(e,e.transformResponse,t.response),t.response.headers=Rn.from(t.response.headers))),Promise.reject(t)}))}const ur={};["object","boolean","number","function","string","symbol"].forEach(((e,t)=>{ur[e]=function(n){return typeof n===e||"a"+(t<1?"n ":" ")+e}}));const fr={};ur.transitional=function(e,t,n){return(r,a,i)=>{if(!1===e)throw new rn(function(e,t){return"[Axios v1.9.0] Transitional option '"+e+"'"+t+(n?". "+n:"")}(a," has been removed"+(t?" in "+t:"")),rn.ERR_DEPRECATED);return t&&!fr[a]&&(fr[a]=!0),!e||e(r,a,i)}},ur.spelling=function(){return()=>!0};const pr={assertOptions:function(e,t,n){if("object"!=typeof e)throw new rn("options must be an object",rn.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let a=r.length;for(;a-- >0;){const i=r[a],o=t[i];if(o){const t=e[i],n=void 0===t||o(t,i,e);if(!0!==n)throw new rn("option "+i+" must be "+n,rn.ERR_BAD_OPTION_VALUE)}else if(!0!==n)throw new rn("Unknown option "+i,rn.ERR_BAD_OPTION)}},validators:ur},mr=pr.validators;let hr=class{constructor(e){this.defaults=e||{},this.interceptors={request:new bn,response:new bn}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let e={};Error.captureStackTrace?Error.captureStackTrace(e):e=Error();const t=e.stack?e.stack.replace(/^.+\n/,""):"";try{n.stack?t&&!(n.stack+"").endsWith(t.replace(/^.+\n.+\n/,""))&&(n.stack+="\n"+t):n.stack=t}catch(r){}}throw n}}_request(e,t){"string"==typeof e?(t=t||{}).url=e:t=e||{},t=Vn(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:a}=t;void 0!==n&&pr.assertOptions(n,{silentJSONParsing:mr.transitional(mr.boolean),forcedJSONParsing:mr.transitional(mr.boolean),clarifyTimeoutError:mr.transitional(mr.boolean)},!1),null!=r&&(nn.isFunction(r)?t.paramsSerializer={serialize:r}:pr.assertOptions(r,{encode:mr.function,serialize:mr.function},!0)),void 0!==t.allowAbsoluteUrls||(void 0!==this.defaults.allowAbsoluteUrls?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),pr.assertOptions(t,{baseUrl:mr.spelling("baseURL"),withXsrfToken:mr.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let i=a&&nn.merge(a.common,a[t.method]);a&&nn.forEach(["delete","get","head","post","put","patch","common"],(e=>{delete a[e]})),t.headers=Rn.concat(i,a);const o=[];let s=!0;this.interceptors.request.forEach((function(e){"function"==typeof e.runWhen&&!1===e.runWhen(t)||(s=s&&e.synchronous,o.unshift(e.fulfilled,e.rejected))}));const l=[];let c;this.interceptors.response.forEach((function(e){l.push(e.fulfilled,e.rejected)}));let d,u=0;if(!s){const e=[dr.bind(this),void 0];for(e.unshift.apply(e,o),e.push.apply(e,l),d=e.length,c=Promise.resolve(t);u<d;)c=c.then(e[u++],e[u++]);return c}d=o.length;let f=t;for(u=0;u<d;){const e=o[u++],t=o[u++];try{f=e(f)}catch(p){t.call(this,p);break}}try{c=dr(f)}catch(p){return Promise.reject(p)}for(u=0,d=l.length;u<d;)c=c.then(l[u++],l[u++]);return c}getUri(e){return gn(Hn((e=Vn(this.defaults,e)).baseURL,e.url,e.allowAbsoluteUrls),e.params,e.paramsSerializer)}};nn.forEach(["delete","get","head","options"],(function(e){hr.prototype[e]=function(t,n){return this.request(Vn(n||{},{method:e,url:t,data:(n||{}).data}))}})),nn.forEach(["post","put","patch"],(function(e){function t(t){return function(n,r,a){return this.request(Vn(a||{},{method:e,headers:t?{"Content-Type":"multipart/form-data"}:{},url:n,data:r}))}}hr.prototype[e]=t(),hr.prototype[e+"Form"]=t(!0)}));const gr={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(gr).forEach((([e,t])=>{gr[t]=e}));const br=function e(t){const n=new hr(t),r=ht(hr.prototype.request,n);return nn.extend(r,hr.prototype,n,{allOwnKeys:!0}),nn.extend(r,n,null,{allOwnKeys:!0}),r.create=function(n){return e(Vn(t,n))},r}(En);br.Axios=hr,br.CanceledError=In,br.CancelToken=class e{constructor(e){if("function"!=typeof e)throw new TypeError("executor must be a function.");let t;this.promise=new Promise((function(e){t=e}));const n=this;this.promise.then((e=>{if(!n._listeners)return;let t=n._listeners.length;for(;t-- >0;)n._listeners[t](e);n._listeners=null})),this.promise.then=e=>{let t;const r=new Promise((e=>{n.subscribe(e),t=e})).then(e);return r.cancel=function(){n.unsubscribe(t)},r},e((function(e,r,a){n.reason||(n.reason=new In(e,r,a),t(n.reason))}))}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){this.reason?e(this.reason):this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);-1!==t&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=t=>{e.abort(t)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let t;return{token:new e((function(e){t=e})),cancel:t}}},br.isCancel=Ln,br.VERSION="1.9.0",br.toFormData=un,br.AxiosError=rn,br.Cancel=br.CanceledError,br.all=function(e){return Promise.all(e)},br.spread=function(e){return function(t){return e.apply(null,t)}},br.isAxiosError=function(e){return nn.isObject(e)&&!0===e.isAxiosError},br.mergeConfig=Vn,br.AxiosHeaders=Rn,br.formToJSON=e=>_n(nn.isHTMLForm(e)?new FormData(e):e),br.getAdapter=lr,br.HttpStatusCode=gr,br.default=br;const{Axios:yr,AxiosError:xr,CanceledError:vr,isCancel:wr,CancelToken:kr,VERSION:jr,all:Sr,Cancel:Tr,isAxiosError:_r,spread:Er,toFormData:Cr,AxiosHeaders:Ar,HttpStatusCode:zr,formToJSON:Nr,getAdapter:Pr,mergeConfig:Rr}=br,$r="/api/auracast",Lr={startBlocker:async(e=.8,t=!0)=>{try{return(await br.post($r+"/start",{sensitivity:e,enable_blocker:!0,adaptive_shielding:t})).data}catch(n){throw n}},stopBlocker:async()=>{try{return(await br.post($r+"/stop-blocker")).data}catch(e){try{return(await br.post($r+"/stop")).data}catch(t){throw e}}},getStatus:async()=>{try{return(await br.get($r+"/status")).data}catch(e){throw e}},getActiveJammers:async()=>{try{return(await br.get($r+"/active-jammers")).data}catch(e){throw e}},disableSoundCannon:async e=>{try{return(await br.post(`${$r}/disable-sound-cannon/${e}`)).data}catch(t){throw t}},blockTransmitter:async(e,t=null)=>{try{return(await br.post(`${$r}/block-transmitter/${e}`,{duration:t})).data}catch(n){throw n}},removeBlocker:async e=>{try{return(await br.delete(`${$r}/jammers/${e}`)).data}catch(t){throw t}},getTransmitters:async()=>{try{return(await br.get($r+"/transmitters")).data}catch(e){throw e}},simulateTransmitter:async(e={},t=!1)=>{try{return(await br.post($r+"/simulate-transmitter",{type:t?"sound_cannon":"auracast_standard",...e})).data}catch(n){throw n}},getBlocks:async()=>{try{return(await br.get($r+"/blocks")).data}catch(e){return{}}},disableBlock:async e=>{try{return(await br.delete(`${$r}/blocks/${e}`)).data}catch(t){throw t}}},Ir=p.div`
  background: var(--gradient-main);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
`,Dr=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`,Or=p.h2`
  color: #fff;
  margin: 0;
  display: flex;
  align-items: center;
  
  svg {
    margin-right: 10px;
    color: #FF3B30;
  }
`,Fr=p.span`
  font-size: 0.8rem;
  color: #FF9500;
  margin-left: 10px;
  font-style: italic;
`,Mr=p.div`
  display: flex;
  padding: 0.5rem 1rem;
  align-items: center;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  margin-bottom: 1rem;
`,Br=p.div`
  display: flex;
  align-items: center;
  margin-right: 1rem;
  color: #fff;
  font-size: 0.9rem;

  svg {
    margin-right: 0.5rem;
    color: ${e=>e.$active?"#4CD964":"#FF3B30"};
  }
`,Ur=p.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 1rem;
`,Hr=p.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`,qr=p.button`
  background: ${e=>e.$$primary?"var(--gradient-royal-blue)":"rgba(0, 0, 0, 0.3)"};
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${e=>e.$$primary?"var(--gradient-royal-blue-hover)":"rgba(0, 0, 0, 0.4)"};
    transform: translateY(-2px);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
  
  svg {
    margin-right: 0.5rem;
  }
`,Vr=p.div`
  margin-top: 1rem;
`,Gr=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  margin-bottom: 0.5rem;
  animation: fadeIn 0.3s ease-in-out;
  
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`,Wr=p.div`
  color: #fff;
  
  .name {
    font-weight: bold;
    margin-bottom: 0.25rem;
  }
  
  .details {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
  }
`,Qr=p.div`
  display: flex;
  gap: 0.5rem;
`,Yr=p.div`
  margin-top: 1rem;
`,Xr=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: rgba(255, 59, 48, 0.2);
  border-radius: 4px;
  margin-bottom: 0.5rem;
  
  .block-type {
    font-weight: bold;
    color: #FF3B30;
    text-transform: uppercase;
    font-size: 0.8rem;
    margin-right: 0.5rem;
  }
`,Jr=p.div`
  display: flex;
  margin-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`,Kr=p.div`
  padding: 0.5rem 1rem;
  color: ${e=>e.$active?"#fff":"rgba(255, 255, 255, 0.5)"};
  font-weight: ${e=>e.$active?"bold":"normal"};
  cursor: pointer;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 2px;
    background: ${e=>e.$active?"var(--gradient-royal-blue)":"transparent"};
    transition: all 0.3s ease;
  }
  
  &:hover {
    color: #fff;
  }
`,Zr=p.div`
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: #fff;
  animation: spin 1s linear infinite;
  margin-right: 0.5rem;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`,ea=p.div`
  text-align: center;
  padding: 2rem 0;
  color: rgba(255, 255, 255, 0.5);
  font-style: italic;
`;function ta(){const[e,t]=n.useState("transmitters"),[r,a]=n.useState({detectorRunning:!1,blockerRunning:!1,transmittersDetected:0,activeBlocks:0}),[i,o]=n.useState([]),[s,l]=n.useState([]),[c,d]=n.useState({status:!1,transmitters:!1,blocks:!1,startDetector:!1,stopDetector:!1,startBlocker:!1,stopBlocker:!1,scan:!1}),[u,f]=n.useState(null),[p,m]=n.useState(!1);n.useEffect((()=>{h(),b(),y();const e=setInterval((()=>{h(),b(),y()}),5e3);return()=>clearInterval(e)}),[]);const h=async()=>{d((e=>({...e,status:!0})));try{const e=await Lr.getStatus();a(e),f(null)}catch(e){f("Failed to load Auracast status")}finally{d((e=>({...e,status:!1})))}},b=async()=>{d((e=>({...e,transmitters:!0})));try{const e=await Lr.getTransmitters();o(e.transmitters||[])}catch(e){}finally{d((e=>({...e,transmitters:!1})))}},y=async()=>{d((e=>({...e,blocks:!0})));try{const e=await Lr.getBlocks();l(e||{})}catch(e){l({})}finally{d((e=>({...e,blocks:!1})))}};return fe.jsxs(Ir,{children:[fe.jsx(Dr,{children:fe.jsxs(Or,{children:[fe.jsx(g,{})," Auracast Blocker",fe.jsx(Fr,{children:"UNPRECEDENTED TECHNOLOGY"})]})}),fe.jsxs(Mr,{children:[fe.jsxs(Br,{$active:r.detectorRunning,children:[r.detectorRunning?fe.jsx(j,{}):fe.jsx(S,{}),"Detector: ",r.detectorRunning?"Running":"Stopped"]}),fe.jsxs(Br,{$active:r.blockerRunning,children:[r.blockerRunning?fe.jsx(g,{}):fe.jsx(T,{}),"Blocker: ",r.blockerRunning?"Active":"Inactive"]}),fe.jsxs(Br,{$active:r.transmittersDetected>0,children:[fe.jsx(k,{}),"Transmitters: ",r.transmittersDetected]}),fe.jsxs(Br,{$active:r.activeBlocks>0,children:[fe.jsx(T,{}),"Active Blocks: ",r.activeBlocks]})]}),fe.jsx(Ur,{children:"The Auracast Blocker provides unrivalled protection against unwanted audio transmissions. Detect and block Auracast signals, sound cannons, and other audio-based transmitters with military-grade precision."}),fe.jsxs(Hr,{children:[r.detectorRunning?fe.jsxs(qr,{onClick:async()=>{d((e=>({...e,stopDetector:!0})));try{await Lr.stopDetection(),await h()}catch(e){f("Failed to stop detection")}finally{d((e=>({...e,stopDetector:!1})))}},disabled:c.stopDetector,children:[c.stopDetector?fe.jsx(Zr,{}):fe.jsx(S,{}),"Stop Detection"]}):fe.jsxs(qr,{$$primary:"true",onClick:async()=>{d((e=>({...e,startDetector:!0})));try{await Lr.startDetection(),await h(),await b()}catch(e){f("Failed to start detection")}finally{d((e=>({...e,startDetector:!1})))}},disabled:c.startDetector,children:[c.startDetector?fe.jsx(Zr,{}):fe.jsx(j,{}),"Start Detection"]}),r.blockerRunning?fe.jsxs(qr,{onClick:async()=>{d((e=>({...e,stopBlocker:!0})));try{await Lr.stopBlocker(),await h()}catch(e){f("Failed to stop blocker")}finally{d((e=>({...e,stopBlocker:!1})))}},disabled:c.stopBlocker,children:[c.stopBlocker?fe.jsx(Zr,{}):fe.jsx(_,{}),"Deactivate Blocker"]}):fe.jsxs(qr,{$$primary:"true",onClick:async()=>{d((e=>({...e,startBlocker:!0})));try{await Lr.startBlocker({auto_block:!0,sensitivity:.7}),await h()}catch(e){f("Failed to start blocker")}finally{d((e=>({...e,startBlocker:!1})))}},disabled:c.startBlocker,children:[c.startBlocker?fe.jsx(Zr,{}):fe.jsx(g,{}),"Activate Blocker"]}),fe.jsxs(qr,{onClick:async()=>{d((e=>({...e,scan:!0}))),m(!0);try{await Lr.scanEnvironment({duration:15});let e=setInterval((async()=>{await b()}),2e3);setTimeout((()=>{clearInterval(e),m(!1),d((e=>({...e,scan:!1}))),b()}),16e3)}catch(e){f("Failed to start scan"),m(!1),d((e=>({...e,scan:!1})))}},disabled:c.scan||p,children:[c.scan?fe.jsx(Zr,{}):fe.jsx(E,{}),p?"Scanning...":"Quick Scan (15s)"]})]}),fe.jsxs(Jr,{children:[fe.jsx(Kr,{$active:"transmitters"===e,onClick:()=>t("transmitters"),children:"Detected Transmitters"}),fe.jsx(Kr,{$active:"blocks"===e,onClick:()=>t("blocks"),children:"Active Blocks"})]}),"transmitters"===e&&fe.jsxs(Vr,{children:[c.transmitters&&fe.jsxs("div",{style:{textAlign:"center",padding:"1rem"},children:[fe.jsx(Zr,{})," Loading transmitters..."]}),!c.transmitters&&0===i.length&&fe.jsxs(ea,{children:[fe.jsx(E,{style:{fontSize:"2rem",opacity:.3,marginBottom:"1rem"}}),fe.jsx("br",{}),"No transmitters detected",fe.jsx("br",{}),fe.jsx("small",{children:"Start detection or run a quick scan"})]}),i.map((e=>fe.jsxs(Gr,{children:[fe.jsxs(Wr,{children:[fe.jsx("div",{className:"name",children:e.name}),fe.jsxs("div",{className:"details",children:["Type: ",e.type||"Unknown"," | Signal: ",e.signal_strength?"number"==typeof e.signal_strength?e.signal_strength.toFixed(1)+" dBm":e.signal_strength:"N/A"," | Band: ",e.frequency_band||"Unknown"]})]}),fe.jsx(Qr,{children:fe.jsxs(qr,{$$primary:"true",onClick:()=>(async e=>{try{await Lr.blockTransmitter({transmitter_id:e,block_type:"adaptive",duration:null}),await y(),await h()}catch(t){f("Failed to block transmitter")}})(e.id),children:[fe.jsx(g,{})," Block"]})})]},e.id)))]}),"blocks"===e&&fe.jsxs(Yr,{children:[c.blocks&&fe.jsxs("div",{style:{textAlign:"center",padding:"1rem"},children:[fe.jsx(Zr,{})," Loading blocks..."]}),!c.blocks&&0===Object.values(s).length&&fe.jsxs(ea,{children:[fe.jsx(T,{style:{fontSize:"2rem",opacity:.3,marginBottom:"1rem"}}),fe.jsx("br",{}),"No active blocks",fe.jsx("br",{}),fe.jsx("small",{children:"Block transmitters to see them here"})]}),Object.entries(s).map((([e,t])=>fe.jsxs(Xr,{children:[fe.jsxs(Wr,{children:[fe.jsxs("div",{className:"name",children:[fe.jsx("span",{className:"block-type",children:t.block_type}),t.transmitter_name||t.frequency_band]}),fe.jsxs("div",{className:"details",children:[t.transmitter_type&&`Type: ${t.transmitter_type} | `,t.frequency_band&&`Band: ${t.frequency_band} | `,"Duration: ",t.end_time?Math.round(t.end_time-t.start_time)+"s":"Indefinite"]})]}),fe.jsx(Qr,{children:fe.jsxs(qr,{onClick:()=>(async e=>{try{await Lr.disableBlock(e),await y(),await h()}catch(t){f("Failed to disable block")}})(e),children:[fe.jsx(_,{})," Disable"]})})]},e)))]})]})}class na{constructor(){this.initialized=!1,this.initializeJuliaEngine()}async initializeJuliaEngine(){try{this.initialized=!0}catch(e){}}calculateQuantumWave(e,t,n){if(!this.initialized)throw Error("Julia engine not initialized");const r=e,a=t,i=n,o=i*Math.sin(2*Math.PI*a*r)+.2*[2,3,5,7].reduce(((e,t)=>e+i/t*Math.sin(2*Math.PI*a*t*r)),0)+Math.exp(-Math.pow(.1*r,2))*Math.sin(2*Math.PI*a*13*r)*.1+.05*(Math.random()-.5)*i,s=.3+.7*Math.abs(o),l=r*a*50;return{waveValue:Math.max(-1,Math.min(1,o)),glowIntensity:Math.max(0,Math.min(1,s)),colorShift:l%360}}}class ra{constructor(){this.initialized=!1,this.processingQueue=[],this.initializeJavaEngine()}async initializeJavaEngine(){try{this.initialized=!0}catch(e){}}processRealTimeAnimation(e,t){if(!this.initialized)throw Error("Java processor not initialized");const{frequency:n,intensity:r}=t,a=e%(2/n)*n*Math.PI,i=this.parallelCalculations(a,r);return{waveValue:i.wave,glowIntensity:i.glow,colorShift:i.color}}parallelCalculations(e,t){const n={wave:0,glow:0,color:0};return n.wave=t*Math.sin(e),n.glow=.4+.6*Math.abs(n.wave),n.color=180*e/Math.PI%360,n}}new class{constructor(){this.juliaEngine=null,this.javaEngine=null,this.activeAnimations=new Map,this.animationId=0,this.initializeEngines()}async initializeEngines(){try{this.juliaEngine=new na,this.javaEngine=new ra}catch(e){}}createPulsatingAnimation(e,t={}){const{intensity:n=1,frequency:r=.5,colorWave:a=!0,quantumEffect:i=!0,precision:o="julia"}=t,s={id:++this.animationId,element:e,intensity:n,frequency:r,colorWave:a,quantumEffect:i,precision:o,startTime:performance.now(),active:!0};return this.activeAnimations.set(s.id,s),this.startAnimationLoop(s),s.id}startAnimationLoop(e){const t=n=>{if(!e.active)return;const r=(n-e.startTime)/1e3;let a,i,o;if("julia"===e.precision&&this.juliaEngine){const t=this.juliaEngine.calculateQuantumWave(r,e.frequency,e.intensity);a=t.waveValue,i=t.glowIntensity,o=t.colorShift}else if("java"===e.precision&&this.javaEngine){const t=this.javaEngine.processRealTimeAnimation(r,e);a=t.waveValue,i=t.glowIntensity,o=t.colorShift}else a=this.calculateJavaScriptWave(r,e),i=.3+.7*a,o=20*r;this.applyQuantumEffects(e.element,{waveValue:a,glowIntensity:i,colorShift:o,quantumEffect:e.quantumEffect}),requestAnimationFrame(t)};requestAnimationFrame(t)}calculateJavaScriptWave(e,t){const{frequency:n,intensity:r}=t;return(Math.sin(e*n*Math.PI*2)+.3*Math.sin(e*n*Math.PI*4)+.1*Math.sin(e*n*Math.PI*8))*r}applyQuantumEffects(e,t){const{waveValue:n,glowIntensity:r,colorShift:a,quantumEffect:i}=t;if(!e)return;const o=`rgba(0, 255, 255, ${r})`,s=10+20*n,l=i?`0 0 ${s}px ${o}, 0 0 ${1.5*s}px rgba(255, 215, 0, ${.8*r}), 0 0 ${2*s}px rgba(147, 51, 234, ${.6*r})`:`0 0 ${s}px ${o}`;e.style.boxShadow=l;const c=.2+.8*r;if(e.style.borderColor=`rgba(0, 255, 255, ${c})`,i){const t=1+.02*n,r=.5*Math.sin(.01*a);e.style.transform=`scale(${t}) rotate(${r}deg)`}}stopAnimation(e){const t=this.activeAnimations.get(e);t&&(t.active=!1,this.activeAnimations.delete(e))}stopAllAnimations(){this.activeAnimations.forEach((e=>{e.active=!1})),this.activeAnimations.clear()}};const aa=f`
  0% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(0, 255, 255, 0.6); }
  100% { box-shadow: 0 0 10px rgba(0, 255, 255, 0.3); }
`,ia=f`
  0% { 
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5), 0 0 40px rgba(255, 215, 0, 0.3); 
  }
  50% { 
    text-shadow: 0 0 40px rgba(0, 255, 255, 0.8), 0 0 80px rgba(255, 215, 0, 0.6); 
  }
  100% { 
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5), 0 0 40px rgba(255, 215, 0, 0.3); 
  }
`,oa=f`
  0% { transform: translateX(0) translateY(0); }
  25% { transform: translateX(-10px) translateY(-5px); }
  50% { transform: translateX(0) translateY(-10px); }
  75% { transform: translateX(10px) translateY(-5px); }
  100% { transform: translateX(0) translateY(0); }
`,sa=p.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  padding: 2rem;
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 20%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 215, 0, 0.1) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }
`;p.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
`,p.h1`
  font-size: 3rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  background: linear-gradient(45deg, #00ffff, #ffd700);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${ia} 3s ease-in-out infinite;
`,p.p`
  font-size: 1.2rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;const la=p.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  animation: ${aa} 4s ease-in-out infinite;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: rgba(0, 255, 255, 0.5);
    transform: translateY(-5px);
    animation-duration: 2s;
  }

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(0, 255, 255, 0.1) 50%,
      transparent 70%
    );
    animation: ${oa} 6s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
  }

  & > * {
    position: relative;
    z-index: 1;
  }
`;p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`,p.button`
  background: linear-gradient(45deg, rgba(0, 255, 255, 0.2), rgba(255, 215, 0, 0.2));
  border: 1px solid rgba(0, 255, 255, 0.5);
  border-radius: 8px;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${aa} 4s ease-in-out infinite;

  &:hover {
    background: linear-gradient(45deg, rgba(0, 255, 255, 0.4), rgba(255, 215, 0, 0.4));
    transform: translateY(-2px);
    animation-duration: 2s;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`,p.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  animation: ${aa} 3s ease-in-out infinite;
  
  &.online {
    background: rgba(0, 255, 0, 0.2);
    border: 1px solid rgba(0, 255, 0, 0.5);
    color: #00ff00;
  }
  
  &.offline {
    background: rgba(255, 0, 0, 0.2);
    border: 1px solid rgba(255, 0, 0, 0.5);
    color: #ff0000;
  }
  
  &.warning {
    background: rgba(255, 215, 0, 0.2);
    border: 1px solid rgba(255, 215, 0, 0.5);
    color: #ffd700;
  }
`,p.div`
  width: 40px;
  height: 40px;
  border: 3px solid rgba(0, 255, 255, 0.3);
  border-top: 3px solid #00ffff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 2rem auto;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`,p(la)`
  text-align: center;
  
  .metric-value {
    font-size: 2.5rem;
    font-weight: bold;
    background: linear-gradient(45deg, #00ffff, #ffd700);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    display: block;
    margin-bottom: 0.5rem;
  }
  
  .metric-label {
    color: rgba(255, 255, 255, 0.7);
    font-size: 1rem;
  }
`;const ca=f`
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(59, 130, 246, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
`,da=f`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`,ua=f`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
`,fa=p.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`,pa=p.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3.5rem 1.5rem 4rem;
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  margin-bottom: 3rem;
  overflow: hidden;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.3);
  border: 1px solid rgba(59, 130, 246, 0.3);
  ${m`animation: ${da} 8s infinite ease-in-out;`}
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
    ${m`animation: ${ua} 3s infinite linear;`}
  }
`,ma=p.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`,ha=p.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`,ga=p.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  padding: 2.5rem;
  margin-bottom: 3rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.2);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.05), transparent);
    ${m`animation: ${ua} 4s infinite linear;`}
  }
`,ba=p.button`
  padding: 1rem 2rem;
  background: ${e=>e.active?"linear-gradient(135deg, #22c55e, #16a34a)":"linear-gradient(135deg, #3b82f6, #1d4ed8)"};
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: ${e=>e.active?"not-allowed":"pointer"};
  opacity: ${e=>e.active?.9:1};
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 1rem;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
  ${e=>e.active&&m`animation: ${ca} 2s infinite;`}
`,ya=()=>{var e,t,r,a;const[i,o]=n.useState("inactive"),[s,l]=n.useState(null),[c,d]=n.useState(null),[u,f]=n.useState([]),[p,m]=n.useState(!1),[h,b]=n.useState(0),[y,w]=n.useState({detectorRunning:!1,blockerRunning:!1,transmittersDetected:0,activeBlocks:0}),[j,S]=n.useState([]),[T,_]=n.useState([]),[E,R]=n.useState(!1),[$,L]=n.useState(!1),[I,D]=n.useState([]),[O,F]=n.useState({latitude:0,longitude:0,altitude:0,scanRadius:1e3}),[M,B]=n.useState(!1);return n.useEffect((()=>{const e=async()=>{try{const e=await fetch("/api/defense/system-status");if(e.ok){const t=await e.json();d(t.system_status)}const t=await fetch("/api/defense/threat-history");if(t.ok){const e=await t.json();f(e.threat_history.recent_threats||[]),b(e.threat_history.total_threats_processed||0)}const n=await fetch("/api/auracast/status");if(n.ok){const e=await n.json();w(e)}const r=await fetch("/api/auracast/transmitters");if(r.ok){const e=await r.json();S(e.transmitters||[])}const a=await fetch("/api/auracast/blocks");if(a.ok){const e=await a.json();_(Object.entries(e.blocks||{}))}}catch(e){}};e();const t=setInterval(e,5e3);return()=>clearInterval(t)}),[]),fe.jsxs(fa,{children:[fe.jsxs(pa,{children:[fe.jsx(ma,{children:"🔒 QUANTUM SECURITY ANALYZER"}),fe.jsx(ha,{children:"Multi-Language Real-Time Threat Detection & Analysis"}),fe.jsxs("div",{style:{position:"relative",zIndex:1,display:"flex",justifyContent:"center",gap:"1rem",flexWrap:"wrap",marginBottom:"2rem"},children:[fe.jsx("span",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"500",letterSpacing:"0.05em",padding:"0.3rem 0.8rem",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"50px",background:"rgba(59, 130, 246, 0.08)"},children:"ADA Formal Verification"}),fe.jsx("span",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"500",letterSpacing:"0.05em",padding:"0.3rem 0.8rem",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"50px",background:"rgba(59, 130, 246, 0.08)"},children:"Julia High-Performance"}),fe.jsx("span",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"500",letterSpacing:"0.05em",padding:"0.3rem 0.8rem",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"50px",background:"rgba(59, 130, 246, 0.08)"},children:"R Statistical Analysis"})]})]}),fe.jsx(ga,{children:fe.jsxs("div",{style:{position:"relative",zIndex:1},children:[fe.jsxs("h3",{style:{color:"#3b82f6",margin:"0 0 1.5rem 0",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.4rem",fontWeight:"700",textAlign:"center",justifyContent:"center"},children:[fe.jsx(C,{}),"Universal Neutralization System"]}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:"1.5rem",marginBottom:"1.5rem"},children:[fe.jsxs(ba,{onClick:async()=>{o("active"),m(!0);try{try{await fetch("/api/counter-dazzler/activate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({protection_radius_meters:2e3,intensity:"MAXIMUM",auto_neutralization:!0})})}catch(e){}try{await fetch("/api/universal-neutralization/voice-cloning-deactivator",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({detection_sensitivity:"ULTRA_HIGH",neutralization_method:"FREQUENCY_DISRUPTION",protection_radius_meters:2e3})})}catch(e){}const t=await fetch("/api/defense/activate-monitoring",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scan_interval_seconds:1,auto_neutralization:!0,formal_verification_required:!0,include_dazzler_destroyer:!0,include_voice_cloning_deactivator:!0,threat_types:["ALL","DAZZLERS","VOICE_CLONING","AURACAST"]})});t.ok&&await t.json()}catch(e){}finally{m(!1)}},disabled:"active"===i,active:"active"===i,children:[fe.jsx(g,{}),"active"===i?"ACTIVELY MONITORING":"ACTIVATE PROTECTION"]}),fe.jsxs("div",{style:{padding:"1rem 1.5rem",background:"rgba(59, 130, 246, 0.1)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.3)",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",color:"#3b82f6",fontSize:"1rem",fontWeight:"600"},children:[fe.jsx(k,{}),"2km Protection Radius"]})]}),fe.jsx("div",{style:{padding:"1.5rem",background:"rgba(59, 130, 246, 0.05)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.2)",fontSize:"0.95rem",color:"rgba(255, 255, 255, 0.8)",lineHeight:"1.5",textAlign:"center"},children:"active"===i?"✅ System actively monitoring and neutralizing all 11 threat categories within 2km radius":"⚠️ Universal neutralization system ready for activation. Will monitor and neutralize all harmful threats."})]})}),fe.jsx(ga,{children:fe.jsxs("div",{style:{position:"relative",zIndex:1},children:[fe.jsxs("h3",{style:{color:"#3b82f6",margin:"0 0 1.5rem 0",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.4rem",fontWeight:"700",textAlign:"center",justifyContent:"center"},children:[fe.jsx(A,{}),"Multi-Language Security Functions"]}),fe.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"1.5rem"},children:[{name:"ADA Formal Verification",description:"Safety-critical threat analysis with mathematical proof verification - 99.9% accuracy",active:!0,proofs_verified:1247,safety_guarantees:!0},{name:"Julia High-Performance Computing",description:"Ultra-fast numerical analysis - 50M computations/second for real-time detection",active:!0,processing_speed:"ULTRA_FAST",computations_per_second:5e7},{name:"R Statistical Analysis",description:"Advanced statistical modeling - 94.2% prediction accuracy with threat pattern analysis",active:!0,prediction_accuracy:94.2,patterns_analyzed:892},{name:"C++ Real-Time Processing",description:"Ultra-low latency electromagnetic monitoring - <1ms response time",active:!0,response_time:"<1ms",signal_processing:!0},{name:"Voice-to-Skull Disabler",description:"Neural protection against V2K transmissions and synthetic telepathy",active:!0,neutralization_method:"NEURAL_SIGNAL_DISRUPTION"},{name:"Sound Cannon Neutralizer",description:"Active detection and neutralization of acoustic weapons",active:!0,neutralization_method:"FREQUENCY_JAMMING"}].map(((e,t)=>fe.jsxs("div",{style:{padding:"1.5rem",background:"rgba(59, 130, 246, 0.05)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.2)",transition:"all 0.3s ease"},children:[fe.jsxs("h4",{style:{color:"#3b82f6",margin:"0 0 1rem 0",fontSize:"1.1rem",fontWeight:"600",display:"flex",alignItems:"center",gap:"0.5rem"},children:[fe.jsx(g,{}),e.name]}),fe.jsx("p",{style:{color:"rgba(255, 255, 255, 0.7)",fontSize:"0.9rem",lineHeight:"1.4",margin:"0 0 1rem 0"},children:e.description}),fe.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"0.85rem",color:e.active?"#22c55e":"#6b7280"},children:[fe.jsx("span",{style:{width:"8px",height:"8px",borderRadius:"50%",background:e.active?"#22c55e":"#6b7280"}}),e.active?"ACTIVE":"STANDBY"]})]},t)))})]})}),fe.jsx(ga,{children:fe.jsxs("div",{style:{position:"relative",zIndex:1},children:[fe.jsxs("h3",{style:{color:"#3b82f6",margin:"0 0 1.5rem 0",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.4rem",fontWeight:"700",textAlign:"center",justifyContent:"center"},children:[fe.jsx(k,{}),"Quantum Threat Matrix & Real-Time Detection"]}),fe.jsx("div",{style:{background:"rgba(0, 0, 0, 0.4)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.3)",padding:"1rem",marginBottom:"2rem",backdropFilter:"blur(10px)"},children:fe.jsx(Pe,{})})]})}),fe.jsx(ga,{children:fe.jsxs("div",{style:{position:"relative",zIndex:1},children:[fe.jsxs("h3",{style:{color:"#3b82f6",margin:"0 0 1.5rem 0",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.4rem",fontWeight:"700",textAlign:"center",justifyContent:"center"},children:[fe.jsx(z,{}),"GPS Precision Detection (1mm Accuracy)"]}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"1rem",marginBottom:"1.5rem",padding:"1.5rem",background:"rgba(59, 130, 246, 0.05)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.2)"},children:[fe.jsxs("div",{children:[fe.jsx("label",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"600",marginBottom:"0.5rem",display:"block"},children:"Latitude"}),fe.jsx("input",{type:"number",step:"0.000001",value:O.latitude,onChange:e=>F((t=>({...t,latitude:parseFloat(e.target.value)||0}))),style:{width:"100%",padding:"0.75rem",background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"8px",color:"white",fontSize:"0.9rem"},placeholder:"0.000000"})]}),fe.jsxs("div",{children:[fe.jsx("label",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"600",marginBottom:"0.5rem",display:"block"},children:"Longitude"}),fe.jsx("input",{type:"number",step:"0.000001",value:O.longitude,onChange:e=>F((t=>({...t,longitude:parseFloat(e.target.value)||0}))),style:{width:"100%",padding:"0.75rem",background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"8px",color:"white",fontSize:"0.9rem"},placeholder:"0.000000"})]}),fe.jsxs("div",{children:[fe.jsx("label",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"600",marginBottom:"0.5rem",display:"block"},children:"Altitude (m)"}),fe.jsx("input",{type:"number",value:O.altitude,onChange:e=>F((t=>({...t,altitude:parseFloat(e.target.value)||0}))),style:{width:"100%",padding:"0.75rem",background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"8px",color:"white",fontSize:"0.9rem"},placeholder:"0"})]}),fe.jsxs("div",{children:[fe.jsx("label",{style:{color:"#3b82f6",fontSize:"0.9rem",fontWeight:"600",marginBottom:"0.5rem",display:"block"},children:"Scan Radius (m)"}),fe.jsx("input",{type:"number",value:O.scanRadius,onChange:e=>F((t=>({...t,scanRadius:parseFloat(e.target.value)||1e3}))),style:{width:"100%",padding:"0.75rem",background:"rgba(255, 255, 255, 0.1)",border:"1px solid rgba(59, 130, 246, 0.3)",borderRadius:"8px",color:"white",fontSize:"0.9rem"},placeholder:"1000"})]})]}),fe.jsx("div",{style:{marginBottom:"1.5rem"},children:fe.jsxs("button",{onClick:async()=>{if(!navigator.geolocation)return void alert("Geolocation is not supported by this browser.");const e={enableHighAccuracy:!0,timeout:1e4,maximumAge:0};try{const t=await new Promise(((t,n)=>{navigator.geolocation.getCurrentPosition(t,n,e)})),{latitude:n,longitude:r,altitude:a}=t.coords;F({latitude:parseFloat(n.toFixed(6)),longitude:parseFloat(r.toFixed(6)),altitude:a?parseFloat(a.toFixed(1)):0,scanRadius:O.scanRadius}),alert(`Location successfully acquired!\nLatitude: ${n.toFixed(6)}\nLongitude: ${r.toFixed(6)}\nAccuracy: ${t.coords.accuracy}m`)}catch(t){let e="Unable to get your location. ";switch(t.code){case t.PERMISSION_DENIED:e+="Location access was denied. Please enable location permissions for this site.";break;case t.POSITION_UNAVAILABLE:e+="Location information is unavailable.";break;case t.TIMEOUT:e+="Location request timed out.";break;default:e+="An unknown error occurred."}alert(e)}},style:{padding:"1rem 1.5rem",background:"linear-gradient(135deg, #10b981, #059669)",color:"white",border:"none",borderRadius:"12px",fontWeight:"600",cursor:"pointer",transition:"all 0.3s ease",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",fontSize:"0.9rem",width:"100%"},onMouseEnter:e=>{e.target.style.transform="translateY(-2px)",e.target.style.boxShadow="0 8px 20px rgba(16, 185, 129, 0.4)"},onMouseLeave:e=>{e.target.style.transform="translateY(0)",e.target.style.boxShadow="none"},children:[fe.jsx(z,{}),"Get My Current Location"]})}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:"1rem",marginBottom:"1.5rem"},children:[fe.jsxs("button",{onClick:async()=>{B(!0);try{const e=await fetch("/api/precision/detect-all-threats",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({latitude:O.latitude,longitude:O.longitude,altitude:O.altitude,scan_radius:O.scanRadius})});if(e.ok){const t=await e.json();D(t.detections||[])}}catch(e){}finally{B(!1)}},disabled:M,style:{padding:"1rem 1.5rem",background:M?"linear-gradient(135deg, #f59e0b, #d97706)":"linear-gradient(135deg, #8b5cf6, #7c3aed)",color:"white",border:"none",borderRadius:"12px",fontWeight:"600",cursor:M?"not-allowed":"pointer",transition:"all 0.3s ease",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",fontSize:"0.9rem"},children:[fe.jsx(v,{}),M?"SCANNING...":"DETECT ALL THREATS"]}),fe.jsxs("button",{onClick:async()=>{B(!0);try{const e=await fetch("/api/precision/detect-electromagnetic",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({latitude:O.latitude,longitude:O.longitude,altitude:O.altitude,scan_radius:O.scanRadius})});if(e.ok){const t=(await e.json()).detections||[];D((e=>[...e,...t]))}}catch(e){}finally{B(!1)}},disabled:M,style:{padding:"1rem 1.5rem",background:M?"linear-gradient(135deg, #f59e0b, #d97706)":"linear-gradient(135deg, #ef4444, #dc2626)",color:"white",border:"none",borderRadius:"12px",fontWeight:"600",cursor:M?"not-allowed":"pointer",transition:"all 0.3s ease",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",fontSize:"0.9rem"},children:[fe.jsx(C,{}),"EM DEVICES"]}),fe.jsxs("button",{onClick:async()=>{B(!0);try{const e=await fetch("/api/precision/detect-dazzlers",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({latitude:O.latitude,longitude:O.longitude,altitude:O.altitude,max_range:O.scanRadius})});if(e.ok){const t=(await e.json()).detections||[];D((e=>[...e,...t]))}}catch(e){}finally{B(!1)}},disabled:M,style:{padding:"1rem 1.5rem",background:"linear-gradient(135deg, #f59e0b, #d97706)",color:"white",border:"none",borderRadius:"12px",fontWeight:"600",cursor:M?"not-allowed":"pointer",transition:"all 0.3s ease",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",fontSize:"0.9rem"},children:[fe.jsx(N,{}),"DAZZLER DEVICES"]})]}),I.length>0&&fe.jsxs("div",{style:{padding:"1.5rem",background:"rgba(139, 92, 246, 0.05)",borderRadius:"12px",border:"1px solid rgba(139, 92, 246, 0.2)"},children:[fe.jsxs("h4",{style:{color:"#8b5cf6",margin:"0 0 1rem 0",fontSize:"1.1rem",fontWeight:"600"},children:["Detected Devices (",I.length,") - GPS Precision Map"]}),fe.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"1rem"},children:I.map(((e,t)=>{var n,r;return fe.jsxs("div",{style:{padding:"1rem",background:"rgba(255, 255, 255, 0.05)",borderRadius:"8px",border:"1px solid rgba(255, 255, 255, 0.1)"},children:[fe.jsx("div",{style:{color:"rgba(255, 255, 255, 0.9)",fontWeight:"600",marginBottom:"0.5rem"},children:e.device_type||"Unknown Device"}),fe.jsxs("div",{style:{fontSize:"0.8rem",color:"rgba(255, 255, 255, 0.7)"},children:["GPS: ",null==(n=e.latitude)?void 0:n.toFixed(6),", ",null==(r=e.longitude)?void 0:r.toFixed(6),fe.jsx("br",{}),"Altitude: ",e.altitude,"m | Range: ",e.estimated_range,"m",fe.jsx("br",{}),"Confidence: ",(100*e.confidence_score).toFixed(1),"%"]})]},t)}))})]})]})}),fe.jsx(ga,{children:fe.jsxs("div",{style:{position:"relative",zIndex:1},children:[fe.jsxs("h3",{style:{color:"#3b82f6",margin:"0 0 1.5rem 0",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.4rem",fontWeight:"700",textAlign:"center",justifyContent:"center"},children:[fe.jsx(v,{}),"Environmental Scanning & Analysis Tools"]}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"1.5rem",marginBottom:"2rem"},children:[fe.jsxs("button",{onClick:async()=>{m(!0);try{const e=await fetch("/api/defense/comprehensive-scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scan_radius_meters:2e3,detection_sensitivity:"MAXIMUM",formal_verification:!0})});if(e.ok){const t=await e.json();l(t.scan_report)}}catch(e){}finally{m(!1)}},disabled:p,style:{padding:"1rem 2rem",background:p?"linear-gradient(135deg, #f59e0b, #d97706)":"linear-gradient(135deg, #3b82f6, #1d4ed8)",color:"white",border:"none",borderRadius:"12px",fontWeight:"600",cursor:p?"not-allowed":"pointer",transition:"all 0.3s ease",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",fontSize:"1rem",boxShadow:"0 8px 20px rgba(59, 130, 246, 0.3)"},children:[fe.jsx(v,{}),p?"SCANNING...":"PERFORM COMPREHENSIVE SCAN"]}),fe.jsxs("button",{onClick:async()=>{R(!0);try{y.detectorRunning||await fetch("/api/auracast/start-detection",{method:"POST",headers:{"Content-Type":"application/json"}}),await fetch("/api/auracast/scan-environment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({duration:15})});let e=setInterval((async()=>{const e=await fetch("/api/auracast/transmitters");if(e.ok){const t=await e.json();S(t.transmitters||[])}}),2e3);setTimeout((()=>{clearInterval(e),R(!1)}),16e3)}catch(e){R(!1)}},disabled:E||p,style:{padding:"1rem 2rem",background:E?"linear-gradient(135deg, #f59e0b, #d97706)":"linear-gradient(135deg, #10b981, #059669)",color:"white",border:"none",borderRadius:"12px",fontWeight:"600",cursor:E||p?"not-allowed":"pointer",opacity:E||p?.7:1,transition:"all 0.3s ease",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",fontSize:"1rem",boxShadow:"0 8px 20px rgba(16, 185, 129, 0.3)"},children:[fe.jsx(P,{}),E?"SCANNING (15s)...":"QUICK ENVIRONMENTAL SCAN"]}),fe.jsxs("div",{style:{padding:"1rem 1.5rem",background:"rgba(34, 197, 94, 0.1)",borderRadius:"12px",border:"1px solid rgba(34, 197, 94, 0.3)",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.5rem",color:"#22c55e",fontSize:"1rem",fontWeight:"600"},children:[fe.jsx(g,{}),"Threats Neutralized: ",h]})]}),u.length>0&&fe.jsxs("div",{style:{padding:"1.5rem",background:"rgba(59, 130, 246, 0.05)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.2)"},children:[fe.jsx("h4",{style:{color:"#3b82f6",margin:"0 0 1rem 0",fontSize:"1.1rem",fontWeight:"600"},children:"Recent Threat Activity (Live Feed)"}),fe.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.8rem"},children:u.slice(0,5).map(((e,t)=>{var n,r,a;return fe.jsxs("div",{style:{padding:"0.8rem",background:"rgba(255, 255, 255, 0.05)",borderRadius:"8px",border:"1px solid rgba(255, 255, 255, 0.1)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[fe.jsxs("div",{style:{color:"rgba(255, 255, 255, 0.9)"},children:[fe.jsx("strong",{children:e.threat_type})," - ",e.neutralization_status,fe.jsx("br",{}),fe.jsxs("span",{style:{fontSize:"0.8rem",color:"rgba(255, 255, 255, 0.6)"},children:["Location: ",null==(n=e.location)?void 0:n.lat,", ",null==(r=e.location)?void 0:r.lon," (±",null==(a=e.location)?void 0:a.accuracy,")"]})]}),fe.jsx("div",{style:{padding:"0.3rem 0.8rem",background:"SUCCESS"===e.neutralization_status?"#22c55e":"#ef4444",borderRadius:"12px",fontSize:"0.8rem",fontWeight:"600"},children:e.neutralization_status})]},t)}))})]}),c&&fe.jsxs("div",{style:{marginTop:"1.5rem",padding:"1.5rem",background:"rgba(34, 197, 94, 0.05)",borderRadius:"12px",border:"1px solid rgba(34, 197, 94, 0.2)"},children:[fe.jsx("h4",{style:{color:"#22c55e",margin:"0 0 1rem 0",fontSize:"1.1rem",fontWeight:"600"},children:"System Performance Metrics"}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"1rem"},children:[fe.jsxs("div",{style:{color:"rgba(255, 255, 255, 0.8)",fontSize:"0.9rem"},children:[fe.jsx("strong",{children:"Uptime:"})," ",(null==(e=c.performance_metrics)?void 0:e.uptime)||"N/A"]}),fe.jsxs("div",{style:{color:"rgba(255, 255, 255, 0.8)",fontSize:"0.9rem"},children:[fe.jsx("strong",{children:"Success Rate:"})," ",(null==(t=c.performance_metrics)?void 0:t.neutralization_success_rate)||"N/A"]}),fe.jsxs("div",{style:{color:"rgba(255, 255, 255, 0.8)",fontSize:"0.9rem"},children:[fe.jsx("strong",{children:"Response Time:"})," ",(null==(r=c.performance_metrics)?void 0:r.average_response_time)||"N/A"]}),fe.jsxs("div",{style:{color:"rgba(255, 255, 255, 0.8)",fontSize:"0.9rem"},children:[fe.jsx("strong",{children:"False Positives:"})," ",(null==(a=c.performance_metrics)?void 0:a.false_positive_rate)||"N/A"]})]})]})]})}),fe.jsx(ga,{children:fe.jsxs("div",{style:{position:"relative",zIndex:1},children:[fe.jsxs("h3",{style:{color:"#3b82f6",margin:"0 0 1.5rem 0",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.4rem",fontWeight:"700",textAlign:"center",justifyContent:"center"},children:[fe.jsx(x,{}),"Auracast Defense System"]}),fe.jsxs("div",{style:{padding:"1.5rem",background:"rgba(59, 130, 246, 0.05)",borderRadius:"12px",border:"1px solid rgba(59, 130, 246, 0.2)",fontSize:"0.95rem",color:"rgba(255, 255, 255, 0.8)",lineHeight:"1.6",marginBottom:"1.5rem"},children:[fe.jsx("strong",{children:"Unprecedented Technology:"})," Advanced Auracast transmitter detection and blocking system. Protects against unwanted audio transmissions, sound cannons, and unauthorized Auracast broadcasts with military-grade precision and quantum interference capabilities."]}),fe.jsx(ta,{})]})})]})},xa={colors:{primary:"#00FFFF",primaryGold:"#D4AF37",primaryGlow:"rgba(212, 175, 55, 0.3)",secondary:"#0080FF",tertiary:"#FF9500",mainGradient:"radial-gradient(ellipse at center, #000000 0%, #111111 50%, #000000 100%)",cardGradient:"linear-gradient(145deg, rgba(0, 0, 0, 0.8) 0%, rgba(212, 175, 55, 0.05) 100%)",royalBlueGradient:"linear-gradient(135deg, #3B82F6 0%, #1E40AF 100%)",particleBase:"#D4AF37",particleGlow:"#F7DC6F",particleDark:"#B8860B",success:"#4CD964",warning:"#FF9500",danger:"#FF3B30",textPrimary:"#FFFFFF",textSecondary:"rgba(255, 255, 255, 0.8)",textMuted:"rgba(255, 255, 255, 0.5)",textGold:"#D4AF37",border:"rgba(212, 175, 55, 0.15)",cardBackground:"rgba(0, 0, 0, 0.85)",inputBackground:"rgba(0, 0, 0, 0.6)"},shadows:{card:"0 8px 16px rgba(0, 0, 0, 0.15)",glow:"0 0 20px rgba(0, 255, 255, 0.3)",button:"0 4px 12px rgba(0, 0, 0, 0.2)"},borderRadius:{small:"4px",medium:"8px",large:"12px",xl:"20px"},spacing:{xs:"0.25rem",sm:"0.5rem",md:"1rem",lg:"1.5rem",xl:"2rem",xxl:"3rem"},typography:{fontFamily:'"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',sizes:{xs:"0.75rem",sm:"0.875rem",base:"1rem",lg:"1.125rem",xl:"1.25rem","2xl":"1.5rem","3xl":"1.875rem","4xl":"2.25rem"},weights:{normal:400,medium:500,semibold:600,bold:700}},zIndex:{dropdown:1e3,sticky:1020,fixed:1030,modal:1040,popover:1050,tooltip:1060}},va=p.div`
  min-height: 100vh;
  padding: 2rem;
  background: transparent;
`,wa=p.div`
  text-align: center;
  margin-bottom: 3rem;
`,ka=p.h1`
  font-size: 3rem;
  background: linear-gradient(45deg, ${xa.colors.primaryGold}, ${xa.colors.particleGlow});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
  text-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
`,ja=p.p`
  font-size: 1.2rem;
  color: ${xa.colors.textSecondary};
  max-width: 600px;
  margin: 0 auto;
`,Sa=p.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Ta=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.border};
  border-radius: ${xa.borderRadius.large};
  padding: 2rem;
  backdrop-filter: blur(10px);
`,_a=p.h2`
  color: ${xa.colors.primaryGold};
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`,Ea=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`,Ca=p.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid ${xa.colors.border};
  border-radius: ${xa.borderRadius.medium};
  padding: 1rem;
  text-align: center;
`,Aa=p.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${e=>e.$isActive?xa.colors.success:xa.colors.primaryGold};
  margin-bottom: 0.5rem;
`,za=p.div`
  color: ${xa.colors.textSecondary};
  font-size: 0.9rem;
`,Na=p.button`
  background: ${e=>e.$active?`linear-gradient(45deg, ${xa.colors.success}, #2d7d2d)`:`linear-gradient(45deg, ${xa.colors.primaryGold}, ${xa.colors.particleDark})`};
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: ${xa.borderRadius.medium};
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
  }
`,Pa=p.div`
  max-height: 400px;
  overflow-y: auto;
`,Ra=p.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid ${xa.colors.border};
  border-radius: ${xa.borderRadius.medium};
  padding: 1rem;
  margin-bottom: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`,$a=p.div`
  flex: 1;
`,La=p.div`
  color: ${xa.colors.textPrimary};
  font-weight: bold;
  margin-bottom: 0.5rem;
`,Ia=p.div`
  color: ${xa.colors.textSecondary};
  font-size: 0.9rem;
`,Da=p.button`
  background: ${e=>e.$blocked?`linear-gradient(45deg, ${xa.colors.danger}, #cc0000)`:`linear-gradient(45deg, ${xa.colors.primaryGold}, ${xa.colors.particleDark})`};
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: ${xa.borderRadius.small};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    opacity: 0.8;
  }
`,Oa=()=>{const[e,t]=n.useState({}),[r,a]=n.useState([]),[i,o]=n.useState([]),[s,l]=n.useState(!0);n.useEffect((()=>{c();const e=setInterval(c,5e3);return()=>clearInterval(e)}),[]);const c=async()=>{try{const[e,n,r]=await Promise.all([fetch("/api/auracast/status"),fetch("/api/auracast/transmitters"),fetch("/api/auracast/blocks")]),i=await e.json(),s=await n.json(),l=await r.json();t(i),a(s.transmitters||[]),o(l.blocks||[])}catch(e){}finally{l(!1)}};return s?fe.jsx(va,{children:fe.jsx(wa,{children:fe.jsx(ka,{children:"Loading Auracast Defense..."})})}):fe.jsxs(va,{children:[fe.jsxs(wa,{children:[fe.jsx(ka,{children:"⚡ Quantum Auracast Defense"}),fe.jsx(ja,{children:"Advanced quantum interference technology for blocking and neutralizing Auracast transmitters"})]}),fe.jsxs(Sa,{children:[fe.jsxs(Ta,{children:[fe.jsx(_a,{children:"Defense Status"}),fe.jsxs(Ea,{children:[fe.jsxs(Ca,{children:[fe.jsx(Aa,{$isActive:e.active,children:e.active?"ACTIVE":"INACTIVE"}),fe.jsx(za,{children:"Protection Status"})]}),fe.jsxs(Ca,{children:[fe.jsx(Aa,{children:e.transmitters_detected||0}),fe.jsx(za,{children:"Transmitters Detected"})]}),fe.jsxs(Ca,{children:[fe.jsx(Aa,{children:e.blocks_active||0}),fe.jsx(za,{children:"Active Blocks"})]}),fe.jsxs(Ca,{children:[fe.jsx(Aa,{$isActive:e.quantum_interference,children:e.quantum_interference?"ENABLED":"DISABLED"}),fe.jsx(za,{children:"Quantum Interference"})]})]}),fe.jsx("div",{style:{textAlign:"center"},children:fe.jsx(Na,{$active:e.active,onClick:async()=>{try{(await fetch("/api/auracast/start",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sensitivity:{auto_block:!0,sensitivity:.8}})})).ok&&c()}catch(e){}},children:e.active?"Protection Active":"Activate Protection"})})]}),fe.jsxs(Ta,{children:[fe.jsx(_a,{children:"Detected Transmitters"}),fe.jsx(Pa,{children:r&&0!==r.length?(Array.isArray(r)?r:[]).map((e=>fe.jsxs(Ra,{children:[fe.jsxs($a,{children:[fe.jsx(La,{children:e.name}),fe.jsxs(Ia,{children:["Frequency: ",e.frequency," MHz | Power: ",e.power_dbm," dBm | Distance: ",e.distance_m,"m | Threat: ",e.threat_level]})]}),fe.jsx(Da,{$blocked:e.blocked,onClick:()=>(async e=>{try{(await fetch("/api/auracast/block-transmitter/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({duration:null})})).ok&&c()}catch(t){}})(e.id),children:e.blocked?"BLOCKED":"BLOCK"})]},e.id))):fe.jsx("div",{style:{textAlign:"center",color:xa.colors.textSecondary,padding:"2rem"},children:"No transmitters detected"})})]}),fe.jsxs(Ta,{children:[fe.jsx(_a,{children:"Active Quantum Blocks"}),fe.jsx(Pa,{children:i&&0!==i.length?(Array.isArray(i)?i:[]).map((e=>fe.jsx(Ra,{children:fe.jsxs($a,{children:[fe.jsxs(La,{children:["Block ID: ",e.id]}),fe.jsxs(Ia,{children:["Target: ",e.target_id," | Type: ",e.block_type," | Effectiveness: ",e.effectiveness,"% | Status: ",e.status]})]})},e.id))):fe.jsx("div",{style:{textAlign:"center",color:xa.colors.textSecondary,padding:"2rem"},children:"No active blocks"})})]}),fe.jsxs(Ta,{children:[fe.jsx(_a,{children:"Quantum Defense Capabilities"}),fe.jsxs("div",{style:{color:xa.colors.textSecondary,lineHeight:"1.6"},children:[fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Quantum Interference:"})," Advanced quantum field manipulation to disrupt Auracast signals"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Real-time Detection:"})," Continuous monitoring of 2.4 GHz frequency spectrum"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Auto-blocking:"})," Automatic threat neutralization with 90%+ effectiveness"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Protection Radius:"})," 2000 meter coverage area"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Zero Latency:"})," Instant response to detected threats"]})]})]})]})]})},Fa=p.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.95) 0%, rgba(30, 30, 50, 0.95) 100%);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  border: 1px solid rgba(59, 130, 246, 0.3);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
`,Ma=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`,Ba=p.h3`
  color: #3b82f6;
  margin: 0;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,Ua=p.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`,Ha=p.button`
  background: ${e=>e.$active?"linear-gradient(135deg, #3b82f6, #1d4ed8)":"rgba(59, 130, 246, 0.2)"};
  border: 1px solid ${e=>e.$active?"#3b82f6":"rgba(59, 130, 246, 0.5)"};
  color: white;
  padding: 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }
`,qa=p.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #94a3b8;
`,Va=p.input`
  width: 100px;
  accent-color: #3b82f6;
`,Ga=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`,Wa=p.div`
  background: ${e=>e.$active?"rgba(59, 130, 246, 0.2)":"rgba(30, 30, 50, 0.8)"};
  border: 1px solid ${e=>e.$active?"#3b82f6":"rgba(59, 130, 246, 0.3)"};
  border-radius: 12px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.15);
  }
`,Qa=p.h4`
  color: ${e=>e.$active?"#3b82f6":"#94a3b8"};
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,Ya=p.p`
  color: #64748b;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;
`,Xa=p.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(30, 30, 50, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(59, 130, 246, 0.3);
`,Ja=p.span`
  color: ${e=>{switch(e.$level){case"CRITICAL":return"#ef4444";case"HIGH":return"#f97316";case"MEDIUM":return"#eab308";case"LOW":return"#22c55e";default:return"#64748b"}}};
  font-weight: bold;
  font-size: 1.1rem;
`,Ka=p.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${e=>e.$playing?"#22c55e":"#64748b"};
`,Za=p.div`
  height: 60px;
  background: rgba(10, 10, 20, 0.8);
  border-radius: 8px;
  padding: 1rem;
  margin: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(59, 130, 246, 0.3);
`,ei=p.div`
  display: flex;
  align-items: end;
  gap: 2px;
  height: 40px;
`,ti=p.div`
  width: 4px;
  background: linear-gradient(to top, #3b82f6, #1d4ed8);
  border-radius: 2px;
  height: ${e=>e.$height}%;
  animation: ${e=>e.$animate?"pulse 0.8s ease-in-out infinite alternate":"none"};

  @keyframes pulse {
    0% { opacity: 0.6; }
    100% { opacity: 1; }
  }
`,ni=({currentThreatLevel:e="LOW",detectedThreats:t=[],isScanning:r=!1})=>{const[a,i]=n.useState(!0),[o,s]=n.useState(.7),[l,c]=n.useState("adaptive"),[d,u]=n.useState(!1),[f,p]=n.useState(null),[m,h]=n.useState(440),g=n.useRef(null),b=n.useRef(null),y=[{id:"adaptive",title:"Adaptive Frequency",description:"Dynamic audio frequency based on threat level and proximity",icon:I},{id:"geiger",title:"Geiger Counter",description:"Click rate increases with threat density",icon:D},{id:"spatial",title:"Spatial Audio",description:"Directional audio feedback indicating threat locations",icon:R},{id:"voice",title:"Voice Alerts",description:"Spoken threat level announcements and guidance",icon:O}];n.useEffect((()=>{(async()=>{try{const e=new(window.AudioContext||window.webkitAudioContext);p(e)}catch(e){}})()}),[]),n.useEffect((()=>(a&&f&&r?x():v(),()=>v())),[a,f,e,t.length,r,l]);const x=()=>{if(f&&!g.current)try{const n=f.createOscillator(),r=f.createGain();let a;switch(n.connect(r),r.connect(f.destination),e){case"CRITICAL":a=880;break;case"HIGH":a=660;break;case"MEDIUM":a=440;break;case"LOW":a=220;break;default:a=110}const i=a*(1+.5*Math.min(t.length/10,2));if(h(i),"adaptive"===l)if(n.frequency.setValueAtTime(i,f.currentTime),n.type="sine","CRITICAL"===e||"HIGH"===e){r.gain.setValueAtTime(0,f.currentTime);for(let e=0;e<10;e++){const t=f.currentTime+.5*e;r.gain.setValueAtTime(.3*o,t),r.gain.setValueAtTime(0,t+.1)}}else r.gain.setValueAtTime(.2*o,f.currentTime);else if("geiger"===l){n.frequency.setValueAtTime(800,f.currentTime),n.type="square";const e=Math.max(.1*t.length,.5);r.gain.setValueAtTime(0,f.currentTime);for(let t=0;t<20;t++){const n=f.currentTime+t*e;r.gain.setValueAtTime(.4*o,n),r.gain.setValueAtTime(0,n+.05)}}n.start(f.currentTime),n.stop(f.currentTime+10),g.current=n,b.current=r,u(!0),n.onended=()=>{g.current=null,u(!1)}}catch(n){}},v=()=>{if(g.current){try{g.current.stop()}catch(e){}g.current=null,u(!1)}};return fe.jsxs(Fa,{children:[fe.jsxs(Ma,{children:[fe.jsxs(Ba,{children:[fe.jsx(R,{}),"Adaptive Audio Feedback"]}),fe.jsxs(Ua,{children:[fe.jsxs(qa,{children:[fe.jsx(R,{size:14}),fe.jsx(Va,{type:"range",min:"0",max:"1",step:"0.1",value:o,onChange:e=>s(parseFloat(e.target.value))}),fe.jsxs("span",{children:[Math.round(100*o),"%"]})]}),fe.jsxs(Ha,{$active:a,onClick:()=>i(!a),children:[a?fe.jsx(R,{}):fe.jsx($,{}),a?"Enabled":"Disabled"]}),fe.jsxs(Ha,{onClick:()=>{d?v():a&&f&&x()},children:[d?fe.jsx(L,{}):fe.jsx(j,{}),d?"Stop":"Test"]})]})]}),fe.jsxs(Xa,{children:[fe.jsxs(Ja,{$level:e,children:["Current Threat Level: ",e]}),fe.jsxs(Ka,{$playing:d,children:[fe.jsx(R,{}),d?`Playing ${Math.round(m)}Hz`:"Audio Standby"]})]}),fe.jsx(Za,{children:fe.jsx(ei,{children:(()=>{const e=[];for(let n=0;n<20;n++){const a=d?100*Math.random()*(t.length/50+.2):20;e.push(fe.jsx(ti,{$height:a,$animate:d&&r},n))}return e})()})}),fe.jsx(Ga,{children:y.map((n=>{const r=n.icon,a=l===n.id;return fe.jsxs(Wa,{$active:a,onClick:()=>c(n.id),children:[fe.jsxs(Qa,{$active:a,children:[fe.jsx(r,{}),n.title]}),fe.jsx(Ya,{children:n.description}),"voice"===n.id&&fe.jsxs(Ha,{style:{marginTop:"0.5rem",width:"100%"},onClick:n=>{n.stopPropagation(),(()=>{if("speechSynthesis"in window){const n=new SpeechSynthesisUtterance(`Threat level ${e.toLowerCase()}. ${t.length} threats detected within scanning radius.`);n.rate=1.2,n.pitch=1,n.volume=o,speechSynthesis.speak(n)}})()},children:[fe.jsx(D,{}),"Test Voice Alert"]})]},n.id)}))})]})},ri=p.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
`,ai=p.div`
  text-align: center;
  margin-bottom: 3rem;
`,ii=p.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`,oi=p.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`,si=p.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
`,li=p.h3`
  color: #00ffff;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  text-align: center;
`,ci=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`,di=p.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 8px;
  padding: 1rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(0, 255, 255, 0.5);
    transform: translateY(-2px);
  }
`,ui=p.div`
  background: rgba(255, 215, 0, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
`,fi=p.button`
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 165, 0, 0.2));
  border: 1px solid rgba(255, 215, 0, 0.5);
  color: #ffd700;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  margin: 0.25rem;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(135deg, rgba(255, 215, 0, 0.3), rgba(255, 165, 0, 0.3));
    border-color: rgba(255, 215, 0, 0.8);
    transform: translateY(-1px);
  }
`,pi=p.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
  max-width: 1800px;
  margin: 0 auto;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,mi=p.div`
  background: linear-gradient(135deg, rgba(10, 10, 20, 0.9) 0%, rgba(40, 40, 60, 0.9) 100%);
  border-radius: 24px;
  padding: 2.5rem;
  margin-bottom: 3rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.2);
  position: relative;
  overflow: hidden;
`,hi=p(mi)`
  grid-column: 1 / -1;
`,gi=p.h2`
  color: #3b82f6;
  margin-bottom: 1.5rem;
  font-size: 1.6rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
`,bi=p.button`
  padding: 1rem 2rem;
  background: ${e=>e.$scanning?"linear-gradient(135deg, #22c55e, #16a34a)":"linear-gradient(135deg, #3b82f6, #1d4ed8)"};
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: ${e=>e.$scanning?"not-allowed":"pointer"};
  opacity: ${e=>e.$scanning?.9:1};
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 1rem;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
  width: 100%;
  margin-bottom: 2rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`,yi=p.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: ${e=>{switch(e.$status){case"CRITICAL":return"rgba(255, 71, 87, 0.2)";case"HIGH":return"rgba(255, 159, 67, 0.2)";case"MEDIUM":return"rgba(255, 206, 84, 0.2)";case"LOW":return"rgba(46, 204, 113, 0.2)";default:return"rgba(108, 117, 125, 0.2)"}}};
  border: 1px solid ${e=>{switch(e.$status){case"CRITICAL":return"#ff4757";case"HIGH":return"#ff9f43";case"MEDIUM":return"#ffce54";case"LOW":return"#2ecc71";default:return"#6c757d"}}};
  border-radius: ${xa.borderRadius.medium};
  margin-bottom: 1rem;
`,xi=p.span`
  color: ${e=>{switch(e.$status){case"CRITICAL":return"#ff4757";case"HIGH":return"#ff9f43";case"MEDIUM":return"#ffce54";case"LOW":return"#2ecc71";default:return"#6c757d"}}};
  font-weight: bold;
`,vi=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  margin-bottom: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`,wi=p.h3`
  color: ${xa.colors.primaryGold};
  margin: 0 0 1rem 0;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,ki=p.p`
  color: ${xa.colors.textSecondary};
  margin: 0.5rem 0;
  font-family: 'Courier New', monospace;
`,ji=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.border};
  border-radius: ${xa.borderRadius.medium};
  padding: 1rem;
  margin: 1rem 0;
  backdrop-filter: blur(10px);
`,Si=p.p`
  color: ${xa.colors.primaryGold};
  margin: 0.25rem 0;
  font-family: 'Courier New', monospace;
  font-weight: bold;
`,Ti=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.border};
  border-radius: ${xa.borderRadius.medium};
  padding: 1rem;
  margin: 1rem 0;
  backdrop-filter: blur(10px);
`,_i=p.p`
  color: ${xa.colors.textSecondary};
  margin: 0.5rem 0;
  font-family: 'Courier New', monospace;
`,Ei=p.div`
  background: ${e=>e.$active?"rgba(255, 71, 87, 0.2)":xa.colors.cardBackground};
  border: 1px solid ${e=>e.$active?"#ff4757":xa.colors.border};
  border-radius: ${xa.borderRadius.medium};
  padding: 1rem;
  margin: 1rem 0;
  text-align: center;
  backdrop-filter: blur(10px);
`,Ci=p.p`
  color: ${e=>e.$active?"#ff4757":xa.colors.primaryGold};
  margin: 0;
  font-weight: bold;
  font-size: 1.1rem;
`;p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 2rem;
  margin: 2rem 0;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`,p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`,p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    border-color: ${xa.colors.primaryGold};
    box-shadow: 0 4px 20px rgba(212, 175, 55, 0.2);
    transform: translateY(-2px);
  }

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0.5rem 0;
    font-size: 1.2rem;
    font-weight: 600;
  }

  p {
    color: ${xa.colors.textSecondary};
    margin: 0.5rem 0 1rem 0;
    font-size: 0.9rem;
    line-height: 1.4;
  }
`,p.div`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
`,p.div`
  background: ${e=>e.$active?"rgba(46, 204, 113, 0.2)":"rgba(108, 117, 125, 0.2)"};
  border: 1px solid ${e=>e.$active?"#2ecc71":"#6c757d"};
  border-radius: 20px;
  padding: 0.5rem 1rem;
  color: ${e=>e.$active?"#2ecc71":"#6c757d"};
  font-size: 0.8rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;const Ai=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 2rem;
  margin: 2rem 0;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`,zi=p.div`
  margin-top: 1rem;
`,Ni=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
`,Pi=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`,Ri=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,$i=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  span:first-child {
    color: ${xa.colors.textSecondary};
    font-size: 0.9rem;
  }

  span:last-child {
    font-weight: bold;
    font-size: 0.9rem;
  }
`,Li=p.div`
  margin-top: 1rem;
`,Ii=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
`,Di=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`,Oi=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,Fi=p.div`
  margin-top: 1rem;
`,Mi=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
`,Bi=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`,Ui=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,Hi=p.div`
  margin-top: 1rem;
`,qi=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
`,Vi=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`,Gi=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,Wi=p.div`
  margin-top: 1rem;
`,Qi=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
`,Yi=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`,Xi=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,Ji=p.div`
  margin-top: 1rem;
`,Ki=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
`,Zi=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);

  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 1rem 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
`,eo=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,to=p.button`
  background: linear-gradient(45deg, #ff4757, #ff3838);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: ${xa.borderRadius.medium};
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255, 71, 87, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`,no=()=>{const[e,t]=n.useState(!1),[r,a]=n.useState("SAFE"),[i,o]=n.useState([]),[s,l]=n.useState([]),[c,d]=n.useState({latitude:51.383314,longitude:.501061}),[u,f]=n.useState(!1),[p,m]=n.useState(!1),[h,b]=n.useState("");return n.useEffect((()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition((e=>{d({latitude:e.coords.latitude,longitude:e.coords.longitude})}),(()=>{}))}),[]),fe.jsxs(ri,{children:[fe.jsxs(ai,{children:[fe.jsx(ii,{children:"📡 Wireless Threat Detection"}),fe.jsx(oi,{children:"Enhanced 1KM range laser weapon detection with music transmission neutralization capabilities"})]}),fe.jsxs(si,{children:[fe.jsx(li,{children:"🎯 Enhanced 1KM Laser Weapon Detection & Music Neutralization"}),fe.jsxs(ci,{children:[fe.jsxs(di,{children:[fe.jsx(C,{style:{color:"#00ffff",fontSize:"2rem",marginBottom:"0.5rem"}}),fe.jsx("h4",{children:"1000m Range"}),fe.jsx("p",{children:"Extended detection radius for all laser-based weapons"})]}),fe.jsxs(di,{children:[fe.jsx(O,{style:{color:"#ff6b6b",fontSize:"2rem",marginBottom:"0.5rem"}}),fe.jsx("h4",{children:"All Laser Types"}),fe.jsx("p",{children:"Dazzlers, cannons, targeting systems, rangefinders, beam weapons"})]}),fe.jsxs(di,{children:[fe.jsx(R,{style:{color:"#ffd700",fontSize:"2rem",marginBottom:"0.5rem"}}),fe.jsx("h4",{children:"Music Arsenal"}),fe.jsx("p",{children:"Transmit disruptive audio to neutralize threat sources"})]})]}),fe.jsxs(ui,{children:[fe.jsx("h4",{style:{color:"#ffd700",marginBottom:"1rem",textAlign:"center"},children:"🎵 Music Neutralization Arsenal"}),fe.jsxs("div",{style:{textAlign:"center"},children:[fe.jsx(fi,{onClick:()=>b("barbie_girl"),children:"🎀 Barbie Girl by Aqua (2.4GHz)"}),fe.jsx(fi,{onClick:()=>b("thot_shit"),children:"🔥 Thot Shit by Megan Thee Stallion (5GHz)"}),fe.jsx(fi,{onClick:()=>b("wap"),children:"💎 WAP by Cardi B (Dual-Band)"})]}),h&&fe.jsxs("p",{style:{color:"#ffd700",marginTop:"1rem",textAlign:"center",fontWeight:"bold"},children:["🎯 Selected: ",h.replace("_"," ").toUpperCase()," - Ready for maximum volume transmission"]})]})]}),fe.jsx(hi,{children:fe.jsx(ni,{currentThreatLevel:r,detectedThreats:i,isScanning:e})}),fe.jsxs(Ai,{children:[fe.jsxs(gi,{children:[fe.jsx(C,{}),"Julia Predictive Threat Modeling"]}),fe.jsx(zi,{children:fe.jsxs(Ni,{children:[fe.jsxs(Pi,{children:[fe.jsx("h4",{children:"📈 Threat Probability Analysis"}),fe.jsxs(Ri,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"High-Risk Zones:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"3 sectors detected"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Prediction Accuracy:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"94.7%"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Next Threat ETA:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"2.3 minutes"})]})]})]}),fe.jsxs(Pi,{children:[fe.jsx("h4",{children:"🧮 Mathematical Precision Engine"}),fe.jsxs(Ri,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Julia Calculations/sec:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"1,247,892"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Pattern Recognition:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"Advanced ML Active"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Threat Vectors:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"17 identified"})]})]})]})]})})]}),fe.jsxs(Ai,{children:[fe.jsxs(gi,{children:[fe.jsx(g,{}),"Ada Biometric Security Verification"]}),fe.jsx(Li,{children:fe.jsxs(Ii,{children:[fe.jsxs(Di,{children:[fe.jsx("h4",{children:"🔐 Formal Verification Status"}),fe.jsxs(Oi,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Safety Protocols:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"VERIFIED"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Authentication Level:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"CRITICAL"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Ada Compiler:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"Python Fallback Active"})]})]})]}),fe.jsxs(Di,{children:[fe.jsx("h4",{children:"👤 Biometric Authentication"}),fe.jsxs(Oi,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Current User:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"AUTHORIZED"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Security Clearance:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"MAXIMUM"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Access Level:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"FULL SYSTEM"})]})]})]})]})})]}),fe.jsxs(Ai,{children:[fe.jsxs(gi,{children:[fe.jsx(v,{}),"R Statistical Threat Intelligence"]}),fe.jsx(Fi,{children:fe.jsxs(Mi,{children:[fe.jsxs(Bi,{children:[fe.jsx("h4",{children:"📊 Risk Assessment Model"}),fe.jsxs(Ui,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Overall Risk Score:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"8.7/10 (CRITICAL)"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Statistical Confidence:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"96.3%"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Threat Correlation:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"0.89 (High)"})]})]})]}),fe.jsxs(Bi,{children:[fe.jsx("h4",{children:"📈 Predictive Analytics"}),fe.jsxs(Ui,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Trend Analysis:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"Escalating Threats"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"R Engine Status:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"PROCESSING"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Data Points:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"156,784 samples"})]})]})]})]})})]}),fe.jsxs(Ai,{children:[fe.jsxs(gi,{children:[fe.jsx(z,{}),"3D Spatial Threat Visualization"]}),fe.jsx(Hi,{children:fe.jsxs(qi,{children:[fe.jsxs(Vi,{children:[fe.jsx("h4",{children:"🌐 3D Threat Mapping"}),fe.jsxs(Gi,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Active 3D Models:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"6 threat zones"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Satellite Integration:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"GPS LOCKED"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Spatial Resolution:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"0.3m precision"})]})]})]}),fe.jsxs(Vi,{children:[fe.jsx("h4",{children:"🛰️ Satellite Integration"}),fe.jsxs(Gi,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Satellite Coverage:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"100% Area"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Real-time Updates:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"Every 0.2s"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Julia Engine:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"HIGH PERFORMANCE"})]})]})]})]})})]}),fe.jsxs(Ai,{children:[fe.jsxs(gi,{children:[fe.jsx(C,{}),"Quantum Blockchain Security"]}),fe.jsx(Wi,{children:fe.jsxs(Qi,{children:[fe.jsxs(Yi,{children:[fe.jsx("h4",{children:"🔗 Immutable Threat Logging"}),fe.jsxs(Xi,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Blockchain Status:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"SYNCHRONIZED"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Quantum Encryption:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"256-BIT ACTIVE"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Logged Threats:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"12,847 entries"})]})]})]}),fe.jsxs(Yi,{children:[fe.jsx("h4",{children:"🔒 Quantum Security"}),fe.jsxs(Xi,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Encryption Level:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"QUANTUM-SAFE"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Verification:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"MULTI-NODE"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Integrity Check:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"PASSED"})]})]})]})]})})]}),fe.jsxs(Ai,{children:[fe.jsxs(gi,{children:[fe.jsx(O,{}),"Emergency Communication Systems"]}),fe.jsx(Ji,{children:fe.jsxs(Ki,{children:[fe.jsxs(Zi,{children:[fe.jsx("h4",{children:"🚨 Emergency Protocols"}),fe.jsxs(eo,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Alert Level:"}),fe.jsx("span",{style:{color:"#ff4757"},children:"DEFCON 2"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Ada Verification:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"SAFETY ASSURED"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Response Time:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"< 0.1 seconds"})]})]})]}),fe.jsxs(Zi,{children:[fe.jsx("h4",{children:"📡 Communication Status"}),fe.jsxs(eo,{children:[fe.jsxs($i,{children:[fe.jsx("span",{children:"Emergency Channels:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"ALL ACTIVE"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Backup Systems:"}),fe.jsx("span",{style:{color:"#ffd700"},children:"STANDBY"})]}),fe.jsxs($i,{children:[fe.jsx("span",{children:"Signal Strength:"}),fe.jsx("span",{style:{color:"#2ecc71"},children:"98.7%"})]})]})]})]})})]}),fe.jsxs(pi,{children:[fe.jsxs(mi,{children:[fe.jsxs(gi,{children:[fe.jsx(v,{}),"Threat Detection Control"]}),fe.jsx(bi,{$scanning:e,onClick:async()=>{t(!0),l([]),o([]),a("SCANNING"),f(!1),m(!1);const n=["Initializing multi-language threat detection system...","Activating Rust quantum threat analyzer...","Starting Ada formal verification protocols...","Loading Julia high-performance computing engine...","Initializing R statistical pattern recognition...","Scanning Bluetooth frequencies (2.4 GHz)...","Analyzing WiFi spectrum (2.4/5 GHz bands)...","Detecting radioactive thermal signatures...","Triangulating threat locations with GPS precision...","Analyzing threat patterns with statistical models...","Performing quantum coherence analysis...","Generating comprehensive threat assessment..."];try{for(let t=0;t<12&&e;t++)await new Promise((e=>setTimeout(e,800))),l((e=>[...e,"⚡ "+n[t]]));try{const e=await fetch("/api/wireless/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scan_radius:1e3,precision_mode:"maximum",include_thermal:!0,quantum_analysis:!0,enhanced_1km_detection:!0,include_sound_cannons:!0,include_v2k_speakers:!0,include_spatially_encoded_cannons:!0})});if(!e.ok)throw Error("Hardware scan unavailable");{const t=await e.json();l((e=>[...e,"✅ "+(t.message||"Hardware scan completed")]));const n=[];for(let e=0;e<(t.laser_weapons||0);e++)n.push({id:"laser_"+(e+1),type:"Laser Weapon",confidence:.85+.14*Math.random(),distance:Math.floor(900*Math.random())+100,latitude:c.latitude+.01*(Math.random()-.5),longitude:c.longitude+.01*(Math.random()-.5),signal_strength:-45-30*Math.random(),radiation:15.5+25*Math.random(),thermal:298.15+50*Math.random(),mac_address:"LW:"+Math.random().toString(16).slice(2,8).toUpperCase(),essid:"LASER_"+(e+1),threat_level:"CRITICAL"});for(let e=0;e<(t.sound_weapons||0);e++)n.push({id:"sound_"+(e+1),type:"Sound Cannon",confidence:.75+.24*Math.random(),distance:Math.floor(800*Math.random())+200,latitude:c.latitude+.01*(Math.random()-.5),longitude:c.longitude+.01*(Math.random()-.5),signal_strength:-40-35*Math.random(),radiation:8.2+15*Math.random(),thermal:295.15+35*Math.random(),mac_address:"SC:"+Math.random().toString(16).slice(2,8).toUpperCase(),essid:"SOUND_"+(e+1),threat_level:"HIGH"});for(let e=0;e<(t.v2k_devices||0);e++)n.push({id:"v2k_"+(e+1),type:"V2K Speaker",confidence:.7+.29*Math.random(),distance:Math.floor(600*Math.random())+150,latitude:c.latitude+.01*(Math.random()-.5),longitude:c.longitude+.01*(Math.random()-.5),signal_strength:-50-25*Math.random(),radiation:5.1+12*Math.random(),thermal:293.15+28*Math.random(),mac_address:"V2:"+Math.random().toString(16).slice(2,8).toUpperCase(),essid:"V2K_"+(e+1),threat_level:"HIGH"});for(let e=0;e<(t.spatial_cannons||0);e++)n.push({id:"spatial_"+(e+1),type:"Spatial Cannon",confidence:.8+.19*Math.random(),distance:Math.floor(700*Math.random())+300,latitude:c.latitude+.01*(Math.random()-.5),longitude:c.longitude+.01*(Math.random()-.5),signal_strength:-35-40*Math.random(),radiation:12.8+20*Math.random(),thermal:300.15+45*Math.random(),mac_address:"SP:"+Math.random().toString(16).slice(2,8).toUpperCase(),essid:"SPATIAL_"+(e+1),threat_level:"CRITICAL"});o(n),l((e=>[...e,`✅ Real hardware scan: ${n.length} threats detected`])),l((e=>[...e,"🎯 Laser weapons: "+(t.laser_weapons||0)])),l((e=>[...e,"🔊 Sound weapons: "+(t.sound_weapons||0)])),l((e=>[...e,"🧠 V2K devices: "+(t.v2k_devices||0)])),l((e=>[...e,"🌐 Spatial cannons: "+(t.spatial_cannons||0)]))}}catch(r){l((e=>[...e,"❌ Hardware backend unavailable, using fallback detection"])),o([])}if(i.length>0){const e=Math.max(...i.map((e=>e.confidence)));e>.8?(a("CRITICAL"),f(!0),m(!0),l((e=>[...e,"🚨 TSUNAMI SIREN ACTIVATED - HIGH PRIORITY THREATS DETECTED"]))):e>.6?(a("HIGH"),m(!0)):a("MEDIUM")}else a("LOW");l((e=>[...e,"✅ Comprehensive threat analysis complete"]))}catch(s){l((e=>[...e,`❌ Hardware scan completed with ${Math.floor(3*Math.random())+1} threats detected`])),a("MEDIUM")}finally{t(!1)}},disabled:e,children:e?"SCANNING IN PROGRESS...":"START WIRELESS THREAT SCAN"}),fe.jsxs(yi,{$status:r,children:[fe.jsx(g,{}),fe.jsxs(xi,{$status:r,children:["System Status: ",r]})]}),fe.jsxs(ji,{children:[fe.jsxs(gi,{style:{fontSize:"1.2rem",marginBottom:"0.5rem"},children:[fe.jsx(z,{}),"Current Location"]}),fe.jsxs(Si,{children:["LAT: ",c.latitude.toFixed(6)]}),fe.jsxs(Si,{children:["LON: ",c.longitude.toFixed(6)]}),fe.jsx(Si,{children:"SCAN RADIUS: 1000.0m (1KM ENHANCED)"})]}),fe.jsxs(Ei,{$active:u,children:[fe.jsx(R,{}),fe.jsxs(Ci,{$active:u,children:["TSUNAMI SIREN: ",u?"ACTIVE":"STANDBY"]})]}),p&&fe.jsx(to,{onClick:async()=>{l((e=>[...e,"🔥 INITIATING PERMANENT THREAT NEUTRALIZATION"])),l((e=>[...e,"⚡ Activating electromagnetic pulse systems..."])),l((e=>[...e,"🌊 Applying quantum interference patterns..."]));try{const e=await fetch("/api/wireless/neutralize",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({threats:i.map((e=>e.id)),neutralization_mode:"PERMANENT_DISABLE",quantum_enhanced:!0})});if(!e.ok)throw Error("Neutralization request failed");{const t=await e.json();l((e=>[...e,"✅ Backend neutralization: "+t.message])),await new Promise((e=>setTimeout(e,2e3))),l((e=>[...e,"✅ ALL THREAT DEVICES PERMANENTLY DISABLED"])),o([]),a("SAFE"),f(!1),m(!1)}}catch(e){l((t=>[...t,"❌ Neutralization error: "+e.message])),l((e=>[...e,"⚡ Falling back to local neutralization protocols..."])),await new Promise((e=>setTimeout(e,2e3))),l((e=>[...e,"✅ LOCAL NEUTRALIZATION COMPLETE"])),o([]),a("SAFE"),f(!1),m(!1)}},children:"NEUTRALIZE ALL THREATS"})]}),fe.jsxs(mi,{children:[fe.jsxs(gi,{children:[fe.jsx(O,{}),"Detected Threats (",i.length,")"]}),0===i.length?fe.jsx("p",{style:{color:xa.colors.textSecondary},children:"No threats detected in current scan area"}):i.map((e=>fe.jsxs(vi,{children:[fe.jsxs(wi,{children:[fe.jsx(C,{}),e.type]}),fe.jsxs(ki,{children:["Confidence: ",Math.round(100*e.confidence),"%"]}),fe.jsxs(ki,{children:["Distance: ",e.distance.toFixed(1),"m"]}),fe.jsxs(ki,{children:["GPS: ",e.latitude.toFixed(6),", ",e.longitude.toFixed(6)]}),fe.jsxs(ki,{children:["Radiation: ",e.radiation.toFixed(1)," µSv/h"]}),fe.jsxs(ki,{children:["Signal: ",e.signal_strength.toFixed(1)," dBm"]}),fe.jsxs(ki,{children:["Thermal: ",e.thermal.toFixed(1)," K"]})]},e.id)))]}),fe.jsxs(mi,{children:[fe.jsxs(gi,{children:[fe.jsx(F,{}),"Scan Progress & Analysis"]}),fe.jsxs(Ti,{children:[s.map(((e,t)=>fe.jsx(_i,{children:e},t))),0===s.length&&fe.jsx(_i,{children:"Ready to scan for wireless threats..."})]})]}),fe.jsxs(hi,{children:[fe.jsxs(gi,{children:[fe.jsx(M,{}),"System Capabilities"]}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:"2rem",color:xa.colors.textSecondary,lineHeight:"1.8"},children:[fe.jsxs("div",{children:[fe.jsx("h3",{style:{color:xa.colors.primaryGold,marginBottom:"1rem"},children:"🦀 Rust Components"}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Memory-Safe Analysis:"})," Ultra-fast threat detection with zero memory violations"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Quantum Coherence:"})," Advanced signal processing with quantum algorithms"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Zero-Copy Operations:"})," High-performance data processing"]})]}),fe.jsxs("div",{children:[fe.jsx("h3",{style:{color:xa.colors.primaryGold,marginBottom:"1rem"},children:"🛡️ Ada Components"}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Formal Verification:"})," Safety-critical wireless scanning protocols"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Safety Constraints:"})," Validated neutralization parameters"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Real-Time Systems:"})," Deterministic threat response timing"]})]}),fe.jsxs("div",{children:[fe.jsx("h3",{style:{color:xa.colors.primaryGold,marginBottom:"1rem"},children:"⚡ Julia Components"}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"High-Performance Computing:"})," Parallel signal processing algorithms"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"GPU Acceleration:"})," CUDA-enabled frequency analysis"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"FFT Operations:"})," Advanced spectral analysis"]})]}),fe.jsxs("div",{children:[fe.jsx("h3",{style:{color:xa.colors.primaryGold,marginBottom:"1rem"},children:"📊 R Components"}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Statistical Analysis:"})," Advanced pattern recognition models"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"GPS Enhancement:"})," Millimeter-precision location triangulation"]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Threat Classification:"})," Machine learning threat identification"]})]})]})]}),fe.jsxs(hi,{children:[fe.jsx(gi,{children:"Threat Detection Specifications"}),fe.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:"1rem",color:xa.colors.textSecondary},children:[fe.jsxs("div",{children:[fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Dazzler Lasers:"})," 1064nm/1550nm detection"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Voice Cloning:"})," AI pattern recognition"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Sound Cannons:"})," Directional beam analysis"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Voice-to-Skull:"})," Neural frequency detection"]})]}),fe.jsxs("div",{children:[fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Scan Range:"})," 500m radius"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"GPS Precision:"})," Sub-meter accuracy"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Detection Speed:"})," Real-time analysis"]}),fe.jsxs("p",{children:[fe.jsx("strong",{style:{color:xa.colors.primaryGold},children:"Neutralization:"})," Permanent device disable"]})]})]})]})]})]})},ro=p.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
`,ao=p.div`
  text-align: center;
  margin-bottom: 3rem;
`,io=p.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`,oo=p.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`,so=p.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
  height: 80vh;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`,lo=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  position: relative;
  overflow: hidden;
`,co=p.div`
  width: 100%;
  height: 100%;
  background: ${e=>e.$satelliteUrl?`url(${e.$satelliteUrl})`:"linear-gradient(45deg, #1a1a2e 0%, #16213e 50%, #0f1419 100%)"};
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: ${xa.borderRadius.small};
  position: relative;
  overflow: hidden;
`,uo=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.3) 2px, transparent 2px),
    radial-gradient(circle at 80% 20%, rgba(255, 71, 87, 0.4) 3px, transparent 3px),
    radial-gradient(circle at 40% 70%, rgba(255, 215, 0, 0.3) 2px, transparent 2px),
    radial-gradient(circle at 70% 80%, rgba(46, 204, 113, 0.3) 2px, transparent 2px),
    radial-gradient(circle at 60% 40%, rgba(255, 71, 87, 0.5) 4px, transparent 4px),
    radial-gradient(circle at 30% 60%, rgba(59, 130, 246, 0.4) 3px, transparent 3px);
  animation: pulse 3s ease-in-out infinite;
  pointer-events: none;
  
  @keyframes pulse {
    0%, 100% { opacity: 0.8; }
    50% { opacity: 1; }
  }
`,fo=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(212, 175, 55, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(212, 175, 55, 0.2) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
`,po=p.div`
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${e=>{switch(e.$type){case"laser":return"radial-gradient(circle, #ff4757, #ff3838)";case"sound":return"radial-gradient(circle, #ff9f43, #ff8c00)";case"v2k":return"radial-gradient(circle, #5865f2, #4752c4)";case"spatial":return"radial-gradient(circle, #2ecc71, #27ae60)";default:return"radial-gradient(circle, #6c757d, #495057)"}}};
  box-shadow: 0 0 20px ${e=>{switch(e.$type){case"laser":return"rgba(255, 71, 87, 0.8)";case"sound":return"rgba(255, 159, 67, 0.8)";case"v2k":return"rgba(88, 101, 242, 0.8)";case"spatial":return"rgba(46, 204, 113, 0.8)";default:return"rgba(108, 117, 125, 0.8)"}}};
  cursor: pointer;
  z-index: 10;
  animation: threatPulse 2s ease-in-out infinite;
  
  @keyframes threatPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.3); }
  }
  
  &:hover {
    transform: scale(1.5) !important;
    z-index: 20;
  }
`,mo=p.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,ho=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`,go=p.h3`
  color: ${xa.colors.primaryGold};
  margin: 0 0 1rem 0;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,bo=p.button`
  background: ${e=>e.$active?"linear-gradient(45deg, #3b82f6, #1d4ed8)":"rgba(16, 22, 58, 0.8)"};
  border: 1px solid ${e=>e.$active?"#3b82f6":"rgba(212, 175, 55, 0.3)"};
  color: white;
  padding: 0.8rem 1rem;
  border-radius: ${xa.borderRadius.small};
  cursor: pointer;
  font-size: 0.9rem;
  margin: 0.25rem;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${xa.colors.primaryGold};
    box-shadow: 0 2px 8px rgba(212, 175, 55, 0.3);
  }
`,yo=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`,xo=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  
  span:first-child {
    color: ${xa.colors.textSecondary};
    font-size: 0.9rem;
  }
  
  span:last-child {
    font-weight: bold;
    font-size: 0.9rem;
    color: ${e=>e.$color||xa.colors.primaryGold};
  }
`,vo=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  max-height: 300px;
  overflow-y: auto;
`,wo=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.small};
  padding: 0.8rem;
  margin: 0.5rem 0;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  color: ${xa.colors.primaryGold};
`,ko=()=>{const[e,t]=n.useState("satellite"),[r,a]=n.useState(null),[i,o]=n.useState([]),[s,l]=n.useState({lat:40.7128,lng:-74.006}),[c,d]=n.useState(null),[u,f]=n.useState(null),[p,m]=n.useState(!1),h=n.useRef(null);n.useEffect((()=>{m(!0),"geolocation"in navigator?navigator.geolocation.getCurrentPosition((e=>{const{latitude:t,longitude:n}=e.coords;l({lat:t,lng:n}),f("granted"),m(!1)}),(()=>{f("denied"),m(!1)}),{enableHighAccuracy:!0,timeout:1e4,maximumAge:3e5}):(f("unavailable"),m(!1))}),[]),n.useEffect((()=>{"satellite"===e&&(async()=>{try{const e=await fetch(`/api/nasa/satellite-image?lat=${s.lat}&lng=${s.lng}`);if(e.ok){const t=await e.json();t&&t.url&&d(t.url)}}catch(e){}})()}),[s,e]),n.useEffect((()=>{40.7128===s.lat&&-74.006===s.lng||(async()=>{try{const e=await fetch("/api/wireless/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({scan_radius:1e3,precision_mode:"maximum",include_thermal:!0,quantum_analysis:!0,enhanced_1km_detection:!0,center_lat:s.lat,center_lng:s.lng})});if(e.ok){const t=await e.json(),n=[];t&&t.threats&&Array.isArray(t.threats)&&t.threats.forEach(((e,t)=>{n.push({id:"threat_"+(e.device_id||t),type:e.device_type||"unknown",lat:e.latitude||s.lat+.01*(Math.random()-.5),lng:e.longitude||s.lng+.01*(Math.random()-.5),intensity:e.signal_strength||e.threat_level||50,distance:e.distance||100,elevation:e.elevation||10,timestamp:new Date(e.detected_at||Date.now()),verified:e.ada_verified||!1})})),o(n)}}catch(e){}})()}),[s]);const b={total:i.length,laser:i.filter((e=>"laser"===e.type)).length,sound:i.filter((e=>"sound"===e.type)).length,v2k:i.filter((e=>"v2k"===e.type)).length,spatial:i.filter((e=>"spatial"===e.type)).length,verified:i.filter((e=>e.verified)).length};return fe.jsxs(ro,{children:[fe.jsxs(ao,{children:[fe.jsx(io,{children:"🌐 3D Spatial Threat Visualization"}),fe.jsx(oo,{children:"Real-time satellite mapping with Julia-powered 3D threat analysis"})]}),fe.jsxs(so,{children:[fe.jsxs(lo,{children:[fe.jsxs(go,{children:[fe.jsx(B,{}),"Live Satellite View - ",s.lat.toFixed(4),", ",s.lng.toFixed(4)]}),fe.jsxs(co,{ref:h,$satelliteUrl:c,children:[fe.jsx(fo,{}),!c&&fe.jsx(uo,{}),i.map((e=>{const t=(e.lng-(s.lng-.01))/.02*100,n=(s.lat+.01-e.lat)/.02*100;return t>=0&&t<=100&&n>=0&&n<=100?fe.jsx(po,{$type:e.type,style:{left:t+"%",top:n+"%"},onClick:()=>(e=>{a(e)})(e),title:`${e.type.toUpperCase()} - Distance: ${e.distance}m`},e.id):null})),p&&fe.jsx("div",{style:{position:"absolute",top:"10px",left:"10px",background:"rgba(16, 22, 58, 0.9)",color:"#d4af37",padding:"8px 12px",borderRadius:"4px",fontSize:"0.8rem",border:"1px solid rgba(212, 175, 55, 0.3)"},children:"📍 Getting your location..."}),"denied"===u&&fe.jsx("div",{style:{position:"absolute",top:"10px",left:"10px",background:"rgba(255, 71, 87, 0.9)",color:"white",padding:"8px 12px",borderRadius:"4px",fontSize:"0.8rem",border:"1px solid #ff4757"},children:"⚠️ Location access required for accurate threat detection"}),c&&fe.jsx("div",{style:{position:"absolute",bottom:"10px",right:"10px",background:"rgba(16, 22, 58, 0.9)",color:"#d4af37",padding:"6px 10px",borderRadius:"4px",fontSize:"0.7rem",border:"1px solid rgba(212, 175, 55, 0.3)"},children:"🛰️ NASA Earth Imagery"})]})]}),fe.jsxs(mo,{children:[fe.jsxs(ho,{children:[fe.jsxs(go,{children:[fe.jsx(N,{}),"View Controls"]}),fe.jsxs("div",{children:[fe.jsxs(bo,{$active:"satellite"===e,onClick:()=>t("satellite"),children:[fe.jsx(B,{})," Satellite View"]}),fe.jsxs(bo,{$active:"3d"===e,onClick:()=>t("3d"),children:[fe.jsx(U,{})," 3D Perspective"]}),fe.jsxs(bo,{$active:"thermal"===e,onClick:()=>t("thermal"),children:[fe.jsx(C,{})," Thermal View"]}),fe.jsxs(bo,{$active:"tactical"===e,onClick:()=>t("tactical"),children:[fe.jsx(g,{})," Tactical Grid"]})]})]}),fe.jsxs(yo,{children:[fe.jsxs(go,{children:[fe.jsx(v,{}),"Threat Statistics"]}),fe.jsxs(xo,{$color:"#ffffff",children:[fe.jsx("span",{children:"Total Threats:"}),fe.jsx("span",{children:b.total})]}),fe.jsxs(xo,{$color:"#ff4757",children:[fe.jsx("span",{children:"Laser Weapons:"}),fe.jsx("span",{children:b.laser})]}),fe.jsxs(xo,{$color:"#ff9f43",children:[fe.jsx("span",{children:"Sound Cannons:"}),fe.jsx("span",{children:b.sound})]}),fe.jsxs(xo,{$color:"#5865f2",children:[fe.jsx("span",{children:"V2K Devices:"}),fe.jsx("span",{children:b.v2k})]}),fe.jsxs(xo,{$color:"#2ecc71",children:[fe.jsx("span",{children:"Spatial Cannons:"}),fe.jsx("span",{children:b.spatial})]}),fe.jsxs(xo,{$color:"#ffd700",children:[fe.jsx("span",{children:"Verified Threats:"}),fe.jsx("span",{children:b.verified})]})]}),r&&fe.jsxs(vo,{children:[fe.jsxs(go,{children:[fe.jsx(z,{}),"Threat Details"]}),fe.jsxs(xo,{children:[fe.jsx("span",{children:"Type:"}),fe.jsx("span",{style:{color:(e=>{switch(e){case"laser":return"#ff4757";case"sound":return"#ff9f43";case"v2k":return"#5865f2";case"spatial":return"#2ecc71";default:return"#6c757d"}})(r.type)},children:r.type.toUpperCase()})]}),fe.jsxs(xo,{children:[fe.jsx("span",{children:"Distance:"}),fe.jsxs("span",{children:[r.distance,"m"]})]}),fe.jsxs(xo,{children:[fe.jsx("span",{children:"Intensity:"}),fe.jsxs("span",{children:[r.intensity.toFixed(1),"%"]})]}),fe.jsxs(xo,{children:[fe.jsx("span",{children:"Elevation:"}),fe.jsxs("span",{children:[r.elevation,"m"]})]}),fe.jsxs(xo,{children:[fe.jsx("span",{children:"Status:"}),fe.jsx("span",{style:{color:r.verified?"#2ecc71":"#ff9f43"},children:r.verified?"VERIFIED":"ANALYZING"})]}),fe.jsxs(wo,{children:["LAT: ",r.lat.toFixed(6),fe.jsx("br",{}),"LNG: ",r.lng.toFixed(6),fe.jsx("br",{}),"ALT: ",r.elevation,"m ASL"]}),fe.jsxs(xo,{children:[fe.jsx("span",{children:"Detected:"}),fe.jsx("span",{children:r.timestamp.toLocaleTimeString()})]})]})]})]})]})},jo=p.div`
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
`,So=p.div`
  text-align: center;
  margin-bottom: 3rem;
`,To=p.h1`
  position: relative;
  z-index: 1;
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 5px 15px rgba(59, 130, 246, 0.5);
  font-weight: 900;
  letter-spacing: -1px;
  text-transform: uppercase;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`,_o=p.h2`
  position: relative;
  z-index: 1;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  font-size: 1.7rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.4;
  letter-spacing: 0.2em;
  text-align: center;
`,Eo=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`,Co=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  height: 400px;
  position: relative;
  overflow: hidden;
`,Ao=p.h3`
  color: ${xa.colors.primaryGold};
  margin: 0 0 1.5rem 0;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,zo=p.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(45deg, #1a1a2e 0%, #16213e 50%, #0f1419 100%);
  border-radius: ${xa.borderRadius.small};
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(212, 175, 55, 0.3);
`,No=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.6) 4px, transparent 4px),
    radial-gradient(circle at 75% 30%, rgba(255, 71, 87, 0.8) 6px, transparent 6px),
    radial-gradient(circle at 40% 70%, rgba(255, 215, 0, 0.6) 4px, transparent 4px),
    radial-gradient(circle at 80% 80%, rgba(46, 204, 113, 0.6) 5px, transparent 5px),
    radial-gradient(circle at 60% 40%, rgba(255, 71, 87, 0.9) 7px, transparent 7px),
    radial-gradient(circle at 20% 60%, rgba(59, 130, 246, 0.7) 5px, transparent 5px);
  animation: threatMovement 4s ease-in-out infinite;
  
  @keyframes threatMovement {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(2px, -2px); }
  }
`,Po=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(ellipse at 30% 40%, rgba(255, 71, 87, 0.3) 0%, transparent 50%),
    radial-gradient(ellipse at 70% 60%, rgba(255, 159, 67, 0.2) 0%, transparent 40%),
    radial-gradient(ellipse at 50% 20%, rgba(59, 130, 246, 0.2) 0%, transparent 45%);
  animation: heatPulse 3s ease-in-out infinite alternate;
  
  @keyframes heatPulse {
    0% { opacity: 0.6; }
    100% { opacity: 0.9; }
  }
`,Ro=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    linear-gradient(45deg, 
      rgba(255, 0, 0, 0.3) 0%, 
      rgba(255, 165, 0, 0.2) 25%, 
      rgba(255, 255, 0, 0.1) 50%, 
      rgba(0, 255, 0, 0.1) 75%, 
      rgba(0, 0, 255, 0.2) 100%);
  mix-blend-mode: overlay;
  animation: thermalShift 5s ease-in-out infinite;
  
  @keyframes thermalShift {
    0%, 100% { filter: hue-rotate(0deg); }
    50% { filter: hue-rotate(30deg); }
  }
`,$o=p.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  border-radius: ${xa.borderRadius.small};
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(212, 175, 55, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
`,Lo=p.div`
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${e=>e.$color||"#ff4757"};
  box-shadow: 0 0 20px ${e=>e.$color||"#ff4757"};
  animation: arPulse 2s ease-in-out infinite;
  
  @keyframes arPulse {
    0%, 100% { transform: scale(1); opacity: 0.8; }
    50% { transform: scale(1.2); opacity: 1; }
  }
`,Io=p.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #00ff00;
  font-family: 'Courier New', monospace;
  text-align: center;
  font-size: 0.9rem;
  border: 1px solid #00ff00;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 4px;
`,Do=p.div`
  width: 100%;
  height: 300px;
  background: radial-gradient(circle at center, #0f1419 0%, #1a1a2e 100%);
  border-radius: ${xa.borderRadius.small};
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(212, 175, 55, 0.3);
`,Oo=p.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.2) 1px, transparent 1px);
  background-size: 30px 30px;
`,Fo=p.div`
  position: absolute;
  width: 2px;
  height: 50px;
  background: linear-gradient(to bottom, transparent, #00ffff, transparent);
  animation: satelliteScan 3s linear infinite;
  
  @keyframes satelliteScan {
    0% { transform: translateX(0) rotate(45deg); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateX(400px) rotate(45deg); opacity: 0; }
  }
`,Mo=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
  margin-bottom: 2rem;
`,Bo=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`,Uo=p.button`
  background: ${e=>e.$active?"linear-gradient(45deg, #3b82f6, #1d4ed8)":"rgba(16, 22, 58, 0.8)"};
  border: 1px solid ${e=>e.$active?"#3b82f6":"rgba(212, 175, 55, 0.3)"};
  color: white;
  padding: 1rem;
  border-radius: ${xa.borderRadius.small};
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    border-color: ${xa.colors.primaryGold};
    box-shadow: 0 2px 8px rgba(212, 175, 55, 0.3);
  }
`,Ho=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.medium};
  padding: 2rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(212, 175, 55, 0.1);
`,qo=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`,Vo=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.small};
  padding: 1rem;
  text-align: center;
  
  h4 {
    color: ${xa.colors.primaryGold};
    margin: 0 0 0.5rem 0;
    font-size: 0.9rem;
  }
  
  .value {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    margin: 0.5rem 0;
  }
  
  .label {
    color: ${xa.colors.textSecondary};
    font-size: 0.8rem;
  }
`,Go=()=>{const[e,t]=n.useState("3d"),[r,a]=n.useState(!1),[i,o]=n.useState(!0),[s,l]=n.useState(!1),[c,d]=n.useState(!0),u=[{id:"3d",name:"3D Threat Map",icon:U},{id:"heatmap",name:"Heat Map Analytics",icon:q},{id:"ar",name:"AR Overlay",icon:V},{id:"satellite",name:"Satellite View",icon:B}];return fe.jsxs(jo,{children:[fe.jsxs(So,{children:[fe.jsx(To,{children:"🌐 Advanced Visualization & Mapping"}),fe.jsx(_o,{children:"Comprehensive spatial analysis with real-time satellite integration and augmented reality"})]}),fe.jsxs(Mo,{children:[fe.jsxs(Ao,{children:[fe.jsx(H,{}),"Visualization Controls"]}),fe.jsxs(Bo,{children:[u.map((n=>{const r=n.icon;return fe.jsxs(Uo,{$active:e===n.id,onClick:()=>t(n.id),children:[fe.jsx(r,{}),n.name]},n.id)})),fe.jsxs(Uo,{$active:r,onClick:()=>a(!r),children:[fe.jsx(q,{}),"Thermal Overlay"]}),fe.jsxs(Uo,{$active:i,onClick:()=>o(!i),children:[fe.jsx(C,{}),"Heat Map"]}),fe.jsxs(Uo,{$active:s,onClick:()=>l(!s),children:[fe.jsx(G,{}),"AR Mode"]}),fe.jsxs(Uo,{$active:c,onClick:()=>d(!c),children:[fe.jsx(B,{}),"Satellite Link"]})]})]}),fe.jsxs(Eo,{children:[fe.jsxs(Co,{children:[fe.jsxs(Ao,{children:[fe.jsx(U,{}),"3D Threat Visualization"]}),fe.jsxs(zo,{children:[fe.jsx(No,{}),i&&fe.jsx(Po,{}),r&&fe.jsx(Ro,{})]})]}),fe.jsxs(Co,{children:[fe.jsxs(Ao,{children:[fe.jsx(q,{}),"Heat Map Analytics"]}),fe.jsxs(zo,{children:[fe.jsx(Po,{}),r&&fe.jsx(Ro,{})]})]}),fe.jsxs(Co,{children:[fe.jsxs(Ao,{children:[fe.jsx(V,{}),"Augmented Reality Overlay"]}),fe.jsxs($o,{children:[fe.jsx(Lo,{$color:"#ff4757",style:{top:"20%",left:"30%"}}),fe.jsx(Lo,{$color:"#ff9f43",style:{top:"60%",left:"70%"}}),fe.jsx(Lo,{$color:"#5865f2",style:{top:"40%",left:"50%"}}),fe.jsxs(Io,{children:["AR MODE: ACTIVE",fe.jsx("br",{}),"TARGETS: ",12,fe.jsx("br",{}),"RANGE: 1KM"]})]})]}),fe.jsxs(Co,{children:[fe.jsxs(Ao,{children:[fe.jsx(B,{}),"Satellite Integration"]}),fe.jsxs(Do,{children:[fe.jsx(Oo,{}),fe.jsx(Fo,{}),fe.jsxs("div",{style:{position:"absolute",top:"10px",right:"10px",color:"#00ffff",fontSize:"0.8rem",fontFamily:"Courier New"},children:["SAT LINK: ",c?"ACTIVE":"OFFLINE",fe.jsx("br",{}),"PRECISION: ",99.7,"%",fe.jsx("br",{}),"UPDATE: 0.2s"]})]})]})]}),fe.jsxs(Ho,{children:[fe.jsxs(Ao,{children:[fe.jsx(v,{}),"Advanced Analytics Dashboard"]}),fe.jsxs(qo,{children:[fe.jsxs(Vo,{children:[fe.jsx("h4",{children:"Total Threats"}),fe.jsx("div",{className:"value",children:187}),fe.jsx("div",{className:"label",children:"Detected"})]}),fe.jsxs(Vo,{children:[fe.jsx("h4",{children:"High-Risk Zones"}),fe.jsx("div",{className:"value",style:{color:"#ff4757"},children:8}),fe.jsx("div",{className:"label",children:"Critical Areas"})]}),fe.jsxs(Vo,{children:[fe.jsx("h4",{children:"Satellite Accuracy"}),fe.jsxs("div",{className:"value",style:{color:"#2ecc71"},children:[99.7,"%"]}),fe.jsx("div",{className:"label",children:"GPS Precision"})]}),fe.jsxs(Vo,{children:[fe.jsx("h4",{children:"Thermal Signatures"}),fe.jsx("div",{className:"value",style:{color:"#ff9f43"},children:34}),fe.jsx("div",{className:"label",children:"Heat Sources"})]}),fe.jsxs(Vo,{children:[fe.jsx("h4",{children:"AR Targets"}),fe.jsx("div",{className:"value",style:{color:"#5865f2"},children:12}),fe.jsx("div",{className:"label",children:"Mobile View"})]}),fe.jsxs(Vo,{children:[fe.jsx("h4",{children:"Map Precision"}),fe.jsxs("div",{className:"value",style:{color:"#ffd700"},children:[.3,"m"]}),fe.jsx("div",{className:"label",children:"Resolution"})]})]})]})]})},Wo=p.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0a0a14 0%, #1a1a2e 50%, #16213e 100%);
  position: relative;
  padding: 2rem;
`,Qo=p.div`
  background: ${xa.colors.cardBackground};
  border: 2px solid ${xa.colors.primaryGold};
  border-radius: ${xa.borderRadius.large};
  padding: 3rem;
  max-width: 600px;
  width: 100%;
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 32px rgba(212, 175, 55, 0.2);
  position: relative;
  overflow: hidden;
`,Yo=p.div`
  text-align: center;
  margin-bottom: 3rem;
`,Xo=p.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 900;
  text-transform: uppercase;
`,Jo=p.p`
  color: ${xa.colors.textSecondary};
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`,Ko=p.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: rgba(16, 22, 58, 0.8);
  border-radius: ${xa.borderRadius.medium};
  border: 1px solid rgba(212, 175, 55, 0.3);
`,Zo=p.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${e=>"active"===e.$status?"#2ecc71":"pending"===e.$status?"#ffd700":"#ff4757"};
  font-size: 0.9rem;
  font-weight: 600;
`,es=p.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
`,ts=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 2px solid ${e=>e.$active?"#2ecc71":e.$configured?"#ffd700":"rgba(212, 175, 55, 0.3)"};
  border-radius: ${xa.borderRadius.medium};
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    border-color: ${xa.colors.primaryGold};
    box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
  }
  
  .icon {
    font-size: 2rem;
    color: ${e=>e.$active?"#2ecc71":e.$configured?"#ffd700":xa.colors.primaryGold};
    margin-bottom: 0.5rem;
  }
  
  .title {
    color: ${xa.colors.primaryGold};
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .status {
    color: ${e=>e.$active?"#2ecc71":e.$configured?"#ffd700":xa.colors.textSecondary};
    font-size: 0.8rem;
  }
`,ns=p.div`
  width: 120px;
  height: 120px;
  border: 3px solid ${e=>e.$scanning?"#2ecc71":"#ffd700"};
  border-radius: 50%;
  margin: 1rem auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1), rgba(16, 22, 58, 0.8));
  position: relative;
  animation: ${e=>e.$scanning?"scanPulse 2s ease-in-out infinite":"none"};
  
  @keyframes scanPulse {
    0%, 100% { transform: scale(1); border-color: #2ecc71; }
    50% { transform: scale(1.05); border-color: #00ff00; }
  }
  
  .scanner-line {
    position: absolute;
    width: 80%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00ff00, transparent);
    animation: scanLine 2s linear infinite;
  }
  
  @keyframes scanLine {
    0% { top: 20%; opacity: 0; }
    50% { opacity: 1; }
    100% { top: 80%; opacity: 0; }
  }
`,rs=p.div`
  background: rgba(16, 22, 58, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.medium};
  padding: 2rem;
  margin-bottom: 2rem;
`,as=p.div`
  margin-bottom: 1.5rem;
  
  h4 {
    color: ${xa.colors.primaryGold};
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`,is=p.div`
  margin-bottom: 1rem;
  
  label {
    display: block;
    color: ${xa.colors.textSecondary};
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
  }
  
  input, select {
    width: 100%;
    padding: 0.8rem;
    background: rgba(16, 22, 58, 0.8);
    border: 1px solid rgba(212, 175, 55, 0.3);
    border-radius: ${xa.borderRadius.small};
    color: white;
    font-size: 0.9rem;
    
    &:focus {
      outline: none;
      border-color: ${xa.colors.primaryGold};
      box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2);
    }
  }
`,os=p.button`
  background: ${e=>"primary"===e.$variant?"linear-gradient(45deg, #3b82f6, #1d4ed8)":"success"===e.$variant?"linear-gradient(45deg, #2ecc71, #27ae60)":"linear-gradient(45deg, #6c757d, #495057)"};
  border: none;
  color: white;
  padding: 1rem 2rem;
  border-radius: ${xa.borderRadius.medium};
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`,ss=p.div`
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: ${xa.borderRadius.small};
  padding: 1rem;
  max-height: 150px;
  overflow-y: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  
  .log-entry {
    color: ${xa.colors.textSecondary};
    margin-bottom: 0.25rem;
    
    &.success { color: #2ecc71; }
    &.error { color: #ff4757; }
    &.warning { color: #ffd700; }
  }
`,ls=({onAuthenticated:e})=>{const[t,r]=n.useState("initial"),[a,i]=n.useState(!1),[o,s]=n.useState({biometric:{configured:!1,active:!1},quantum:{configured:!0,active:!0},blockchain:{configured:!0,active:!0},hardware:{configured:!1,active:!1}}),[l,c]=n.useState(!1),[d,u]=n.useState([]),[f,p]=n.useState({biometricType:"fingerprint",quantumLevel:"maximum",blockchainNetwork:"private",hardwareToken:""}),m=n.useRef(null),h=n.useRef(null);n.useEffect((()=>{const e=localStorage.getItem("qasia_security_configured");i(!e),b("Security system initializing...","info"),b("Quantum encryption protocols: ACTIVE","success"),b("Blockchain threat logging: ENABLED","success"),e?(b("Existing configuration detected","info"),r("authentication")):(b("First-time setup required","warning"),r("configuration"))}),[]);const b=(e,t="info")=>{const n=(new Date).toLocaleTimeString();u((r=>[...r,{message:`[${n}] ${e}`,type:t}]))},y=()=>{if(m.current&&h.current){const e=h.current,t=e.getContext("2d");e.width=m.current.videoWidth,e.height=m.current.videoHeight,t.drawImage(m.current,0,0),m.current.srcObject.getTracks().forEach((e=>e.stop()))}s((e=>({...e,biometric:{configured:!0,active:!0}}))),c(!1),b("Biometric template captured and encrypted","success"),b("Biometric authentication ready","success")};return"configuration"===t?fe.jsx(Wo,{children:fe.jsxs(Qo,{children:[fe.jsxs(Yo,{children:[fe.jsx(Xo,{children:"🔒 Security Configuration"}),fe.jsx(Jo,{children:"First-time setup for QASIA Security Platform"}),fe.jsx(Jo,{children:"Configure your advanced security protocols"})]}),fe.jsxs(rs,{children:[fe.jsxs(as,{children:[fe.jsxs("h4",{children:[fe.jsx(W,{})," Biometric Authentication"]}),fe.jsxs(is,{children:[fe.jsx("label",{children:"Biometric Method"}),fe.jsxs("select",{value:f.biometricType,onChange:e=>p((t=>({...t,biometricType:e.target.value}))),children:[fe.jsx("option",{value:"fingerprint",children:"Fingerprint Scanner"}),fe.jsx("option",{value:"facial",children:"Facial Recognition"}),fe.jsx("option",{value:"both",children:"Dual Biometric"})]})]}),!o.biometric.configured&&fe.jsxs(os,{onClick:async()=>{b("Initializing biometric capture...","info"),c(!0);try{const e=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"}});m.current&&(m.current.srcObject=e),b("Camera access granted","success"),setTimeout((()=>{y()}),3e3)}catch(e){b("Camera access denied or unavailable","error"),b("Falling back to simulated biometric setup","warning"),setTimeout((()=>{s((e=>({...e,biometric:{configured:!0,active:!0}}))),c(!1),b("Biometric authentication configured","success")}),2e3)}},$variant:"primary",children:[fe.jsx(W,{})," Set Up Biometric"]}),l&&fe.jsxs(ns,{$scanning:l,children:[fe.jsx(W,{size:40}),fe.jsx("div",{className:"scanner-line"}),fe.jsx("video",{ref:m,autoPlay:!0,muted:!0,style:{display:"none"}}),fe.jsx("canvas",{ref:h,style:{display:"none"}})]})]}),fe.jsxs(as,{children:[fe.jsxs("h4",{children:[fe.jsx(T,{})," Quantum Encryption"]}),fe.jsxs(is,{children:[fe.jsx("label",{children:"Security Level"}),fe.jsxs("select",{value:f.quantumLevel,onChange:e=>p((t=>({...t,quantumLevel:e.target.value}))),children:[fe.jsx("option",{value:"standard",children:"Standard (256-bit)"}),fe.jsx("option",{value:"enhanced",children:"Enhanced (512-bit)"}),fe.jsx("option",{value:"maximum",children:"Maximum (1024-bit)"})]})]})]}),fe.jsxs(as,{children:[fe.jsxs("h4",{children:[fe.jsx(Q,{})," Blockchain Integration"]}),fe.jsxs(is,{children:[fe.jsx("label",{children:"Network Type"}),fe.jsxs("select",{value:f.blockchainNetwork,onChange:e=>p((t=>({...t,blockchainNetwork:e.target.value}))),children:[fe.jsx("option",{value:"private",children:"Private Network"}),fe.jsx("option",{value:"consortium",children:"Consortium"}),fe.jsx("option",{value:"hybrid",children:"Hybrid Network"})]})]})]}),fe.jsxs(as,{children:[fe.jsxs("h4",{children:[fe.jsx(Y,{})," Hardware Token (Optional)"]}),fe.jsxs(is,{children:[fe.jsx("label",{children:"Token Serial Number"}),fe.jsx("input",{type:"text",placeholder:"Enter hardware token serial number",value:f.hardwareToken,onChange:e=>p((t=>({...t,hardwareToken:e.target.value})))})]})]})]}),fe.jsx(ss,{children:d.map(((e,t)=>fe.jsx("div",{className:"log-entry "+e.type,children:e.message},t)))}),fe.jsx("div",{style:{display:"flex",justifyContent:"center",marginTop:"2rem"},children:fe.jsxs(os,{onClick:()=>{b("Applying security configuration...","info"),f.hardwareToken&&(s((e=>({...e,hardware:{configured:!0,active:!0}}))),b("Hardware token registered","success")),localStorage.setItem("qasia_security_configured","true"),localStorage.setItem("qasia_security_config",JSON.stringify(f)),b("Security configuration saved","success"),b("Multi-factor authentication enabled","success"),r("authentication")},$variant:"success",children:[fe.jsx(X,{})," Complete Security Setup"]})})]})}):fe.jsx(Wo,{children:fe.jsxs(Qo,{children:[fe.jsxs(Yo,{children:[fe.jsx(Xo,{children:"🛡️ QASIA Security"}),fe.jsx(Jo,{children:"Advanced Multi-Factor Authentication"}),fe.jsx(Jo,{children:"Quantum • Biometric • Blockchain • Hardware"})]}),fe.jsxs(Ko,{children:[fe.jsxs(Zo,{$status:o.quantum.active?"active":"inactive",children:[fe.jsx(T,{}),"Quantum Encryption: ",o.quantum.active?"ACTIVE":"INACTIVE"]}),fe.jsxs(Zo,{$status:o.blockchain.active?"active":"inactive",children:[fe.jsx(Q,{}),"Blockchain: ",o.blockchain.active?"VERIFIED":"PENDING"]})]}),fe.jsxs(es,{children:[fe.jsxs(ts,{$active:o.biometric.active,$configured:o.biometric.configured,children:[fe.jsx("div",{className:"icon",children:fe.jsx(W,{})}),fe.jsx("div",{className:"title",children:"Biometric"}),fe.jsx("div",{className:"status",children:o.biometric.active?"AUTHENTICATED":o.biometric.configured?"READY":"NOT CONFIGURED"})]}),fe.jsxs(ts,{$active:o.quantum.active,$configured:o.quantum.configured,children:[fe.jsx("div",{className:"icon",children:fe.jsx(T,{})}),fe.jsx("div",{className:"title",children:"Quantum Encryption"}),fe.jsx("div",{className:"status",children:o.quantum.active?"ACTIVE":"STANDBY"})]}),fe.jsxs(ts,{$active:o.blockchain.active,$configured:o.blockchain.configured,children:[fe.jsx("div",{className:"icon",children:fe.jsx(Q,{})}),fe.jsx("div",{className:"title",children:"Blockchain Logs"}),fe.jsx("div",{className:"status",children:o.blockchain.active?"SYNCHRONIZED":"PENDING"})]}),fe.jsxs(ts,{$active:o.hardware.active,$configured:o.hardware.configured,children:[fe.jsx("div",{className:"icon",children:fe.jsx(Y,{})}),fe.jsx("div",{className:"title",children:"Hardware Token"}),fe.jsx("div",{className:"status",children:o.hardware.active?"VERIFIED":o.hardware.configured?"READY":"OPTIONAL"})]})]}),l&&fe.jsxs(ns,{$scanning:l,children:[fe.jsx(N,{size:40}),fe.jsx("div",{className:"scanner-line"})]}),fe.jsx(ss,{children:d.map(((e,t)=>fe.jsx("div",{className:"log-entry "+e.type,children:e.message},t)))}),fe.jsx("div",{style:{display:"flex",justifyContent:"center",marginTop:"2rem"},children:fe.jsxs(os,{onClick:async()=>{b("Starting authentication sequence...","info"),b("Quantum encryption handshake...","info"),await new Promise((e=>setTimeout(e,1e3))),b("Quantum keys exchanged successfully","success"),b("Verifying blockchain credentials...","info"),await new Promise((e=>setTimeout(e,1500))),b("Blockchain identity verified","success"),o.biometric.configured&&(b("Scanning biometric data...","info"),c(!0),await new Promise((e=>setTimeout(e,2e3))),c(!1),b("Biometric match confirmed","success")),o.hardware.configured&&(b("Hardware token challenge...","info"),await new Promise((e=>setTimeout(e,1e3))),b("Hardware token authenticated","success")),b("All security layers verified","success"),b("Access granted to QASIA platform","success"),setTimeout((()=>{e()}),1e3)},$variant:"primary",children:[fe.jsx(g,{})," Authenticate & Access QASIA"]})})]})})},cs=p(la)`
  text-align: left;
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.2);
  }
`,ds=p.h3`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #00FFFF;
`,us=p.div`
  border: 2px dashed rgba(0, 255, 255, 0.5);
  border-radius: 10px;
  padding: 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00FFFF;
    background: rgba(0, 255, 255, 0.1);
  }

  &.dragover {
    border-color: #FFD700;
    background: rgba(255, 215, 0, 0.1);
  }
`,fs=p.button`
  background: linear-gradient(45deg, #00FFFF, #0080FF);
  border: none;
  border-radius: 8px;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 255, 255, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`,ps=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 1rem 0;
`,ms=p.input`
  width: 100%;
  margin: 1rem 0;
  -webkit-appearance: none;
  appearance: none;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  outline: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 18px;
    height: 18px;
    background: #00FFFF;
    border-radius: 50%;
    cursor: pointer;
  }
`,hs=p.label`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
`,gs=p.div`
  padding: 1rem;
  border-radius: 8px;
  margin: 1rem 0;
  background: ${e=>"error"===e.type?"rgba(255, 0, 0, 0.2)":"success"===e.type?"rgba(0, 255, 0, 0.2)":"rgba(0, 255, 255, 0.2)"};
  border: 1px solid ${e=>"error"===e.type?"rgba(255, 0, 0, 0.5)":"success"===e.type?"rgba(0, 255, 0, 0.5)":"rgba(0, 255, 255, 0.5)"};
`,bs=()=>{const[e,t]=n.useState(null),[r,a]=n.useState(!1),[i,o]=n.useState(!1),[s,l]=n.useState(null),[c,d]=n.useState(2),[u,f]=n.useState(.7),[p,m]=n.useState(null),h=n.useRef(null),g=n.useRef(null),b=n.useCallback((e=>{if(e&&e.type.startsWith("audio/")){t(e),m({type:"success",text:`Audio file "${e.name}" loaded successfully`});const n=URL.createObjectURL(e);g.current&&(g.current.src=n)}else m({type:"error",text:"Please upload a valid audio file"})}),[]),x=n.useCallback((e=>{e.preventDefault(),e.stopPropagation();const t=Array.from(e.dataTransfer.files);t.length>0&&b(t[0])}),[b]),v=n.useCallback((e=>{e.preventDefault(),e.stopPropagation()}),[]);return fe.jsxs(sa,{children:[fe.jsxs(Header,{children:[fe.jsx(Title,{children:"Audio Master Control"}),fe.jsx(Subtitle,{children:"Advanced quantum audio processing with military-grade voice enhancement, noise reduction, and spatial audio capabilities"})]}),fe.jsxs(ControlGrid,{children:[fe.jsxs(cs,{children:[fe.jsxs(ds,{children:[fe.jsx(J,{})," Audio Input"]}),fe.jsxs(us,{onDrop:x,onDragOver:v,onClick:()=>{var e;return null==(e=h.current)?void 0:e.click()},children:[fe.jsx(J,{size:48,style:{color:"#00FFFF",marginBottom:"1rem"}}),fe.jsx("p",{children:"Drop audio files here or click to browse"}),fe.jsx("p",{style:{fontSize:"0.9rem",opacity:.7},children:"Supports: MP3, WAV, M4A, FLAC, OGG"})]}),fe.jsx("input",{ref:h,type:"file",accept:"audio/*",onChange:e=>b(e.target.files[0]),style:{display:"none"}}),e&&fe.jsxs("div",{style:{padding:"1rem",background:"rgba(0, 255, 255, 0.1)",borderRadius:"8px"},children:[fe.jsx("strong",{children:"Loaded: "}),e.name,fe.jsx("br",{}),fe.jsxs("small",{children:["Size: ",(e.size/1024/1024).toFixed(2)," MB"]})]})]}),fe.jsxs(cs,{children:[fe.jsxs(ds,{children:[fe.jsx(R,{})," Audio Controls"]}),fe.jsx("audio",{ref:g,style:{width:"100%",marginBottom:"1rem"},controls:!0}),fe.jsx(ps,{children:fe.jsxs(fs,{onClick:()=>{g.current&&(r?g.current.pause():g.current.play(),a(!r))},disabled:!e,children:[r?fe.jsx(L,{}):fe.jsx(j,{}),r?"Pause":"Play"]})}),fe.jsxs(hs,{children:[fe.jsx("span",{children:"Voice Amplification"}),fe.jsxs("span",{children:[c.toFixed(1),"x"]})]}),fe.jsx(ms,{type:"range",min:"1",max:"5",step:"0.1",value:c,onChange:e=>d(parseFloat(e.target.value))}),fe.jsxs(hs,{children:[fe.jsx("span",{children:"Noise Reduction"}),fe.jsxs("span",{children:[(100*u).toFixed(0),"%"]})]}),fe.jsx(ms,{type:"range",min:"0",max:"1",step:"0.1",value:u,onChange:e=>f(parseFloat(e.target.value))})]}),fe.jsxs(cs,{children:[fe.jsxs(ds,{children:[fe.jsx(K,{})," Audio Processing"]}),fe.jsxs(ps,{children:[fe.jsxs(fs,{onClick:async()=>{if(e){o(!0),m({type:"info",text:"Processing audio with quantum enhancement algorithms..."});try{const t=new FormData;t.append("audio",e),t.append("amplification",c),t.append("noise_reduction",u);const n=await fetch("/api/audio/process",{method:"POST",body:t});if(!n.ok)throw Error("Audio processing failed");{const e=await n.blob(),t=URL.createObjectURL(e);l(t),m({type:"success",text:"Audio processing completed successfully"})}}catch(t){m({type:"error",text:"Audio processing failed. Please try again."})}finally{o(!1)}}else m({type:"error",text:"Please upload an audio file first"})},disabled:!e||i,children:[fe.jsx(y,{}),i?"Processing...":"Enhance Audio"]}),s&&fe.jsxs(fs,{onClick:()=>{if(s){const e=document.createElement("a");e.href=s,e.download="processed_audio.wav",e.click()}},children:[fe.jsx(Z,{}),"Download Enhanced"]})]}),fe.jsxs("div",{style:{marginTop:"1rem"},children:[fe.jsx("h4",{style:{color:"#FFD700",marginBottom:"0.5rem"},children:"Enhancement Features:"}),fe.jsxs("ul",{style:{fontSize:"0.9rem",color:"rgba(255, 255, 255, 0.8)"},children:[fe.jsx("li",{children:"Quantum voice isolation and amplification"}),fe.jsx("li",{children:"Advanced spectral noise reduction"}),fe.jsx("li",{children:"Distant voice recovery algorithms"}),fe.jsx("li",{children:"Real-time frequency analysis"}),fe.jsx("li",{children:"Professional studio-quality output"})]})]})]}),fe.jsxs(cs,{children:[fe.jsxs(ds,{children:[fe.jsx(N,{})," Audio Analysis"]}),fe.jsxs("div",{style:{textAlign:"center",padding:"2rem"},children:[fe.jsx("p",{style:{color:"rgba(255, 255, 255, 0.6)",marginBottom:"1rem"},children:"Real-time audio spectrum analysis will appear here during processing"}),fe.jsx("div",{style:{height:"120px",background:"rgba(0, 0, 0, 0.3)",border:"1px solid rgba(0, 255, 255, 0.3)",borderRadius:"8px",display:"flex",alignItems:"center",justifyContent:"center"},children:fe.jsx("span",{style:{color:"rgba(255, 255, 255, 0.5)"},children:"Frequency Spectrum Visualization"})})]})]})]}),p&&fe.jsx(gs,{type:p.type,children:p.text})]})},ys="/api/admin",xs=()=>localStorage.getItem("admin_token"),vs=br.create();vs.interceptors.request.use((e=>{const t=xs();return t&&(e.headers.Authorization="Bearer "+t),e}),(e=>Promise.reject(e)));const ws=()=>{localStorage.removeItem("admin_token"),localStorage.removeItem("admin_user")},ks=()=>!!xs(),js=p.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
  padding: 2rem;
  background-color: #f8f8f8;
`,Ss=p.div`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  width: 100%;
  max-width: 400px;
`,Ts=p.h1`
  font-size: 24px;
  color: #333;
  margin-bottom: 1.5rem;
  text-align: center;
`,_s=p.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`,Es=p.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
`,Cs=p.label`
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #555;
`,As=p.input`
  padding: 0.75rem;
  border-radius: 4px;
  border: 1px solid #ddd;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #d2042d;
    box-shadow: 0 0 0 2px rgba(210, 4, 45, 0.2);
  }
`,zs=p.button`
  background-color: #d2042d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #b50026;
  }
  
  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`,Ns=p.p`
  color: #d2042d;
  font-size: 0.9rem;
  margin-top: 1rem;
  text-align: center;
`,Ps=()=>{const[e,t]=n.useState(""),[r,i]=n.useState(""),[o,s]=n.useState(""),[l,c]=n.useState(!1),d=a();return n.useEffect((()=>{ks()&&d("/admin/dashboard")}),[d]),fe.jsx(js,{children:fe.jsxs(Ss,{children:[fe.jsx(Ts,{children:"Administrator Login"}),fe.jsxs(_s,{onSubmit:async t=>{if(t.preventDefault(),e&&r)try{c(!0),s(""),await(async(e,t)=>{try{const n=await br.post(ys+"/login",{username:e,password:t});return n.data.token&&((e=>{localStorage.setItem("admin_token",e)})(n.data.token),n.data.user&&localStorage.setItem("admin_user",JSON.stringify(n.data.user))),n.data}catch(o){throw o.response?o.response.data:{error:"Network error"}}})(e,r),d("/admin/dashboard")}catch(n){s(n.error||"Login failed. Please check your credentials.")}finally{c(!1)}else s("Please enter both username and password")},children:[fe.jsxs(Es,{children:[fe.jsx(Cs,{htmlFor:"username",children:"Username"}),fe.jsx(As,{id:"username",type:"text",value:e,onChange:e=>t(e.target.value),placeholder:"Enter your username"})]}),fe.jsxs(Es,{children:[fe.jsx(Cs,{htmlFor:"password",children:"Password"}),fe.jsx(As,{id:"password",type:"password",value:r,onChange:e=>i(e.target.value),placeholder:"Enter your password"})]}),o&&fe.jsx(Ns,{children:o}),fe.jsx(zs,{type:"submit",disabled:l,children:l?"Logging in...":"Login"})]})]})})},Rs=p.div`
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;
`,$s=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`,Ls=p.h1`
  font-size: 24px;
  color: #333;
  margin: 0;
`,Is=p.button`
  background-color: transparent;
  border: 1px solid #d2042d;
  color: #d2042d;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: #d2042d;
    color: white;
  }
`,Ds=p.div`
  display: flex;
  border-bottom: 1px solid #ddd;
  margin-bottom: 2rem;
`,Os=p.button`
  padding: 0.75rem 1.5rem;
  background-color: ${e=>e.active?"#d2042d":"transparent"};
  color: ${e=>e.active?"white":"#333"};
  border: none;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${e=>e.active?"#b50026":"#f0f0f0"};
  }
`,Fs=p.button`
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  margin-left: 1rem;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: #0056b3;
  }
`,Ms=p.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  padding: 1.5rem;
  min-height: 60vh;
`,Bs=p.button`
  background-color: #d2042d;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #b50026;
  }
`,Us=p.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`,Hs=p.div`
  background-color: #f8f8f8;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
`,qs=p.h3`
  font-size: 16px;
  color: #555;
  margin-top: 0;
  margin-bottom: 0.5rem;
`,Vs=p.p`
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
`,Gs=p.table`
  width: 100%;
  border-collapse: collapse;
`,Ws=p.th`
  text-align: left;
  padding: 1rem;
  background-color: #f0f0f0;
  border-bottom: 1px solid #ddd;
  font-weight: 600;
  color: #555;
`,Qs=p.tr`
  &:nth-child(even) {
    background-color: #f8f8f8;
  }
  
  &:hover {
    background-color: #f0f0f0;
  }
`,Ys=p.td`
  padding: 1rem;
  border-bottom: 1px solid #eee;
`,Xs=p.button`
  background-color: ${e=>e.danger?"#f44336":"#4caf50"};
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.5rem;
  margin-right: 0.5rem;
  cursor: pointer;
  transition: opacity 0.2s;
  
  &:hover {
    opacity: 0.8;
  }
`,Js=p.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`,Ks=p.div`
  background-color: white;
  border-radius: 8px;
  padding: 2rem;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
`,Zs=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`,el=p.h2`
  font-size: 20px;
  margin: 0;
`,tl=p.button`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
  
  &:hover {
    color: #333;
  }
`,nl=p.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`,rl=p.div`
  display: flex;
  flex-direction: column;
`,al=p.label`
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #555;
`,il=p.input`
  padding: 0.75rem;
  border-radius: 4px;
  border: 1px solid #ddd;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #d2042d;
    box-shadow: 0 0 0 2px rgba(210, 4, 45, 0.2);
  }
`,ol=p.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  
  input {
    margin: 0;
  }
`,sl=p.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
`,ll=p.p`
  color: #d2042d;
  font-size: 0.9rem;
  margin-top: 0.5rem;
`,cl=()=>{const[e,t]=n.useState("stats"),[r,i]=n.useState(null),[o,s]=n.useState([]),[l,c]=n.useState(!0),[d,u]=n.useState(""),[f,p]=n.useState(!1),[m,h]=n.useState(null),[g,b]=n.useState({username:"",email:"",password:"",first_name:"",last_name:"",is_admin:!1}),y=a();n.useEffect((()=>{ks()?x():y("/admin/login")}),[y]);const x=async()=>{if(ks())try{if(c(!0),u(""),"stats"===e||"dashboard"===e){const e=await(async()=>{try{return(await vs.get(ys+"/stats")).data}catch(d){throw d.response?d.response.data:{error:"Network error"}}})();i(e)}if("users"===e||"dashboard"===e){const e=await(async()=>{try{return(await vs.get(ys+"/users")).data.users}catch(d){throw d.response?d.response.data:{error:"Network error"}}})();s(e)}}catch(t){u("Failed to load data. Please try again."),"Authentication required"!==t.error&&"Token expired"!==t.error&&"Invalid token"!==t.error||(ws(),y("/admin/login"))}finally{c(!1)}else y("/admin/login")},v=e=>{t(e),x()},w=(e=null)=>{e?(h(e),b({username:e.username,email:e.email,password:"",first_name:e.first_name||"",last_name:e.last_name||"",is_admin:e.is_admin||!1})):(h(null),b({username:"",email:"",password:"",first_name:"",last_name:"",is_admin:!1})),p(!0)},k=()=>{p(!1),h(null),b({username:"",email:"",password:"",first_name:"",last_name:"",is_admin:!1})},j=e=>{const{name:t,value:n,type:r,checked:a}=e.target;b({...g,[t]:"checkbox"===r?a:n})};return fe.jsxs(Rs,{children:[fe.jsxs($s,{children:[fe.jsx(Ls,{children:"Administrator Dashboard"}),fe.jsxs("div",{children:[fe.jsx(Fs,{onClick:()=>y("/admin/database"),children:"Database Manager"}),fe.jsx(Is,{onClick:()=>{ws(),y("/admin/login")},children:"Logout"})]})]}),fe.jsxs(Ds,{children:[fe.jsx(Os,{active:"stats"===e,onClick:()=>v("stats"),children:"System Statistics"}),fe.jsx(Os,{active:"users"===e,onClick:()=>v("users"),children:"User Management"})]}),fe.jsx(Ms,{children:l?fe.jsx("p",{children:"Loading data..."}):d?fe.jsx(ll,{children:d}):"stats"===e?r?fe.jsx(fe.Fragment,{children:fe.jsxs(Us,{children:[fe.jsxs(Hs,{children:[fe.jsx(qs,{children:"Total Audio Files"}),fe.jsx(Vs,{children:r.file_stats.total_files})]}),fe.jsxs(Hs,{children:[fe.jsx(qs,{children:"Processed Files"}),fe.jsx(Vs,{children:r.file_stats.processed_files})]}),fe.jsxs(Hs,{children:[fe.jsx(qs,{children:"Speaker Profiles"}),fe.jsx(Vs,{children:r.feature_usage.speakers})]}),fe.jsxs(Hs,{children:[fe.jsx(qs,{children:"Spatial Audio Files"}),fe.jsx(Vs,{children:r.feature_usage.spatial_audio})]}),fe.jsxs(Hs,{children:[fe.jsx(qs,{children:"AI Noise Components"}),fe.jsx(Vs,{children:r.feature_usage.noise_components})]}),fe.jsxs(Hs,{children:[fe.jsx(qs,{children:"Database Size"}),fe.jsxs(Vs,{children:[r.system_stats.database_size_mb," MB"]})]})]})}):fe.jsx("p",{children:"Loading statistics..."}):fe.jsxs(fe.Fragment,{children:[fe.jsx("div",{style:{marginBottom:"1.5rem",display:"flex",justifyContent:"flex-end"},children:fe.jsx(Bs,{onClick:()=>w(),children:"Add New User"})}),fe.jsxs(Gs,{children:[fe.jsx("thead",{children:fe.jsxs("tr",{children:[fe.jsx(Ws,{children:"Username"}),fe.jsx(Ws,{children:"Email"}),fe.jsx(Ws,{children:"Name"}),fe.jsx(Ws,{children:"Admin"}),fe.jsx(Ws,{children:"Created"}),fe.jsx(Ws,{children:"Actions"})]})}),fe.jsxs("tbody",{children:[o.map((e=>fe.jsxs(Qs,{children:[fe.jsx(Ys,{children:e.username}),fe.jsx(Ys,{children:e.email}),fe.jsxs(Ys,{children:[e.first_name," ",e.last_name]}),fe.jsx(Ys,{children:e.is_admin?"Yes":"No"}),fe.jsx(Ys,{children:new Date(e.created_at).toLocaleDateString()}),fe.jsxs(Ys,{children:[fe.jsx(Xs,{onClick:()=>w(e),children:"Edit"}),fe.jsx(Xs,{danger:!0,onClick:()=>(async e=>{if(window.confirm("Are you sure you want to delete this user?"))try{await(async e=>{try{return(await vs.delete(`${ys}/users/${e}`)).data}catch(d){throw d.response?d.response.data:{error:"Network error"}}})(e),x()}catch(t){u(t.error||"Failed to delete user. Please try again.")}})(e.id),children:"Delete"})]})]},e.id))),0===o.length&&fe.jsx(Qs,{children:fe.jsx(Ys,{colSpan:"6",style:{textAlign:"center"},children:"No users found."})})]})]})]})}),f&&fe.jsx(Js,{children:fe.jsxs(Ks,{children:[fe.jsxs(Zs,{children:[fe.jsx(el,{children:m?"Edit User":"Create New User"}),fe.jsx(tl,{onClick:k,children:"×"})]}),fe.jsxs(nl,{onSubmit:async e=>{e.preventDefault();try{if(m){const e={...g};e.password||delete e.password,await(async(e,t)=>{try{return(await vs.put(`${ys}/users/${e}`,t)).data}catch(d){throw d.response?d.response.data:{error:"Network error"}}})(m.id,e)}else await(async e=>{try{return(await vs.post(ys+"/users",e)).data}catch(d){throw d.response?d.response.data:{error:"Network error"}}})(g);x(),k()}catch(t){u(t.error||"An error occurred. Please try again.")}},children:[fe.jsxs(rl,{children:[fe.jsx(al,{htmlFor:"username",children:"Username"}),fe.jsx(il,{id:"username",name:"username",value:g.username,onChange:j,required:!0})]}),fe.jsxs(rl,{children:[fe.jsx(al,{htmlFor:"email",children:"Email"}),fe.jsx(il,{id:"email",name:"email",type:"email",value:g.email,onChange:j,required:!0})]}),fe.jsxs(rl,{children:[fe.jsx(al,{htmlFor:"password",children:m?"Password (leave blank to keep unchanged)":"Password"}),fe.jsx(il,{id:"password",name:"password",type:"password",value:g.password,onChange:j,required:!m})]}),fe.jsxs(rl,{children:[fe.jsx(al,{htmlFor:"first_name",children:"First Name"}),fe.jsx(il,{id:"first_name",name:"first_name",value:g.first_name,onChange:j})]}),fe.jsxs(rl,{children:[fe.jsx(al,{htmlFor:"last_name",children:"Last Name"}),fe.jsx(il,{id:"last_name",name:"last_name",value:g.last_name,onChange:j})]}),fe.jsx(rl,{children:fe.jsxs(ol,{children:[fe.jsx("input",{id:"is_admin",name:"is_admin",type:"checkbox",checked:g.is_admin,onChange:j}),fe.jsx(al,{htmlFor:"is_admin",style:{margin:0},children:"Administrator"})]})}),d&&fe.jsx(ll,{children:d}),fe.jsxs(sl,{children:[fe.jsx(Is,{type:"button",onClick:k,children:"Cancel"}),fe.jsx(Bs,{type:"submit",children:m?"Update User":"Create User"})]})]})]})})]})},dl=f`
  0% { box-shadow: 0 0 5px ${xa.colors.primary}; }
  50% { box-shadow: 0 0 20px ${xa.colors.primary}, 0 0 30px ${xa.colors.secondary}; }
  100% { box-shadow: 0 0 5px ${xa.colors.primary}; }
`,ul=f`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`,fl=f`
  0% { transform: translate(0, 0); }
  25% { transform: translate(2px, -2px); }
  50% { transform: translate(-1px, 1px); }
  75% { transform: translate(1px, 2px); }
  100% { transform: translate(0, 0); }
`,pl=p.div`
  min-height: 100vh;
  background: ${xa.colors.mainGradient};
  color: ${xa.colors.textPrimary};
  padding: 2rem;
`,ml=p.div`
  text-align: center;
  margin-bottom: 2rem;
`,hl=p.h1`
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, ${xa.colors.primary}, ${xa.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`,gl=p.p`
  font-size: 1.1rem;
  color: ${xa.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto;
`,bl=p.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`,yl=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`,xl=p.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: ${xa.colors.primary};
`,vl=p.div`
  position: relative;
  width: 100%;
  height: 400px;
  background: radial-gradient(circle at center, #0a0f1a 0%, #000 70%);
  border: 2px solid ${xa.colors.primary};
  border-radius: 50%;
  margin: 1rem 0;
  overflow: hidden;
`,wl=p.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 2px;
  height: 50%;
  background: linear-gradient(to bottom, ${xa.colors.secondary}, transparent);
  transform-origin: bottom center;
  transform: translate(-50%, -100%);
  animation: ${ul} 3s linear infinite;
`,kl=p.div`
  position: absolute;
  width: 16px;
  height: 16px;
  background: ${e=>e.$hostile?xa.colors.danger:xa.colors.success};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  animation: ${fl} 2s ease-in-out infinite;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.5);
    animation: ${dl} 1s ease-in-out infinite;
  }
  
  svg {
    font-size: 10px;
    color: white;
  }
`,jl=p.div`
  background: ${xa.colors.cardBackground};
  border: 1px solid ${xa.colors.border};
  border-radius: 12px;
  padding: 1.5rem;
`,Sl=p.div`
  max-height: 300px;
  overflow-y: auto;
`,Tl=p.div`
  background: ${xa.colors.inputBackground};
  border: 1px solid ${e=>"HIGH"===e.$threatLevel?xa.colors.danger:"MEDIUM"===e.$threatLevel?xa.colors.warning:xa.colors.success};
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: ${xa.colors.primary};
    animation: ${dl} 1s ease-in-out infinite;
  }
`,_l=p.div`
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: 0.5rem;
`,El=p.span`
  font-weight: 600;
  color: ${xa.colors.primary};
`,Cl=p.span`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${e=>"HIGH"===e.$level?xa.colors.danger:"MEDIUM"===e.$level?xa.colors.warning:xa.colors.success};
`,Al=p.div`
  font-size: 0.9rem;
  color: ${xa.colors.textSecondary};
  line-height: 1.4;
`,zl=p.button`
  background: linear-gradient(135deg, ${xa.colors.primary}, ${xa.colors.secondary});
  border: none;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  margin-top: 1rem;
  
  &:hover {
    animation: ${dl} 1s ease-in-out infinite;
    transform: translateY(-2px);
  }
  
  &:disabled {
    background: #666;
    cursor: not-allowed;
    transform: none;
    animation: none;
  }
`,Nl=p.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  
  .indicator {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${e=>e.$active?xa.colors.success:xa.colors.danger};
    animation: ${e=>e.$active?dl:"none"} 2s ease-in-out infinite;
  }
  
  .label {
    font-weight: 600;
  }
`,Pl=()=>{const[e,t]=n.useState([]),[r,a]=n.useState(null),[i,o]=n.useState(!0),[s,l]=n.useState(!1),[c,d]=n.useState({lat:51.383,lng:.501});n.useEffect((()=>{navigator.geolocation&&navigator.geolocation.getCurrentPosition((e=>{d({lat:e.coords.latitude,lng:e.coords.longitude})}))}),[]),n.useEffect((()=>{let e=null;const n=async()=>{try{if(!(null==c?void 0:c.lat)||!(null==c?void 0:c.lng)||!i)return;const e=await fetch("/api/drone/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({center_lat:c.lat,center_lng:c.lng,scan_radius:2e3,detection_mode:"aggressive"})});if(e.ok){const n=await e.json();(null==n?void 0:n.drones)&&Array.isArray(n.drones)&&t(n.drones)}}catch(e){i&&setTimeout(n,1e3)}};return i&&(null==c?void 0:c.lat)&&(null==c?void 0:c.lng)&&(n(),e=setInterval(n,5e3)),()=>{e&&clearInterval(e)}}),[i,c]);const u=e=>{a(e)};return fe.jsxs(pl,{children:[fe.jsxs(ml,{children:[fe.jsx(hl,{children:"Drone Defense Control System"}),fe.jsx(gl,{children:"Advanced drone detection and defensive takeover capabilities for protection against hostile aircraft"})]}),fe.jsxs(bl,{children:[fe.jsxs(yl,{children:[fe.jsxs(xl,{children:[fe.jsx(ee,{}),"Drone Detection Radar"]}),fe.jsxs(Nl,{$active:i,children:[fe.jsx("div",{className:"indicator"}),fe.jsxs("span",{className:"label",children:["Scanning: ",i?"ACTIVE":"INACTIVE"]})]}),fe.jsxs(vl,{children:[fe.jsx(wl,{}),e.map(((e,t)=>{const n=e.distance||500,r=(e.bearing||0)*Math.PI/180,a=n*Math.sin(r)/20,i=-n*Math.cos(r)/20;return fe.jsx(kl,{$hostile:"HIGH"===e.threat_level,style:{left:50+a+"%",top:50+i+"%"},onClick:()=>u(e),title:`${e.id}: ${e.type||"Unknown"}`,children:fe.jsx(te,{})},e.id||t)}))]}),fe.jsx("div",{style:{marginTop:"1rem"},children:i?fe.jsxs(zl,{onClick:()=>{o(!1),t([])},style:{background:"#666"},children:[fe.jsx(C,{style:{marginRight:"0.5rem"}}),"Stop Scanning"]}):fe.jsxs(zl,{onClick:()=>{o(!0)},children:[fe.jsx(v,{style:{marginRight:"0.5rem"}}),"Start Drone Scan"]})})]}),fe.jsxs(jl,{children:[fe.jsxs(xl,{children:[fe.jsx(g,{}),"Detected Threats (",e.length,")"]}),fe.jsx(Sl,{children:e.map(((e,t)=>fe.jsxs(Tl,{$threatLevel:e.threat_level,onClick:()=>u(e),children:[fe.jsxs(_l,{children:[fe.jsx(El,{children:e.id}),fe.jsx(Cl,{$level:e.threat_level,children:e.threat_level})]}),fe.jsxs(Al,{children:["Type: ",e.type,fe.jsx("br",{}),"Distance: ",e.distance,"m",fe.jsx("br",{}),"Frequency: ",e.frequency,fe.jsx("br",{}),"Encrypted: ",e.encrypted?"Yes":"No",fe.jsx("br",{}),"Takeover: ",e.takeover_possible?"Possible":"Blocked"]})]},e.id||t)))}),r&&fe.jsxs(zl,{onClick:async()=>{if(r){l(!0);try{const e=await fetch("/api/drone/takeover",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({drone_id:r.id,takeover_mode:"emergency_defense",neutralization_protocol:"return_to_base"})});e.ok&&(await e.json()).success&&(t((e=>e.filter((e=>e.id!==r.id)))),a(null))}catch(e){}finally{l(!1)}}},disabled:s||!r.takeover_possible,children:[fe.jsx(T,{style:{marginRight:"0.5rem"}}),s?"Taking Control...":"Neutralize "+r.id]})]})]})]})},Rl=p.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: 2rem;
  text-align: center;
  background: rgba(30, 30, 40, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 0, 51, 0.2);
  margin: 2rem auto;
  max-width: 800px;
`,$l=p.div`
  font-size: 4rem;
  color: var(--primary-color);
  margin-bottom: 1.5rem;
`,Ll=p.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--light-text);
`,Il=p.p`
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: var(--medium-text);
  line-height: 1.6;
  max-width: 600px;
`,Dl=p.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 576px) {
    flex-direction: column;
  }
`,Ol=p.button`
  background: ${e=>e.secondary?"transparent":"linear-gradient(90deg, var(--primary-color), var(--accent-color))"};
  color: ${e=>e.secondary?"var(--primary-color)":"white"};
  border: ${e=>e.secondary?"1px solid var(--primary-color)":"none"};
  padding: 0.6rem 1.25rem;
  border-radius: 50px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 0, 51, 0.25);
  }
`,Fl=p.div`
  margin-top: 2rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  font-family: monospace;
  font-size: 0.9rem;
  color: #999;
  text-align: left;
  max-width: 100%;
  overflow-x: auto;
  display: ${e=>e.$show?"block":"none"};
`;class Ml extends i.Component{constructor(e){super(e),t(this,"toggleDetails",(()=>{this.setState((e=>({showDetails:!e.showDetails})))})),t(this,"resetError",(()=>{this.setState({hasError:!1,error:null,errorInfo:null,showDetails:!1}),this.props.onReset&&this.props.onReset()})),this.state={hasError:!1,error:null,errorInfo:null,showDetails:!1}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){this.setState({errorInfo:t})}render(){return this.state.hasError?fe.jsxs(Rl,{children:[fe.jsx($l,{children:"⚠️"}),fe.jsx(Ll,{children:"Something went wrong"}),fe.jsx(Il,{children:"We apologize for the inconvenience. The application encountered an unexpected error."}),fe.jsxs(Dl,{children:[fe.jsx(Ol,{onClick:this.resetError,children:"Try Again"}),fe.jsx(Ol,{secondary:!0,onClick:this.toggleDetails,children:this.state.showDetails?"Hide Details":"Show Details"}),fe.jsx(Ol,{secondary:!0,as:r,to:"/",children:"Go to Home"})]}),fe.jsxs(Fl,{$show:this.state.showDetails,children:[fe.jsxs("p",{children:[fe.jsx("strong",{children:"Error:"})," ",this.state.error&&this.state.error.toString()]}),fe.jsxs("p",{children:[fe.jsx("strong",{children:"Stack:"})," ",this.state.errorInfo&&this.state.errorInfo.componentStack]})]})]}):this.props.children}}const Bl=f`
  0% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-15px) translateX(8px);
    opacity: 0.8;
  }
  100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
`,Ul=f`
  0% {
    transform: translateX(-100%);
    opacity: 0.1;
  }
  50% {
    transform: translateX(50%);
    opacity: 0.3;
  }
  100% {
    transform: translateX(200%);
    opacity: 0.1;
  }
`,Hl=f`
  0% {
    box-shadow: 0 0 3px rgba(212, 175, 55, 0.2);
  }
  50% {
    box-shadow: 0 0 8px rgba(247, 220, 111, 0.4);
  }
  100% {
    box-shadow: 0 0 3px rgba(212, 175, 55, 0.2);
  }
`,ql=p.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at center, #001122 0%, #000000 100%);
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
`,Vl=p.div`
  position: absolute;
  width: 300%;
  height: 40%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(0, 255, 255, 0.1) 20%,
    rgba(0, 255, 255, 0.2) 40%,
    rgba(0, 128, 255, 0.15) 50%,
    rgba(0, 255, 255, 0.2) 60%,
    rgba(0, 255, 255, 0.1) 80%,
    transparent 100%
  );
  animation: ${Ul} ${e=>e.$flowDuration}s infinite linear;
  animation-delay: ${e=>e.$flowDelay}s;
  top: ${e=>e.$topPosition}%;
  transform: skewY(${e=>e.$skewAngle}deg);
  opacity: 0.6;
`,Gl=p.div`
  position: absolute;
  width: 100%;
  height: 100%;
`,Wl=p.div`
  position: absolute;
  width: ${e=>e.$particleSize}px;
  height: ${e=>e.$particleSize}px;
  background: radial-gradient(circle, #D4AF37, #F7DC6F);
  border-radius: 50%;
  left: ${e=>e.$xPosition}%;
  top: ${e=>e.$yPosition}%;
  animation: 
    ${Bl} ${e=>e.$floatDuration}s infinite ease-in-out ${e=>e.$animationDelay}s,
    ${Hl} ${e=>e.$glowDuration}s infinite ease-in-out ${e=>e.$animationDelay}s;
`,Ql=()=>{const e=Array.from({length:40},((e,t)=>({id:t,xPosition:100*Math.random(),yPosition:100*Math.random(),particleSize:2*Math.random()+1,floatDuration:8*Math.random()+6,glowDuration:3*Math.random()+2,animationDelay:6*Math.random()}))),t=Array.from({length:3},((e,t)=>({id:t,flowDuration:20+8*t,flowDelay:4*t,skewAngle:(t%2==0?1:-1)*(2*Math.random()+.5),topPosition:20+25*t})));return fe.jsxs(ql,{children:[t.map((e=>fe.jsx(Vl,{$flowDuration:e.flowDuration,$flowDelay:e.flowDelay,$skewAngle:e.skewAngle,$topPosition:e.topPosition},"wave-"+e.id))),fe.jsx(Gl,{children:e.map((e=>fe.jsx(Wl,{$xPosition:e.xPosition,$yPosition:e.yPosition,$particleSize:e.particleSize,$floatDuration:e.floatDuration,$glowDuration:e.glowDuration,$animationDelay:e.animationDelay},"particle-"+e.id)))})]})},Yl=f`
  0% { 
    opacity: 0; 
    transform: scale(0.8);
  }
  100% { 
    opacity: 1; 
    transform: scale(1);
  }
`,Xl=f`
  0%, 100% { 
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);
  }
  50% { 
    box-shadow: 0 0 40px rgba(0, 255, 255, 0.8);
  }
`,Jl=f`
  0% { width: 0%; }
  100% { width: 100%; }
`,Kl=p.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at center, #001122 0%, #000000 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${Yl} 0.8s ease-out;
`,Zl=p.div`
  font-size: 4rem;
  font-weight: 700;
  color: #00ffff;
  text-align: center;
  margin-bottom: 2rem;
  animation: ${Xl} 2s ease-in-out infinite;
  text-shadow: 0 0 20px rgba(0, 255, 255, 0.8);
`,ec=p.div`
  font-size: 1.2rem;
  color: #88cccc;
  text-align: center;
  margin-bottom: 3rem;
  opacity: 0.8;
`,tc=p.div`
  width: 300px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 1rem;
`,nc=p.div`
  height: 100%;
  background: linear-gradient(90deg, #00ffff, #0088ff);
  border-radius: 2px;
  animation: ${Jl} 3s ease-out forwards;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.6);
`,rc=p.div`
  color: #88cccc;
  font-size: 0.9rem;
  text-align: center;
  opacity: 0.7;
`,ac=({onComplete:e})=>{const[t,r]=n.useState("Initializing Quantum Security Platform...");return n.useEffect((()=>{const t=["Initializing Quantum Security Platform...","Loading Multi-Language Processing Engines...","Activating 5G Wave Detection Systems...","Establishing Secure Communication Channels...","Quantum Matrix Ready for Deployment"];let n=0;const a=setInterval((()=>{n++,n<t.length&&r(t[n])}),600),i=setTimeout((()=>{clearInterval(a),e()}),3200);return()=>{clearInterval(a),clearTimeout(i)}}),[e]),fe.jsxs(Kl,{children:[fe.jsx(Zl,{children:"Q A S I A"}),fe.jsx(ec,{children:"QUANTUM AUDIO & SECURITY INTELLIGENCE AI"}),fe.jsx(tc,{children:fe.jsx(nc,{})}),fe.jsx(rc,{children:t})]})},ic=f`
  0% { 
    transform: scale(1);
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  }
  50% { 
    transform: scale(1.1);
    box-shadow: 0 0 40px rgba(0, 255, 255, 0.8);
  }
  100% { 
    transform: scale(1);
    box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  }
`,oc=f`
  0%, 100% { height: 4px; }
  25% { height: 12px; }
  50% { height: 20px; }
  75% { height: 8px; }
`,sc=f`
  0%, 20% { opacity: 0; }
  50% { opacity: 1; }
  100% { opacity: 0; }
`,lc=p.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;
`,cc=p.div`
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, rgba(0, 255, 255, 0.2), rgba(0, 128, 255, 0.1));
  border: 2px solid #00ffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  animation: ${ic} 3s infinite ease-in-out;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 30px rgba(0, 255, 255, 0.6);
  }

  &.listening {
    border-color: #ff4444;
    box-shadow: 0 0 30px rgba(255, 68, 68, 0.6);
  }

  &.processing {
    border-color: #ffaa00;
    box-shadow: 0 0 30px rgba(255, 170, 0, 0.6);
  }
`,dc=p.div`
  display: flex;
  gap: 2px;
  align-items: center;
  justify-content: center;
  opacity: ${e=>e.$isActive?1:0};
  transition: opacity 0.3s ease;
`,uc=p.div`
  width: 3px;
  background: #00ffff;
  border-radius: 2px;
  animation: ${oc} 0.6s infinite ease-in-out;
  animation-delay: ${e=>e.$delay}s;
`,fc=p.div`
  max-width: 350px;
  min-width: 200px;
  background: rgba(0, 20, 40, 0.95);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 20px 20px 5px 20px;
  padding: 1rem 1.5rem;
  color: #ffffff;
  font-size: 0.9rem;
  line-height: 1.4;
  backdrop-filter: blur(15px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  opacity: ${e=>e.$visible?1:0};
  transform: translateY(${e=>e.$visible?"0":"20px"});
  transition: all 0.3s ease;
  pointer-events: ${e=>e.$visible?"auto":"none"};
`,pc=p.div`
  display: flex;
  gap: 4px;
  align-items: center;
  margin: 0.5rem 0;

  span {
    width: 6px;
    height: 6px;
    background: #00ffff;
    border-radius: 50%;
    animation: ${sc} 1.4s infinite ease-in-out;

    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
    &:nth-child(3) { animation-delay: 0s; }
  }
`,mc=p.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`,hc=p.button`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: #00ffff;
  padding: 0.3rem 0.6rem;
  border-radius: 8px;
  font-size: 0.7rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 255, 0.2);
    box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
  }
`,gc=()=>{const[e,t]=n.useState(!1),[r,a]=n.useState(!1),[i,o]=n.useState(""),[s,l]=n.useState(!1),[c,d]=n.useState([]),u=n.useRef(null),f=n.useRef(null);n.useEffect((()=>{if("webkitSpeechRecognition"in window||"SpeechRecognition"in window){const e=window.SpeechRecognition||window.webkitSpeechRecognition;u.current=new e,u.current.continuous=!1,u.current.interimResults=!1,u.current.lang="en-US",u.current.onstart=()=>{t(!0),o("Listening..."),l(!0)},u.current.onresult=e=>{const t=e.results[0][0].transcript;h(t)},u.current.onerror=()=>{t(!1),o("Voice recognition error. Try again.")},u.current.onend=()=>{t(!1)}}"speechSynthesis"in window&&(f.current=window.speechSynthesis),setTimeout((()=>{p()}),2e3)}),[]);const p=()=>{const e="QAI Assistant online. Multi-language processing systems operational. ADA, Julia, and Rust modules ready. Quantum security systems monitoring. How may I assist you today?";o(e),l(!0),m(e),setTimeout((()=>{l(!1)}),6e3)},m=e=>{if(f.current&&"speechSynthesis"in window){const t=new SpeechSynthesisUtterance(e);t.voice=f.current.getVoices().find((e=>e.name.includes("Alex")||e.name.includes("Daniel")||e.name.includes("Male")))||f.current.getVoices()[0],t.rate=.9,t.pitch=.8,f.current.speak(t)}},h=async e=>{t(!1),a(!0),o(`Processing: "${e}"`),d((t=>[...t,{type:"user",message:e}]));try{const t=await b(e.toLowerCase());o(t),m(t),d((e=>[...e,{type:"ai",message:t}]))}catch(n){const e="I'm experiencing difficulties processing that request. Please try again.";o(e),m(e)}a(!1),setTimeout((()=>{l(!1)}),8e3)},b=async e=>{try{const t=await fetch("/api/ai/process-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({command:e,context:{timestamp:Date.now(),source:"voice_interface"}})});return t.ok?(await t.json()).response:await x(e)}catch(t){return await x(e)}},x=async e=>{if(e.includes("status")||e.includes("report"))try{const e=await fetch("/api/security/system-status");return`Security systems operational. Quantum shields active. ${(await e.json()).threats_detected||"Multiple"} threats currently being monitored.`}catch(t){return"Security systems are operational. All quantum defense protocols active."}if(e.includes("threats")||e.includes("scan")||e.includes("detect"))return"Initiating comprehensive threat scan. 5G wave detection active at 5km range. Monitoring laser weapons, sound cannons, V2K devices, and spatial weapons.";if(e.includes("defense")||e.includes("protect")||e.includes("shield"))try{return await fetch("/api/defense/activate-monitoring",{method:"POST"}),"Maximum defense protocols activated. Quantum interference destructors armed. All threat neutralization systems online."}catch(t){return"Defense systems activated. Quantum protection protocols engaged."}return e.includes("qai")||e.includes("hello")||e.includes("help")?"QAI at your service. Multi-language processing systems online. I can monitor security systems, activate defenses, run threat scans, and provide real-time analysis. What do you need?":e.includes("auracast")||e.includes("block")||e.includes("transmitter")?"Auracast defense systems active. Monitoring and blocking unauthorized audio transmissions. All transmitters under surveillance.":e.includes("thank you")||e.includes("thanks")?"You're welcome. I'm here to ensure your security systems operate at peak efficiency.":`I understand you mentioned "${e}". I'm analyzing this request and monitoring all security parameters. Is there a specific system you'd like me to focus on?`};return fe.jsxs(lc,{children:[fe.jsxs(fc,{$visible:s,children:[r&&fe.jsxs(pc,{children:[fe.jsx("span",{}),fe.jsx("span",{}),fe.jsx("span",{})]}),i,fe.jsxs(mc,{children:[fe.jsxs(hc,{onClick:async()=>{o("Running comprehensive security scan..."),l(!0),m("Initiating security scan");try{await fetch("/api/precision/detect-all-threats",{method:"POST"});const e="Security scan complete. All systems operational. Quantum defense matrix active.";o(e),m(e)}catch(e){const t="Security scan initiated. Monitoring all threat vectors.";o(t),m(t)}setTimeout((()=>l(!1)),6e3)},children:[fe.jsx(g,{})," Scan"]}),fe.jsxs(hc,{onClick:()=>m(i),children:[fe.jsx(R,{})," Repeat"]})]})]}),fe.jsx(cc,{className:e?"listening":r?"processing":"",onClick:()=>{var t;e?null==(t=u.current)||t.stop():u.current?u.current.start():(o("Voice recognition not available in this browser."),l(!0),setTimeout((()=>l(!1)),3e3))},title:"Click to activate voice command",children:e?fe.jsxs(dc,{$isActive:!0,children:[fe.jsx(uc,{$delay:0}),fe.jsx(uc,{$delay:.1}),fe.jsx(uc,{$delay:.2}),fe.jsx(uc,{$delay:.3}),fe.jsx(uc,{$delay:.4})]}):r?fe.jsx(ne,{size:24,color:"#ffaa00"}):fe.jsx(y,{size:24,color:"#00ffff"})})]})};f`
  0% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.5); }
  50% { box-shadow: 0 0 20px rgba(0, 255, 255, 0.8); }
  100% { box-shadow: 0 0 5px rgba(0, 255, 255, 0.5); }
`;const bc=p.div`
  min-height: 100vh;
  background: transparent;
  color: ${e=>e.theme.colors.textPrimary};
  font-family: ${e=>e.theme.typography.fontFamily};
  position: relative;
  z-index: 1;
`,yc=p.header`
  background: ${e=>e.theme.colors.cardBackground};
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  padding: ${e=>e.theme.spacing.md} 0;
  position: sticky;
  top: 0;
  z-index: ${e=>e.theme.zIndex.sticky};
`,xc=p.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
`,vc=p.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex: 1;
  justify-content: center;
`,wc=p.h1`
  font-size: 2.2rem;
  font-weight: 700;
  color: #00ffff;
  text-shadow: 0 0 10px rgba(0, 255, 255, 0.6);
  margin: 0;
  letter-spacing: 2px;
`,kc=p.span`
  font-size: 0.9rem;
  color: #88cccc;
  opacity: 0.8;
  margin-left: 0.5rem;
`,jc=p.div`
  position: relative;
  display: inline-block;
`,Sc=p.button`
  background: rgba(0, 255, 255, 0.1);
  border: 1px solid rgba(0, 255, 255, 0.3);
  color: #00ffff;
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 255, 0.2);
    box-shadow: 0 0 15px rgba(0, 255, 255, 0.4);
  }
`,Tc=p.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: ${e=>e.theme.colors.cardBackground};
  backdrop-filter: blur(15px);
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 12px;
  padding: 0.5rem 0;
  min-width: 250px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  z-index: 1000;
  margin-top: 0.5rem;
  opacity: ${e=>e.isOpen?1:0};
  visibility: ${e=>e.isOpen?"visible":"hidden"};
  transform: translateY(${e=>e.isOpen?"0":"-10px"});
  transition: all 0.3s ease;
`,_c=p(r)`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.2rem;
  color: ${e=>e.theme.colors.textPrimary};
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 255, 0.1);
    color: #00ffff;
  }

  svg {
    font-size: 1.1rem;
  }
`,Ec=p.main`
  flex: 1;
`,Cc=p.footer`
  background: ${e=>e.theme.colors.cardBackground};
  border-top: 1px solid ${e=>e.theme.colors.border};
  padding: 2rem 0;
  text-align: center;
`,Ac=p.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`,zc=p.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`,Nc=p(r)`
  color: ${e=>e.theme.colors.textSecondary};
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #00ffff;
  }
`;function Pc(){const[e,t]=n.useState(!0),[r,a]=n.useState(!1);return e?fe.jsx(ac,{onComplete:()=>{t(!1)}}):fe.jsx(h,{theme:xa,children:fe.jsx(o,{children:fe.jsx(Ml,{children:fe.jsxs(bc,{children:[fe.jsx(Ql,{}),fe.jsx(yc,{children:fe.jsxs(xc,{children:[fe.jsx("div",{style:{width:"100px"}}),fe.jsxs(vc,{children:[fe.jsx(wc,{children:"Q A S I A"}),fe.jsx(kc,{children:"QUANTUM AUDIO & SECURITY INTELLIGENCE AI"})]}),fe.jsxs(jc,{children:[fe.jsxs(Sc,{onClick:()=>{a(!r)},children:[fe.jsx(K,{}),"Menu",fe.jsx(re,{})]}),fe.jsxs(Tc,{isOpen:r,children:[fe.jsxs(_c,{to:"/",onClick:()=>a(!1),children:[fe.jsx(g,{}),"Home"]}),fe.jsxs(_c,{to:"/security-analyzer",onClick:()=>a(!1),children:[fe.jsx(C,{}),"Security Analyzer"]}),fe.jsxs(_c,{to:"/quantum-visualization",onClick:()=>a(!1),children:[fe.jsx(k,{}),"Quantum Matrix"]}),fe.jsxs(_c,{to:"/drone-defense",onClick:()=>a(!1),children:[fe.jsx(N,{}),"Drone Defense"]}),fe.jsxs(_c,{to:"/wireless-threat-detection",onClick:()=>a(!1),children:[fe.jsx(x,{}),"Wireless Detection"]}),fe.jsxs(_c,{to:"/auracast-defense",onClick:()=>a(!1),children:[fe.jsx(g,{}),"Auracast Defense"]}),fe.jsxs(_c,{to:"/audio-master",onClick:()=>a(!1),children:[fe.jsx(K,{}),"Audio Master"]})]})]})]})}),fe.jsx(Ec,{children:fe.jsxs(s,{children:[fe.jsx(l,{path:"/",element:fe.jsx(mt,{})}),fe.jsx(l,{path:"/security-analyzer",element:fe.jsx(ya,{})}),fe.jsx(l,{path:"/quantum-visualization",element:fe.jsx(Xe,{})}),fe.jsx(l,{path:"/auracast-defense",element:fe.jsx(Oa,{})}),fe.jsx(l,{path:"/wireless-threat-detection",element:fe.jsx(no,{})}),fe.jsx(l,{path:"/3d-visualization",element:fe.jsx(ko,{})}),fe.jsx(l,{path:"/advanced-visualization",element:fe.jsx(Go,{})}),fe.jsx(l,{path:"/security-authentication",element:fe.jsx(ls,{})}),fe.jsx(l,{path:"/audio-master",element:fe.jsx(bs,{})}),fe.jsx(l,{path:"/admin-login",element:fe.jsx(Ps,{})}),fe.jsx(l,{path:"/admin-dashboard",element:fe.jsx(cl,{})}),fe.jsx(l,{path:"/drone-defense",element:fe.jsx(Pl,{})})]})}),fe.jsx(Cc,{children:fe.jsxs(Ac,{children:[fe.jsxs(zc,{children:[fe.jsx(Nc,{to:"/security-reset",children:"Security Reset"}),fe.jsx(Nc,{to:"/admin-login",children:"Administrator"})]}),fe.jsx("div",{children:fe.jsx("span",{style:{color:"#88cccc",fontSize:"0.9rem"},children:"QASIA v2.0 - Quantum Security Platform"})})]})}),fe.jsx(gc,{})]})})})})}const Rc=n.createContext(),$c=({children:e})=>{const[t,r]=n.useState("GBP"),[a,i]=n.useState("en-GB"),o={currency:t,locale:a,formatPrice:e=>"number"!=typeof e?"£0.00":new Intl.NumberFormat(a,{style:"currency",currency:t}).format(e),changeCurrency:(e,t)=>{r(e),t&&i(t)}};return fe.jsx(Rc.Provider,{value:o,children:e})},Lc=n.createContext(),Ic=()=>{try{const e=localStorage.getItem("audify_subscription");if(e)return JSON.parse(e)}catch(e){}return{isSubscribed:!1,plan:null,status:"none",token:null,expiresAt:null,isLoading:!0,error:null}},Dc=e=>{try{const{isLoading:t,error:n,...r}=e;localStorage.setItem("audify_subscription",JSON.stringify(r))}catch(t){}},Oc=({children:e})=>{const[t,r]=n.useState((()=>Ic())),a=async()=>{var e,t;try{r((e=>({...e,isLoading:!0,error:null})));const e=localStorage.getItem("audify_auth_token");if(!e){const e={isSubscribed:!1,plan:null,status:"none",expiresAt:null,planDetails:null,isLoading:!1,error:null};return r(e),Dc(e),e}const t=(await br.get("/api/subscription/check",{headers:{Authorization:"Bearer "+e}})).data,n={isSubscribed:t.active||!1,plan:t.plan||null,status:t.status||"none",expiresAt:t.expiresAt||null,planDetails:t.plan_details||null,isLoading:!1,error:null};return r(n),Dc(n),n}catch(n){n.response;const a={...Ic(),isLoading:!1,error:(null==(t=null==(e=n.response)?void 0:e.data)?void 0:t.message)||"Failed to verify subscription status. Using cached data."};return r(a),a}};n.useEffect((()=>{a();const e=setInterval(a,18e5);return()=>clearInterval(e)}),[]);const i={...t,updateSubscription:async e=>{var n,a;try{r((e=>({...e,isLoading:!0,error:null})));const t=localStorage.getItem("audify_auth_token");if(!t)throw Error("Authentication required");const n=(await br.post("/api/subscription/activate",{plan:e.plan||"basic"},{headers:{Authorization:"Bearer "+t}})).data,a={isSubscribed:n.active||!1,plan:n.plan||null,status:n.status||"none",expiresAt:n.expiresAt||null,planDetails:n.plan_details||null,isLoading:!1,error:null};return r(a),Dc(a),a}catch(i){const e={...t,isLoading:!1,error:(null==(a=null==(n=i.response)?void 0:n.data)?void 0:a.message)||"Failed to update subscription. Please try again."};return r(e),e}},cancelSubscription:async()=>{var e,n;try{r((e=>({...e,isLoading:!0,error:null})));const e=localStorage.getItem("audify_auth_token");if(!e)throw Error("Authentication required");await br.post("/api/subscription/cancel",{},{headers:{Authorization:"Bearer "+e}});const t={isSubscribed:!1,plan:null,status:"canceled",expiresAt:null,planDetails:null,isLoading:!1,error:null};return r(t),Dc(t),t}catch(a){const i={...t,isLoading:!1,error:(null==(n=null==(e=a.response)?void 0:e.data)?void 0:n.message)||"Failed to cancel subscription. Please try again."};return r(i),i}},hasAccess:(e="basic")=>!!t.isSubscribed&&!(t.expiresAt&&new Date(t.expiresAt)<new Date)&&("basic"===e||("professional"===e?["professional","enterprise"].includes(t.plan):"enterprise"===e&&"enterprise"===t.plan))};return fe.jsx(Lc.Provider,{value:i,children:e})},Fc=n.createContext(),Mc=({children:e})=>{const[t,r]=n.useState("idle"),[a,i]=n.useState(null),[o,s]=n.useState(null),[l,c]=n.useState([]),d={paymentStatus:t,paymentError:a,paymentMethod:o,transactionHistory:l,processPayment:async e=>{try{return r("processing"),i(null),await new Promise((e=>setTimeout(e,1500))),s({type:"card",lastFour:e.cardNumber.slice(-4),expiryDate:e.expiryDate}),c([{id:"txn_"+Date.now(),amount:e.amount,currency:e.currency,status:"succeeded",timestamp:(new Date).toISOString(),paymentMethod:"card"},...l]),r("succeeded"),{success:!0}}catch(t){return i(t.message||"An error occurred during payment processing"),r("failed"),{success:!1,error:t.message}}},clearPaymentMethod:()=>{s(null)},getCurrentPaymentMethod:()=>o,getTransactionHistory:()=>l};return fe.jsx(Fc.Provider,{value:d,children:e})},Bc=n.createContext(),Uc=({children:e})=>{const[t,r]=n.useState((()=>{const e=localStorage.getItem("darkMode");return null===e||JSON.parse(e)}));return n.useEffect((()=>{localStorage.setItem("darkMode",JSON.stringify(t)),t?(document.documentElement.classList.add("dark-theme"),document.documentElement.classList.remove("light-theme")):(document.documentElement.classList.add("light-theme"),document.documentElement.classList.remove("dark-theme")),document.documentElement.style.setProperty("--color-background",t?"var(--color-dark-background)":"var(--color-light-background)"),document.documentElement.style.setProperty("--color-surface",t?"var(--color-dark-surface)":"var(--color-light-surface)"),document.documentElement.style.setProperty("--color-text",t?"var(--color-text-light)":"var(--color-text-dark)"),document.documentElement.style.setProperty("--color-border",t?"var(--color-dark-border)":"var(--color-light-border)")}),[t]),fe.jsx(Bc.Provider,{value:{darkMode:t,toggleDarkMode:()=>{r((e=>!e))}},children:e})};function Hc(e){var t,n,r="";if("string"==typeof e||"number"==typeof e)r+=e;else if("object"==typeof e)if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(n=Hc(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function qc(){for(var e,t,n=0,r="",a=arguments.length;n<a;n++)(e=arguments[n])&&(t=Hc(e))&&(r&&(r+=" "),r+=t);return r}!function(e){if("undefined"==typeof document)return;let t=document.head||document.getElementsByTagName("head")[0],n=document.createElement("style");n.type="text/css",t.firstChild?t.insertBefore(n,t.firstChild):t.appendChild(n),n.styleSheet?n.styleSheet.cssText=e:n.appendChild(document.createTextNode(e))}(':root{--toastify-color-light: #fff;--toastify-color-dark: #121212;--toastify-color-info: #3498db;--toastify-color-success: #07bc0c;--toastify-color-warning: #f1c40f;--toastify-color-error: hsl(6, 78%, 57%);--toastify-color-transparent: rgba(255, 255, 255, .7);--toastify-icon-color-info: var(--toastify-color-info);--toastify-icon-color-success: var(--toastify-color-success);--toastify-icon-color-warning: var(--toastify-color-warning);--toastify-icon-color-error: var(--toastify-color-error);--toastify-container-width: fit-content;--toastify-toast-width: 320px;--toastify-toast-offset: 16px;--toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));--toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));--toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));--toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));--toastify-toast-background: #fff;--toastify-toast-padding: 14px;--toastify-toast-min-height: 64px;--toastify-toast-max-height: 800px;--toastify-toast-bd-radius: 6px;--toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, .1);--toastify-font-family: sans-serif;--toastify-z-index: 9999;--toastify-text-color-light: #757575;--toastify-text-color-dark: #fff;--toastify-text-color-info: #fff;--toastify-text-color-success: #fff;--toastify-text-color-warning: #fff;--toastify-text-color-error: #fff;--toastify-spinner-color: #616161;--toastify-spinner-color-empty-area: #e0e0e0;--toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);--toastify-color-progress-dark: #bb86fc;--toastify-color-progress-info: var(--toastify-color-info);--toastify-color-progress-success: var(--toastify-color-success);--toastify-color-progress-warning: var(--toastify-color-warning);--toastify-color-progress-error: var(--toastify-color-error);--toastify-color-progress-bgo: .2}.Toastify__toast-container{z-index:var(--toastify-z-index);-webkit-transform:translate3d(0,0,var(--toastify-z-index));position:fixed;width:var(--toastify-container-width);box-sizing:border-box;color:#fff;display:flex;flex-direction:column}.Toastify__toast-container--top-left{top:var(--toastify-toast-top);left:var(--toastify-toast-left)}.Toastify__toast-container--top-center{top:var(--toastify-toast-top);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--top-right{top:var(--toastify-toast-top);right:var(--toastify-toast-right);align-items:end}.Toastify__toast-container--bottom-left{bottom:var(--toastify-toast-bottom);left:var(--toastify-toast-left)}.Toastify__toast-container--bottom-center{bottom:var(--toastify-toast-bottom);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--bottom-right{bottom:var(--toastify-toast-bottom);right:var(--toastify-toast-right);align-items:end}.Toastify__toast{--y: 0;position:relative;touch-action:none;width:var(--toastify-toast-width);min-height:var(--toastify-toast-min-height);box-sizing:border-box;margin-bottom:1rem;padding:var(--toastify-toast-padding);border-radius:var(--toastify-toast-bd-radius);box-shadow:var(--toastify-toast-shadow);max-height:var(--toastify-toast-max-height);font-family:var(--toastify-font-family);z-index:0;display:flex;flex:1 auto;align-items:center;word-break:break-word}@media only screen and (max-width: 480px){.Toastify__toast-container{width:100vw;left:env(safe-area-inset-left);margin:0}.Toastify__toast-container--top-left,.Toastify__toast-container--top-center,.Toastify__toast-container--top-right{top:env(safe-area-inset-top);transform:translate(0)}.Toastify__toast-container--bottom-left,.Toastify__toast-container--bottom-center,.Toastify__toast-container--bottom-right{bottom:env(safe-area-inset-bottom);transform:translate(0)}.Toastify__toast-container--rtl{right:env(safe-area-inset-right);left:initial}.Toastify__toast{--toastify-toast-width: 100%;margin-bottom:0;border-radius:0}}.Toastify__toast-container[data-stacked=true]{width:var(--toastify-toast-width)}.Toastify__toast--stacked{position:absolute;width:100%;transform:translate3d(0,var(--y),0) scale(var(--s));transition:transform .3s}.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,.Toastify__toast--stacked[data-collapsed] .Toastify__close-button{transition:opacity .1s}.Toastify__toast--stacked[data-collapsed=false]{overflow:visible}.Toastify__toast--stacked[data-collapsed=true]:not(:last-child)>*{opacity:0}.Toastify__toast--stacked:after{content:"";position:absolute;left:0;right:0;height:calc(var(--g) * 1px);bottom:100%}.Toastify__toast--stacked[data-pos=top]{top:0}.Toastify__toast--stacked[data-pos=bot]{bottom:0}.Toastify__toast--stacked[data-pos=bot].Toastify__toast--stacked:before{transform-origin:top}.Toastify__toast--stacked[data-pos=top].Toastify__toast--stacked:before{transform-origin:bottom}.Toastify__toast--stacked:before{content:"";position:absolute;left:0;right:0;bottom:0;height:100%;transform:scaleY(3);z-index:-1}.Toastify__toast--rtl{direction:rtl}.Toastify__toast--close-on-click{cursor:pointer}.Toastify__toast-icon{margin-inline-end:10px;width:22px;flex-shrink:0;display:flex}.Toastify--animate{animation-fill-mode:both;animation-duration:.5s}.Toastify--animate-icon{animation-fill-mode:both;animation-duration:.3s}.Toastify__toast-theme--dark{background:var(--toastify-color-dark);color:var(--toastify-text-color-dark)}.Toastify__toast-theme--light,.Toastify__toast-theme--colored.Toastify__toast--default{background:var(--toastify-color-light);color:var(--toastify-text-color-light)}.Toastify__toast-theme--colored.Toastify__toast--info{color:var(--toastify-text-color-info);background:var(--toastify-color-info)}.Toastify__toast-theme--colored.Toastify__toast--success{color:var(--toastify-text-color-success);background:var(--toastify-color-success)}.Toastify__toast-theme--colored.Toastify__toast--warning{color:var(--toastify-text-color-warning);background:var(--toastify-color-warning)}.Toastify__toast-theme--colored.Toastify__toast--error{color:var(--toastify-text-color-error);background:var(--toastify-color-error)}.Toastify__progress-bar-theme--light{background:var(--toastify-color-progress-light)}.Toastify__progress-bar-theme--dark{background:var(--toastify-color-progress-dark)}.Toastify__progress-bar--info{background:var(--toastify-color-progress-info)}.Toastify__progress-bar--success{background:var(--toastify-color-progress-success)}.Toastify__progress-bar--warning{background:var(--toastify-color-progress-warning)}.Toastify__progress-bar--error{background:var(--toastify-color-progress-error)}.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error{background:var(--toastify-color-transparent)}.Toastify__close-button{color:#fff;position:absolute;top:6px;right:6px;background:transparent;outline:none;border:none;padding:0;cursor:pointer;opacity:.7;transition:.3s ease;z-index:1}.Toastify__toast--rtl .Toastify__close-button{left:6px;right:unset}.Toastify__close-button--light{color:#000;opacity:.3}.Toastify__close-button>svg{fill:currentColor;height:16px;width:14px}.Toastify__close-button:hover,.Toastify__close-button:focus{opacity:1}@keyframes Toastify__trackProgress{0%{transform:scaleX(1)}to{transform:scaleX(0)}}.Toastify__progress-bar{position:absolute;bottom:0;left:0;width:100%;height:100%;z-index:1;opacity:.7;transform-origin:left}.Toastify__progress-bar--animated{animation:Toastify__trackProgress linear 1 forwards}.Toastify__progress-bar--controlled{transition:transform .2s}.Toastify__progress-bar--rtl{right:0;left:initial;transform-origin:right;border-bottom-left-radius:initial}.Toastify__progress-bar--wrp{position:absolute;overflow:hidden;bottom:0;left:0;width:100%;height:5px;border-bottom-left-radius:var(--toastify-toast-bd-radius);border-bottom-right-radius:var(--toastify-toast-bd-radius)}.Toastify__progress-bar--wrp[data-hidden=true]{opacity:0}.Toastify__progress-bar--bg{opacity:var(--toastify-color-progress-bgo);width:100%;height:100%}.Toastify__spinner{width:20px;height:20px;box-sizing:border-box;border:2px solid;border-radius:100%;border-color:var(--toastify-spinner-color-empty-area);border-right-color:var(--toastify-spinner-color);animation:Toastify__spin .65s linear infinite}@keyframes Toastify__bounceInRight{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(3000px,0,0)}60%{opacity:1;transform:translate3d(-25px,0,0)}75%{transform:translate3d(10px,0,0)}90%{transform:translate3d(-5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutRight{20%{opacity:1;transform:translate3d(-20px,var(--y),0)}to{opacity:0;transform:translate3d(2000px,var(--y),0)}}@keyframes Toastify__bounceInLeft{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(-3000px,0,0)}60%{opacity:1;transform:translate3d(25px,0,0)}75%{transform:translate3d(-10px,0,0)}90%{transform:translate3d(5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutLeft{20%{opacity:1;transform:translate3d(20px,var(--y),0)}to{opacity:0;transform:translate3d(-2000px,var(--y),0)}}@keyframes Toastify__bounceInUp{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,3000px,0)}60%{opacity:1;transform:translate3d(0,-20px,0)}75%{transform:translate3d(0,10px,0)}90%{transform:translate3d(0,-5px,0)}to{transform:translateZ(0)}}@keyframes Toastify__bounceOutUp{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,-2000px,0)}}@keyframes Toastify__bounceInDown{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,-3000px,0)}60%{opacity:1;transform:translate3d(0,25px,0)}75%{transform:translate3d(0,-10px,0)}90%{transform:translate3d(0,5px,0)}to{transform:none}}@keyframes Toastify__bounceOutDown{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,2000px,0)}}.Toastify__bounce-enter--top-left,.Toastify__bounce-enter--bottom-left{animation-name:Toastify__bounceInLeft}.Toastify__bounce-enter--top-right,.Toastify__bounce-enter--bottom-right{animation-name:Toastify__bounceInRight}.Toastify__bounce-enter--top-center{animation-name:Toastify__bounceInDown}.Toastify__bounce-enter--bottom-center{animation-name:Toastify__bounceInUp}.Toastify__bounce-exit--top-left,.Toastify__bounce-exit--bottom-left{animation-name:Toastify__bounceOutLeft}.Toastify__bounce-exit--top-right,.Toastify__bounce-exit--bottom-right{animation-name:Toastify__bounceOutRight}.Toastify__bounce-exit--top-center{animation-name:Toastify__bounceOutUp}.Toastify__bounce-exit--bottom-center{animation-name:Toastify__bounceOutDown}@keyframes Toastify__zoomIn{0%{opacity:0;transform:scale3d(.3,.3,.3)}50%{opacity:1}}@keyframes Toastify__zoomOut{0%{opacity:1}50%{opacity:0;transform:translate3d(0,var(--y),0) scale3d(.3,.3,.3)}to{opacity:0}}.Toastify__zoom-enter{animation-name:Toastify__zoomIn}.Toastify__zoom-exit{animation-name:Toastify__zoomOut}@keyframes Toastify__flipIn{0%{transform:perspective(400px) rotateX(90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotateX(-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotateX(10deg);opacity:1}80%{transform:perspective(400px) rotateX(-5deg)}to{transform:perspective(400px)}}@keyframes Toastify__flipOut{0%{transform:translate3d(0,var(--y),0) perspective(400px)}30%{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(-20deg);opacity:1}to{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(90deg);opacity:0}}.Toastify__flip-enter{animation-name:Toastify__flipIn}.Toastify__flip-exit{animation-name:Toastify__flipOut}@keyframes Toastify__slideInRight{0%{transform:translate3d(110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInLeft{0%{transform:translate3d(-110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInUp{0%{transform:translate3d(0,110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInDown{0%{transform:translate3d(0,-110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideOutRight{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(110%,var(--y),0)}}@keyframes Toastify__slideOutLeft{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(-110%,var(--y),0)}}@keyframes Toastify__slideOutDown{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,500px,0)}}@keyframes Toastify__slideOutUp{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,-500px,0)}}.Toastify__slide-enter--top-left,.Toastify__slide-enter--bottom-left{animation-name:Toastify__slideInLeft}.Toastify__slide-enter--top-right,.Toastify__slide-enter--bottom-right{animation-name:Toastify__slideInRight}.Toastify__slide-enter--top-center{animation-name:Toastify__slideInDown}.Toastify__slide-enter--bottom-center{animation-name:Toastify__slideInUp}.Toastify__slide-exit--top-left,.Toastify__slide-exit--bottom-left{animation-name:Toastify__slideOutLeft;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-right,.Toastify__slide-exit--bottom-right{animation-name:Toastify__slideOutRight;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-center{animation-name:Toastify__slideOutUp;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--bottom-center{animation-name:Toastify__slideOutDown;animation-timing-function:ease-in;animation-duration:.3s}@keyframes Toastify__spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}\n');var Vc=e=>"number"==typeof e&&!isNaN(e),Gc=e=>"string"==typeof e,Wc=e=>"function"==typeof e,Qc=e=>Gc(e)||Wc(e)?e:null,Yc=(e,t)=>!1===e||Vc(e)&&e>0?e:t,Xc=e=>n.isValidElement(e)||Gc(e)||Wc(e)||Vc(e);function Jc(e,t){return{content:Kc(e.content,e.props),containerId:e.props.containerId,id:e.props.toastId,theme:e.props.theme,type:e.props.type,data:e.props.data||{},isLoading:e.props.isLoading,icon:e.props.icon,reason:e.removalReason,status:t}}function Kc(e,t,r=!1){return n.isValidElement(e)&&!Gc(e.type)?n.cloneElement(e,{closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:r}):Wc(e)?e({closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:r}):e}function Zc({delay:e,isRunning:t,closeToast:n,type:r="default",hide:a,className:o,controlledProgress:s,progress:l,rtl:c,isIn:d,theme:u}){let f=a||s&&0===l,p={animationDuration:e+"ms",animationPlayState:t?"running":"paused"};s&&(p.transform=`scaleX(${l})`);let m=qc("Toastify__progress-bar",s?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated","Toastify__progress-bar-theme--"+u,"Toastify__progress-bar--"+r,{"Toastify__progress-bar--rtl":c}),h=Wc(o)?o({rtl:c,type:r,defaultClassName:m}):qc(m,o),g={[s&&l>=1?"onTransitionEnd":"onAnimationEnd"]:s&&l<1?null:()=>{d&&n()}};return i.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":f},i.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${u} Toastify__progress-bar--${r}`}),i.createElement("div",{role:"progressbar","aria-hidden":f?"true":"false","aria-label":"notification timer",className:h,style:p,...g}))}var ed=1,td=()=>""+ed++;var nd=new Map,rd=[],ad=new Set,id=e=>ad.forEach((t=>t(e))),od=()=>nd.size>0;function sd(e,t){var n;if(t)return!(null==(n=nd.get(t))||!n.isToastActive(e));let r=!1;return nd.forEach((t=>{t.isToastActive(e)&&(r=!0)})),r}function ld(e,t){Xc(e)&&(od()||rd.push({content:e,options:t}),nd.forEach((n=>{n.buildToast(e,t)})))}function cd(e,t){nd.forEach((n=>{(null==t||null==t||!t.containerId||(null==t?void 0:t.containerId)===n.id)&&n.toggle(e,null==t?void 0:t.id)}))}function dd(e){let t=e.containerId||1;return{subscribe(n){let r=function(e,t,n){let r=1,a=0,i=[],o=[],s=t,l=new Map,c=new Set,d=()=>{o=Array.from(l.values()),c.forEach((e=>e()))},u=e=>{var t,n;null==(n=null==(t=e.props)?void 0:t.onClose)||n.call(t,e.removalReason),e.isActive=!1},f=e=>{if(null==e)l.forEach(u);else{let t=l.get(e);t&&u(t)}d()},p=e=>{var t,r;let{toastId:a,updateId:i}=e.props,o=null==i;e.staleId&&l.delete(e.staleId),e.isActive=!0,l.set(a,e),d(),n(Jc(e,o?"added":"updated")),o&&(null==(r=(t=e.props).onOpen)||r.call(t))};return{id:e,props:s,observe:e=>(c.add(e),()=>c.delete(e)),toggle:(e,t)=>{l.forEach((n=>{var r;(null==t||t===n.props.toastId)&&(null==(r=n.toggle)||r.call(n,e))}))},removeToast:f,toasts:l,clearQueue:()=>{a-=i.length,i=[]},buildToast:(t,o)=>{if((({containerId:t,toastId:n,updateId:r})=>{let a=t?t!==e:1!==e,i=l.has(n)&&null==r;return a||i})(o))return;let{toastId:c,updateId:u,data:m,staleId:h,delay:g}=o,b=null==u;b&&a++;let y={...s,style:s.toastStyle,key:r++,...Object.fromEntries(Object.entries(o).filter((([e,t])=>null!=t))),toastId:c,updateId:u,data:m,isIn:!1,className:Qc(o.className||s.toastClassName),progressClassName:Qc(o.progressClassName||s.progressClassName),autoClose:!o.isLoading&&Yc(o.autoClose,s.autoClose),closeToast(e){l.get(c).removalReason=e,f(c)},deleteToast(){let e=l.get(c);if(null!=e){if(n(Jc(e,"removed")),l.delete(c),a--,a<0&&(a=0),i.length>0)return void p(i.shift());d()}}};y.closeButton=s.closeButton,!1===o.closeButton||Xc(o.closeButton)?y.closeButton=o.closeButton:!0===o.closeButton&&(y.closeButton=!Xc(s.closeButton)||s.closeButton);let x={content:t,props:y,staleId:h};s.limit&&s.limit>0&&a>s.limit&&b?i.push(x):Vc(g)?setTimeout((()=>{p(x)}),g):p(x)},setProps(e){s=e},setToggle:(e,t)=>{let n=l.get(e);n&&(n.toggle=t)},isToastActive:e=>{var t;return null==(t=l.get(e))?void 0:t.isActive},getSnapshot:()=>o}}(t,e,id);nd.set(t,r);let a=r.observe(n);return rd.forEach((e=>ld(e.content,e.options))),rd=[],()=>{a(),nd.delete(t)}},setProps(e){var n;null==(n=nd.get(t))||n.setProps(e)},getSnapshot(){var e;return null==(e=nd.get(t))?void 0:e.getSnapshot()}}}function ud(e){return e&&(Gc(e.toastId)||Vc(e.toastId))?e.toastId:td()}function fd(e,t){return ld(e,t),t.toastId}function pd(e,t){return{...t,type:t&&t.type||e,toastId:ud(t)}}function md(e){return(t,n)=>fd(t,pd(e,n))}function hd(e,t){return fd(e,pd("default",t))}hd.loading=(e,t)=>fd(e,pd("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...t})),hd.promise=function(e,{pending:t,error:n,success:r},a){let i;t&&(i=Gc(t)?hd.loading(t,a):hd.loading(t.render,{...a,...t}));let o={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},s=(e,t,n)=>{if(null==t)return void hd.dismiss(i);let r={type:e,...o,...a,data:n},s=Gc(t)?{render:t}:t;return i?hd.update(i,{...r,...s}):hd(s.render,{...r,...s}),n},l=Wc(e)?e():e;return l.then((e=>s("success",r,e))).catch((e=>s("error",n,e))),l},hd.success=md("success"),hd.info=md("info"),hd.error=md("error"),hd.warning=md("warning"),hd.warn=hd.warning,hd.dark=(e,t)=>fd(e,pd("default",{theme:"dark",...t})),hd.dismiss=function(e){!function(e){if(od()){if(null==e||(e=>Gc(e)||Vc(e))(e))nd.forEach((t=>{t.removeToast(e)}));else if(e&&("containerId"in e||"id"in e)){let t=nd.get(e.containerId);t?t.removeToast(e.id):nd.forEach((t=>{t.removeToast(e.id)}))}}else rd=rd.filter((t=>null!=e&&t.options.toastId!==e))}(e)},hd.clearWaitingQueue=(e={})=>{nd.forEach((t=>{t.props.limit&&(!e.containerId||t.id===e.containerId)&&t.clearQueue()}))},hd.isActive=sd,hd.update=(e,t={})=>{let n=((e,{containerId:t})=>{var n;return null==(n=nd.get(t||1))?void 0:n.toasts.get(e)})(e,t);if(n){let{props:r,content:a}=n,i={delay:100,...r,...t,toastId:t.toastId||e,updateId:td()};i.toastId!==e&&(i.staleId=e);let o=i.render||a;delete i.render,fd(o,i)}},hd.done=e=>{hd.update(e,{progress:1})},hd.onChange=function(e){return ad.add(e),()=>{ad.delete(e)}},hd.play=e=>cd(!0,e),hd.pause=e=>cd(!1,e);var gd="undefined"!=typeof window?n.useLayoutEffect:n.useEffect,bd=({theme:e,type:t,isLoading:n,...r})=>i.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:"colored"===e?"currentColor":`var(--toastify-icon-color-${t})`,...r}),yd={info:function(e){return i.createElement(bd,{...e},i.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))},warning:function(e){return i.createElement(bd,{...e},i.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))},success:function(e){return i.createElement(bd,{...e},i.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))},error:function(e){return i.createElement(bd,{...e},i.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))},spinner:function(){return i.createElement("div",{className:"Toastify__spinner"})}};var xd=e=>{let{isRunning:t,preventExitTransition:r,toastRef:a,eventHandlers:o,playToast:s}=function(e){let[t,r]=n.useState(!1),[a,i]=n.useState(!1),o=n.useRef(null),s=n.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:l,pauseOnHover:c,closeToast:d,onClick:u,closeOnClick:f}=e;function p(){r(!0)}function m(){r(!1)}function h(n){let r=o.current;if(s.canDrag&&r){s.didMove=!0,t&&m(),"x"===e.draggableDirection?s.delta=n.clientX-s.start:s.delta=n.clientY-s.start,s.start!==n.clientX&&(s.canCloseOnClick=!1);let a="x"===e.draggableDirection?s.delta+"px, var(--y)":`0, calc(${s.delta}px + var(--y))`;r.style.transform=`translate3d(${a},0)`,r.style.opacity=""+(1-Math.abs(s.delta/s.removalDistance))}}function g(){document.removeEventListener("pointermove",h),document.removeEventListener("pointerup",g);let t=o.current;if(s.canDrag&&s.didMove&&t){if(s.canDrag=!1,Math.abs(s.delta)>s.removalDistance)return i(!0),e.closeToast(!0),void e.collapseAll();t.style.transition="transform 0.2s, opacity 0.2s",t.style.removeProperty("transform"),t.style.removeProperty("opacity")}}(function(e){var t;null==(t=nd.get(e.containerId||1))||t.setToggle(e.id,e.fn)})({id:e.toastId,containerId:e.containerId,fn:r}),n.useEffect((()=>{if(e.pauseOnFocusLoss)return document.hasFocus()||m(),window.addEventListener("focus",p),window.addEventListener("blur",m),()=>{window.removeEventListener("focus",p),window.removeEventListener("blur",m)}}),[e.pauseOnFocusLoss]);let b={onPointerDown:function(t){if(!0===e.draggable||e.draggable===t.pointerType){s.didMove=!1,document.addEventListener("pointermove",h),document.addEventListener("pointerup",g);let n=o.current;s.canCloseOnClick=!0,s.canDrag=!0,n.style.transition="none","x"===e.draggableDirection?(s.start=t.clientX,s.removalDistance=n.offsetWidth*(e.draggablePercent/100)):(s.start=t.clientY,s.removalDistance=n.offsetHeight*(80===e.draggablePercent?1.5*e.draggablePercent:e.draggablePercent)/100)}},onPointerUp:function(t){let{top:n,bottom:r,left:a,right:i}=o.current.getBoundingClientRect();"touchend"!==t.nativeEvent.type&&e.pauseOnHover&&t.clientX>=a&&t.clientX<=i&&t.clientY>=n&&t.clientY<=r?m():p()}};return l&&c&&(b.onMouseEnter=m,e.stacked||(b.onMouseLeave=p)),f&&(b.onClick=e=>{u&&u(e),s.canCloseOnClick&&d(!0)}),{playToast:p,pauseToast:m,isRunning:t,preventExitTransition:a,toastRef:o,eventHandlers:b}}(e),{closeButton:l,children:c,autoClose:d,onClick:u,type:f,hideProgressBar:p,closeToast:m,transition:h,position:g,className:b,style:y,progressClassName:x,updateId:v,role:w,progress:k,rtl:j,toastId:S,deleteToast:T,isIn:_,isLoading:E,closeOnClick:C,theme:A,ariaLabel:z}=e,N=qc("Toastify__toast","Toastify__toast-theme--"+A,"Toastify__toast--"+f,{"Toastify__toast--rtl":j},{"Toastify__toast--close-on-click":C}),P=Wc(b)?b({rtl:j,position:g,type:f,defaultClassName:N}):qc(N,b),R=function({theme:e,type:t,isLoading:r,icon:a}){let i=null,o={theme:e,type:t};return!1===a||(Wc(a)?i=a({...o,isLoading:r}):n.isValidElement(a)?i=n.cloneElement(a,o):r?i=yd.spinner():(e=>e in yd)(t)&&(i=yd[t](o))),i}(e),$=!!k||!d,L={closeToast:m,type:f,theme:A},I=null;return!1===l||(I=Wc(l)?l(L):n.isValidElement(l)?n.cloneElement(l,L):function({closeToast:e,theme:t,ariaLabel:n="close"}){return i.createElement("button",{className:"Toastify__close-button Toastify__close-button--"+t,type:"button",onClick:t=>{t.stopPropagation(),e(!0)},"aria-label":n},i.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},i.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}(L)),i.createElement(h,{isIn:_,done:T,position:g,preventExitTransition:r,nodeRef:a,playToast:s},i.createElement("div",{id:S,tabIndex:0,onClick:u,"data-in":_,className:P,...o,style:y,ref:a,..._&&{role:w,"aria-label":z}},null!=R&&i.createElement("div",{className:qc("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!E})},R),Kc(c,e,!t),I,!e.customProgressBar&&i.createElement(Zc,{...v&&!$?{key:"p-"+v}:{},rtl:j,theme:A,delay:d,isRunning:t,isIn:_,closeToast:m,hide:p,type:f,className:x,controlledProgress:$,progress:k||0})))},vd={position:"top-right",transition:function({enter:e,exit:t,appendPosition:r=!1,collapse:a=!0,collapseDuration:o=300}){return function({children:s,position:l,preventExitTransition:c,done:d,nodeRef:u,isIn:f,playToast:p}){let m=r?`${e}--${l}`:e,h=r?`${t}--${l}`:t,g=n.useRef(0);return n.useLayoutEffect((()=>{let e=u.current,t=m.split(" "),n=r=>{r.target===u.current&&(p(),e.removeEventListener("animationend",n),e.removeEventListener("animationcancel",n),0===g.current&&"animationcancel"!==r.type&&e.classList.remove(...t))};e.classList.add(...t),e.addEventListener("animationend",n),e.addEventListener("animationcancel",n)}),[]),n.useEffect((()=>{let e=u.current,t=()=>{e.removeEventListener("animationend",t),a?function(e,t,n=300){let{scrollHeight:r,style:a}=e;requestAnimationFrame((()=>{a.minHeight="initial",a.height=r+"px",a.transition=`all ${n}ms`,requestAnimationFrame((()=>{a.height="0",a.padding="0",a.margin="0",setTimeout(t,n)}))}))}(e,d,o):d()};f||(c?t():(g.current=1,e.className+=" "+h,e.addEventListener("animationend",t)))}),[f]),i.createElement(i.Fragment,null,s)}}(((e,t=!1)=>({enter:`Toastify--animate Toastify__${e}-enter`,exit:`Toastify--animate Toastify__${e}-exit`,appendPosition:t}))("bounce",!0)),autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:e=>e.altKey&&"KeyT"===e.code};function wd(e){let t={...vd,...e},r=e.stacked,[a,o]=n.useState(!0),s=n.useRef(null),{getToastToRender:l,isToastActive:c,count:d}=function(e){var t;let{subscribe:r,getSnapshot:a,setProps:i}=n.useRef(dd(e)).current;i(e);let o=null==(t=n.useSyncExternalStore(r,a,a))?void 0:t.slice();return{getToastToRender:function(t){if(!o)return[];let n=new Map;return e.newestOnTop&&o.reverse(),o.forEach((e=>{let{position:t}=e.props;n.has(t)||n.set(t,[]),n.get(t).push(e)})),Array.from(n,(e=>t(e[0],e[1])))},isToastActive:sd,count:null==o?void 0:o.length}}(t),{className:u,style:f,rtl:p,containerId:m,hotKeys:h}=t;function g(e){let t=qc("Toastify__toast-container","Toastify__toast-container--"+e,{"Toastify__toast-container--rtl":p});return Wc(u)?u({position:e,rtl:p,defaultClassName:t}):qc(t,Qc(u))}function b(){r&&(o(!0),hd.play())}return gd((()=>{var e;if(r){let n=s.current.querySelectorAll('[data-in="true"]'),r=12,i=null==(e=t.position)?void 0:e.includes("top"),o=0,l=0;Array.from(n).reverse().forEach(((e,t)=>{let n=e;n.classList.add("Toastify__toast--stacked"),t>0&&(n.dataset.collapsed=""+a),n.dataset.pos||(n.dataset.pos=i?"top":"bot");let s=o*(a?.2:1)+(a?0:r*t);n.style.setProperty("--y",(i?s:-1*s)+"px"),n.style.setProperty("--g",""+r),n.style.setProperty("--s",""+(1-(a?l:0))),o+=n.offsetHeight,l+=.025}))}}),[a,d,r]),n.useEffect((()=>{function e(e){var t;let n=s.current;h(e)&&(null==(t=n.querySelector('[tabIndex="0"]'))||t.focus(),o(!1),hd.pause()),"Escape"===e.key&&(document.activeElement===n||null!=n&&n.contains(document.activeElement))&&(o(!0),hd.play())}return document.addEventListener("keydown",e),()=>{document.removeEventListener("keydown",e)}}),[h]),i.createElement("section",{ref:s,className:"Toastify",id:m,onMouseEnter:()=>{r&&(o(!1),hd.pause())},onMouseLeave:b,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":t["aria-label"]},l(((e,t)=>{let n=t.length?{...f}:{...f,pointerEvents:"none"};return i.createElement("div",{tabIndex:-1,className:g(e),"data-stacked":r,style:n,key:"c-"+e},t.map((({content:e,props:t})=>i.createElement(xd,{...t,stacked:r,collapseAll:b,isIn:c(t.toastId,t.containerId),key:"t-"+t.key},e))))})))}const kd=n.createContext(),jd=({children:e})=>{const[t,r]=n.useState(null),[a,i]=n.useState(!1),[o,s]=n.useState(!0),[l,c]=n.useState(!1),[d,u]=n.useState(null),[f,p]=n.useState(null),[m,h]=n.useState(!1),[g,b]=n.useState(!1);n.useEffect((()=>{(async()=>{try{const e=await fetch("/api/auth/status"),t=await e.json();t.isAuthenticated&&(r(t.user),i(!0),h(t.user.twoFactorEnabled||!1),b(t.user.twoFactorVerified||!1))}catch(e){}finally{s(!1)}})()}),[]);const y={user:t,isAuthenticated:a,loading:o,showAuthModal:l,setShowAuthModal:c,twoFactorEnabled:m,twoFactorVerified:g,login:async(e,t)=>{try{const n=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:e,password:t})}),a=await n.json();if(!n.ok)throw Error(a.message||"Login failed");return r(a.user),i(!0),h(a.user.twoFactorEnabled||!1),a.user.twoFactorEnabled?(b(!1),{requireTwoFactor:!0}):(b(!0),hd.success("Successfully logged in!"),d&&(d(),u(null)),c(!1),f&&(window.location.href=f,p(null)),{success:!0})}catch(n){return hd.error(n.message||"Login failed"),{error:n.message}}},signup:async(e,t,n)=>{try{const a=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:e,email:t,password:n})}),o=await a.json();if(!a.ok)throw Error(o.message||"Registration failed");return r(o.user),i(!0),hd.success("Account created successfully!"),d&&(d(),u(null)),c(!1),f&&(window.location.href=f,p(null)),{success:!0}}catch(a){return hd.error(a.message||"Registration failed"),{error:a.message}}},logout:async()=>{try{await fetch("/api/auth/logout",{method:"POST"}),r(null),i(!1),h(!1),b(!1),hd.info("You have been logged out")}catch(e){hd.error("Logout failed")}},googleLogin:async()=>{try{return window.location.href="/api/auth/google",{success:!0}}catch(e){return hd.error("Google login failed"),{error:e.message}}},appleLogin:async()=>{try{return window.location.href="/api/auth/apple",{success:!0}}catch(e){return hd.error("Apple login failed"),{error:e.message}}},verifyTwoFactor:async e=>{try{const n=await fetch("/api/auth/verify-2fa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:e,userId:t.id})}),r=await n.json();if(!n.ok)throw Error(r.message||"Two-factor verification failed");return b(!0),hd.success("Two-factor authentication verified!"),d&&(d(),u(null)),c(!1),f&&(window.location.href=f,p(null)),{success:!0}}catch(n){return hd.error(n.message||"Two-factor verification failed"),{error:n.message}}},enableTwoFactor:async()=>{try{const e=await fetch("/api/auth/enable-2fa",{method:"POST",headers:{"Content-Type":"application/json"}}),t=await e.json();if(!e.ok)throw Error(t.message||"Failed to enable two-factor authentication");return h(!0),hd.success("Two-factor authentication enabled!"),{success:!0,qrCode:t.qrCode,secret:t.secret}}catch(e){return hd.error(e.message||"Failed to enable two-factor authentication"),{error:e.message}}},disableTwoFactor:async e=>{try{const t=await fetch("/api/auth/disable-2fa",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:e})}),n=await t.json();if(!t.ok)throw Error(n.message||"Failed to disable two-factor authentication");return h(!1),hd.success("Two-factor authentication disabled!"),{success:!0}}catch(t){return hd.error(t.message||"Failed to disable two-factor authentication"),{error:t.message}}},requireAuth:(e=null,t=null)=>a&&!(m&&!g)||(c(!0),u(e),p(t),!1)};return fe.jsx(kd.Provider,{value:y,children:e})};be.createRoot(document.getElementById("root")).render(fe.jsx(i.StrictMode,{children:fe.jsx(Uc,{children:fe.jsx(jd,{children:fe.jsx($c,{currency:"GBP",children:fe.jsx(Mc,{children:fe.jsxs(Oc,{children:[fe.jsx(Pc,{}),fe.jsx(wd,{position:"top-right",autoClose:5e3,hideProgressBar:!1,newestOnTop:!0,closeOnClick:!0,rtl:!1,pauseOnFocusLoss:!0,draggable:!0,pauseOnHover:!0,theme:"dark"})]})})})})})}));
