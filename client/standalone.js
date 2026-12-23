"use strict";(()=>{var Tx=Object.create;var vc=Object.defineProperty;var kx=Object.getOwnPropertyDescriptor;var Ax=Object.getOwnPropertyNames;var Mx=Object.getPrototypeOf,Dx=Object.prototype.hasOwnProperty;var ft=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var Rx=(e,a,t,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let u of Ax(a))!Dx.call(e,u)&&u!==t&&vc(e,u,{get:()=>a[u],enumerable:!(l=kx(a,u))||l.enumerable});return e};var B=(e,a,t)=>(t=e!=null?Tx(Mx(e)):{},Rx(a||!e||!e.__esModule?vc(t,"default",{value:e,enumerable:!0}):t,e));var Ac=ft(U=>{"use strict";var Ji=Symbol.for("react.transitional.element"),zx=Symbol.for("react.portal"),Ex=Symbol.for("react.fragment"),Ox=Symbol.for("react.strict_mode"),Nx=Symbol.for("react.profiler"),Bx=Symbol.for("react.consumer"),Ux=Symbol.for("react.context"),qx=Symbol.for("react.forward_ref"),Hx=Symbol.for("react.suspense"),_x=Symbol.for("react.memo"),yc=Symbol.for("react.lazy"),Gx=Symbol.for("react.activity"),Fx=Symbol.for("react.view_transition"),gc=Symbol.iterator;function Px(e){return e===null||typeof e!="object"?null:(e=gc&&e[gc]||e["@@iterator"],typeof e=="function"?e:null)}var Sc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bc=Object.assign,Cc={};function ru(e,a,t){this.props=e,this.context=a,this.refs=Cc,this.updater=t||Sc}ru.prototype.isReactComponent={};ru.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};ru.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ic(){}Ic.prototype=ru.prototype;function Wi(e,a,t){this.props=e,this.context=a,this.refs=Cc,this.updater=t||Sc}var $i=Wi.prototype=new Ic;$i.constructor=Wi;bc($i,ru.prototype);$i.isPureReactComponent=!0;var hc=Array.isArray;function Ki(){}var he={H:null,A:null,T:null,S:null},wc=Object.prototype.hasOwnProperty;function es(e,a,t){var l=t.ref;return{$$typeof:Ji,type:e,key:a,ref:l!==void 0?l:null,props:t}}function Vx(e,a){return es(e.type,a,e.props)}function as(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ji}function Xx(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var xc=/\/+/g;function Zi(e,a){return typeof e=="object"&&e!==null&&e.key!=null?Xx(""+e.key):a.toString(36)}function Yx(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ki,Ki):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function su(e,a,t,l,u){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var n=!1;if(e===null)n=!0;else switch(o){case"bigint":case"string":case"number":n=!0;break;case"object":switch(e.$$typeof){case Ji:case zx:n=!0;break;case yc:return n=e._init,su(n(e._payload),a,t,l,u)}}if(n)return u=u(e),n=l===""?"."+Zi(e,0):l,hc(u)?(t="",n!=null&&(t=n.replace(xc,"$&/")+"/"),su(u,a,t,"",function(d){return d})):u!=null&&(as(u)&&(u=Vx(u,t+(u.key==null||e&&e.key===u.key?"":(""+u.key).replace(xc,"$&/")+"/")+n)),a.push(u)),1;n=0;var f=l===""?".":l+":";if(hc(e))for(var i=0;i<e.length;i++)l=e[i],o=f+Zi(l,i),n+=su(l,a,t,o,u);else if(i=Px(e),typeof i=="function")for(e=i.call(e),i=0;!(l=e.next()).done;)l=l.value,o=f+Zi(l,i++),n+=su(l,a,t,o,u);else if(o==="object"){if(typeof e.then=="function")return su(Yx(e),a,t,l,u);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return n}function Yn(e,a,t){if(e==null)return e;var l=[],u=0;return su(e,l,"","",function(o){return a.call(t,o,u++)}),l}function jx(e){if(e._status===-1){var a=e._result,t=a();t.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,t.status===void 0&&(t.status="fulfilled",t.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,t.status===void 0&&(t.status="rejected",t.reason=l))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Lc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Tc(e){var a=he.T,t={};t.types=a!==null?a.types:null,he.T=t;try{var l=e(),u=he.S;u!==null&&u(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(Ki,Lc)}catch(o){Lc(o)}finally{a!==null&&t.types!==null&&(a.types=t.types),he.T=a}}function kc(e){var a=he.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Tc(kc.bind(null,e))}var Qx={map:Yn,forEach:function(e,a,t){Yn(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return Yn(e,function(){a++}),a},toArray:function(e){return Yn(e,function(a){return a})||[]},only:function(e){if(!as(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};U.Activity=Gx;U.Children=Qx;U.Component=ru;U.Fragment=Ex;U.Profiler=Nx;U.PureComponent=Wi;U.StrictMode=Ox;U.Suspense=Hx;U.ViewTransition=Fx;U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=he;U.__COMPILER_RUNTIME={__proto__:null,c:function(e){return he.H.useMemoCache(e)}};U.addTransitionType=kc;U.cache=function(e){return function(){return e.apply(null,arguments)}};U.cacheSignal=function(){return null};U.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=bc({},e.props),u=e.key;if(a!=null)for(o in a.key!==void 0&&(u=""+a.key),a)!wc.call(a,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&a.ref===void 0||(l[o]=a[o]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var n=Array(o),f=0;f<o;f++)n[f]=arguments[f+2];l.children=n}return es(e.type,u,l)};U.createContext=function(e){return e={$$typeof:Ux,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Bx,_context:e},e};U.createElement=function(e,a,t){var l,u={},o=null;if(a!=null)for(l in a.key!==void 0&&(o=""+a.key),a)wc.call(a,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(u[l]=a[l]);var n=arguments.length-2;if(n===1)u.children=t;else if(1<n){for(var f=Array(n),i=0;i<n;i++)f[i]=arguments[i+2];u.children=f}if(e&&e.defaultProps)for(l in n=e.defaultProps,n)u[l]===void 0&&(u[l]=n[l]);return es(e,o,u)};U.createRef=function(){return{current:null}};U.forwardRef=function(e){return{$$typeof:qx,render:e}};U.isValidElement=as;U.lazy=function(e){return{$$typeof:yc,_payload:{_status:-1,_result:e},_init:jx}};U.memo=function(e,a){return{$$typeof:_x,type:e,compare:a===void 0?null:a}};U.startTransition=Tc;U.unstable_useCacheRefresh=function(){return he.H.useCacheRefresh()};U.use=function(e){return he.H.use(e)};U.useActionState=function(e,a,t){return he.H.useActionState(e,a,t)};U.useCallback=function(e,a){return he.H.useCallback(e,a)};U.useContext=function(e){return he.H.useContext(e)};U.useDebugValue=function(){};U.useDeferredValue=function(e,a){return he.H.useDeferredValue(e,a)};U.useEffect=function(e,a){return he.H.useEffect(e,a)};U.useEffectEvent=function(e){return he.H.useEffectEvent(e)};U.useId=function(){return he.H.useId()};U.useImperativeHandle=function(e,a,t){return he.H.useImperativeHandle(e,a,t)};U.useInsertionEffect=function(e,a){return he.H.useInsertionEffect(e,a)};U.useLayoutEffect=function(e,a){return he.H.useLayoutEffect(e,a)};U.useMemo=function(e,a){return he.H.useMemo(e,a)};U.useOptimistic=function(e,a){return he.H.useOptimistic(e,a)};U.useReducer=function(e,a,t){return he.H.useReducer(e,a,t)};U.useRef=function(e){return he.H.useRef(e)};U.useState=function(e){return he.H.useState(e)};U.useSyncExternalStore=function(e,a,t){return he.H.useSyncExternalStore(e,a,t)};U.useTransition=function(){return he.H.useTransition()};U.version="19.3.1"});var Ge=ft((g1,Mc)=>{"use strict";Mc.exports=Ac()});var Hc=ft(we=>{"use strict";function os(e,a){var t=e.length;e.push(a);e:for(;0<t;){var l=t-1>>>1,u=e[l];if(0<jn(u,a))e[l]=a,e[t]=u,t=l;else break e}}function it(e){return e.length===0?null:e[0]}function Zn(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var l=0,u=e.length,o=u>>>1;l<o;){var n=2*(l+1)-1,f=e[n],i=n+1,d=e[i];if(0>jn(f,t))i<u&&0>jn(d,f)?(e[l]=d,e[i]=t,l=i):(e[l]=f,e[n]=t,l=n);else if(i<u&&0>jn(d,t))e[l]=d,e[i]=t,l=i;else break e}}return a}function jn(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}we.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Dc=performance,we.unstable_now=function(){return Dc.now()}):(ts=Date,Rc=ts.now(),we.unstable_now=function(){return ts.now()-Rc});var Dc,ts,Rc,wt=[],Vt=[],Zx=1,qa=null,na=3,ns=!1,po=!1,mo=!1,fs=!1,Oc=typeof setTimeout=="function"?setTimeout:null,Nc=typeof clearTimeout=="function"?clearTimeout:null,zc=typeof setImmediate<"u"?setImmediate:null;function Qn(e){for(var a=it(Vt);a!==null;){if(a.callback===null)Zn(Vt);else if(a.startTime<=e)Zn(Vt),a.sortIndex=a.expirationTime,os(wt,a);else break;a=it(Vt)}}function is(e){if(mo=!1,Qn(e),!po)if(it(wt)!==null)po=!0,cu||(cu=!0,du());else{var a=it(Vt);a!==null&&ss(is,a.startTime-e)}}var cu=!1,vo=-1,Bc=5,Uc=-1;function qc(){return fs?!0:!(we.unstable_now()-Uc<Bc)}function ls(){if(fs=!1,cu){var e=we.unstable_now();Uc=e;var a=!0;try{e:{po=!1,mo&&(mo=!1,Nc(vo),vo=-1),ns=!0;var t=na;try{a:{for(Qn(e),qa=it(wt);qa!==null&&!(qa.expirationTime>e&&qc());){var l=qa.callback;if(typeof l=="function"){qa.callback=null,na=qa.priorityLevel;var u=l(qa.expirationTime<=e);if(e=we.unstable_now(),typeof u=="function"){qa.callback=u,Qn(e),a=!0;break a}qa===it(wt)&&Zn(wt),Qn(e)}else Zn(wt);qa=it(wt)}if(qa!==null)a=!0;else{var o=it(Vt);o!==null&&ss(is,o.startTime-e),a=!1}}break e}finally{qa=null,na=t,ns=!1}a=void 0}}finally{a?du():cu=!1}}}var du;typeof zc=="function"?du=function(){zc(ls)}:typeof MessageChannel<"u"?(us=new MessageChannel,Ec=us.port2,us.port1.onmessage=ls,du=function(){Ec.postMessage(null)}):du=function(){Oc(ls,0)};var us,Ec;function ss(e,a){vo=Oc(function(){e(we.unstable_now())},a)}we.unstable_IdlePriority=5;we.unstable_ImmediatePriority=1;we.unstable_LowPriority=4;we.unstable_NormalPriority=3;we.unstable_Profiling=null;we.unstable_UserBlockingPriority=2;we.unstable_cancelCallback=function(e){e.callback=null};we.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Bc=0<e?Math.floor(1e3/e):5};we.unstable_getCurrentPriorityLevel=function(){return na};we.unstable_next=function(e){switch(na){case 1:case 2:case 3:var a=3;break;default:a=na}var t=na;na=a;try{return e()}finally{na=t}};we.unstable_requestPaint=function(){fs=!0};we.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=na;na=e;try{return a()}finally{na=t}};we.unstable_scheduleCallback=function(e,a,t){var l=we.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,e){case 1:var u=-1;break;case 2:u=250;break;case 5:u=1073741823;break;case 4:u=1e4;break;default:u=5e3}return u=t+u,e={id:Zx++,callback:a,priorityLevel:e,startTime:t,expirationTime:u,sortIndex:-1},t>l?(e.sortIndex=t,os(Vt,e),it(wt)===null&&e===it(Vt)&&(mo?(Nc(vo),vo=-1):mo=!0,ss(is,t-l))):(e.sortIndex=u,os(wt,e),po||ns||(po=!0,cu||(cu=!0,du()))),e};we.unstable_shouldYield=qc;we.unstable_wrapCallback=function(e){var a=na;return function(){var t=na;na=a;try{return e.apply(this,arguments)}finally{na=t}}}});var Gc=ft((x1,_c)=>{"use strict";_c.exports=Hc()});var Vc=ft(fa=>{"use strict";var Kx=Ge();function Pc(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Xt(){}var sa={d:{f:Xt,r:function(){throw Error(Pc(522))},D:Xt,C:Xt,L:Xt,m:Xt,X:Xt,S:Xt,M:Xt},p:0,findDOMNode:null},Jx=Symbol.for("react.portal"),Wx=Symbol.for("react.recoverable"),Fc=Symbol.for("react.optimistic_key");function $x(e,a,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jx,key:l==null?null:l===Fc?Fc:""+l,children:e,containerInfo:a,implementation:t}}var go=Kx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Kn(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}fa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=sa;fa.browser=function(e){return{$$typeof:Wx,_reason:e}};fa.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(Pc(299));return $x(e,a,null,t)};fa.flushSync=function(e){var a=go.T,t=sa.p;try{if(go.T=null,sa.p=2,e)return e()}finally{go.T=a,sa.p=t,sa.d.f()}};fa.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,sa.d.C(e,a))};fa.prefetchDNS=function(e){typeof e=="string"&&sa.d.D(e)};fa.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,l=Kn(t,a.crossOrigin),u=typeof a.integrity=="string"?a.integrity:void 0,o=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?sa.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:l,integrity:u,fetchPriority:o}):t==="script"&&sa.d.X(e,{crossOrigin:l,integrity:u,fetchPriority:o,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};fa.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=Kn(a.as,a.crossOrigin);sa.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&sa.d.M(e)};fa.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,l=Kn(t,a.crossOrigin);sa.d.L(e,t,{crossOrigin:l,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};fa.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=Kn(a.as,a.crossOrigin);sa.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else sa.d.m(e)};fa.requestFormReset=function(e){sa.d.r(e)};fa.unstable_batchedUpdates=function(e,a){return e(a)};fa.useFormState=function(e,a,t){return go.H.useFormState(e,a,t)};fa.useFormStatus=function(){return go.H.useHostTransitionStatus()};fa.version="19.3.1"});var jc=ft((y1,Yc)=>{"use strict";function Xc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xc)}catch(e){console.error(e)}}Xc(),Yc.exports=Vc()});var Eh=ft(zi=>{"use strict";var Ve=Gc(),zm=Ge(),e0=jc();function I(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Em(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ln(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function Om(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Nm(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Qc(e){if(ln(e)!==e)throw Error(I(188))}function a0(e){var a=e.alternate;if(!a){if(a=ln(e),a===null)throw Error(I(188));return a!==e?null:e}for(var t=e,l=a;;){var u=t.return;if(u===null)break;var o=u.alternate;if(o===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===o.child){for(o=u.child;o;){if(o===t)return Qc(u),e;if(o===l)return Qc(u),a;o=o.sibling}throw Error(I(188))}if(t.return!==l.return)t=u,l=o;else{for(var n=!1,f=u.child;f;){if(f===t){n=!0,t=u,l=o;break}if(f===l){n=!0,l=u,t=o;break}f=f.sibling}if(!n){for(f=o.child;f;){if(f===t){n=!0,t=o,l=u;break}if(f===l){n=!0,l=o,t=u;break}f=f.sibling}if(!n)throw Error(I(189))}}if(t.alternate!==l)throw Error(I(190))}if(t.tag!==3)throw Error(I(188));return t.stateNode.current===t?e:a}function Bm(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=Bm(e),a!==null)return a;e=e.sibling}return null}function ya(e,a,t,l,u,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,u,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&ya(e.child,a,t,l,u,o))return!0;e=e.sibling}return!1}function Yl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Zc(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function Um(e){var a=[null,null],t=Yl(e);return t===null||qm(a,e,t.child,{foundSelf:!1}),a}function qm(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&qm(e,a,t.child,l))return!0;t=t.sibling}return!1}function Pe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(I(559))}}var Lu=null,Gs=null;function t0(e,a,t){return e===t?!0:e===a?(Lu=e,!0):!1}function l0(e,a,t){return e===t?(Gs=e,!1):e===a?(Gs!==null&&(Lu=e),!0):!1}function Kc(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Fs(e,a,t){for(var l=0,u=e;u;u=t(u))l++;u=0;for(var o=a;o;o=t(o))u++;for(;0<l-u;)e=t(e),l--;for(;0<u-l;)a=t(a),u--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var ve=Object.assign,u0=Symbol.for("react.element"),Jn=Symbol.for("react.transitional.element"),Co=Symbol.for("react.portal"),yu=Symbol.for("react.fragment"),Hm=Symbol.for("react.strict_mode"),Ps=Symbol.for("react.profiler"),_m=Symbol.for("react.consumer"),mt=Symbol.for("react.context"),Wr=Symbol.for("react.forward_ref"),Vs=Symbol.for("react.suspense"),Xs=Symbol.for("react.suspense_list"),$r=Symbol.for("react.memo"),Zt=Symbol.for("react.lazy");Symbol.for("react.scope");var Ys=Symbol.for("react.activity"),o0=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var n0=Symbol.for("react.memo_cache_sentinel"),js=Symbol.for("react.view_transition"),f0=Symbol.for("react.recoverable"),Jc=Symbol.iterator;function ho(e){return e===null||typeof e!="object"?null:(e=Jc&&e[Jc]||e["@@iterator"],typeof e=="function"?e:null)}var i0=Symbol.for("react.client.reference");function Qs(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===i0?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case yu:return"Fragment";case Ps:return"Profiler";case Hm:return"StrictMode";case Vs:return"Suspense";case Xs:return"SuspenseList";case Ys:return"Activity";case js:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Co:return"Portal";case mt:return e.displayName||"Context";case _m:return(e._context.displayName||"Context")+".Consumer";case Wr:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $r:return a=e.displayName||null,a!==null?a:Qs(e.type)||"Memo";case Zt:a=e._payload,e=e._init;try{return Qs(e(a))}catch{}}return null}var Io=Array.isArray,N=zm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ee=e0.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,El={pending:!1,data:null,method:null,action:null},Zs=[],Su=-1;function St(e){return{current:e}}function ea(e){0>Su||(e.current=Zs[Su],Zs[Su]=null,Su--)}function ye(e,a){Su++,Zs[Su]=e.current,e.current=a}var xt=St(null),Go=St(null),ul=St(null),qf=St(null);function Hf(e,a){switch(ye(ul,a),ye(Go,e),ye(xt,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?dm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=dm(a),e=ih(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ea(xt),ye(xt,e)}function Gu(){ea(xt),ea(Go),ea(ul)}function Ks(e){var a=e.memoizedState;a!==null&&(Ju._currentValue=a.memoizedState,ye(qf,e)),a=xt.current;var t=ih(a,e.type);a!==t&&(ye(Go,e),ye(xt,t))}function _f(e){Go.current===e&&(ea(xt),ea(Go)),qf.current===e&&(ea(qf),Ju._currentValue=El)}var rs,Wc;function jt(e){if(rs===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);rs=a&&a[1]||"",Wc=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+rs+e+Wc}var ds=!1;function cs(e,a){if(!e||ds)return"";ds=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var x=function(){throw Error()};if(Object.defineProperty(x.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(x,[])}catch(S){var c=S}Reflect.construct(e,[],x)}else{try{x.call()}catch(S){c=S}x=!1;try{var v=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),x=!0,new e}finally{x&&(v!==void 0?Object.defineProperty(e.prototype,"props",v):delete e.prototype.props)}}}else{try{throw Error()}catch(S){c=S}(x=e())&&typeof x.catch=="function"&&x.catch(function(){})}}catch(S){if(S&&c&&typeof S.stack=="string")return[S.stack,c.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=l.DetermineComponentFrameRoot(),n=o[0],f=o[1];if(n&&f){var i=n.split(`
`),d=f.split(`
`);for(u=l=0;l<i.length&&!i[l].includes("DetermineComponentFrameRoot");)l++;for(;u<d.length&&!d[u].includes("DetermineComponentFrameRoot");)u++;if(l===i.length||u===d.length)for(l=i.length-1,u=d.length-1;1<=l&&0<=u&&i[l]!==d[u];)u--;for(;1<=l&&0<=u;l--,u--)if(i[l]!==d[u]){if(l!==1||u!==1)do if(l--,u--,0>u||i[l]!==d[u]){var p=`
`+i[l].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=l&&0<=u);break}}}finally{ds=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?jt(t):""}function s0(e,a){switch(e.tag){case 26:case 27:case 5:return jt(e.type);case 16:return jt("Lazy");case 13:return e.child!==a&&a!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return cs(e.type,!1);case 11:return cs(e.type.render,!1);case 1:return cs(e.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function $c(e){try{var a="",t=null;do a+=s0(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Js=Object.prototype.hasOwnProperty,ed=Ve.unstable_scheduleCallback,ps=Ve.unstable_cancelCallback,r0=Ve.unstable_shouldYield,d0=Ve.unstable_requestPaint,Ma=Ve.unstable_now,c0=Ve.unstable_getCurrentPriorityLevel,Gm=Ve.unstable_ImmediatePriority,Fm=Ve.unstable_UserBlockingPriority,Gf=Ve.unstable_NormalPriority,p0=Ve.unstable_LowPriority,Pm=Ve.unstable_IdlePriority,m0=Ve.log,v0=Ve.unstable_setDisableYieldValue,un=null,Da=null;function Wt(e){if(typeof m0=="function"&&v0(e),Da&&typeof Da.setStrictMode=="function")try{Da.setStrictMode(un,e)}catch{}}var Ra=Math.clz32?Math.clz32:x0,g0=Math.log,h0=Math.LN2;function x0(e){return e>>>=0,e===0?32:31-(g0(e)/h0|0)|0}var Wn=256,$n=262144,ef=4194304;function Al(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pi(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var u=0,o=e.suspendedLanes,n=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~o,l!==0?u=Al(l):(n&=f,n!==0?u=Al(n):t||(t=f&~e,t!==0&&(u=Al(t))))):(f=l&~o,f!==0?u=Al(f):n!==0?u=Al(n):t||(t=l&~e,t!==0&&(u=Al(t)))),u===0?0:a!==0&&a!==u&&(a&o)===0&&(o=u&-u,t=a&-a,o>=t||o===32&&(t&4194048)!==0)?a:u}function on(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Vm(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-Ra(t),u=1<<l;a|=e[l],t&=~u}return a}function L0(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xm(){var e=ef;return ef<<=1,(ef&62914560)===0&&(ef=4194304),e}function ms(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function nn(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function y0(e,a,t,l,u,o){var n=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,i=e.expirationTimes,d=e.hiddenUpdates;for(t=n&~t;0<t;){var p=31-Ra(t),x=1<<p;f[p]=0,i[p]=-1;var c=d[p];if(c!==null)for(d[p]=null,p=0;p<c.length;p++){var v=c[p];v!==null&&(v.lane&=-536870913)}t&=~x}l!==0&&Ym(e,l,0),o!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=o&~(n&~a))}function Ym(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-Ra(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function jm(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-Ra(t),u=1<<l;u&a|e[l]&a&&(e[l]|=a),t&=~u}}function Qm(e,a){var t=a&-a;return t=(t&42)!==0?1:ad(t),(t&(e.suspendedLanes|a))!==0?0:t}function ad(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function td(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Zm(){var e=ee.p;return e!==0?e:(e=window.event,e===void 0?32:Dh(e.type))}function ep(e,a){var t=ee.p;try{return ee.p=e,a()}finally{ee.p=t}}var qt=Math.random().toString(36).slice(2),We="__reactFiber$"+qt,Sa="__reactProps$"+qt,eo="__reactContainer$"+qt,ap="__reactEvents$"+qt,S0="__reactListeners$"+qt,b0="__reactHandles$"+qt,tp="__reactResources$"+qt,fn="__reactMarker$"+qt,Ff="__reactLoad$"+qt;function mi(e){delete e[We],delete e[Sa],delete e[S0],delete e[b0]}function Rl(e){var a;if(a=e[We])return a;for(var t=e.parentNode;t;){if(a=t[eo]||t[We]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Lm(e);e!==null;){if(t=e[We])return t;e=Lm(e)}return a}e=t,t=e.parentNode}return null}function ao(e){if(e=e[We]||e[eo]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function wo(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(I(33))}function Ru(e){var a=e[tp];return a||(a=e[tp]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Qe(e){e[fn]=!0}function Km(e){e[Ff]=void 0}var Jm=new Set,Wm={};function jl(e,a){Fu(e,a),Fu(e+"Capture",a)}function Fu(e,a){for(Wm[e]=a,e=0;e<a.length;e++)Jm.add(a[e])}var C0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),lp={},up={};function I0(e){return Js.call(up,e)?!0:Js.call(lp,e)?!1:C0.test(e)?up[e]=!0:(lp[e]=!0,!1)}var Z=!1;function op(){var e=Z;return Z=!1,e}function Lf(e,a,t){if(I0(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function af(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function Tt(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function wa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $m(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function w0(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,o=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return u.call(this)},set:function(n){t=""+n,o.call(this,n)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(n){t=""+n},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ws(e){if(!e._valueTracker){var a=$m(e)?"checked":"value";e._valueTracker=w0(e,a,""+e[a])}}function ev(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=$m(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var T0=/[\n"\\]/g;function Pa(e){return e.replace(T0,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function $s(e,a,t,l,u,o,n,f){e.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.type=n:e.removeAttribute("type"),a!=null?n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+wa(a)):e.value!==""+wa(a)&&(e.value=""+wa(a)):n!=="submit"&&n!=="reset"||e.removeAttribute("value"),a!=null?n==="number"&&e.value==a?vs(e,wa(e.value)):vs(e,wa(a)):t!=null?vs(e,wa(t)):l!=null&&e.removeAttribute("value"),u==null&&o!=null&&(e.defaultChecked=!!o),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+wa(f):e.removeAttribute("name")}function av(e,a,t,l,u,o,n,f){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||t!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){Ws(e);return}t=t!=null?""+wa(t):"",a=a!=null?""+wa(a):t,f||a===e.value||(e.value=a),e.defaultValue=a}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.name=n),Ws(e)}function vs(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function zu(e,a,t,l){if(e=e.options,a){a={};for(var u=0;u<t.length;u++)a["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=a.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&l&&(e[t].defaultSelected=!0)}else{for(t=""+wa(t),a=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}a!==null||e[u].disabled||(a=e[u])}a!==null&&(a.selected=!0)}}function tv(e,a,t){if(a!=null&&(a=""+wa(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+wa(t):""}function lv(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(I(92));if(Io(l)){if(1<l.length)throw Error(I(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=wa(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),Ws(e)}function Pu(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var k0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function np(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||k0.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function uv(e,a,t){if(a!=null&&typeof a!="object")throw Error(I(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Z=!0);for(var u in a)l=a[u],a.hasOwnProperty(u)&&t[u]!==l&&(np(e,u,l),Z=!0)}else for(var o in a)a.hasOwnProperty(o)&&np(e,o,a[o])}function ld(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var A0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),M0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yf(e){return M0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function vt(){}var er=null;function ud(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bu=null,Eu=null;function fp(e){var a=ao(e);if(a&&(e=a.stateNode)){var t=e[Sa]||null;e:switch(e=a.stateNode,a.type){case"input":if($s(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Pa(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var u=l[Sa]||null;if(!u)throw Error(I(90));$s(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&ev(l)}break e;case"textarea":tv(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&zu(e,!!t.multiple,a,!1)}}}var gs=!1;function ov(e,a,t){if(gs)return e(a,t);gs=!0;try{var l=e(a);return l}finally{if(gs=!1,(bu!==null||Eu!==null)&&(Ai(),bu&&(a=bu,e=Eu,Eu=bu=null,fp(a),e)))for(a=0;a<e.length;a++)fp(e[a])}}function Fo(e,a){var t=e.stateNode;if(t===null)return null;var l=t[Sa]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(I(231,a,typeof t));return t}var zt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ar=!1;if(zt)try{pu={},Object.defineProperty(pu,"passive",{get:function(){ar=!0}}),window.addEventListener("test",pu,pu),window.removeEventListener("test",pu,pu)}catch{ar=!1}var pu,$t=null,od=null,Sf=null;function nv(){if(Sf)return Sf;var e,a=od,t=a.length,l,u="value"in $t?$t.value:$t.textContent,o=u.length;for(e=0;e<t&&a[e]===u[e];e++);var n=t-e;for(l=1;l<=n&&a[t-l]===u[o-l];l++);return Sf=u.slice(e,1<l?1-l:void 0)}function bf(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function tf(){return!0}function ip(){return!1}function pa(e){function a(t,l,u,o,n){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=o,this.target=n,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(o):o[f]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?tf:ip,this.isPropagationStopped=ip,this}return ve(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=tf)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=tf)},persist:function(){},isPersistent:tf}),a}var Ll={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vi=pa(Ll),sn=ve({},Ll,{view:0,detail:0}),D0=pa(sn),hs,xs,xo,gi=ve({},sn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xo&&(xo&&e.type==="mousemove"?(hs=e.screenX-xo.screenX,xs=e.screenY-xo.screenY):xs=hs=0,xo=e),hs)},movementY:function(e){return"movementY"in e?e.movementY:xs}}),sp=pa(gi),R0=ve({},gi,{dataTransfer:0}),z0=pa(R0),E0=ve({},sn,{relatedTarget:0}),Ls=pa(E0),O0=ve({},Ll,{animationName:0,elapsedTime:0,pseudoElement:0}),N0=pa(O0),B0=ve({},Ll,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),U0=pa(B0),q0=ve({},Ll,{data:0}),rp=pa(q0),H0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function F0(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=G0[e])?!!a[e]:!1}function nd(){return F0}var P0=ve({},sn,{key:function(e){if(e.key){var a=H0[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=bf(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nd,charCode:function(e){return e.type==="keypress"?bf(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?bf(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),V0=pa(P0),X0=ve({},gi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dp=pa(X0),Y0=ve({},Ll,{submitter:0}),j0=pa(Y0),Q0=ve({},sn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nd}),Z0=pa(Q0),K0=ve({},Ll,{propertyName:0,elapsedTime:0,pseudoElement:0}),J0=pa(K0),W0=ve({},gi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$0=pa(W0),eL=ve({},Ll,{newState:0,oldState:0,source:0}),aL=pa(eL),tL=[9,13,27,32],fd=zt&&"CompositionEvent"in window,Ao=null;zt&&"documentMode"in document&&(Ao=document.documentMode);var lL=zt&&"TextEvent"in window&&!Ao,fv=zt&&(!fd||Ao&&8<Ao&&11>=Ao),cp=" ",pp=!1;function iv(e,a){switch(e){case"keyup":return tL.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Cu=!1;function uL(e,a){switch(e){case"compositionend":return sv(a);case"keypress":return a.which!==32?null:(pp=!0,cp);case"textInput":return e=a.data,e===cp&&pp?null:e;default:return null}}function oL(e,a){if(Cu)return e==="compositionend"||!fd&&iv(e,a)?(e=nv(),Sf=od=$t=null,Cu=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return fv&&a.locale!=="ko"?null:a.data;default:return null}}var nL={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mp(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!nL[e.type]:a==="textarea"}function rv(e,a,t,l){bu?Eu?Eu.push(l):Eu=[l]:bu=l,a=ri(a,"onChange"),0<a.length&&(t=new vi("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var Mo=null,Po=null;function fL(e){oh(e,0)}function hi(e){var a=wo(e);if(ev(a))return e}function vp(e,a){if(e==="change")return a}var dv=!1;zt&&(zt?(uf="oninput"in document,uf||(ys=document.createElement("div"),ys.setAttribute("oninput","return;"),uf=typeof ys.oninput=="function"),lf=uf):lf=!1,dv=lf&&(!document.documentMode||9<document.documentMode));var lf,uf,ys;function gp(){Mo&&(Mo.detachEvent("onpropertychange",cv),Po=Mo=null)}function cv(e){if(e.propertyName==="value"&&hi(Po)){var a=[];rv(a,Po,e,ud(e)),ov(fL,a)}}function iL(e,a,t){e==="focusin"?(gp(),Mo=a,Po=t,Mo.attachEvent("onpropertychange",cv)):e==="focusout"&&gp()}function sL(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return hi(Po)}function rL(e,a){if(e==="click")return hi(a)}function dL(e,a){if(e==="input"||e==="change")return hi(a)}function cL(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Ea=typeof Object.is=="function"?Object.is:cL;function Vo(e,a){if(Ea(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!Js.call(a,u)||!Ea(e[u],a[u]))return!1}return!0}function tr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function hp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xp(e,a){var t=hp(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=hp(t)}}function pv(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?pv(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function mv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=tr(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=tr(e.document)}return a}function id(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var pL=zt&&"documentMode"in document&&11>=document.documentMode,Iu=null,lr=null,Do=null,ur=!1;function Lp(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ur||Iu==null||Iu!==tr(l)||(l=Iu,"selectionStart"in l&&id(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Do&&Vo(Do,l)||(Do=l,l=ri(lr,"onSelect"),0<l.length&&(a=new vi("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=Iu)))}function Tl(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var wu={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionrun:Tl("Transition","TransitionRun"),transitionstart:Tl("Transition","TransitionStart"),transitioncancel:Tl("Transition","TransitionCancel"),transitionend:Tl("Transition","TransitionEnd")},Ss={},vv={};zt&&(vv=document.createElement("div").style,"AnimationEvent"in window||(delete wu.animationend.animation,delete wu.animationiteration.animation,delete wu.animationstart.animation),"TransitionEvent"in window||delete wu.transitionend.transition);function Ql(e){if(Ss[e])return Ss[e];if(!wu[e])return e;var a=wu[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in vv)return Ss[e]=a[t];return e}var gv=Ql("animationend"),hv=Ql("animationiteration"),xv=Ql("animationstart"),mL=Ql("transitionrun"),vL=Ql("transitionstart"),gL=Ql("transitioncancel"),Lv=Ql("transitionend"),yv=new Map,or="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");or.push("scrollEnd");function lt(e,a){yv.set(e,a),jl(a,[e])}var hL=0;function Et(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=tt.identifierPrefix;var t=hL++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function yp(e){if(e==null||typeof e=="string")return e;var a=null,t=_u;if(t!==null)for(var l=0;l<t.length;l++){var u=e[t[l]];if(u!=null){if(u==="none")return"none";a=a==null?u:a+(" "+u)}}return a??e.default}function Ht(e,a){return e=yp(e),a=yp(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var Pf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_a=[],Tu=0,sd=0;function xi(){for(var e=Tu,a=sd=Tu=0;a<e;){var t=_a[a];_a[a++]=null;var l=_a[a];_a[a++]=null;var u=_a[a];_a[a++]=null;var o=_a[a];if(_a[a++]=null,l!==null&&u!==null){var n=l.pending;n===null?u.next=u:(u.next=n.next,n.next=u),l.pending=u}o!==0&&Sv(t,u,o)}}function Li(e,a,t,l){_a[Tu++]=e,_a[Tu++]=a,_a[Tu++]=t,_a[Tu++]=l,sd|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function rd(e,a,t,l){return Li(e,a,t,l),Vf(e)}function Zl(e,a){return Li(e,null,null,a),Vf(e)}function Sv(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var u=!1,o=e.return;o!==null;)o.childLanes|=t,l=o.alternate,l!==null&&(l.childLanes|=t),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(u=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,u&&a!==null&&(u=31-Ra(t),e=o.hiddenUpdates,l=e[u],l===null?e[u]=[a]:l.push(a),a.lane=t|536870912),o):null}function Vf(e){if(50<_o)throw _o=0,zf=null,Error(I(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var ku={};function xL(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xa(e,a,t,l){return new xL(e,a,t,l)}function dd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Dt(e,a){var t=e.alternate;return t===null?(t=xa(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function bv(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Cf(e,a,t,l,u,o){var n=0;if(l=e,typeof l=="function")dd(l)&&(n=1);else if(typeof l=="string")n=Vy(e,t,xt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ys:return e=xa(31,t,a,u),e.elementType=Ys,e.lanes=o,e;case yu:return Ol(t.children,u,o,a);case Hm:n=8,u|=24;break;case Ps:return e=xa(12,t,a,u|2),e.elementType=Ps,e.lanes=o,e;case Vs:return e=xa(13,t,a,u),e.elementType=Vs,e.lanes=o,e;case Xs:return e=xa(19,t,a,u),e.elementType=Xs,e.lanes=o,e;case o0:case js:return e=u|32,e=xa(30,t,a,e),e.elementType=js,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case mt:n=10;break e;case _m:n=9;break e;case Wr:n=11;break e;case $r:n=14;break e;case Zt:n=16,l=null;break e}n=29,t=Error(I(130,e===null?"null":typeof e,"")),l=null}return a=xa(n,t,a,u),a.elementType=e,a.type=l,a.lanes=o,a}function Ol(e,a,t,l){return e=xa(7,e,l,a),e.lanes=t,e}function bs(e,a,t){return e=xa(6,e,null,a),e.lanes=t,e}function Cv(e){var a=xa(18,null,null,0);return a.stateNode=e,a}function Cs(e,a,t){return a=xa(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Sp=new WeakMap;function Va(e,a){if(typeof e=="object"&&e!==null){var t=Sp.get(e);return t!==void 0?t:(a={value:e,source:a,stack:$c(a)},Sp.set(e,a),a)}return{value:e,source:a,stack:$c(a)}}var Au=[],Mu=0,Xf=null,Xo=0,Ga=[],Fa=0,ml=null,gt=1,ht="";function At(e,a){Au[Mu++]=Xo,Au[Mu++]=Xf,Xf=e,Xo=a}function Iv(e,a,t){Ga[Fa++]=gt,Ga[Fa++]=ht,Ga[Fa++]=ml,ml=e;var l=gt;e=ht;var u=32-Ra(l)-1;l&=~(1<<u),t+=1;var o=32-Ra(a)+u;if(30<o){var n=u-u%5;o=(l&(1<<n)-1).toString(32),l>>=n,u-=n,gt=1<<32-Ra(a)+u|t<<u|l,ht=o+e}else gt=1<<o|t<<u|l,ht=e}function yi(e){e.return!==null&&(At(e,1),Iv(e,1,0))}function cd(e){for(;e===Xf;)Xf=Au[--Mu],Au[Mu]=null,Xo=Au[--Mu],Au[Mu]=null;for(;e===ml;)ml=Ga[--Fa],Ga[Fa]=null,ht=Ga[--Fa],Ga[Fa]=null,gt=Ga[--Fa],Ga[Fa]=null}function wv(e,a){Ga[Fa++]=gt,Ga[Fa++]=ht,Ga[Fa++]=ml,gt=a.id,ht=a.overflow,ml=e}var Ze=null,Le=null,H=!1,ol=null,Xa=!1,nr=Error(I(519));function vl(e){var a=Error(I(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yo(Va(a,e)),nr}function bp(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[We]=e,a[Sa]=l,t){case"dialog":F("cancel",a),F("close",a);break;case"iframe":case"object":case"embed":F("load",a);break;case"video":case"audio":for(t=0;t<Ko.length;t++)F(Ko[t],a);break;case"source":F("error",a);break;case"img":case"image":case"link":F("error",a),F("load",a);break;case"details":F("toggle",a);break;case"input":F("invalid",a),av(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":F("invalid",a);break;case"textarea":F("invalid",a),lv(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||fh(a.textContent,t)?(l.popover!=null&&(F("beforetoggle",a),F("toggle",a)),l.onScroll!=null&&F("scroll",a),l.onScrollEnd!=null&&F("scrollend",a),l.onClick!=null&&(a.onclick=vt),a=!0):a=!1,a||vl(e,!0)}function Yf(e){for(Ze=e.return;Ze;)switch(Ze.tag){case 5:case 31:case 13:Xa=!1;return;case 27:case 3:Xa=!0;return;default:Ze=Ze.return}}function mu(e){if(e!==Ze)return!1;if(!H)return Yf(e),H=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Vr(e.type,e.memoizedProps)),t=!t),t&&Le&&vl(e),Yf(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));Le=xm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));Le=xm(e)}else a===27?(a=Le,yl(e.type)?(e=Qr,Qr=null,Le=e):Le=a):Le=Ze?Ya(e.stateNode.nextSibling):null;return!0}function ql(){Le=Ze=null,H=!1}function Is(){var e=ol;return e!==null&&(ga===null?ga=e:ga.push.apply(ga,e),ol=null),e}function Yo(e){ol===null?ol=[e]:ol.push(e)}var fr=St(null),Kl=null,Mt=null;function el(e,a,t){ye(fr,a._currentValue),a._currentValue=t}function Rt(e){e._currentValue=fr.current,ea(fr)}function If(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function ir(e,a,t,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var o=u.dependencies;if(o!==null){var n=u.child;o=o.firstContext;e:for(;o!==null;){var f=o;o=u;for(var i=0;i<a.length;i++)if(f.context===a[i]){o.lanes|=t,f=o.alternate,f!==null&&(f.lanes|=t),If(o.return,t,e),l||(n=null);break e}o=f.next}}else if(u.tag===18){if(n=u.return,n===null)throw Error(I(341));n.lanes|=t,o=n.alternate,o!==null&&(o.lanes|=t),If(n,t,e),n=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=t,n=u.alternate,n!==null&&(n.lanes|=t),If(u.return,t,e),n=u.child,n=n!==null?n.sibling:null):n=u.child;if(n!==null)n.return=u;else for(n=u;n!==null;){if(n===e){n=null;break}if(u=n.sibling,u!==null){u.return=n.return,n=u;break}n=n.return}u=n}}function Hl(e,a,t,l){e=null;for(var u=a,o=!1;u!==null;){if(!o){if((u.flags&524288)!==0)o=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var n=u.alternate;if(n===null)throw Error(I(387));if(n=n.memoizedProps,n!==null){var f=u.type;Ea(u.pendingProps.value,n.value)||(e!==null?e.push(f):e=[f])}}else if(u===qf.current){if(n=u.alternate,n===null)throw Error(I(387));n.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Ju):e=[Ju])}u=u.return}return e!==null&&ir(a,e,t,l),a.flags|=262144,e!==null}function jf(e){for(e=e.firstContext;e!==null;){if(!Ea(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _l(e){Kl=e,Mt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $e(e){return Tv(Kl,e)}function of(e,a){return Kl===null&&_l(e),Tv(e,a)}function Tv(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},Mt===null){if(e===null)throw Error(I(308));Mt=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Mt=Mt.next=a;return t}var LL=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},yL=Ve.unstable_scheduleCallback,SL=Ve.unstable_NormalPriority,Ue={$$typeof:mt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pd(){return{controller:new LL,data:new Map,refCount:0}}function rn(e){e.refCount--,e.refCount===0&&yL(SL,function(){e.controller.abort()})}function Cp(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var To=null;function bL(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Ro=null,sr=0,Gl=0,Ou=null;function CL(e,a){if(Ro===null){var t=Ro=[];sr=0,Gl=Gd(),Ou={status:"pending",value:void 0,then:function(l){t.push(l)}}}return sr++,a.then(Ip,Ip),a}function Ip(){if(--sr===0&&(To=null,Ro!==null)){Ou!==null&&(Ou.status="fulfilled");var e=Ro;Ro=null,Gl=0,Ou=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function IL(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var u=0;u<t.length;u++)(0,t[u])(a)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var wp=N.S;N.S=function(e,a){if(Vg=Ma(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&CL(e,a),To!==null)for(var t=Qu;t!==null;)Cp(t,To),t=t.next;if(t=e.types,t!==null){for(var l=Qu;l!==null;)Cp(l,t),l=l.next;if(Gl!==0){l=To,l===null&&(l=To=[]);for(var u=0;u<t.length;u++){var o=t[u];l.indexOf(o)===-1&&l.push(o)}}}wp!==null&&wp(e,a)};var Nl=St(null);function md(){var e=Nl.current;return e!==null?e:me.pooledCache}function wf(e,a){a===null?ye(Nl,Nl.current):ye(Nl,a.pool)}function kv(){var e=md();return e===null?null:{parent:Ue._currentValue,pool:e}}var to=Error(I(460)),vd=Error(I(474)),Si=Error(I(542)),Qf={then:function(){}};function Tp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Av(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(vt,vt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Ap(e),e===void 0&&!("reason"in a)?Error(I(600)):e;default:if(typeof a.status=="string")a.then(vt,vt);else{if(e=me,e!==null&&100<e.shellSuspendCounter)throw Error(I(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var u=a;u.status="fulfilled",u.value=l}},function(l){if(a.status==="pending"){var u=a;u.status="rejected",u.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,Ap(e),e}throw Bl=a,to}}function Ml(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Bl=t,to):t}}var Bl=null;function kp(){if(Bl===null)throw Error(I(459));var e=Bl;return Bl=null,e}function Ap(e){if(e===to||e===Si)throw Error(I(483))}var Nu=null,jo=0;function nf(e){var a=jo;return jo+=1,Nu===null&&(Nu=[]),Av(Nu,e,a)}function Yt(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function ff(e,a){throw a.$$typeof===u0?Error(I(525)):(e=Object.prototype.toString.call(a),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Mv(e){function a(m,s){if(e){var g=m.deletions;g===null?(m.deletions=[s],m.flags|=16):g.push(s)}}function t(m,s){if(!e)return null;for(;s!==null;)a(m,s),s=s.sibling;return null}function l(m){for(var s=new Map;m!==null;)m.key===null?s.set(m.index,m):s.set(m.key,m),m=m.sibling;return s}function u(m,s){return m=Dt(m,s),m.index=0,m.sibling=null,m}function o(m,s,g){return m.index=g,e?(g=m.alternate,g!==null?(g=g.index,g<s?(m.flags|=2,s):g):(m.flags|=134217730,s)):(m.flags|=1048576,s)}function n(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function f(m,s,g,y){return s===null||s.tag!==6?(s=bs(g,m.mode,y),s.return=m,s):(s=u(s,g),s.return=m,s)}function i(m,s,g,y){var L=g.type;return L===yu?(m=p(m,s,g.props.children,y,g.key),Yt(m,g),m):s!==null&&(s.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Zt&&Ml(L)===s.type)?(s=u(s,g.props),Yt(s,g),s.return=m,s):(s=Cf(g.type,g.key,g.props,null,m.mode,y),Yt(s,g),s.return=m,s)}function d(m,s,g,y){return s===null||s.tag!==4||s.stateNode.containerInfo!==g.containerInfo||s.stateNode.implementation!==g.implementation?(s=Cs(g,m.mode,y),s.return=m,s):(s=u(s,g.children||[]),s.return=m,s)}function p(m,s,g,y,L){return s===null||s.tag!==7?(s=Ol(g,m.mode,y,L),s.return=m,s):(s=u(s,g),s.return=m,s)}function x(m,s,g){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=bs(""+s,m.mode,g),s.return=m,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Jn:return g=Cf(s.type,s.key,s.props,null,m.mode,g),Yt(g,s),g.return=m,g;case Co:return s=Cs(s,m.mode,g),s.return=m,s;case Zt:return s=Ml(s),x(m,s,g)}if(Io(s)||ho(s))return s=Ol(s,m.mode,g,null),s.return=m,s;if(typeof s.then=="function")return x(m,nf(s),g);if(s.$$typeof===mt)return x(m,of(m,s),g);ff(m,s)}return null}function c(m,s,g,y){var L=s!==null?s.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return L!==null?null:f(m,s,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Jn:return g.key===L?i(m,s,g,y):null;case Co:return g.key===L?d(m,s,g,y):null;case Zt:return g=Ml(g),c(m,s,g,y)}if(Io(g)||ho(g))return L!==null?null:p(m,s,g,y,null);if(typeof g.then=="function")return c(m,s,nf(g),y);if(g.$$typeof===mt)return c(m,s,of(m,g),y);ff(m,g)}return null}function v(m,s,g,y,L){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return m=m.get(g)||null,f(s,m,""+y,L);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Jn:return m=m.get(y.key===null?g:y.key)||null,i(s,m,y,L);case Co:return m=m.get(y.key===null?g:y.key)||null,d(s,m,y,L);case Zt:return y=Ml(y),v(m,s,g,y,L)}if(Io(y)||ho(y))return m=m.get(g)||null,p(s,m,y,L,null);if(typeof y.then=="function")return v(m,s,g,nf(y),L);if(y.$$typeof===mt)return v(m,s,g,of(s,y),L);ff(s,y)}return null}function S(m,s,g,y){for(var L=null,w=null,b=s,k=s=0,A=null;b!==null&&k<g.length;k++){b.index>k?(A=b,b=null):A=b.sibling;var D=c(m,b,g[k],y);if(D===null){b===null&&(b=A);break}e&&b&&D.alternate===null&&a(m,b),s=o(D,s,k),w===null?L=D:w.sibling=D,w=D,b=A}if(k===g.length)return t(m,b),H&&At(m,k),L;if(b===null){for(;k<g.length;k++)b=x(m,g[k],y),b!==null&&(s=o(b,s,k),w===null?L=b:w.sibling=b,w=b);return H&&At(m,k),L}for(b=l(b);k<g.length;k++)A=v(b,m,k,g[k],y),A!==null&&(e&&(D=A.alternate,D!==null&&b.delete(D.key===null?k:D.key)),s=o(A,s,k),w===null?L=A:w.sibling=A,w=A);return e&&b.forEach(function(R){return a(m,R)}),H&&At(m,k),L}function h(m,s,g,y){if(g==null)throw Error(I(151));for(var L=null,w=null,b=s,k=s=0,A=null,D=g.next();b!==null&&!D.done;k++,D=g.next()){b.index>k?(A=b,b=null):A=b.sibling;var R=c(m,b,D.value,y);if(R===null){b===null&&(b=A);break}e&&b&&R.alternate===null&&a(m,b),s=o(R,s,k),w===null?L=R:w.sibling=R,w=R,b=A}if(D.done)return t(m,b),H&&At(m,k),L;if(b===null){for(;!D.done;k++,D=g.next())D=x(m,D.value,y),D!==null&&(s=o(D,s,k),w===null?L=D:w.sibling=D,w=D);return H&&At(m,k),L}for(b=l(b);!D.done;k++,D=g.next())D=v(b,m,k,D.value,y),D!==null&&(e&&(A=D.alternate,A!==null&&b.delete(A.key===null?k:A.key)),s=o(D,s,k),w===null?L=D:w.sibling=D,w=D);return e&&b.forEach(function(Y){return a(m,Y)}),H&&At(m,k),L}function C(m,s,g,y){if(typeof g=="object"&&g!==null&&g.type===yu&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Jn:e:{for(var L=g.key;s!==null;){if(s.key===L){if(L=g.type,L===yu){if(s.tag===7){t(m,s.sibling),y=u(s,g.props.children),Yt(y,g),y.return=m,m=y;break e}}else if(s.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===Zt&&Ml(L)===s.type){t(m,s.sibling),y=u(s,g.props),Yt(y,g),y.return=m,m=y;break e}t(m,s);break}else a(m,s);s=s.sibling}g.type===yu?(y=Ol(g.props.children,m.mode,y,g.key),Yt(y,g),y.return=m,m=y):(y=Cf(g.type,g.key,g.props,null,m.mode,y),Yt(y,g),y.return=m,m=y)}return n(m);case Co:e:{for(L=g.key;s!==null;){if(s.key===L)if(s.tag===4&&s.stateNode.containerInfo===g.containerInfo&&s.stateNode.implementation===g.implementation){t(m,s.sibling),y=u(s,g.children||[]),y.return=m,m=y;break e}else{t(m,s);break}else a(m,s);s=s.sibling}y=Cs(g,m.mode,y),y.return=m,m=y}return n(m);case Zt:return g=Ml(g),C(m,s,g,y)}if(Io(g))return S(m,s,g,y);if(ho(g)){if(L=ho(g),typeof L!="function")throw Error(I(150));return g=L.call(g),h(m,s,g,y)}if(typeof g.then=="function")return C(m,s,nf(g),y);if(g.$$typeof===mt)return C(m,s,of(m,g),y);ff(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,s!==null&&s.tag===6?(t(m,s.sibling),y=u(s,g),y.return=m,m=y):(t(m,s),y=bs(g,m.mode,y),y.return=m,m=y),n(m)):t(m,s)}return function(m,s,g,y){try{jo=0;var L=C(m,s,g,y);return Nu=null,L}catch(b){if(b===to||b===Si)throw b;var w=xa(29,b,null,m.mode);return w.lanes=y,w.return=m,w}finally{}}}var Fl=Mv(!0),Dv=Mv(!1),Kt=!1;function gd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rr(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function nl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function fl(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,($&2)!==0){var u=l.pending;return u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a,a=Vf(e),Sv(e,null,t),a}return Li(e,l,a,t),Vf(e)}function zo(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,jm(e,t)}}function ws(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var n={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};o===null?u=o=n:o=o.next=n,t=t.next}while(t!==null);o===null?u=o=a:o=o.next=a}else u=o=a;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:o,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var dr=!1;function Eo(){if(dr){var e=Ou;if(e!==null)throw e}}function Oo(e,a,t,l){dr=!1;var u=e.updateQueue;Kt=!1;var o=u.firstBaseUpdate,n=u.lastBaseUpdate,f=u.shared.pending;if(f!==null){u.shared.pending=null;var i=f,d=i.next;i.next=null,n===null?o=d:n.next=d,n=i;var p=e.alternate;p!==null&&(p=p.updateQueue,f=p.lastBaseUpdate,f!==n&&(f===null?p.firstBaseUpdate=d:f.next=d,p.lastBaseUpdate=i))}if(o!==null){var x=u.baseState;n=0,p=d=i=null,f=o;do{var c=f.lane&-536870913,v=c!==f.lane;if(v?(X&c)===c:(l&c)===c){c!==0&&c===Gl&&(dr=!0),p!==null&&(p=p.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var S=e,h=f;c=a;var C=t;switch(h.tag){case 1:if(S=h.payload,typeof S=="function"){x=S.call(C,x,c);break e}x=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=h.payload,c=typeof S=="function"?S.call(C,x,c):S,c==null)break e;x=ve({},x,c);break e;case 2:Kt=!0}}c=f.callback,c!==null&&(e.flags|=64,v&&(e.flags|=8192),v=u.callbacks,v===null?u.callbacks=[c]:v.push(c))}else v={lane:c,tag:f.tag,payload:f.payload,callback:f.callback,next:null},p===null?(d=p=v,i=x):p=p.next=v,n|=c;if(f=f.next,f===null){if(f=u.shared.pending,f===null)break;v=f,f=v.next,v.next=null,u.lastBaseUpdate=v,u.shared.pending=null}}while(!0);p===null&&(i=x),u.baseState=i,u.firstBaseUpdate=d,u.lastBaseUpdate=p,o===null&&(u.shared.lanes=0),xl|=n,e.lanes=n,e.memoizedState=x}}function Rv(e,a){if(typeof e!="function")throw Error(I(191,e));e.call(a)}function zv(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Rv(t[e],a)}var gl=St(null),Zf=St(0);function Mp(e,a){e=Ut,ye(Zf,e),ye(gl,a),Ut=e|a.baseLanes}function cr(){ye(Zf,Ut),ye(gl,gl.current)}function hd(){Ut=Zf.current,ea(gl),ea(Zf)}var la=St(null),ia=null;function il(e){var a=e.alternate;ye(aa,aa.current&1),ye(la,e),ia===null&&(a===null||gl.current!==null||a.memoizedState!==null)&&(ia=e)}function pr(e){ye(aa,aa.current),ye(la,e),ia===null&&(ia=e)}function Ev(e){e.tag===22?(ye(aa,aa.current),ye(la,e),ia===null&&(ia=e)):sl()}function sl(){ye(aa,aa.current),ye(la,la.current)}function Ta(e){ea(la),ia===e&&(ia=null),ea(aa)}var aa=St(0);function Qo(e,a){ye(la,la.current),ye(aa,a)}function xd(e){ea(aa),ea(la),ia===e&&(ia=null)}function Kf(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||jr(t)||Xd(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Ot=0,q=null,re=null,Be=null,Jf=!1,Bu=!1,Pl=!1,Wf=0,Zo=0,Uu=null,wL=0;function De(){throw Error(I(321))}function Ld(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!Ea(e[t],a[t]))return!1;return!0}function yd(e,a,t,l,u,o){return Ot=o,q=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,N.H=e===null||e.memoizedState===null?rg:dg,Pl=!1,o=t(l,u),Pl=!1,Bu&&(o=Nv(a,t,l,u)),Ov(e),o}function Ov(e){N.H=$f;var a=re!==null&&re.next!==null;if(Ot=0,Be=re=q=null,Jf=!1,Zo=0,Uu=null,a)throw Error(I(300));e===null||qe||(e=e.dependencies,e!==null&&jf(e)&&(qe=!0))}function Nv(e,a,t,l){q=e;var u=0;do{if(Bu&&(Uu=null),Zo=0,Bu=!1,25<=u)throw Error(I(301));if(u+=1,Be=re=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}N.H=EL,o=a(t,l)}while(Bu);return o}function TL(){var e=N.H,a=e.useState()[0];return a=typeof a.then=="function"?dn(a):a,e=e.useState()[0],(re!==null?re.memoizedState:null)!==e&&(q.flags|=1024),a}function Sd(){var e=Wf!==0;return Wf=0,e}function bd(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Cd(e){if(Jf){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Jf=!1}Ot=0,Be=re=q=null,Bu=!1,Zo=Wf=0,Uu=null}function ca(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Be===null?q.memoizedState=Be=e:Be=Be.next=e,Be}function Ee(){if(re===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=re.next;var a=Be===null?q.memoizedState:Be.next;if(a!==null)Be=a,re=e;else{if(e===null)throw q.alternate===null?Error(I(467)):Error(I(310));re=e,e={memoizedState:re.memoizedState,baseState:re.baseState,baseQueue:re.baseQueue,queue:re.queue,next:null},Be===null?q.memoizedState=Be=e:Be=Be.next=e}return Be}function bi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function dn(e){var a=Zo;return Zo+=1,Uu===null&&(Uu=[]),e=Av(Uu,e,a),a=q,(Be===null?a.memoizedState:Be.next)===null&&(a=a.alternate,N.H=a===null||a.memoizedState===null?rg:dg),e}function Ci(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return dn(e);if(e.$$typeof===f0)return;if(e.$$typeof===mt)return $e(e)}throw Error(I(438,String(e)))}function Id(e){var a=null,t=q.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=q.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(u){return u.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=bi(),q.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=n0;return a.index++,t}function Nt(e,a){return typeof a=="function"?a(e):a}function Tf(e){var a=Ee();return wd(a,re,e)}function wd(e,a,t){var l=e.queue;if(l===null)throw Error(I(311));l.lastRenderedReducer=t;var u=e.baseQueue,o=l.pending;if(o!==null){if(u!==null){var n=u.next;u.next=o.next,o.next=n}a.baseQueue=u=o,l.pending=null}if(o=e.baseState,u===null)e.memoizedState=o;else{a=u.next;var f=n=null,i=null,d=a,p=!1;do{var x=d.lane&-536870913;if(x!==d.lane?(X&x)===x:(Ot&x)===x){var c=d.revertLane;if(c===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),x===Gl&&(p=!0);else if((Ot&c)===c){d=d.next,c===Gl&&(p=!0);continue}else x={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},i===null?(f=i=x,n=o):i=i.next=x,q.lanes|=c,xl|=c;x=d.action,Pl&&t(o,x),o=d.hasEagerState?d.eagerState:t(o,x)}else c={lane:x,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},i===null?(f=i=c,n=o):i=i.next=c,q.lanes|=x,xl|=x;d=d.next}while(d!==null&&d!==a);if(i===null?n=o:i.next=f,!Ea(o,e.memoizedState)&&(qe=!0,p&&(t=Ou,t!==null)))throw t;e.memoizedState=o,e.baseState=n,e.baseQueue=i,l.lastRenderedState=o}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Ts(e){var a=Ee(),t=a.queue;if(t===null)throw Error(I(311));t.lastRenderedReducer=e;var l=t.dispatch,u=t.pending,o=a.memoizedState;if(u!==null){t.pending=null;var n=u=u.next;do o=e(o,n.action),n=n.next;while(n!==u);Ea(o,a.memoizedState)||(qe=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,l]}function Bv(e,a,t){var l=q,u=Ee(),o=H;if(o){if(t===void 0)throw Error(I(407));t=t()}else t=a();var n=!Ea((re||u).memoizedState,t);if(n&&(u.memoizedState=t,qe=!0),u=u.queue,Td(Hv.bind(null,l,u,e),[e]),e=u.getSnapshot!==a||n||Be!==null&&(Be.memoizedState.tag&1)!==0,Vu(e?9:8,{destroy:void 0},qv.bind(null,l,u,t,a),null),e){if(l.flags|=2048,me===null)throw Error(I(349));o||(Ot&127)!==0||Uv(l,a,t)}return t}function Uv(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=q.updateQueue,a===null?(a=bi(),q.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function qv(e,a,t,l){a.value=t,a.getSnapshot=l,_v(a)&&Gv(e)}function Hv(e,a,t){return t(function(){_v(a)&&Gv(e)})}function _v(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!Ea(e,t)}catch{return!0}}function Gv(e){var a=Zl(e,2);a!==null&&La(a,e,2)}function mr(e){var a=ca();if(typeof e=="function"){var t=e;if(e=t(),Pl){Wt(!0);try{t()}finally{Wt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:e},a}function Fv(e,a,t,l){return e.baseState=t,wd(e,re,typeof l=="function"?l:Nt)}function kL(e,a,t,l,u){if(wi(e))throw Error(I(485));if(e=a.action,e!==null){var o={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){o.listeners.push(n)}};N.T!==null?t(!0):o.isTransition=!1,l(o),t=a.pending,t===null?(o.next=a.pending=o,Pv(a,o)):(o.next=t.next,a.pending=t.next=o)}}function Pv(e,a){var t=a.action,l=a.payload,u=e.state;if(a.isTransition){var o=N.T,n={};n.types=o!==null?o.types:null,N.T=n;try{var f=t(u,l),i=N.S;i!==null&&i(n,f),Dp(e,a,f)}catch(d){vr(e,a,d)}finally{o!==null&&n.types!==null&&(o.types=n.types),N.T=o}}else try{o=t(u,l),Dp(e,a,o)}catch(d){vr(e,a,d)}}function Dp(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Rp(e,a,l)},function(l){return vr(e,a,l)}):Rp(e,a,t)}function Rp(e,a,t){a.status="fulfilled",a.value=t,Vv(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,Pv(e,t)))}function vr(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,Vv(a),a=a.next;while(a!==l)}e.action=null}function Vv(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Xv(e,a){return a}function zp(e,a){if(H){var t=me.formState;if(t!==null){e:{var l=q;if(H){if(Le){a:{for(var u=Le,o=Xa;u.nodeType!==8;){if(!o){u=null;break a}if(u=Ya(u.nextSibling),u===null){u=null;break a}}o=u.data,u=o==="F!"||o==="F"?u:null}if(u){Le=Ya(u.nextSibling),l=u.data==="F!";break e}}vl(l)}l=!1}l&&(a=t[0])}}return t=ca(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xv,lastRenderedState:a},t.queue=l,t=fg.bind(null,q,l),l.dispatch=t,l=mr(!1),o=Dd.bind(null,q,!1,l.queue),l=ca(),u={state:a,dispatch:null,action:e,pending:null},l.queue=u,t=kL.bind(null,q,u,o,t),u.dispatch=t,l.memoizedState=e,[a,t,!1]}function Ep(e){var a=Ee();return Yv(a,re,e)}function Yv(e,a,t){if(a=wd(e,a,Xv)[0],e=Tf(Nt)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=dn(a)}catch(n){throw n===to?Si:n}else l=a;a=Ee();var u=a.queue,o=u.dispatch;return t!==a.memoizedState&&(q.flags|=2048,Vu(9,{destroy:void 0},AL.bind(null,u,t),null)),[l,o,e]}function AL(e,a){e.action=a}function Op(e){var a=Ee(),t=re;if(t!==null)return Yv(a,t,e);Ee(),a=a.memoizedState,t=Ee();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function Vu(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=q.updateQueue,a===null&&(a=bi(),q.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function jv(){return Ee().memoizedState}function kf(e,a,t,l){var u=ca();q.flags|=e,u.memoizedState=Vu(1|a,{destroy:void 0},t,l===void 0?null:l)}function Ii(e,a,t,l){var u=Ee();l=l===void 0?null:l;var o=u.memoizedState.inst;re!==null&&l!==null&&Ld(l,re.memoizedState.deps)?u.memoizedState=Vu(a,o,t,l):(q.flags|=e,u.memoizedState=Vu(1|a,o,t,l))}function Np(e,a){kf(8390656,8,e,a)}function Td(e,a){Ii(2048,8,e,a)}function ML(e){q.flags|=4;var a=q.updateQueue;if(a===null)a=bi(),q.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function Qv(e){var a=Ee().memoizedState;return ML({ref:a,nextImpl:e}),function(){if(($&2)!==0)throw Error(I(440));return a.impl.apply(void 0,arguments)}}function Zv(e,a){return Ii(4,2,e,a)}function Kv(e,a){return Ii(4,4,e,a)}function Jv(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Wv(e,a,t){t=t!=null?t.concat([e]):null,Ii(4,4,Jv.bind(null,a,e),t)}function kd(){}function $v(e,a){var t=Ee();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&Ld(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function eg(e,a){var t=Ee();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&Ld(a,l[1]))return l[0];if(l=e(),Pl){Wt(!0);try{e()}finally{Wt(!1)}}return t.memoizedState=[l,a],l}function Ad(e,a,t){return t===void 0||(Ot&1073741824)!==0&&(X&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=Yg(),q.lanes|=e,xl|=e,t)}function ag(e,a,t,l){return Ea(t,a)?t:gl.current!==null?(e=Ad(e,t,l),Ea(e,a)||(qe=!0),e):(Ot&106)===0||(Ot&1073741824)!==0&&(X&261930)===0?(qe=!0,e.memoizedState=t):(e=Yg(),q.lanes|=e,xl|=e,a)}function tg(e,a,t,l,u){var o=ee.p;ee.p=o!==0&&8>o?o:8;var n=N.T,f={};f.types=n!==null?n.types:null,N.T=f,Dd(e,!1,a,t);try{var i=u(),d=N.S;if(d!==null&&d(f,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var p=IL(i,l);No(e,a,p,za(e))}else No(e,a,l,za(e))}catch(x){No(e,a,{then:function(){},status:"rejected",reason:x},za())}finally{ee.p=o,n!==null&&f.types!==null&&(n.types=f.types),N.T=n}}function DL(){}function gr(e,a,t,l){if(e.tag!==5)throw Error(I(476));var u=lg(e).queue;tg(e,u,a,El,t===null?DL:function(){return ug(e),t(l)})}function lg(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:El,baseState:El,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:El},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function ug(e){var a=lg(e);a.next===null&&(a=e.alternate.memoizedState),No(e,a.next.queue,{},za())}function Md(){return $e(Ju)}function og(){return Ee().memoizedState}function ng(){return Ee().memoizedState}function RL(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=za();e=nl(t);var l=fl(a,e,t);l!==null&&(La(l,a,t),zo(l,a,t)),a={cache:pd()},e.payload=a;return}a=a.return}}function zL(e,a,t){var l=za();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},wi(e)?ig(a,t):(t=rd(e,a,t,l),t!==null&&(La(t,e,l),sg(t,a,l)))}function fg(e,a,t){var l=za();No(e,a,t,l)}function No(e,a,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(wi(e))ig(a,u);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var n=a.lastRenderedState,f=o(n,t);if(u.hasEagerState=!0,u.eagerState=f,Ea(f,n))return Li(e,a,u,0),me===null&&xi(),!1}catch{}finally{}if(t=rd(e,a,u,l),t!==null)return La(t,e,l),sg(t,a,l),!0}return!1}function Dd(e,a,t,l){if(l={lane:2,revertLane:Gd(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},wi(e)){if(a)throw Error(I(479))}else a=rd(e,t,l,2),a!==null&&La(a,e,2)}function wi(e){var a=e.alternate;return e===q||a!==null&&a===q}function ig(e,a){Bu=Jf=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function sg(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,jm(e,t)}}var $f={readContext:$e,use:Ci,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useLayoutEffect:De,useInsertionEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useSyncExternalStore:De,useId:De,useHostTransitionStatus:De,useFormState:De,useActionState:De,useOptimistic:De,useMemoCache:De,useCacheRefresh:De,useEffectEvent:De},rg={readContext:$e,use:Ci,useCallback:function(e,a){return ca().memoizedState=[e,a===void 0?null:a],e},useContext:$e,useEffect:Np,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,kf(4194308,4,Jv.bind(null,a,e),t)},useLayoutEffect:function(e,a){return kf(4194308,4,e,a)},useInsertionEffect:function(e,a){kf(4,2,e,a)},useMemo:function(e,a){var t=ca();a=a===void 0?null:a;var l=e();if(Pl){Wt(!0);try{e()}finally{Wt(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=ca();if(t!==void 0){var u=t(a);if(Pl){Wt(!0);try{t(a)}finally{Wt(!1)}}}else u=a;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=zL.bind(null,q,e),[l.memoizedState,e]},useRef:function(e){var a=ca();return e={current:e},a.memoizedState=e},useState:function(e){e=mr(e);var a=e.queue,t=fg.bind(null,q,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:kd,useDeferredValue:function(e,a){var t=ca();return Ad(t,e,a)},useTransition:function(){var e=mr(!1);return e=tg.bind(null,q,e.queue,!0,!1),ca().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=q,u=ca();if(H){if(t===void 0)throw Error(I(407));t=t()}else{if(t=a(),me===null)throw Error(I(349));(X&127)!==0||Uv(l,a,t)}u.memoizedState=t;var o={value:t,getSnapshot:a};return u.queue=o,Np(Hv.bind(null,l,o,e),[e]),l.flags|=2048,Vu(9,{destroy:void 0},qv.bind(null,l,o,t,a),null),t},useId:function(){var e=ca(),a=me.identifierPrefix;if(H){var t=ht,l=gt;t=(l&~(1<<32-Ra(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Wf++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=wL++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Md,useFormState:zp,useActionState:zp,useOptimistic:function(e){var a=ca();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=Dd.bind(null,q,!0,t),t.dispatch=a,[e,a]},useMemoCache:Id,useCacheRefresh:function(){return ca().memoizedState=RL.bind(null,q)},useEffectEvent:function(e){var a=ca(),t={impl:e};return a.memoizedState=t,function(){if(($&2)!==0)throw Error(I(440));return t.impl.apply(void 0,arguments)}}},dg={readContext:$e,use:Ci,useCallback:$v,useContext:$e,useEffect:Td,useImperativeHandle:Wv,useInsertionEffect:Zv,useLayoutEffect:Kv,useMemo:eg,useReducer:Tf,useRef:jv,useState:function(){return Tf(Nt)},useDebugValue:kd,useDeferredValue:function(e,a){var t=Ee();return ag(t,re.memoizedState,e,a)},useTransition:function(){var e=Tf(Nt)[0],a=Ee().memoizedState;return[typeof e=="boolean"?e:dn(e),a]},useSyncExternalStore:Bv,useId:og,useHostTransitionStatus:Md,useFormState:Ep,useActionState:Ep,useOptimistic:function(e,a){var t=Ee();return Fv(t,re,e,a)},useMemoCache:Id,useCacheRefresh:ng,useEffectEvent:Qv},EL={readContext:$e,use:Ci,useCallback:$v,useContext:$e,useEffect:Td,useImperativeHandle:Wv,useInsertionEffect:Zv,useLayoutEffect:Kv,useMemo:eg,useReducer:Ts,useRef:jv,useState:function(){return Ts(Nt)},useDebugValue:kd,useDeferredValue:function(e,a){var t=Ee();return re===null?Ad(t,e,a):ag(t,re.memoizedState,e,a)},useTransition:function(){var e=Ts(Nt)[0],a=Ee().memoizedState;return[typeof e=="boolean"?e:dn(e),a]},useSyncExternalStore:Bv,useId:og,useHostTransitionStatus:Md,useFormState:Op,useActionState:Op,useOptimistic:function(e,a){var t=Ee();return re!==null?Fv(t,re,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Id,useCacheRefresh:ng,useEffectEvent:Qv};function ks(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:ve({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var hr={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=za(),u=nl(l);u.payload=a,t!=null&&(u.callback=t),a=fl(e,u,l),a!==null&&(La(a,e,l),zo(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=za(),u=nl(l);u.tag=1,u.payload=a,t!=null&&(u.callback=t),a=fl(e,u,l),a!==null&&(La(a,e,l),zo(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=za(),l=nl(t);l.tag=2,a!=null&&(l.callback=a),a=fl(e,l,t),a!==null&&(La(a,e,t),zo(a,e,t))}};function Bp(e,a,t,l,u,o,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,o,n):a.prototype&&a.prototype.isPureReactComponent?!Vo(t,l)||!Vo(u,o):!0}function Up(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&hr.enqueueReplaceState(a,a.state,null)}function Vl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=ve({},t));for(var u in e)t[u]===void 0&&(t[u]=e[u])}return t}function cg(e){Pf(e)}function pg(e){console.error(e)}function mg(e){Pf(e)}function ei(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function qp(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function xr(e,a,t){return t=nl(t),t.tag=3,t.payload={element:null},t.callback=function(){ei(e,a)},t}function vg(e){return e=nl(e),e.tag=3,e}function gg(e,a,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var o=l.value;e.payload=function(){return u(o)},e.callback=function(){qp(a,t,l)}}var n=t.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(e.callback=function(){qp(a,t,l),typeof u!="function"&&(rl===null?rl=new Set([this]):rl.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function OL(e,a,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&Hl(a,t,u,!0),t=la.current,t!==null){switch(t.tag){case 31:case 13:case 19:return ia===null?ii():t.alternate===null&&Re===0&&(Re=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===Qf?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),Os(e,l,u)),!1;case 22:return t.flags|=65536,l===Qf?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),Os(e,l,u)),!1}throw Error(I(435,t.tag))}return Os(e,l,u),ii(),!1}if(H)return a=la.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=u,l!==nr&&(e=Error(I(422),{cause:l}),Yo(Va(e,t)))):(l!==nr&&(a=Error(I(423),{cause:l}),Yo(Va(a,t))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=Va(l,t),u=xr(e.stateNode,l,u),ws(e,u),Re!==4&&(Re=2)),!1;var o=Error(I(520),{cause:l});if(o=Va(o,t),Ho===null?Ho=[o]:Ho.push(o),Re!==4&&(Re=2),a===null)return!0;l=Va(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=u&-u,t.lanes|=e,e=xr(t.stateNode,l,e),ws(t,e),!1;case 1:if(a=t.type,o=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(rl===null||!rl.has(o))))return t.flags|=65536,u&=-u,t.lanes|=u,u=vg(u),gg(u,e,t,l),ws(t,u),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Rd=Error(I(461)),qe=!1;function Fe(e,a,t,l){a.child=e===null?Dv(a,null,t,l):Fl(a,e.child,t,l)}function Hp(e,a,t,l,u){t=t.render;var o=a.ref;if("ref"in l){var n={};for(var f in l)f!=="ref"&&(n[f]=l[f])}else n=l;return _l(a),l=yd(e,a,t,n,o,u),f=Sd(),e!==null&&!qe?(bd(e,a,u),Bt(e,a,u)):(H&&f&&yi(a),a.flags|=1,Fe(e,a,l,u),a.child)}function _p(e,a,t,l,u){if(e===null){var o=t.type;return typeof o=="function"&&!dd(o)&&o.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=o,hg(e,a,o,l,u)):(e=Cf(t.type,null,l,a,a.mode,u),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!Ed(e,u)){var n=o.memoizedProps;if(t=t.compare,t=t!==null?t:Vo,t(n,l)&&e.ref===a.ref)return Bt(e,a,u)}return a.flags|=1,e=Dt(o,l),e.ref=a.ref,e.return=a,a.child=e}function hg(e,a,t,l,u){if(e!==null){var o=e.memoizedProps;if(Vo(o,l)&&e.ref===a.ref)if(qe=!1,a.pendingProps=l=o,Ed(e,u))(e.flags&131072)!==0&&(qe=!0);else return a.lanes=e.lanes,Bt(e,a,u)}return Lr(e,a,t,l,u)}function xg(e,a,t,l){var u=l.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|t:t,e!==null){for(l=a.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~o}else l=0,a.child=null;return Gp(e,a,o,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&wf(a,o!==null?o.cachePool:null),o!==null?Mp(a,o):cr(),Ev(a);else return l=a.lanes=536870912,Gp(e,a,o!==null?o.baseLanes|t:t,t,l)}else o!==null?(wf(a,o.cachePool),Mp(a,o),sl(),a.memoizedState=null):(e!==null&&wf(a,null),cr(),sl());return Fe(e,a,u,t),a.child}function Bo(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Gp(e,a,t,l,u){var o=md();return o=o===null?null:{parent:Ue._currentValue,pool:o},a.memoizedState={baseLanes:t,cachePool:o},e!==null&&wf(a,null),cr(),Ev(a),e!==null&&Hl(e,a,l,!0),a.childLanes=u,null}function Af(e,a){return a=Ti({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Fp(e,a,t){return Fl(a,e.child,null,t),e=Af(a,a.pendingProps),e.flags|=2,Ta(a),a.memoizedState=null,e}function NL(e,a,t){var l=a.pendingProps,u=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(H){if(l.mode==="hidden")return e=Af(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Bo(null,e);if(pr(a),(e=Le)?(e=xh(e,Xa),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ml!==null?{id:gt,overflow:ht}:null,retryLane:536870912,hydrationErrors:null},t=Cv(e),t.return=a,a.child=t,Ze=a,Le=null)):e=null,e===null)throw vl(a);return a.lanes=536870912,null}return Af(a,l)}var o=e.memoizedState;if(o!==null){var n=o.dehydrated;if(pr(a),u)if(a.flags&256)a.flags&=-257,a=Fp(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(I(558));else if(qe||Hl(e,a,t,!1),u=(t&e.childLanes)!==0,qe||u){if(gl.current===null){if(l=me,l!==null&&(n=Qm(l,t),n!==0&&n!==o.retryLane))throw o.retryLane=n,Zl(e,n),La(l,e,n),Rd;ii()}a=Fp(e,a,t)}else e=o.treeContext,Le=Ya(n.nextSibling),Ze=a,H=!0,ol=null,Xa=!1,e!==null&&wv(a,e),a=Af(a,l),a.flags|=134221824;return a}return e=Dt(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function gu(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(I(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function Lr(e,a,t,l,u){return _l(a),t=yd(e,a,t,l,void 0,u),l=Sd(),e!==null&&!qe?(bd(e,a,u),Bt(e,a,u)):(H&&l&&yi(a),a.flags|=1,Fe(e,a,t,u),a.child)}function Pp(e,a,t,l,u,o){return _l(a),a.updateQueue=null,t=Nv(a,l,t,u),Ov(e),l=Sd(),e!==null&&!qe?(bd(e,a,o),Bt(e,a,o)):(H&&l&&yi(a),a.flags|=1,Fe(e,a,t,o),a.child)}function Vp(e,a,t,l,u){if(_l(a),a.stateNode===null){var o=ku,n=t.contextType;typeof n=="object"&&n!==null&&(o=$e(n)),o=new t(l,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=hr,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=l,o.state=a.memoizedState,o.refs={},gd(a),n=t.contextType,o.context=typeof n=="object"&&n!==null?$e(n):ku,o.state=a.memoizedState,n=t.getDerivedStateFromProps,typeof n=="function"&&(ks(a,t,n,l),o.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&hr.enqueueReplaceState(o,o.state,null),Oo(a,l,o,u),Eo(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){o=a.stateNode;var f=a.memoizedProps,i=Vl(t,f);o.props=i;var d=o.context,p=t.contextType;n=ku,typeof p=="object"&&p!==null&&(n=$e(p));var x=t.getDerivedStateFromProps;p=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function",f=a.pendingProps!==f,p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(f||d!==n)&&Up(a,o,l,n),Kt=!1;var c=a.memoizedState;o.state=c,Oo(a,l,o,u),Eo(),d=a.memoizedState,f||c!==d||Kt?(typeof x=="function"&&(ks(a,t,x,l),d=a.memoizedState),(i=Kt||Bp(a,t,i,l,c,d,n))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=d),o.props=l,o.state=d,o.context=n,l=i):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{o=a.stateNode,rr(e,a),n=a.memoizedProps,p=Vl(t,n),o.props=p,x=a.pendingProps,c=o.context,d=t.contextType,i=ku,typeof d=="object"&&d!==null&&(i=$e(d)),f=t.getDerivedStateFromProps,(d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n!==x||c!==i)&&Up(a,o,l,i),Kt=!1,c=a.memoizedState,o.state=c,Oo(a,l,o,u),Eo();var v=a.memoizedState;n!==x||c!==v||Kt||e!==null&&e.dependencies!==null&&jf(e.dependencies)?(typeof f=="function"&&(ks(a,t,f,l),v=a.memoizedState),(p=Kt||Bp(a,t,p,l,c,v,i)||e!==null&&e.dependencies!==null&&jf(e.dependencies))?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(l,v,i),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(l,v,i)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=v),o.props=l,o.state=v,o.context=i,l=p):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=1024),l=!1)}return o=l,gu(e,a),l=(a.flags&128)!==0,o||l?(o=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&l?(a.child=Fl(a,e.child,null,u),a.child=Fl(a,null,t,u)):Fe(e,a,t,u),a.memoizedState=o.state,e=a.child):e=Bt(e,a,u),e}function Xp(e,a,t,l){return ql(),a.flags|=256,Fe(e,a,t,l),a.child}var yr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sr(e){return{baseLanes:e,cachePool:kv()}}function br(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Aa),e}function Lg(e,a,t){var l=a.pendingProps,u=!1,o=(a.flags&128)!==0,n;if((n=o)||(n=e!==null&&e.memoizedState===null?!1:(aa.current&2)!==0),n&&(u=!0,a.flags&=-129),n=(a.flags&32)!==0,a.flags&=-33,e===null){if(H){if(u?il(a):sl(),(e=Le)?(e=xh(e,Xa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ml!==null?{id:gt,overflow:ht}:null,retryLane:536870912,hydrationErrors:null},t=Cv(e),t.return=a,a.child=t,Ze=a,Le=null)):e=null,e===null)throw vl(a);return Xd(e)?a.lanes=32:a.lanes=536870912,null}return o=l.children,l=l.fallback,u?(sl(),u=a.mode,o=Ti({mode:"hidden",children:o},u),l=Ol(l,u,t,null),o.return=a,l.return=a,o.sibling=l,a.child=o,l=a.child,l.memoizedState=Sr(t),l.childLanes=br(e,n,t),a.memoizedState=yr,Bo(null,l)):(il(a),zd(a,o))}var f=e.memoizedState;if(f!==null){var i=f.dehydrated;if(i!==null)return BL(e,a,o,n,l,i,f,t)}return u?(sl(),u=l.fallback,o=a.mode,f=e.child,i=f.sibling,l=Dt(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,i!==null?u=Dt(i,u):(u=Ol(u,o,t,null),u.flags|=2),u.return=a,l.return=a,l.sibling=u,a.child=l,Bo(null,l),l=a.child,u=e.child.memoizedState,u===null?u=Sr(t):(o=u.cachePool,o!==null?(f=Ue._currentValue,o=o.parent!==f?{parent:f,pool:f}:o):o=kv(),u={baseLanes:u.baseLanes|t,cachePool:o}),l.memoizedState=u,l.childLanes=br(e,n,t),a.memoizedState=yr,Bo(e.child,l)):(il(a),t=e.child,e=t.sibling,t=Dt(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(n=a.deletions,n===null?(a.deletions=[e],a.flags|=16):n.push(e)),a.child=t,a.memoizedState=null,t)}function zd(e,a){return a=Ti({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Ti(e,a){return e=xa(22,e,null,a),e.lanes=0,e}function sf(e,a,t){return Fl(a,e.child,null,t),e=zd(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function BL(e,a,t,l,u,o,n,f){if(t)return a.flags&256?(il(a),a.flags&=-257,sf(e,a,f)):a.memoizedState!==null?(sl(),a.child=e.child,a.flags|=128,null):(sl(),o=u.fallback,n=a.mode,u=Ti({mode:"visible",children:u.children},n),o=Ol(o,n,f,null),o.flags|=2,u.return=a,o.return=a,u.sibling=o,a.child=u,Fl(a,e.child,null,f),u=a.child,u.memoizedState=Sr(f),u.childLanes=br(e,l,f),a.memoizedState=yr,Bo(null,u));if(il(a),Xd(o)){if(l=o.nextSibling&&o.nextSibling.dataset,l)var i=l.dgst;return l=i,l!==""&&(u=Error(I(419)),u.stack="",u.digest=l,Yo({value:u,source:null,stack:null})),sf(e,a,f)}if(qe||Hl(e,a,f,!1),l=(f&e.childLanes)!==0,qe||l){if(gl.current!==null)return sf(e,a,f);if(l=me,l!==null&&(u=Qm(l,f),u!==0&&u!==n.retryLane))throw n.retryLane=u,Zl(e,u),La(l,e,u),Rd;return jr(o)||ii(),sf(e,a,f)}return jr(o)?(a.flags|=192,a.child=e.child,null):(e=n.treeContext,Le=Ya(o.nextSibling),Ze=a,H=!0,ol=null,Xa=!1,e!==null&&wv(a,e),a=zd(a,u.children),a.flags|=134221824,a)}function Yp(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),If(e.return,a,t)}function jp(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&Kf(t)===null&&(a=e),e=e.sibling}return a}function rf(e,a,t,l,u,o){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:o}:(n.isBackwards=a,n.rendering=null,n.renderingStartTime=0,n.last=l,n.tail=t,n.tailMode=u,n.treeForkCount=o)}function As(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function Cr(e,a,t){var l=a.pendingProps,u=l.revealOrder,o=l.tail;l=l.children;var n=aa.current;if(a.flags&128)return Qo(a,n),null;var f=(n&2)!==0;if(f?(n=n&1|2,a.flags|=128):n&=1,Qo(a,n),u==="backwards"&&e!==null?(As(e),Fe(e,a,l,t),As(e)):Fe(e,a,l,t),l=H?Xo:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yp(e,t,a);else if(e.tag===19)Yp(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":t=jp(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null,As(a)),rf(a,!0,u,null,o,l);break;case"unstable_legacy-backwards":for(t=null,u=a.child,a.child=null;u!==null;){if(e=u.alternate,e!==null&&Kf(e)===null){a.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}rf(a,!0,t,null,o,l);break;case"together":rf(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=jp(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null),rf(a,!1,u,t,o,l)}return a.child}function Qp(e,a,t){var l=a.pendingProps;return el(a,a.type,l.value),Fe(e,a,l.children,t),a.child}function Bt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),xl|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(Hl(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(I(153));if(a.child!==null){for(e=a.child,t=Dt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=Dt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function Ed(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&jf(e)))}function UL(e,a,t){switch(a.tag){case 3:Hf(a,a.stateNode.containerInfo),el(a,Ue,e.memoizedState.cache),ql();break;case 27:case 5:Ks(a);break;case 4:Hf(a,a.stateNode.containerInfo);break;case 10:el(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,pr(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return il(a),a.flags|=128,null;l=Hl(e,a,t,!1);var u=a.child.childLanes;return l||(t&u)!==0?Lg(e,a,t):(il(a),e=Bt(e,a,t),e!==null?e.sibling:null)}il(a);break;case 19:if(a.flags&128)return Cr(e,a,t);if(u=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(Hl(e,a,t,!1),l=(t&a.childLanes)!==0),u){if(l)return Cr(e,a,t);a.flags|=128}if(u=a.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Qo(a,aa.current),l)break;return null;case 22:return a.lanes=0,xg(e,a,t,a.pendingProps);case 24:el(a,Ue,e.memoizedState.cache)}return Bt(e,a,t)}function yg(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)qe=!0;else{if(!Ed(e,t)&&(a.flags&128)===0)return qe=!1,UL(e,a,t);qe=(e.flags&131072)!==0}else qe=!1,H&&(a.flags&1048576)!==0&&Iv(a,Xo,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=Ml(a.elementType),a.type=e,typeof e=="function")dd(e)?(l=Vl(e,l),a.tag=1,a=Vp(null,a,e,l,t)):(a.tag=0,a=Lr(null,a,e,l,t));else{if(e!=null){var u=e.$$typeof;if(u===Wr){a.tag=11,a=Hp(null,a,e,l,t);break e}else if(u===$r){a.tag=14,a=_p(null,a,e,l,t);break e}else if(u===mt){a.tag=10,a.type=e,a=Qp(null,a,t);break e}}throw a=Qs(e)||e,Error(I(306,a,""))}}return a;case 0:return Lr(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,u=Vl(l,a.pendingProps),Vp(e,a,l,u,t);case 3:e:{if(Hf(a,a.stateNode.containerInfo),e===null)throw Error(I(387));l=a.pendingProps;var o=a.memoizedState;u=o.element,rr(e,a),Oo(a,l,null,t);var n=a.memoizedState;if(l=n.cache,el(a,Ue,l),l!==o.cache&&ir(a,[Ue],t,!0),Eo(),l=n.element,o.isDehydrated)if(o={element:l,isDehydrated:!1,cache:n.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=Xp(e,a,l,t);break e}else if(l!==u){u=Va(Error(I(424)),a),Yo(u),a=Xp(e,a,l,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Le=Ya(e.firstChild),Ze=a,H=!0,ol=null,Xa=!0,t=Dv(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(ql(),l===u){a=Bt(e,a,t);break e}Fe(e,a,l,t)}a=a.child}return a;case 26:return gu(e,a),e===null?(t=Sm(a.type,null,a.pendingProps,null))?a.memoizedState=t:H||(a.stateNode=sh(a.type,a.pendingProps,ul.current,a)):a.memoizedState=Sm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Ks(a),e===null&&H&&(l=a.stateNode=Lh(a.type,a.pendingProps,ul.current),Ze=a,Xa=!0,u=Le,yl(a.type)?(Qr=u,Le=Ya(l.firstChild)):Le=u),Fe(e,a,a.pendingProps.children,t),gu(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&H&&((u=l=Le)&&(l=My(l,a.type,a.pendingProps,Xa),l!==null?(a.stateNode=l,Ze=a,Le=Ya(l.firstChild),Xa=!1,u=!0):u=!1),u||vl(a)),Ks(a),u=a.type,o=a.pendingProps,n=e!==null?e.memoizedProps:null,l=o.children,Vr(u,o)?l=null:n!==null&&Vr(u,n)&&(a.flags|=32),a.memoizedState!==null&&(u=yd(e,a,TL,null,null,t),Ju._currentValue=u),gu(e,a),Fe(e,a,l,t),a.child;case 6:return e===null&&H&&((e=t=Le)&&(t=Dy(t,a.pendingProps,Xa),t!==null?(a.stateNode=t,Ze=a,Le=null,e=!0):e=!1),e||vl(a)),null;case 13:return Lg(e,a,t);case 4:return Hf(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=Fl(a,null,l,t):Fe(e,a,l,t),a.child;case 11:return Hp(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,gu(e,a),Fe(e,a,l,t),a.child;case 8:return Fe(e,a,a.pendingProps.children,t),a.child;case 12:return Fe(e,a,a.pendingProps.children,t),a.child;case 10:return Qp(e,a,t);case 9:return u=a.type._context,l=a.pendingProps.children,_l(a),u=$e(u),l=l(u),a.flags|=1,Fe(e,a,l,t),a.child;case 14:return _p(e,a,a.type,a.pendingProps,t);case 15:return hg(e,a,a.type,a.pendingProps,t);case 19:return Cr(e,a,t);case 31:return NL(e,a,t);case 22:return xg(e,a,t,a.pendingProps);case 24:return _l(a),l=$e(Ue),e===null?(u=md(),u===null&&(u=me,o=pd(),u.pooledCache=o,o.refCount++,o!==null&&(u.pooledCacheLanes|=t),u=o),a.memoizedState={parent:l,cache:u},gd(a),el(a,Ue,u)):((e.lanes&t)!==0&&(rr(e,a),Oo(a,null,null,t),Eo()),u=e.memoizedState,o=a.memoizedState,u.parent!==l?(u={parent:l,cache:l},a.memoizedState=u,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=u),el(a,Ue,l)):(l=o.cache,el(a,Ue,l),l!==u.cache&&ir(a,[Ue],t,!0))),Fe(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:H&&yi(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:gu(e,a),Fe(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(I(156,a.tag))}function kt(e){e.flags|=4}function Ms(e,a,t,l,u){var o;if((o=(e.mode&32)!==0)&&(o=t===null?Im(a,l):Im(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),o){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Zg())e.flags|=8192;else throw Bl=Qf,vd}else e.flags&=-16777217}function Zp(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Ch(a))if(Zg())e.flags|=8192;else throw Bl=Qf,vd}function df(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Xm():536870912,e.lanes|=a,Xu|=a)}function Lo(e,a){if(!H)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function xe(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&1206910976,l|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function qL(e,a,t){var l=a.pendingProps;switch(cd(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(a),null;case 1:return xe(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),Rt(Ue),Gu(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(mu(a)?kt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Is())),xe(a),null;case 26:var u=a.type,o=a.memoizedState;return e===null?(kt(a),o!==null?(xe(a),Zp(a,o)):(xe(a),Ms(a,u,null,l,t))):o?o!==e.memoizedState?(kt(a),xe(a),Zp(a,o)):(xe(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&kt(a),xe(a),Ms(a,u,e,l,t)),null;case 27:if(_f(a),t=ul.current,u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&kt(a);else{if(!l){if(a.stateNode===null)throw Error(I(166));return xe(a),a.subtreeFlags&=-33554433,null}e=xt.current,mu(a)?bp(a,e):(e=Lh(u,l,t),a.stateNode=e,kt(a))}return xe(a),a.subtreeFlags&=-33554433,null;case 5:if(_f(a),u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&kt(a);else{if(!l){if(a.stateNode===null)throw Error(I(166));return xe(a),a.subtreeFlags&=-33554433,null}if(o=xt.current,mu(a))bp(a,o);else{var n=Wo(ul.current);switch(o){case 1:o=n.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:o=n.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":o=n.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":o=n.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":o=n.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof l.is=="string"?n.createElement("select",{is:l.is}):n.createElement("select"),l.multiple?o.multiple=!0:l.size&&(o.size=l.size);break;default:o=typeof l.is=="string"?n.createElement(u,{is:l.is}):n.createElement(u)}}o[We]=a,o[Sa]=l;e:for(n=a.child;n!==null;){if(n.tag===5||n.tag===6)o.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break e;for(;n.sibling===null;){if(n.return===null||n.return===a)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}a.stateNode=o;e:switch(ta(o,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&kt(a)}}return xe(a),a.subtreeFlags&=-33554433,Ms(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&kt(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(I(166));if(e=ul.current,mu(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,u=Ze,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[We]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||fh(e.nodeValue,t)),e||vl(a,!0)}else e=Wo(e).createTextNode(l),e[We]=a,a.stateNode=e}return xe(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=mu(a),t!==null){if(e===null){if(!l)throw Error(I(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(557));e[We]=a}else ql(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;xe(a),e=!1}else t=Is(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(Ta(a),a):(Ta(a),null);if((a.flags&128)!==0)throw Error(I(558))}return xe(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=mu(a),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(I(318));if(u=a.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(I(317));u[We]=a}else ql(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;xe(a),u=!1}else u=Is(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return a.flags&256?(Ta(a),a):(Ta(a),null)}return Ta(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),o=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(o=l.memoizedState.cachePool.pool),o!==u&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),df(a,a.updateQueue),xe(a),null);case 4:return Gu(),e===null&&Fd(a.stateNode.containerInfo),a.flags|=67108864,xe(a),null;case 10:return Rt(a.type),xe(a),null;case 19:if(xd(a),l=a.memoizedState,l===null)return xe(a),null;if(u=(a.flags&128)!==0,o=l.rendering,o===null)if(u)Lo(l,!1);else{if(Re!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=Kf(e),o!==null){for(a.flags|=128,Lo(l,!1),e=o.updateQueue,a.updateQueue=e,df(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)bv(t,e),t=t.sibling;return Qo(a,aa.current&1|2),H&&At(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&Ma()>ni&&(a.flags|=128,u=!0,Lo(l,!1),a.lanes=4194304)}else{if(!u)if(e=Kf(o),e!==null){if(a.flags|=128,u=!0,e=e.updateQueue,a.updateQueue=e,df(a,e),Lo(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!o.alternate&&!H)return xe(a),null}else 2*Ma()-l.renderingStartTime>ni&&t!==536870912&&(a.flags|=128,u=!0,Lo(l,!1),a.lanes=4194304);l.isBackwards?(o.sibling=a.child,a.child=o):(e=l.last,e!==null?e.sibling=o:a.child=o,l.last=o)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Ma(),e.sibling=null,o=aa.current,o=u?o&1|2:o&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||H?Qo(a,o):(t=o,ye(la,a),ye(aa,t),ia===null&&(ia=a)),H&&At(a,l.treeForkCount),e}return xe(a),null;case 22:case 23:return Ta(a),hd(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(xe(a),a.subtreeFlags&6&&(a.flags|=8192)):xe(a),t=a.updateQueue,t!==null&&df(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&ea(Nl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),Rt(Ue),xe(a),null;case 25:return null;case 30:return a.flags|=33554432,xe(a),null}throw Error(I(156,a.tag))}function HL(e,a){switch(cd(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Rt(Ue),Gu(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return _f(a),null;case 31:if(a.memoizedState!==null){if(Ta(a),a.alternate===null)throw Error(I(340));ql()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Ta(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(I(340));ql()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return xd(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Gu(),null;case 10:return Rt(a.type),null;case 22:case 23:return Ta(a),hd(),e!==null&&ea(Nl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Rt(Ue),null;case 25:return null;default:return null}}function Sg(e,a){switch(cd(a),a.tag){case 3:Rt(Ue),Gu();break;case 26:case 27:case 5:_f(a);break;case 4:Gu();break;case 31:a.memoizedState!==null&&Ta(a);break;case 13:Ta(a);break;case 19:xd(a);break;case 10:Rt(a.type);break;case 22:case 23:Ta(a),hd(),e!==null&&ea(Nl);break;case 24:Rt(Ue)}}function cn(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&e)===e){l=void 0;var o=t.create,n=t.inst;l=o(),n.destroy=l}t=t.next}while(t!==u)}}catch(f){ie(a,a.return,f)}}function hl(e,a,t){try{var l=a.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var o=u.next;l=o;do{if((l.tag&e)===e){var n=l.inst,f=n.destroy;if(f!==void 0){n.destroy=void 0,u=a;var i=t,d=f;try{d()}catch(p){ie(u,i,p)}}}l=l.next}while(l!==o)}}catch(p){ie(a,a.return,p)}}function bg(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{zv(a,t)}catch(l){ie(e,e.return,l)}}}function Cg(e,a,t){t.props=Vl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){ie(e,a,l)}}function ct(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var u=e.stateNode,o=Et(e.memoizedProps,u);(u.ref===null||u.ref.name!==o)&&(u.ref=ph(o)),l=u.ref;break;case 7:if(e.stateNode===null){var n=new Oa(e);ya(e.child,!1,ky,n,void 0,void 0),e.stateNode=n}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(f){ie(e,a,f)}}function Je(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){ie(e,a,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){ie(e,a,u)}else t.current=null}function ai(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)hh(e.stateNode,a[t])}function Kp(e){for(var a=e.return;a!==null&&(Nd(a)&&hh(e.stateNode,a.stateNode),!Od(a));)a=a.return}function Uo(e){for(var a=e.return;a!==null&&(Nd(a)&&Ay(e.stateNode,a.stateNode),!Od(a));)a=a.return}function Od(e){return e.tag===5||e.tag===3||e.tag===27}function Nd(e){return e&&e.tag===7&&e.stateNode!==null}function Ir(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){ie(e,e.return,u)}}function Ds(e,a,t){try{var l=e.stateNode;sy(l,e.type,t,a),l[Sa]=a}catch(u){ie(e,e.return,u)}}function Ig(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&yl(e.type)||e.tag===4}function Rs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ig(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&yl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wr(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(u,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(u),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=vt)),ai(e,l),Z=!0;else if(u!==4&&(u===27&&(ai(e,l),l=null,yl(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(wr(e,a,t,l),e=e.sibling;e!==null;)wr(e,a,t,l),e=e.sibling}function ti(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?t.insertBefore(u,a):t.appendChild(u),ai(e,l),Z=!0;else if(u!==4&&(u===27&&(ai(e,l),l=null,yl(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(ti(e,a,t,l),e=e.sibling;e!==null;)ti(e,a,t,l),e=e.sibling}function wg(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,u=a.attributes;u.length;)a.removeAttributeNode(u[0]);ta(a,l,t),a[We]=e,a[Sa]=t}catch(o){ie(e,e.return,o)}}var li=!1,ka=null;function Jp(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(li=!0)}var pt=null;function Wp(){var e=pt;return pt=null,e}var ha=0;function lo(e,a,t,l,u){return ha=0,Tg(e.child,a,t,l,u)}function Tg(e,a,t,l,u){for(var o=!1;e!==null;){if(e.tag===5){var n=e.stateNode;if(l!==null){var f=Xr(n);l.push(f),f.view&&(o=!0)}else o||Xr(n).view&&(o=!0);li=!0,rh(n,ha===0?a:a+"_"+ha,t),ha++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Tg(e.child,a,t,l,u)&&(o=!0));e=e.sibling}return o}function yt(e,a){for(;e!==null;)e.tag===5?dh(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||yt(e.child,a)),e=e.sibling}function Mf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Mf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(I(544));var t=a.name;a=Ht(a.default,a.share),a!=="none"&&(lo(e,t,a,null,!1)||yt(e.child,!1))}e=e.sibling}}function Tr(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,u=Et(l,t),o=Ht(l.default,t.paired?l.share:l.enter);o!=="none"?lo(e,u,o,null,!1)?(Mf(e),t.paired||a||Yu(e,l.onEnter)):yt(e.child,!1):Mf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tr(e,a),e=e.sibling;else Mf(e)}function kr(e){if(ka!==null&&ka.size!==0){var a=ka;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var u=a.get(l);if(u!==void 0){var o=Ht(t.default,t.share);if(o!=="none"&&(lo(e,l,o,null,!1)?(o=e.stateNode,u.paired=o,o.paired=u,Yu(e,t.onShare)):yt(e.child,!1)),a.delete(l),a.size===0)break}}}kr(e)}e=e.sibling}}}function Ar(e){if(e.tag===30){var a=e.memoizedProps,t=Et(a,e.stateNode),l=ka!==null?ka.get(t):void 0,u=Ht(a.default,l!==void 0?a.share:a.exit);u!=="none"&&(lo(e,t,u,null,!1)?l!==void 0?(u=e.stateNode,l.paired=u,u.paired=l,ka.delete(t),Yu(e,a.onShare)):Yu(e,a.onExit):yt(e.child,!1)),ka!==null&&kr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ar(e),e=e.sibling;else ka!==null&&kr(e)}function kg(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=Et(a,e.stateNode);a=Ht(a.default,a.update),e.flags&=-5,a!=="none"&&lo(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&kg(e);e=e.sibling}}function Mr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,yt(e.child,!1))}Mr(e)}e=e.sibling}}function Df(e){if(e.tag===30)e.stateNode.paired=null,yt(e.child,!1),Mr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Df(e),e=e.sibling;else Mr(e)}function Ag(e){for(e=e.child;e!==null;)e.tag===30?yt(e.child,!1):(e.subtreeFlags&33554432)!==0&&Ag(e),e=e.sibling}function Bd(e,a,t,l,u,o,n){for(var f=!1;a!==null;){if(a.tag===5){var i=a.stateNode;if(o!==null&&ha<o.length){var d=o[ha],p=Xr(i);(d.view||p.view)&&(f=!0);var x;if(x=(e.flags&4)===0)if(p.clip)x=!0;else{x=d.rect;var c=p.rect;x=x.y!==c.y||x.x!==c.x||x.height!==c.height||x.width!==c.width}x&&(e.flags|=4),p.abs?p=!d.abs:(d=d.rect,p=p.rect,p=d.height!==p.height||d.width!==p.width),p&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&rh(i,ha===0?t:t+"_"+ha,u),f&&(e.flags&4)!==0||(pt===null&&(pt=[]),pt.push(i,ha===0?l:l+"_"+ha,a.memoizedProps)),ha++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&n?e.flags|=a.flags&32:Bd(e,a.child,t,l,u,o,n)&&(f=!0));a=a.sibling}return f}function Mg(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,u=Et(t,l),o=Ht(t.default,t.update);if(a){l=l.clones;var n=l===null?null:l.map(vy)}else n=e.memoizedState,e.memoizedState=null;l=e;var f=e.child;ha=0,u=Bd(l,f,u,u,o,n,!1),(e.flags&4)!==0&&u&&(a||Yu(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Mg(e,a);e=e.sibling}}var Ye=!1,le=!1,st=!1,zs=!1,$p=typeof WeakSet=="function"?WeakSet:Set,je=null,rt=!1,ko=!1,ui=!1,Dr=!1;function _L(e,a,t){if(e=e.containerInfo,Fr=Wu,e=mv(e),id(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var o=u.anchorOffset,n=u.focusNode;u=u.focusOffset;try{l.nodeType,n.nodeType}catch{l=null;break e}var f=0,i=-1,d=-1,p=0,x=0,c=e,v=null;a:for(;;){for(var S;c!==l||o!==0&&c.nodeType!==3||(i=f+o),c!==n||u!==0&&c.nodeType!==3||(d=f+u),c.nodeType===3&&(f+=c.nodeValue.length),(S=c.firstChild)!==null;)v=c,c=S;for(;;){if(c===e)break a;if(v===l&&++p===o&&(i=f),v===n&&++x===u&&(d=f),(S=c.nextSibling)!==null)break;c=v,v=c.parentNode}c=S}l=i===-1||d===-1?null:{start:i,end:d}}else l=null}l=l||{start:0,end:0}}else l=null;for(Pr={focusedElem:e,selectionRange:l},Wu=!1,t=(t&335544064)===t,je=a,a=t?9270:1024;je!==null;){if(e=je,t&&(l=e.deletions,l!==null))for(o=0;o<l.length;o++)t&&Ar(l[o]);if(e.alternate===null&&(e.flags&2)!==0)t&&Jp(e),cf(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&Ar(l),cf(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Jp(e),cf(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,je=l):(t&&kg(e),cf(t))}}ka=null}function cf(e){for(;je!==null;){var a=je,t=e,l=a.alternate,u=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&l!==null){t=void 0,u=l.memoizedProps,l=l.memoizedState;var o=a.stateNode;try{var n=Vl(a.type,u);t=o.getSnapshotBeforeUpdate(n,l),o.__reactInternalSnapshotBeforeUpdate=t}catch(f){ie(a,a.return,f)}}break;case 3:if((u&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)Yr(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Yr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=Et(l.memoizedProps,l.stateNode),u=a.memoizedProps,u=Ht(u.default,u.update),u!=="none"&&lo(l,t,u,l.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(I(163))}if(l=a.sibling,l!==null){l.return=a.return,je=l;break}je=a.return}}function Dg(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:dt(e,t),l&4&&cn(5,t);break;case 1:if(dt(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(n){ie(t,t.return,n)}else{var u=Vl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(u,a,e.__reactInternalSnapshotBeforeUpdate)}catch(n){ie(t,t.return,n)}}l&64&&bg(t),l&512&&ct(t,t.return);break;case 3:if(dt(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{zv(e,a)}catch(n){ie(t,t.return,n)}}break;case 27:a===null&&l&4&&wg(t);case 26:case 5:dt(e,t),a===null&&l&4&&Ir(t),l&512&&ct(t,t.return);break;case 12:dt(e,t);break;case 31:dt(e,t),l&4&&Og(e,t);break;case 13:dt(e,t),l&4&&Ng(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=WL.bind(null,t),Ry(e,t))));break;case 22:if(l=t.memoizedState!==null||Ye,!l){var o=a!==null&&a.memoizedState!==null||le;a=Ye,u=le,Ye=l,(le=o)&&!u?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),$a(e,t,l)):dt(e,t),Ye=a,le=u}break;case 30:dt(e,t),l&512&&ct(t,t.return);break;case 7:l&512&&ct(t,t.return);default:dt(e,t)}}function Rr(e,a){for(e=e.child;e!==null;)Rg(e,a),e=e.sibling}function Rg(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var u=e.stateNode,o=e.memoizedProps.style,n=o!=null&&o.hasOwnProperty("display")?o.display:null;u.style.display=n==null||typeof n=="boolean"?"":(""+n).trim()}}catch(i){ie(e,e.return,i)}zr(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,Z=!0}catch(i){ie(e,e.return,i)}break;case 18:try{var f=e.stateNode;a?vm(f,!0):vm(e.stateNode,!1)}catch(i){ie(e,e.return,i)}break;case 22:case 23:e.memoizedState===null&&Rr(e,a);break;default:Rr(e,a)}}function zr(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:Rg(t,l);break e;case 22:t.memoizedState===null&&zr(t,l);break e;default:zr(t,l)}}e=e.sibling}}function zg(e){var a=e.alternate;a!==null&&(e.alternate=null,zg(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&mi(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Te=null,va=!1;function Wa(e,a,t){for(t=t.child;t!==null;)Eg(e,a,t),t=t.sibling}function Eg(e,a,t){if(Da&&typeof Da.onCommitFiberUnmount=="function")try{Da.onCommitFiberUnmount(un,t)}catch{}switch(t.tag){case 26:le||Je(t,a),Wa(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!le&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:le||Je(t,a),Uo(t);var l=Te,u=va;yl(t.type)&&(Te=t.stateNode,va=!1),Wa(e,a,t),yh(t.stateNode,t.type,t.memoizedProps),Te=l,va=u;break;case 5:le||Je(t,a),Uo(t);case 6:if(t.tag===6&&Uo(t),l=Te,u=va,Te=null,Wa(e,a,t),Te=l,va=u,Te!==null)if(va)try{(Te.nodeType===9?Te.body:Te.nodeName==="HTML"?Te.ownerDocument.body:Te).removeChild(t.stateNode),Z=!0}catch(o){ie(t,a,o)}else try{Te.removeChild(t.stateNode),Z=!0}catch(o){ie(t,a,o)}break;case 18:Te!==null&&(va?(e=Te,mm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),$u(e)):mm(Te,t.stateNode));break;case 4:l=Te,u=va,Te=t.stateNode.containerInfo,va=!0,Wa(e,a,t),Te=l,va=u;break;case 0:case 11:case 14:case 15:hl(2,t,a),le||hl(4,t,a),Wa(e,a,t);break;case 1:le||(Je(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&Cg(t,a,l)),Wa(e,a,t);break;case 21:Wa(e,a,t);break;case 22:le=(l=le)||t.memoizedState!==null,Wa(e,a,t),le=l;break;case 30:Je(t,a),Wa(e,a,t);break;case 7:le||Je(t,a),Wa(e,a,t);break;default:Wa(e,a,t)}}function Og(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$u(e)}catch(t){ie(a,a.return,t)}}}function Ng(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$u(e)}catch(t){ie(a,a.return,t)}}function GL(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new $p),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new $p),a;default:throw Error(I(435,e.tag))}}function pf(e,a){var t=GL(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var u=$L.bind(null,e,l);l.then(u,u)}})}function ra(e,a,t){var l=a.deletions;if(l!==null)for(var u=0;u<l.length;u++){var o=l[u],n=e,f=a,i=f;e:for(;i!==null;){switch(i.tag){case 27:if(yl(i.type)){Te=i.stateNode,va=!1;break e}break;case 5:Te=i.stateNode,va=!1;break e;case 3:case 4:Te=i.stateNode.containerInfo,va=!0;break e}i=i.return}if(Te===null)throw Error(I(160));Eg(n,f,o),Te=null,va=!1,n=o.alternate,n!==null&&(n.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Bg(a,e,t),a=a.sibling}var et=null;function Bg(e,a,t){var l=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var o=0;o<l.length;o++){var n=l[o];n.ref.impl=n.nextImpl}ra(a,e,t),da(e),u&4&&(hl(3,e,e.return),cn(3,e),hl(5,e,e.return));break;case 1:ra(a,e,t),da(e),u&512&&(le||l===null||Je(l,l.return)),u&64&&Ye&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(o=et,ra(a,e,t),da(e),u&512&&(le||l===null||Je(l,l.return)),u&4)if(u=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(Ye)e.stateNode=sh(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,u=o.ownerDocument||o;a:switch(a){case"title":l=u.getElementsByTagName("title")[0],(!l||l[fn]||l[We]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=u.createElement(a),u.head.insertBefore(l,u.querySelector("head > title"))),ta(l,a,t),l[We]=e,Qe(l),a=l;break e;case"link":if(o=Cm("link","href",u).get(a+(t.href||""))){for(n=0;n<o.length;n++)if(l=o[n],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(n,1);break a}}l=u.createElement(a),ta(l,a,t),u.head.appendChild(l);break;case"meta":if(o=Cm("meta","content",u).get(a+(t.content||""))){for(n=0;n<o.length;n++)if(l=o[n],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(n,1);break a}}l=u.createElement(a),ta(l,a,t),u.head.appendChild(l);break;default:throw Error(I(468,a))}l[We]=e,Qe(l),a=l}e.stateNode=a}else Ye||Zr(o,e.type,e.stateNode);else e.stateNode=bm(o,t,e.memoizedProps);else u!==t?(u===null?(a=l.stateNode,a===null||le||a.parentNode.removeChild(a)):u.count--,t===null?Ye||Zr(o,e.type,e.stateNode):bm(o,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Ds(e,e.memoizedProps,l.memoizedProps);break;case 27:ra(a,e,t),da(e),u&512&&(le||l===null||Je(l,l.return)),l!==null&&u&4&&Ds(e,e.memoizedProps,l.memoizedProps);break;case 5:if(o=st,st=!1,ra(a,e,t),st=o,da(e),u&512&&(le||l===null||Je(l,l.return)),e.flags&32){a=e.stateNode;try{Pu(a,""),Z=!0}catch(p){ie(e,e.return,p)}}u&4&&e.stateNode!=null&&(a=e.memoizedProps,Ds(e,a,l!==null?l.memoizedProps:a)),u&1024&&(zs=!0);break;case 6:if(ra(a,e,t),da(e),u&4){if(e.stateNode===null)throw Error(I(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,Z=!0}catch(p){ie(e,e.return,p)}}break;case 3:if(Z=!1,Of=null,o=et,et=$o(a.containerInfo),ra(a,e,t),et=o,da(e),u&4&&l!==null&&l.memoizedState.isDehydrated)try{$u(a.containerInfo)}catch(p){ie(e,e.return,p)}zs&&(zs=!1,Ug(e)),Z=!1;break;case 4:u=st,st=Ye,l=op(),o=et,et=$o(e.stateNode.containerInfo),ra(a,e,t),da(e),et=o,Z&&ko&&(ui=!0),Z=l,st=u;break;case 12:ra(a,e,t),da(e);break;case 31:ra(a,e,t),da(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pf(e,a)));break;case 13:ra(a,e,t),da(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(ki=Ma()),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pf(e,a)));break;case 22:o=e.memoizedState!==null,n=l!==null&&l.memoizedState!==null;var f=Ye,i=le,d=st;Ye=f||o,st=d||o,le=i||n,ra(a,e,t),le=i,st=d,Ye=f,da(e),u&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||l===null||n||Ye||le||(a=n||le,t=Ye,l=le,Ye=o||Ye,le=a,Qt(e,2),Ye=t,le=l),!o&&st||Rr(e,o)),u&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,pf(e,t))));break;case 19:ra(a,e,t),da(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pf(e,a)));break;case 30:u&512&&(le||l===null||Je(l,l.return)),u=op(),o=ko,n=(t&335544064)===t,f=e.memoizedProps,ko=n&&Ht(f.default,f.update)!=="none",ra(a,e,t),da(e),n&&l!==null&&Z&&(e.flags|=4),ko=o,Z=u;break;case 21:break;case 7:u&512&&(le||l===null||Je(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ra(a,e,t),da(e)}}function da(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(Ig(l)){t=l;break}l=l.return}l=null;for(var u=e.return;u!==null;){if(Nd(u)){var o=u.stateNode;l===null?l=[o]:l.push(o)}if(Od(u))break;u=u.return}var n=l;if(t==null)throw Error(I(160));switch(t.tag){case 27:var f=t.stateNode,i=Rs(e);ti(e,i,f,n);break;case 5:var d=t.stateNode;t.flags&32&&(Pu(d,""),t.flags&=-33);var p=Rs(e);ti(e,p,d,n);break;case 3:case 4:var x=t.stateNode.containerInfo,c=Rs(e);wr(e,c,x,n);break;default:throw Error(I(161))}}catch(v){ie(e,e.return,v)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Ug(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Ug(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Wu=!0,a.reset(),Wu=!1),e=e.sibling}}function vu(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)qg(a,e),a=a.sibling;else Mg(a,!1)}function qg(e,a){var t=e.alternate;if(t===null)Tr(e,!1);else switch(e.tag){case 3:if(Dr=rt=!1,Wp(),vu(a,e),!rt&&!ui){if(e=pt,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var u=e[l+1];dh(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dr=!0}pt=null;break;case 5:vu(a,e);break;case 4:l=rt,rt=!1,vu(a,e),rt&&(ui=!0),rt=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Tr(e,!1):vu(a,e));break;case 30:l=rt,u=Wp(),rt=!1,vu(a,e),rt&&(e.flags|=4);var o=e.memoizedProps,n=e.stateNode;a=Et(o,n),n=Et(t.memoizedProps,n);var f=Ht(o.default,o.update);f==="none"?a=!1:(o=t.memoizedState,t.memoizedState=null,t=e.child,ha=0,a=Bd(e,t,a,n,f,o,!0),ha!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Yu(e,e.memoizedProps.onUpdate),pt=u):u!==null&&(u.push.apply(u,pt),pt=u),rt=(e.flags&32)!==0?!0:l;break;default:vu(a,e)}}function dt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Dg(e,a.alternate,a),a=a.sibling}function Qt(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:hl(4,t,t.return),Qt(t,l);break;case 1:Je(t,t.return);var u=t.stateNode;typeof u.componentWillUnmount=="function"&&Cg(t,t.return,u),Qt(t,l);break;case 27:(l&2)!==0&&yh(t.stateNode,t.type,t.memoizedProps);case 5:Je(t,t.return),t.tag!==5&&t.tag!==27||Uo(t),Qt(t,l);break;case 6:Uo(t);break;case 26:Je(t,t.return),u=t.stateNode,t.memoizedState!==null||u===null||le||u.parentNode.removeChild(u),Qt(t,l);break;case 22:t.memoizedState===null&&Qt(t,l);break;case 30:Je(t,t.return),Qt(t,l);break;case 7:Je(t,t.return);default:Qt(t,l)}e=e.sibling}}function $a(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,u=e,o=a,n=o.flags,f=(t&1)!==0;switch(o.tag){case 0:case 11:case 15:$a(u,o,t),cn(4,o);break;case 1:if($a(u,o,t),l=o,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(p){ie(l,l.return,p)}if(l=o,u=l.updateQueue,u!==null){var i=l.stateNode;try{var d=u.shared.hiddenCallbacks;if(d!==null)for(u.shared.hiddenCallbacks=null,u=0;u<d.length;u++)Rv(d[u],i)}catch(p){ie(l,l.return,p)}}f&&n&64&&bg(o),ct(o,o.return);break;case 27:(t&2)!==0&&wg(o);case 5:o.tag!==5&&o.tag!==27||Kp(o),$a(u,o,t),f&&l===null&&n&4&&Ir(o),ct(o,o.return);break;case 6:Kp(o);break;case 26:i=o.stateNode,o.memoizedState!==null||i===null||Ye||Zr($o(i.ownerDocument),o.type,i),$a(u,o,t),f&&l===null&&n&4&&Ir(o),ct(o,o.return);break;case 12:$a(u,o,t);break;case 31:$a(u,o,t),f&&n&4&&Og(u,o);break;case 13:$a(u,o,t),f&&n&4&&Ng(u,o);break;case 22:o.memoizedState===null&&$a(u,o,t),ct(o,o.return);break;case 30:$a(u,o,t),ct(o,o.return);break;case 7:ct(o,o.return);default:$a(u,o,t)}a=a.sibling}}function Ud(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&rn(t))}function qd(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&rn(e))}function Ha(e,a,t,l){var u=(t&335544064)===t;if(a.subtreeFlags&(u?10262:10256))for(a=a.child;a!==null;)Hg(e,a,t,l),a=a.sibling;else u&&Ag(a)}function Hg(e,a,t,l){var u=(t&335544064)===t;u&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Df(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ha(e,a,t,l),o&2048&&cn(9,a);break;case 1:Ha(e,a,t,l);break;case 3:Ha(e,a,t,l),u&&Dr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&rn(o)));break;case 12:if(o&2048){Ha(e,a,t,l),o=a.stateNode;try{var n=a.memoizedProps,f=n.id,i=n.onPostCommit;typeof i=="function"&&i(f,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(d){ie(a,a.return,d)}}else Ha(e,a,t,l);break;case 31:Ha(e,a,t,l);break;case 13:Ha(e,a,t,l);break;case 23:break;case 22:n=a.stateNode,f=a.alternate,a.memoizedState!==null?(u&&f!==null&&f.memoizedState===null&&Df(f),n._visibility&2?Ha(e,a,t,l):qo(e,a)):(u&&f!==null&&f.memoizedState!==null&&Df(a),n._visibility&2?Ha(e,a,t,l):(n._visibility|=2,hu(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),o&2048&&Ud(f,a);break;case 24:Ha(e,a,t,l),o&2048&&qd(a.alternate,a);break;case 30:u&&(o=a.alternate,o!==null&&(yt(o.child,!0),yt(a.child,!0))),Ha(e,a,t,l);break;default:Ha(e,a,t,l)}}function hu(e,a,t,l,u){for(u=u&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,n=a,f=t,i=l,d=n.flags;switch(n.tag){case 0:case 11:case 15:hu(o,n,f,i,u),cn(8,n);break;case 23:break;case 22:var p=n.stateNode;n.memoizedState!==null?p._visibility&2?hu(o,n,f,i,u):qo(o,n):(p._visibility|=2,hu(o,n,f,i,u)),u&&d&2048&&Ud(n.alternate,n);break;case 24:hu(o,n,f,i,u),u&&d&2048&&qd(n.alternate,n);break;default:hu(o,n,f,i,u)}a=a.sibling}}function qo(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,u=l.flags;switch(l.tag){case 22:qo(t,l),u&2048&&Ud(l.alternate,l);break;case 24:qo(t,l),u&2048&&qd(l.alternate,l);break;default:qo(t,l)}a=a.sibling}}var Dl=8192;function kl(e,a,t){if(e.subtreeFlags&Dl)for(e=e.child;e!==null;)_g(e,a,t),e=e.sibling}function _g(e,a,t){switch(e.tag){case 26:kl(e,a,t),e.flags&Dl&&(e.memoizedState!==null?Xy(t,et,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&wm(t,e)));break;case 5:kl(e,a,t),e.flags&Dl&&(e=e.stateNode,(a&335544128)===a&&wm(t,e));break;case 3:case 4:var l=et;et=$o(e.stateNode.containerInfo),kl(e,a,t),et=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Dl,Dl=16777216,kl(e,a,t),Dl=l):kl(e,a,t));break;case 30:if((e.flags&Dl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var u=e.stateNode;u.paired=null,ka===null&&(ka=new Map),ka.set(l,u)}kl(e,a,t);break;default:kl(e,a,t)}}function Gg(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function yo(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];je=l,Pg(l,e)}Gg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fg(e),e=e.sibling}function Fg(e){switch(e.tag){case 0:case 11:case 15:yo(e),e.flags&2048&&hl(9,e,e.return);break;case 3:yo(e);break;case 12:yo(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Rf(e)):yo(e);break;default:yo(e)}}function Rf(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];je=l,Pg(l,e)}Gg(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:hl(8,a,a.return),Rf(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,Rf(a));break;default:Rf(a)}e=e.sibling}}function Pg(e,a){for(;je!==null;){var t=je;switch(t.tag){case 0:case 11:case 15:hl(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:rn(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,je=l;else e:for(t=e;je!==null;){l=je;var u=l.sibling,o=l.return;if(zg(l),l===t){je=null;break e}if(u!==null){u.return=o,je=u;break e}je=o}}}var FL={getCacheForType:function(e){var a=$e(Ue),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return $e(Ue).controller.signal}},PL=typeof WeakMap=="function"?WeakMap:Map,$=0,me=null,P=null,X=0,ne=0,Ia=null,al=!1,uo=!1,Hd=!1,Ut=0,Re=0,xl=0,Ul=0,oi=0,Aa=0,Xu=0,Ho=null,ga=null,Er=!1,ki=0,Vg=0,ni=1/0,fi=null,rl=null,ke=0,tt=null,Xl=null,Lt=0,Or=0,Nr=null,Xg=null,qu=null,Hu=null,_u=null,_o=0,zf=null;function za(){return($&2)!==0&&X!==0?X&-X:N.T!==null?Gd():Zm()}function Yg(){if(Aa===0)if((X&536870912)===0||H){var e=$n;$n<<=1,($n&3932160)===0&&($n=262144),Aa=e}else Aa=536870912;return e=la.current,e!==null&&(e.flags|=32),Aa}function Yu(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=ph(Et(e.memoizedProps,t))),Hu===null&&(Hu=[]),Hu.push(a.bind(null,l))}}function La(e,a,t){(e===me&&(ne===2||ne===9)||e.cancelPendingCommit!==null)&&(ju(e,0),tl(e,X,Aa,!1)),nn(e,t),(($&2)===0||e!==me)&&(e===me&&(($&2)===0&&(Ul|=t),Re===4&&tl(e,X,Aa,!1)),bt(e))}function jg(e,a,t){if(($&6)!==0)throw Error(I(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||on(e,a),u=l?YL(e,a):Es(e,a,!0),o=l;do{if(u===0){uo&&!l&&tl(e,a,0,!1);break}else{if(t=e.current.alternate,o&&!VL(t)){u=Es(e,a,!1),o=!1;continue}if(u===2){if(o=a,e.errorRecoveryDisabledLanes&o)var n=0;else n=e.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){a=n;e:{var f=e;u=Ho;var i=f.current.memoizedState.isDehydrated;if(i&&(ju(f,n).flags|=256),n=Es(f,n,!1),n!==2&&n!==6){if(Hd&&!i){f.errorRecoveryDisabledLanes|=o,Ul|=o,u=4;break e}o=ga,ga=u,o!==null&&(ga===null?ga=o:ga.push.apply(ga,o))}u=n}if(o=!1,u!==2)continue}}if(u===1){ju(e,0),tl(e,a,0,!0);break}e:{switch(l=e,o=u,o){case 0:case 1:throw Error(I(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:tl(l,a,Aa,!al);break e;case 2:ga=null;break;case 3:case 5:break;default:throw Error(I(329))}if((a&62914560)===a&&(u=ki+300-Ma(),10<u)){if(tl(l,a,Aa,!al),pi(l,0,!0)!==0)break e;Lt=a,l.timeoutHandle=Pd(em.bind(null,l,t,ga,fi,Er,a,Aa,Ul,Xu,al,o,"Throttled",-0,0),u);break e}em(l,t,ga,fi,Er,a,Aa,Ul,Xu,al,o,null,-0,0)}}break}while(!0);bt(e)}function em(e,a,t,l,u,o,n,f,i,d,p,x,c,v){e.timeoutHandle=-1;var S=a.subtreeFlags,h=(o&335544064)===o;if(x=null,(h||S&8192||(S&16785408)===16785408)&&(x={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vt},ka=null,_g(a,o,x),h&&(S=x,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(S.count++,S.waitingForViewTransition=!0,S=en.bind(S),h.finished.then(S,S))),S=(o&62914560)===o?ki-Ma():(o&4194048)===o?Vg-Ma():0,S=Yy(x,S),S!==null)){Lt=o,e.cancelPendingCommit=S(tm.bind(null,e,a,o,t,l,u,n,f,i,d,p,x,null,c,v)),tl(e,o,n,!d);return}tm(e,a,o,t,l,u,n,f,i,d,p,x)}function VL(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],o=u.getSnapshot;u=u.value;try{if(!Ea(o(),u))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function tl(e,a,t,l){a=Vm(e,a),a&=~oi,a&=~Ul,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var u=a;0<u;){var o=31-Ra(u),n=1<<o;l[o]=-1,u&=~n}t!==0&&Ym(e,t,a)}function Ai(){return($&6)===0?(pn(0,!1),!1):!0}function _d(){if(P!==null){if(ne===0)var e=P.return;else e=P,Mt=Kl=null,Cd(e),Nu=null,jo=0,e=P;for(;e!==null;)Sg(e.alternate,e),e=e.return;P=null}}function ju(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,cy(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Lt=0,_d(),me=e,P=t=Dt(e.current,null),X=a,ne=0,Ia=null,al=!1,uo=on(e,a),Hd=!1,Xu=Aa=oi=Ul=xl=Re=0,ga=Ho=null,Er=!1,Ut=Vm(e,a),xi(),t}function Qg(e,a){q=null,N.H=$f,a===to||a===Si?(a=kp(),ne=3):a===vd?(a=kp(),ne=4):ne=a===Rd?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Ia=a,P===null&&(Re=1,ei(e,Va(a,e.current)))}function Zg(){var e=la.current;return e===null?!0:(X&4194048)===X?ia===null:(X&62914560)===X||(X&536870912)!==0?e===ia:!1}function Kg(){var e=N.H;return N.H=$f,e===null?$f:e}function Jg(){var e=N.A;return N.A=FL,e}function ii(){Re=4,al||(X&4194048)!==X&&la.current!==null||(uo=!0),(xl&134217727)===0&&(Ul&134217727)===0||me===null||tl(me,X,Aa,!1)}function Es(e,a,t){var l=$;$|=2;var u=Kg(),o=Jg();(me!==e||X!==a)&&(fi=null,ju(e,a)),a=!1;var n=Re;e:do try{if(ne!==0&&P!==null){var f=P,i=Ia;switch(ne){case 8:_d(),n=6;break e;case 3:case 2:case 9:case 6:la.current===null&&(a=!0);var d=ne;if(ne=0,Ia=null,Du(e,f,i,d),t&&uo){n=0;break e}break;default:d=ne,ne=0,Ia=null,Du(e,f,i,d)}}XL(),n=Re;break}catch(p){Qg(e,p)}while(!0);return a&&e.shellSuspendCounter++,Mt=Kl=null,$=l,N.H=u,N.A=o,P===null&&(me=null,X=0,xi()),n}function XL(){for(;P!==null;)Wg(P)}function YL(e,a){var t=$;$|=2;var l=Kg(),u=Jg();me!==e||X!==a?(fi=null,ni=Ma()+500,ju(e,a)):uo=on(e,a);e:do try{if(ne!==0&&P!==null){a=P;var o=Ia;a:switch(ne){case 1:ne=0,Ia=null,Du(e,a,o,1);break;case 2:case 9:if(Tp(o)){ne=0,Ia=null,am(a);break}a=function(){ne!==2&&ne!==9||me!==e||(ne=7),bt(e)},o.then(a,a);break e;case 3:ne=7;break e;case 4:ne=5;break e;case 7:Tp(o)?(ne=0,Ia=null,am(a)):(ne=0,Ia=null,Du(e,a,o,7));break;case 5:var n=null;switch(P.tag){case 26:n=P.memoizedState;case 5:case 27:var f=P;if(n?Ch(n):f.stateNode.complete){ne=0,Ia=null;var i=f.sibling;if(i!==null)P=i;else{var d=f.return;d!==null?(P=d,Mi(d)):P=null}break a}}ne=0,Ia=null,Du(e,a,o,5);break;case 6:ne=0,Ia=null,Du(e,a,o,6);break;case 8:_d(),Re=6;break e;default:throw Error(I(462))}}jL();break}catch(p){Qg(e,p)}while(!0);return Mt=Kl=null,N.H=l,N.A=u,$=t,P!==null?0:(me=null,X=0,xi(),Re)}function jL(){for(;P!==null&&!r0();)Wg(P)}function Wg(e){var a=yg(e.alternate,e,Ut);e.memoizedProps=e.pendingProps,a===null?Mi(e):P=a}function am(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=Pp(t,a,a.pendingProps,a.type,void 0,X);break;case 11:a=Pp(t,a,a.pendingProps,a.type.render,a.ref,X);break;case 5:Cd(a);var l=a;l===Ze&&(H?(Yf(l),l.tag===5&&l.stateNode!=null&&(Le=l.stateNode)):(Yf(l),H=!0));default:Sg(t,a),a=P=bv(a,Ut),a=yg(t,a,Ut)}e.memoizedProps=e.pendingProps,a===null?Mi(e):P=a}function Du(e,a,t,l){Mt=Kl=null,Cd(a),Nu=null,jo=0;var u=a.return;try{if(OL(e,u,a,t,X)){Re=1,ei(e,Va(t,e.current)),P=null;return}}catch(o){if(u!==null)throw P=u,o;Re=1,ei(e,Va(t,e.current)),P=null;return}a.flags&32768?(H||l===1?e=!0:uo||(X&536870912)!==0?e=!1:(al=e=!0,(l===2||l===9||l===3||l===6)&&(l=la.current,l!==null&&l.tag===13&&(l.flags|=16384))),$g(a,e)):Mi(a)}function Mi(e){var a=e;do{if((a.flags&32768)!==0){$g(a,al);return}e=a.return;var t=qL(a.alternate,a,Ut);if(t!==null){P=t;return}if(a=a.sibling,a!==null){P=a;return}P=a=e}while(a!==null);Re===0&&(Re=5)}function $g(e,a){do{var t=HL(e.alternate,e);if(t!==null){t.flags&=32767,P=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){P=e;return}P=e=t}while(e!==null);Re=6,P=null}function tm(e,a,t,l,u,o,n,f,i,d,p,x){e.cancelPendingCommit=null;do Di();while(ke!==0);if(($&6)!==0)throw Error(I(327));if(a!==null){if(a===e.current)throw Error(I(177));e===me&&(P=me=null,X=0),Xl=a,tt=e,Lt=t,Nr=u,Xg=l,QL(e,a,t,n,f,i,x)}}function QL(e,a,t,l,u,o,n){var f=a.lanes|a.childLanes;if(Or=f,f|=sd,y0(e,t,f,l,u,o),Hu=null,(t&335544064)===t?(_u=bL(e),l=10262):(_u=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,ey(Gf,function(){return Hr(),null})):(e.callbackNode=null,e.callbackPriority=0),li=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=N.T,N.T=null,u=ee.p,ee.p=2,o=$,$|=4;try{_L(e,a,t)}finally{$=o,ee.p=u,N.T=l}}ke=1,li?qu=xy(n,e.containerInfo,_u,Br,Ur,KL,qr,Hr,ZL,null,null):(Br(),Ur(),qr())}function ZL(e){if(ke!==0){var a=tt.onRecoverableError;a(e,{componentStack:null})}}function KL(){ke===3&&(ke=0,qg(Xl,tt),ke=4)}function Br(){if(ke===1){ke=0;var e=tt,a=Xl,t=Lt,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=N.T,N.T=null;var u=ee.p;ee.p=2;var o=$;$|=4;try{ko=ui=!1,Bg(a,e,t),t=Pr;var n=mv(e.containerInfo),f=t.focusedElem,i=t.selectionRange;if(n!==f&&f&&f.ownerDocument&&pv(f.ownerDocument.documentElement,f)){if(i!==null&&id(f)){var d=i.start,p=i.end;if(p===void 0&&(p=d),"selectionStart"in f)f.selectionStart=d,f.selectionEnd=Math.min(p,f.value.length);else{var x=f.ownerDocument||document,c=x&&x.defaultView||window;if(c.getSelection){var v=c.getSelection(),S=f.textContent.length,h=Math.min(i.start,S),C=i.end===void 0?h:Math.min(i.end,S);!v.extend&&h>C&&(n=C,C=h,h=n);var m=xp(f,h),s=xp(f,C);if(m&&s&&(v.rangeCount!==1||v.anchorNode!==m.node||v.anchorOffset!==m.offset||v.focusNode!==s.node||v.focusOffset!==s.offset)){var g=x.createRange();g.setStart(m.node,m.offset),v.removeAllRanges(),h>C?(v.addRange(g),v.extend(s.node,s.offset)):(g.setEnd(s.node,s.offset),v.addRange(g))}}}}for(x=[],v=f;v=v.parentNode;)v.nodeType===1&&x.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<x.length;f++){var y=x[f];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Wu=!!Fr,Pr=Fr=null}finally{$=o,ee.p=u,N.T=l}}e.current=a,ke=2}}function Ur(){if(ke===2){ke=0;var e=tt,a=Xl,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=N.T,N.T=null;var l=ee.p;ee.p=2;var u=$;$|=4;try{Dg(e,a.alternate,a)}finally{$=u,ee.p=l,N.T=t}}ke=3}}function qr(){if(ke===4||ke===3){ke=0;var e=qu;qu=null,d0();var a=tt,t=Xl,l=Lt,u=Xg,o=(l&335544064)===l?10262:10256;if((t.subtreeFlags&o)!==0||(t.flags&o)!==0?ke=5:(ke=0,Xl=tt=null,eh(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(rl=null),td(l),t=t.stateNode,Da&&typeof Da.onCommitFiberRoot=="function")try{Da.onCommitFiberRoot(un,t,void 0,(t.current.flags&128)===128)}catch{}if(u!==null){t=N.T,o=ee.p,ee.p=2,N.T=null;try{for(var n=a.onRecoverableError,f=0;f<u.length;f++){var i=u[f];n(i.value,{componentStack:i.stack})}}finally{N.T=t,ee.p=o}}if(u=Hu,n=_u,_u=null,u!==null&&(Hu=null,n===null&&(n=[]),e!==null))for(i=0;i<u.length;i++)t=(0,u[i])(n),t!==void 0&&e.finished.finally(t);(Lt&3)!==0&&Di(),bt(a),o=a.pendingLanes,(l&261930)!==0&&(o&42)!==0?a===zf?_o++:(_o=0,zf=a):(_o=0,zf=null),pn(0,!1)}}function eh(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,rn(a)))}function Di(){return qu!==null&&(qu.skipTransition(),qu=null),Br(),Ur(),qr(),Hr()}function Hr(){if(ke!==5)return!1;var e=tt,a=Or;Or=0;var t=td(Lt),l=N.T,u=ee.p;try{ee.p=32>t?32:t,N.T=null,t=Nr,Nr=null;var o=tt,n=Lt;if(ke=0,Xl=tt=null,Lt=0,($&6)!==0)throw Error(I(331));var f=$;if($|=4,Fg(o.current),Hg(o,o.current,n,t),$=f,pn(0,!1),Da&&typeof Da.onPostCommitFiberRoot=="function")try{Da.onPostCommitFiberRoot(un,o)}catch{}return!0}finally{ee.p=u,N.T=l,eh(e,a)}}function lm(e,a,t){a=Va(t,a),a=xr(e.stateNode,a,2),e=fl(e,a,2),e!==null&&(nn(e,2),bt(e))}function ie(e,a,t){if(e.tag===3)lm(e,e,t);else for(;a!==null;){if(a.tag===3){lm(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(rl===null||!rl.has(l))){e=Va(t,e),t=vg(2),l=fl(a,t,2),l!==null&&(gg(t,l,a,e),nn(l,2),bt(l));break}}a=a.return}}function Os(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new PL;var u=new Set;l.set(a,u)}else u=l.get(a),u===void 0&&(u=new Set,l.set(a,u));u.has(t)||(Hd=!0,u.add(t),e=JL.bind(null,e,a,t),a.then(e,e))}function JL(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,me===e&&(X&t)===t&&((Re===4||Re===3&&(X&62914560)===X&&300>Ma()-ki)&&($&2)===0?ju(e,0):oi|=t,Xu===X&&(Xu=0)),bt(e)}function ah(e,a){a===0&&(a=Xm()),e=Zl(e,a),e!==null&&(nn(e,a),bt(e))}function WL(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),ah(e,t)}function $L(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(I(314))}l!==null&&l.delete(a),ah(e,t)}function ey(e,a){return ed(e,a)}var Qu=null,xu=null,_r=!1,si=!1,Ns=!1,ll=0;function bt(e){e!==xu&&e.next===null&&(xu===null?Qu=xu=e:xu=xu.next=e),si=!0,_r||(_r=!0,ty())}function pn(e,a){if(!Ns&&si){Ns=!0;do for(var t=!1,l=Qu;l!==null;){if(!a)if(e!==0){var u=l.pendingLanes;if(u===0)var o=0;else{var n=l.suspendedLanes,f=l.pingedLanes;o=(1<<31-Ra(42|e)+1)-1,o&=u&~(n&~f),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(t=!0,um(l,o))}else o=X,o=pi(l,l===me?o:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(o&3)===0||on(l,o)||(t=!0,um(l,o));l=l.next}while(t);Ns=!1}}function ay(){th()}function th(){si=_r=!1;var e=0;ll!==0&&dy()&&(e=ll);for(var a=Ma(),t=null,l=Qu;l!==null;){var u=l.next,o=lh(l,a);o===0?(l.next=null,t===null?Qu=u:t.next=u,u===null&&(xu=t)):(t=l,(e!==0||(o&3)!==0)&&(si=!0)),l=u}ke!==0&&ke!==5||pn(e,!1),ll!==0&&(ll=0)}function lh(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var n=31-Ra(o),f=1<<n,i=u[n];i===-1?((f&t)===0||(f&l)!==0)&&(u[n]=L0(f,a)):i<=a&&(e.expiredLanes|=f),o&=~f}if(a=me,t=X,t=pi(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(ne===2||ne===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&ps(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||on(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&ps(l),td(t)){case 2:case 8:t=Fm;break;case 32:t=Gf;break;case 268435456:t=Pm;break;default:t=Gf}return l=uh.bind(null,e),t=ed(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&ps(l),e.callbackPriority=2,e.callbackNode=null,2}function uh(e,a){if(ke!==0&&ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Di()&&e.callbackNode!==t)return null;var l=X;return l=pi(e,e===me?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(jg(e,l,a),lh(e,Ma()),e.callbackNode!=null&&e.callbackNode===t?uh.bind(null,e):null)}function um(e,a){if(Di())return null;jg(e,a,!0)}function ty(){py(function(){($&6)!==0?ed(Gm,ay):th()})}function Gd(){if(ll===0){var e=Gl;e===0&&(e=Wn,Wn<<=1,(Wn&261888)===0&&(Wn=256)),ll=e}return ll}function om(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:yf(e)}function ly(e,a,t,l,u){if(a==="submit"&&t&&t.stateNode===u){var o=om((u[Sa]||null).action),n=l.submitter;n&&(a=(a=n[Sa]||null)?om(a.formAction):n.getAttribute("formAction"),a!==null&&(o=a,n=null));var f=new vi("action","action",null,l,u);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ll!==0){var i=new FormData(u,n);gr(t,{pending:!0,data:i,method:u.method,action:o},null,i)}}else typeof o=="function"&&(f.preventDefault(),i=new FormData(u,n),gr(t,{pending:!0,data:i,method:u.method,action:o},o,i))},currentTarget:u}]})}}for(mf=0;mf<or.length;mf++)vf=or[mf],nm=vf.toLowerCase(),fm=vf[0].toUpperCase()+vf.slice(1),lt(nm,"on"+fm);var vf,nm,fm,mf;lt(gv,"onAnimationEnd");lt(hv,"onAnimationIteration");lt(xv,"onAnimationStart");lt("dblclick","onDoubleClick");lt("focusin","onFocus");lt("focusout","onBlur");lt(mL,"onTransitionRun");lt(vL,"onTransitionStart");lt(gL,"onTransitionCancel");lt(Lv,"onTransitionEnd");Fu("onMouseEnter",["mouseout","mouseover"]);Fu("onMouseLeave",["mouseout","mouseover"]);Fu("onPointerEnter",["pointerout","pointerover"]);Fu("onPointerLeave",["pointerout","pointerover"]);jl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jl("onBeforeInput",["compositionend","keypress","textInput","paste"]);jl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko));function oh(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],u=l.event;l=l.listeners;e:{var o=void 0;if(a)for(var n=l.length-1;0<=n;n--){var f=l[n],i=f.instance,d=f.currentTarget;if(f=f.listener,i!==o&&u.isPropagationStopped())break e;o=f,u.currentTarget=d;try{o(u)}catch(p){Pf(p)}u.currentTarget=null,o=i}else for(n=0;n<l.length;n++){if(f=l[n],i=f.instance,d=f.currentTarget,f=f.listener,i!==o&&u.isPropagationStopped())break e;o=f,u.currentTarget=d;try{o(u)}catch(p){Pf(p)}u.currentTarget=null,o=i}}}}function F(e,a){var t=a[ap];t===void 0&&(t=a[ap]=new Set);var l=e+"__bubble";t.has(l)||(nh(a,e,2,!1),t.add(l))}function Bs(e,a,t){var l=0;a&&(l|=4),nh(t,e,l,a)}var gf="_reactListening"+Math.random().toString(36).slice(2);function Fd(e){if(!e[gf]){e[gf]=!0,Jm.forEach(function(t){t!=="selectionchange"&&(uy.has(t)||Bs(t,!1,e),Bs(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[gf]||(a[gf]=!0,Bs("selectionchange",!1,a))}}function nh(e,a,t,l){switch(Dh(a)){case 2:var u=Ky;break;case 8:u=Jy;break;default:u=Zd}t=u.bind(null,a,t,e),u=void 0,!ar||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(a,t,{capture:!0,passive:u}):e.addEventListener(a,t,!0):u!==void 0?e.addEventListener(a,t,{passive:u}):e.addEventListener(a,t,!1)}function Us(e,a,t,l,u){var o=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var n=l.tag;if(n===3||n===4){var f=l.stateNode.containerInfo;if(f===u)break;if(n===4)for(n=l.return;n!==null;){var i=n.tag;if((i===3||i===4)&&n.stateNode.containerInfo===u)return;n=n.return}for(;f!==null;){if(n=Rl(f),n===null)return;if(i=n.tag,i===5||i===6||i===26||i===27){l=o=n;continue e}f=f.parentNode}}l=l.return}ov(function(){var d=o,p=ud(t),x=[];e:{var c=yv.get(e);if(c!==void 0){var v=vi,S=e;switch(e){case"keypress":if(bf(t)===0)break e;case"keydown":case"keyup":v=V0;break;case"focusin":S="focus",v=Ls;break;case"focusout":S="blur",v=Ls;break;case"beforeblur":case"afterblur":v=Ls;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=sp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=z0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Z0;break;case gv:case hv:case xv:v=N0;break;case Lv:v=J0;break;case"scroll":case"scrollend":v=D0;break;case"wheel":v=$0;break;case"copy":case"cut":case"paste":v=U0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=dp;break;case"submit":v=j0;break;case"toggle":case"beforetoggle":v=aL}var h=(a&4)!==0,C=!h&&(e==="scroll"||e==="scrollend"),m=h?c!==null?c+"Capture":null:c;h=[];for(var s=d,g;s!==null;){var y=s;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||m===null||(y=Fo(s,m),y!=null&&h.push(Jo(s,y,g))),C)break;s=s.return}0<h.length&&(c=new v(c,S,null,t,p),x.push({event:c,listeners:h}))}}if((a&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",c=e==="mouseout"||e==="pointerout",v&&t!==er&&(S=t.relatedTarget||t.fromElement)&&(Rl(S)||S[eo]))break e;(c||v)&&(S=p.window===p?p:(v=p.ownerDocument)?v.defaultView||v.parentWindow:window,c?(v=t.relatedTarget||t.toElement,c=d,v=v?Rl(v):null,v!==null&&(C=ln(v),h=v.tag,v!==C||h!==5&&h!==27&&h!==6)&&(v=null)):(c=null,v=d),c!==v&&(h=sp,y="onMouseLeave",m="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(h=dp,y="onPointerLeave",m="onPointerEnter",s="pointer"),C=c==null?S:wo(c),g=v==null?S:wo(v),S=new h(y,s+"leave",c,t,p),S.target=C,S.relatedTarget=g,y=null,Rl(p)===d&&(h=new h(m,s+"enter",v,t,p),h.target=g,h.relatedTarget=C,y=h),C=y,h=c&&v?Fs(c,v,oy):null,c!==null&&im(x,S,c,h,!1),v!==null&&C!==null&&im(x,C,v,h,!0)))}e:{if(c=d?wo(d):window,v=c.nodeName&&c.nodeName.toLowerCase(),v==="select"||v==="input"&&c.type==="file")var L=vp;else if(mp(c))if(dv)L=dL;else{L=sL;var w=iL}else v=c.nodeName,!v||v.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?d&&ld(d.elementType)&&(L=vp):L=rL;if(L&&(L=L(e,d))){rv(x,L,t,p);break e}w&&w(e,c,d)}switch(w=d?wo(d):window,e){case"focusin":(mp(w)||w.contentEditable==="true")&&(Iu=w,lr=d,Do=null);break;case"focusout":Do=lr=Iu=null;break;case"mousedown":ur=!0;break;case"contextmenu":case"mouseup":case"dragend":ur=!1,Lp(x,t,p);break;case"selectionchange":if(pL)break;case"keydown":case"keyup":Lp(x,t,p)}var b;if(fd)e:{switch(e){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else Cu?iv(e,t)&&(k="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(k="onCompositionStart");k&&(fv&&t.locale!=="ko"&&(Cu||k!=="onCompositionStart"?k==="onCompositionEnd"&&Cu&&(b=nv()):($t=p,od="value"in $t?$t.value:$t.textContent,Cu=!0)),w=ri(d,k),0<w.length&&(k=new rp(k,e,null,t,p),x.push({event:k,listeners:w}),b?k.data=b:(b=sv(t),b!==null&&(k.data=b)))),(b=lL?uL(e,t):oL(e,t))&&(k=ri(d,"onBeforeInput"),0<k.length&&(w=new rp("onBeforeInput","beforeinput",null,t,p),x.push({event:w,listeners:k}),w.data=b)),ly(x,e,d,t,p)}oh(x,a)})}function Jo(e,a,t){return{instance:e,listener:a,currentTarget:t}}function ri(e,a){for(var t=a+"Capture",l=[];e!==null;){var u=e,o=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||o===null||(u=Fo(e,t),u!=null&&l.unshift(Jo(e,u,o)),u=Fo(e,a),u!=null&&l.push(Jo(e,u,o))),e.tag===3)return l;e=e.return}return[]}function oy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function im(e,a,t,l,u){for(var o=a._reactName,n=[];t!==null&&t!==l;){var f=t,i=f.alternate,d=f.stateNode;if(f=f.tag,i!==null&&i===l)break;f!==5&&f!==26&&f!==27||d===null||(i=d,u?(d=Fo(t,o),d!=null&&n.unshift(Jo(t,d,i))):u||(d=Fo(t,o),d!=null&&n.push(Jo(t,d,i)))),t=t.return}n.length!==0&&e.push({event:a,listeners:n})}var ny=/\r\n?/g,fy=/\u0000|\uFFFD/g;function sm(e){return(typeof e=="string"?e:""+e).replace(ny,`
`).replace(fy,"")}function fh(e,a){return a=sm(a),sm(e)===a}function fe(e,a,t,l,u,o){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||Pu(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&Pu(e,""+l);else return;break;case"className":af(e,"class",l);break;case"tabIndex":af(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":af(e,t,l);break;case"style":uv(e,l,o);return;case"data":if(a!=="object"){af(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=yf(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(t==="formAction"?(a!=="input"&&fe(e,a,"name",u.name,u,null),fe(e,a,"formEncType",u.formEncType,u,null),fe(e,a,"formMethod",u.formMethod,u,null),fe(e,a,"formTarget",u.formTarget,u,null)):(fe(e,a,"encType",u.encType,u,null),fe(e,a,"method",u.method,u,null),fe(e,a,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=yf(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=vt);return;case"onScroll":l!=null&&F("scroll",e);return;case"onScrollEnd":l!=null&&F("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(I(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(I(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=yf(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":F("beforetoggle",e),F("toggle",e),Lf(e,"popover",l);break;case"xlinkActuate":Tt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Tt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Tt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Tt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Tt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Tt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Tt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Tt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Tt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Lf(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=A0.get(t)||t,Lf(e,t,l);else return}Z=!0}function Gr(e,a,t,l,u,o){switch(t){case"style":uv(e,l,o);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(I(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(I(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")Pu(e,l);else if(typeof l=="number"||typeof l=="bigint")Pu(e,""+l);else return;break;case"onScroll":l!=null&&F("scroll",e);return;case"onScrollEnd":l!=null&&F("scrollend",e);return;case"onClick":l!=null&&(e.onclick=vt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Wm.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),o=t.slice(2,u?t.length-7:void 0),a=e[Sa]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(o,a,u),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(o,l,u);break e}Z=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):Lf(e,t,l)}return}Z=!0}function ta(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":F("error",e),F("load",e);var l=!1,u=!1,o;for(o in t)if(t.hasOwnProperty(o)){var n=t[o];if(n!=null)switch(o){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(I(137,a));default:fe(e,a,o,n,t,null)}}u&&fe(e,a,"srcSet",t.srcSet,t,null),l&&fe(e,a,"src",t.src,t,null);return;case"input":F("invalid",e);var f=o=n=u=null,i=null,d=null;for(l in t)if(t.hasOwnProperty(l)){var p=t[l];if(p!=null)switch(l){case"name":u=p;break;case"type":n=p;break;case"checked":i=p;break;case"defaultChecked":d=p;break;case"value":o=p;break;case"defaultValue":f=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(I(137,a));break;default:fe(e,a,l,p,t,null)}}av(e,o,f,i,d,n,u,!1);return;case"select":F("invalid",e),l=n=o=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":o=f;break;case"defaultValue":n=f;break;case"multiple":l=f;default:fe(e,a,u,f,t,null)}a=o,t=n,e.multiple=!!l,a!=null?zu(e,!!l,a,!1):t!=null&&zu(e,!!l,t,!0);return;case"textarea":F("invalid",e),o=u=l=null;for(n in t)if(t.hasOwnProperty(n)&&(f=t[n],f!=null))switch(n){case"value":l=f;break;case"defaultValue":u=f;break;case"children":o=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(I(91));break;default:fe(e,a,n,f,t,null)}lv(e,l,u,o);return;case"option":for(i in t)if(t.hasOwnProperty(i)&&(l=t[i],l!=null))switch(i){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:fe(e,a,i,l,t,null)}return;case"dialog":F("beforetoggle",e),F("toggle",e),F("cancel",e),F("close",e);break;case"iframe":case"object":F("load",e);break;case"video":case"audio":for(l=0;l<Ko.length;l++)F(Ko[l],e);break;case"image":F("error",e),F("load",e);break;case"details":F("toggle",e);break;case"embed":case"source":case"link":F("error",e),F("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in t)if(t.hasOwnProperty(d)&&(l=t[d],l!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(I(137,a));default:fe(e,a,d,l,t,null)}return;default:if(ld(a)){for(p in t)t.hasOwnProperty(p)&&(l=t[p],l!==void 0&&Gr(e,a,p,l,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(l=t[f],l!=null&&fe(e,a,f,l,t,null))}var iy={};function sy(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,o=null,n=null,f=null,i=null,d=null,p=null;for(v in t){var x=t[v];if(t.hasOwnProperty(v)&&x!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":i=x;default:l.hasOwnProperty(v)||fe(e,a,v,null,l,x)}}for(var c in l){var v=l[c];if(x=t[c],l.hasOwnProperty(c)&&(v!=null||x!=null))switch(c){case"type":v!==x&&(Z=!0),o=v;break;case"name":v!==x&&(Z=!0),u=v;break;case"checked":v!==x&&(Z=!0),d=v;break;case"defaultChecked":v!==x&&(Z=!0),p=v;break;case"value":v!==x&&(Z=!0),n=v;break;case"defaultValue":v!==x&&(Z=!0),f=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(I(137,a));break;default:v!==x&&fe(e,a,c,v,l,x)}}$s(e,n,f,i,d,p,o,u);return;case"select":v=n=f=c=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null)switch(o){case"value":break;case"multiple":v=i;default:l.hasOwnProperty(o)||fe(e,a,o,null,l,i)}for(u in l)if(o=l[u],i=t[u],l.hasOwnProperty(u)&&(o!=null||i!=null))switch(u){case"value":o!==i&&(Z=!0),c=o;break;case"defaultValue":o!==i&&(Z=!0),f=o;break;case"multiple":o!==i&&(Z=!0),n=o;default:o!==i&&fe(e,a,u,o,l,i)}a=f,t=n,l=v,c!=null?zu(e,!!t,c,!1):!!l!=!!t&&(a!=null?zu(e,!!t,a,!0):zu(e,!!t,t?[]:"",!1));return;case"textarea":v=c=null;for(f in t)if(u=t[f],t.hasOwnProperty(f)&&u!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:fe(e,a,f,null,l,u)}for(n in l)if(u=l[n],o=t[n],l.hasOwnProperty(n)&&(u!=null||o!=null))switch(n){case"value":u!==o&&(Z=!0),c=u;break;case"defaultValue":u!==o&&(Z=!0),v=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(I(91));break;default:u!==o&&fe(e,a,n,u,l,o)}tv(e,c,v);return;case"option":for(var S in t)if(c=t[S],t.hasOwnProperty(S)&&c!=null&&!l.hasOwnProperty(S))switch(S){case"selected":e.selected=!1;break;default:fe(e,a,S,null,l,c)}for(i in l)if(c=l[i],v=t[i],l.hasOwnProperty(i)&&c!==v&&(c!=null||v!=null))switch(i){case"selected":c!==v&&(Z=!0),e.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:fe(e,a,i,c,l,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var h in t)c=t[h],t.hasOwnProperty(h)&&c!=null&&!l.hasOwnProperty(h)&&fe(e,a,h,null,l,c);for(d in l)if(c=l[d],v=t[d],l.hasOwnProperty(d)&&c!==v&&(c!=null||v!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(I(137,a));break;default:fe(e,a,d,c,l,v)}return;default:if(ld(a)){for(var C in t)c=t[C],t.hasOwnProperty(C)&&c!==void 0&&!l.hasOwnProperty(C)&&Gr(e,a,C,void 0,l,c);for(p in l)c=l[p],v=t[p],!l.hasOwnProperty(p)||c===v||c===void 0&&v===void 0||Gr(e,a,p,c,l,v);return}}for(var m in t)c=t[m],t.hasOwnProperty(m)&&c!=null&&!l.hasOwnProperty(m)&&fe(e,a,m,null,l,c);for(x in l)c=l[x],v=t[x],!l.hasOwnProperty(x)||c===v||c==null&&v==null||fe(e,a,x,c,l,v)}function rm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ry(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],o=u.transferSize,n=u.initiatorType,f=u.duration;if(o&&f&&rm(n)){for(n=0,f=u.responseEnd,l+=1;l<t.length;l++){var i=t[l],d=i.startTime;if(d>f)break;var p=i.transferSize,x=i.initiatorType;p&&rm(x)&&(i=i.responseEnd,n+=p*(i<f?1:(f-d)/(i-d)))}if(--l,a+=8*(o+n)/(u.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Fr=null,Pr=null;function Wo(e){return e.nodeType===9?e:e.ownerDocument}function dm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ih(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function sh(e,a,t,l){return t=Wo(t).createElement(e),t[We]=l,t[Sa]=a,ta(t,e,a),Qe(t),t}function Vr(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var qs=null;function dy(){var e=window.event;return e&&e.type==="popstate"?e===qs?!1:(qs=e,!0):(qs=null,!1)}var Pd=typeof setTimeout=="function"?setTimeout:void 0,cy=typeof clearTimeout=="function"?clearTimeout:void 0,cm=typeof Promise=="function"?Promise:void 0,pm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pd,py=typeof queueMicrotask=="function"?queueMicrotask:typeof cm<"u"?function(e){return cm.resolve(null).then(e).catch(my)}:Pd;function my(e){setTimeout(function(){throw e})}function yl(e){return e==="head"}function mm(e,a){var t=a,l=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(u),$u(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")_s(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,_s(t);for(var o=t.firstChild;o;){var n=o.nextSibling,f=o.nodeName;o[fn]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&o.rel.toLowerCase()==="stylesheet"||t.removeChild(o),o=n}}else t==="body"&&_s(e.ownerDocument.body);t=u}while(t);$u(a)}function vm(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function rh(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var u=l=0;u<a.length;u++){var o=a[u];0<o.width&&0<o.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function dh(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function ch(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Xr(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return ch(a,t,e)}function vy(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return ch(a,t,e)}function gy(e){return e.documentElement.clientHeight}function hy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function xy(e,a,t,l,u,o,n,f,i){var d=a.nodeType===9?a:a.ownerDocument;try{var p=d.startViewTransition({update:function(){var c=d.defaultView,v=c.navigation&&c.navigation.transition,S=d.fonts.status;l();var h=[];if(S==="loaded"&&(gy(d),d.fonts.status==="loading"&&h.push(d.fonts.ready)),S=h.length,e!==null)for(var C=e.suspenseyImages,m=0,s=0;s<C.length;s++){var g=C[s];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<c.innerHeight&&y.left<c.innerWidth){if(m+=Ih(g),m>Nf){h.length=S;break}g=new Promise(hy.bind(g)),h.push(g)}}}if(0<h.length)return c=Promise.race([Promise.all(h),new Promise(function(L){return setTimeout(L,500)})]).then(u,u),(v?Promise.allSettled([v.finished,c]):c).then(o,o);if(u(),v)return v.finished.then(o,o);o()},types:t});d.__reactViewTransition=p;var x=[];return p.ready.then(function(){for(var c=d.documentElement.getAnimations({subtree:!0}),v=0;v<c.length;v++){var S=c[v],h=S.effect,C=h.pseudoElement;if(C!=null&&C.startsWith("::view-transition")){x.push(S),S=h.getKeyframes();for(var m=C=void 0,s=!0,g=0;g<S.length;g++){var y=S[g],L=y.width;if(C===void 0)C=L;else if(C!==L){s=!1;break}if(L=y.height,m===void 0)m=L;else if(m!==L){s=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}s&&C!==void 0&&m!==void 0&&(h.setKeyframes(S),s=getComputedStyle(h.target,h.pseudoElement),s.width!==C||s.height!==m)&&(s=S[0],s.width=C,s.height=m,s=S[S.length-1],s.width=C,s.height=m,h.setKeyframes(S))}}n()},function(c){d.__reactViewTransition===p&&(d.__reactViewTransition=null);try{if(typeof c=="object"&&c!==null)switch(c.name){case"InvalidStateError":(c.message==="View transition was skipped because document visibility state is hidden."||c.message==="Skipping view transition because document visibility state has become hidden."||c.message==="Skipping view transition because viewport size changed."||c.message==="Transition was aborted because of invalid state")&&(c=null)}c!==null&&i(c)}finally{l(),u(),n()}}),p.finished.finally(function(){for(var c=0;c<x.length;c++)x[c].cancel();d.__reactViewTransition===p&&(d.__reactViewTransition=null),f()}),p}catch{return l(),u(),n(),null}}function zl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}zl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:ve({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};zl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],u=0;u<t.length;u++){var o=t[u].effect;o!==null&&o.target===e&&o.pseudoElement===a&&l.push(t[u])}return l};zl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ph(e){return{name:e,group:new zl("group",e),imagePair:new zl("image-pair",e),old:new zl("old",e),new:new zl("new",e)}}function Oa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Oa.prototype.addEventListener=function(e,a,t){var l=null,u=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(mh(o,e,a,t)===-1){var n=this,f=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(i){n.removeEventListener(e,a,t),typeof a=="function"?a.call(this,i):a.handleEvent(i)}),l!==null&&(u=n.removeEventListener.bind(n,e,a,t),l.addEventListener("abort",u,{once:!0}),u=l.removeEventListener.bind(l,"abort",u)),l=Zu(t),o.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:f,cleanup:u}),ya(this._fragmentFiber.child,!1,Ly,e,f,l)}this._eventListeners=o}};function Ly(e,a,t,l){return Pe(e).addEventListener(a,t,l),!1}Oa.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=mh(l,e,a,t),a!==-1)){var u=l[a];t=u.attachedListener;var o=u.cleanup;u=Zu(u.optionsOrUseCapture),ya(this._fragmentFiber.child,!1,yy,e,t,u),l.splice(a,1),o!==null&&o()}};function yy(e,a,t,l){return Pe(e).removeEventListener(a,t,l),!1}function Zu(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function mh(e,a,t,l){if(e.length===0)return-1;l=gm(l);for(var u=0;u<e.length;u++){var o=e[u];if(o.type===a&&o.listener===t&&gm(o.optionsOrUseCapture)===l)return u}return-1}Oa.prototype.dispatchEvent=function(e){var a=Yl(this._fragmentFiber);if(a===null)return!0;a=Pe(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var u=0;u<t.length;u++){var o=t[u];l.addEventListener(o.type,o.attachedListener,Zu(o.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(u=0;u<t.length;u++)o=t[u],l.removeEventListener(o.type,o.attachedListener,Zu(o.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)};Oa.prototype.focus=function(e){ya(this._fragmentFiber.child,!0,vh,e,void 0,void 0)};function vh(e,a){return e.tag===6?!1:(e=Pe(e),zy(e,a))}Oa.prototype.focusLast=function(e){var a=[];ya(this._fragmentFiber.child,!0,Vd,a,void 0,void 0);for(var t=a.length-1;0<=t&&!vh(a[t],e);t--);};function Vd(e,a){return a.push(e),!1}Oa.prototype.blur=function(){var e=Yl(this._fragmentFiber);e!==null&&(e=Pe(e),e=Wo(e).activeElement,e!==null&&ya(this._fragmentFiber.child,!1,Sy,e,void 0,void 0))};function Sy(e,a){return e.tag===6?!1:(e=Pe(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Oa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ya(this._fragmentFiber.child,!1,by,e,void 0,void 0)};function by(e,a){return e.tag===6||(e=Pe(e),a.observe(e)),!1}Oa.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),ya(this._fragmentFiber.child,!1,Cy,e,void 0,void 0);for(var t=a=0;t<at.length;t++){var l=at[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):at[a++]=l}at.length=a}};function Cy(e,a){return e.tag===6||(e=Pe(e),a.unobserve(e)),!1}var at=[],Hs=!1;function Iy(e,a,t){at.push({fragmentInstance:e,observer:a,instance:t}),Hs||(Hs=!0,Ey(function(){Hs=!1;var l=at;at=[];for(var u=0;u<l.length;u++){var o=l[u];o.observer.unobserve(o.instance)}}))}Oa.prototype.getClientRects=function(){var e=[];return ya(this._fragmentFiber.child,!1,wy,e,void 0,void 0),e};function wy(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=Pe(e),a.push.apply(a,e.getClientRects());return!1}Oa.prototype.getRootNode=function(e){var a=Yl(this._fragmentFiber);return a===null?this:Pe(a).getRootNode(e)};Oa.prototype.compareDocumentPosition=function(e){var a=Yl(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];ya(this._fragmentFiber.child,!1,Vd,t,void 0,void 0);var l=Pe(a);if(t.length===0){if(t=l,Zc(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var u=l=t.compareDocumentPosition(e);return t===e?u=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Um(a)[1],t===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=Pe(t).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=Pe(t[0]),u=Pe(t[t.length-1]);var o=Zc(this._fragmentFiber)?a.parentElement:l;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var n=a.compareDocumentPosition(e),f=u.compareDocumentPosition(e),i=n&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&o&&n&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||o&&u===e||i||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!o&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:n,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ty(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ty(e,a,t,l,u){var o=Rl(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){t=!0;break e}o=o.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=u.ownerDocument,u===o||u===o.documentElement||u===o.body;e:{for(o=a,a=Yl(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===t)&&(a=Fs(t,o,Kc),a===null?a=!1:(ya(a,!0,t0,o,t),o=Lu,Lu=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===l)&&(a=Fs(l,o,Kc),a===null?a=!1:(ya(a,!0,l0,o,l),o=Lu,Gs=Lu=null,a=o!==null)),a):!1}function hm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Oa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(I(566));var a=[];ya(this._fragmentFiber.child,!1,Vd,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=Um(this._fragmentFiber);if(l=t?l[1]||l[0]||Yl(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=Pe(l),hm(e,t);return}if(l=Pe(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var u=a[l];u.tag===6?(u=Pe(u),hm(u,t)):Pe(u).scrollIntoView(e),l+=t?-1:1}};function ky(e,a){return e=Pe(e),gh(e,a),!1}function gh(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function hh(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.addEventListener(u.type,u.attachedListener,Zu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){for(var n=0,f=0;f<at.length;f++){var i=at[f];(i.fragmentInstance!==a||i.observer!==o||i.instance!==e)&&(at[n++]=i)}at.length=n,o.observe(e)}),gh(e,a))}function Ay(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.removeEventListener(u.type,u.attachedListener,Zu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){typeof o.rootMargin=="string"?Iy(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Yr(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Yr(t),mi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function My(e,a,t,l){for(;e.nodeType===1;){var u=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[fn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Ya(e.nextSibling),e===null)break}return null}function Dy(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ya(e.nextSibling),e===null))return null;return e}function xh(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ya(e.nextSibling),e===null))return null;return e}function jr(e){return e.data==="$?"||e.data==="$~"}function Xd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ry(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ya(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Qr=null;function xm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ya(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Lm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function zy(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function Ey(e){pm(function(){pm(function(a){return e(a)})})}function Lh(e,a,t){switch(a=Wo(t),e){case"html":if(e=a.documentElement,!e)throw Error(I(452));return e;case"head":if(e=a.head,!e)throw Error(I(453));return e;case"body":if(e=a.body,!e)throw Error(I(454));return e;default:throw Error(I(451))}}function yh(e,a,t){for(var l in t){var u=t[l];t.hasOwnProperty(l)&&u!=null&&fe(e,a,l,null,iy,u)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===vt&&(e.onclick=null),mi(e)}function _s(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);mi(e)}var ja=new Map,ym=new Set;function $o(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var _t=ee.d;ee.d={f:Oy,r:Ny,D:By,C:Uy,L:qy,m:Hy,X:Gy,S:_y,M:Fy};function Oy(){var e=_t.f(),a=Ai();return e||a}function Ny(e){var a=ao(e);a!==null&&a.tag===5&&a.type==="form"?ug(a):_t.r(e)}var oo=typeof document>"u"?null:document;function Sh(e,a,t){var l=oo;if(l&&typeof a=="string"&&a){var u=Pa(a);u='link[rel="'+e+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),ym.has(u)||(ym.add(u),e={rel:e,crossOrigin:t,href:a},l.querySelector(u)===null&&(a=l.createElement("link"),ta(a,"link",e),Qe(a),l.head.appendChild(a)))}}function By(e){_t.D(e),Sh("dns-prefetch",e,null)}function Uy(e,a){_t.C(e,a),Sh("preconnect",e,a)}function qy(e,a,t){_t.L(e,a,t);var l=oo;if(l&&e&&a){var u='link[rel="preload"][as="'+Pa(a)+'"]';a==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+Pa(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+Pa(t.imageSizes)+'"]')):u+='[href="'+Pa(e)+'"]';var o=u;switch(a){case"style":o=Ku(e);break;case"script":o=no(e)}if(!(ja.has(o)||(e=ve({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),ja.set(o,e),l.querySelector(u)!==null||a==="style"&&l.querySelector(mn(o))||a==="script"&&l.querySelector(vn(o))))){var n=l.createElement("link");ta(n,"link",e),a==="style"&&(n[Ff]=!0,n.onload=n.onerror=function(){Km(n)}),Qe(n),l.head.appendChild(n)}}}function Hy(e,a){_t.m(e,a);var t=oo;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",u='link[rel="modulepreload"][as="'+Pa(l)+'"][href="'+Pa(e)+'"]',o=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=no(e)}if(!ja.has(o)&&(e=ve({rel:"modulepreload",href:e},a),ja.set(o,e),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(vn(o)))return}l=t.createElement("link"),ta(l,"link",e),Qe(l),t.head.appendChild(l)}}}function _y(e,a,t){_t.S(e,a,t);var l=oo;if(l&&e){var u=Ru(l).hoistableStyles,o=Ku(e);a=a||"default";var n=u.get(o);if(!n){var f={loading:0,preload:null};if(n=l.querySelector(mn(o)))f.loading=5;else{e=ve({rel:"stylesheet",href:e,"data-precedence":a},t),(t=ja.get(o))&&Yd(e,t);var i=n=l.createElement("link");Qe(i),ta(i,"link",e),i._p=new Promise(function(d,p){i.onload=d,i.onerror=p}),i.addEventListener("load",function(){f.loading|=1}),i.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Ef(n,a,l)}n={type:"stylesheet",instance:n,count:1,state:f},u.set(o,n)}}}function Gy(e,a){_t.X(e,a);var t=oo;if(t&&e){var l=Ru(t).hoistableScripts,u=no(e),o=l.get(u);o||(o=t.querySelector(vn(u)),o||(e=ve({src:e,async:!0},a),(a=ja.get(u))&&jd(e,a),o=t.createElement("script"),Qe(o),ta(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function Fy(e,a){_t.M(e,a);var t=oo;if(t&&e){var l=Ru(t).hoistableScripts,u=no(e),o=l.get(u);o||(o=t.querySelector(vn(u)),o||(e=ve({src:e,async:!0,type:"module"},a),(a=ja.get(u))&&jd(e,a),o=t.createElement("script"),Qe(o),ta(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function Sm(e,a,t,l){var u=(u=ul.current)?$o(u):null;if(!u)throw Error(I(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ku(t.href),a=Ru(u).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ku(t.href);var o=Ru(u).hoistableStyles,n=o.get(e);if(n||(u=u.ownerDocument||u,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,n),(o=u.querySelector(mn(e)))?o._p||(n.instance=o,n.state.loading=5):(o=ja.get(e),o||(o={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},ja.set(e,o)),Py(u,e,o,n.state))),a&&l===null)throw Error(I(528,""));return n}if(a&&l!==null)throw Error(I(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=no(t),a=Ru(u).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(I(444,e))}}function Ku(e){return'href="'+Pa(e)+'"'}function mn(e){return'link[rel="stylesheet"]['+e+"]"}function bh(e){return ve({},e,{"data-precedence":e.precedence,precedence:null})}function Py(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Ff]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[Ff]=!0,a.onload=a.onerror=Km.bind(null,a),ta(a,"link",t),Qe(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function no(e){return'[src="'+Pa(e)+'"]'}function vn(e){return"script[async]"+e}function bm(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+Pa(t.href)+'"]');if(l)return a.instance=l,Qe(l),l;var u=ve({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Qe(l),ta(l,"style",u),Ef(l,t.precedence,e),a.instance=l;case"stylesheet":u=Ku(t.href);var o=e.querySelector(mn(u));if(o)return a.state.loading|=4,a.instance=o,Qe(o),o;l=bh(t),(u=ja.get(u))&&Yd(l,u),o=(e.ownerDocument||e).createElement("link"),Qe(o);var n=o;return n._p=new Promise(function(f,i){n.onload=f,n.onerror=i}),ta(o,"link",l),a.state.loading|=4,Ef(o,t.precedence,e),a.instance=o;case"script":return o=no(t.src),(u=e.querySelector(vn(o)))?(a.instance=u,Qe(u),u):(l=t,(u=ja.get(o))&&(l=ve({},t),jd(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),Qe(u),ta(u,"link",l),e.head.appendChild(u),a.instance=u);case"void":return null;default:throw Error(I(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Ef(l,t.precedence,e));return a.instance}function Ef(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,o=u,n=0;n<l.length;n++){var f=l[n];if(f.dataset.precedence===a)o=f;else if(o!==u)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Yd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function jd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Of=null;function Cm(e,a,t){if(Of===null){var l=new Map,u=Of=new Map;u.set(t,l)}else u=Of,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),u=0;u<t.length;u++){var o=t[u];if(!(o[fn]||o[We]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var n=o.getAttribute(a)||"";n=e+n;var f=l.get(n);f?f.push(o):l.set(n,[o])}}return l}function Zr(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function Vy(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Im(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function Ch(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ih(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function wm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=Ih(a),e.suspenseyImages.push(a)),e=jy.bind(e),a.decode().then(e,e))}function Xy(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=Ku(l.href),o=a.querySelector(mn(u));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=en.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=o,Qe(o);return}o=a.ownerDocument||a,l=bh(l),(u=ja.get(u))&&Yd(l,u),o=o.createElement("link"),Qe(o);var n=o;n._p=new Promise(function(f,i){n.onload=f,n.onerror=i}),ta(o,"link",l),t.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=en.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Nf=0;function Yy(e,a){return e.stylesheets&&e.count===0&&Bf(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&Bf(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&Nf===0&&(Nf=62500*ry());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Bf(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Nf?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function wh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Bf(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function en(){this.count--,wh(this)}function jy(){this.imgCount--,wh(this)}var di=null;function Bf(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,di=new Map,a.forEach(Qy,e),di=null,en.call(e))}function Qy(e,a){if(!(a.state.loading&4)){var t=di.get(e);if(t)var l=t.get(null);else{t=new Map,di.set(e,t);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<u.length;o++){var n=u[o];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(t.set(n.dataset.precedence,n),l=n)}l&&t.set(null,l)}u=a.instance,n=u.getAttribute("data-precedence"),o=t.get(n)||l,o===l&&t.set(null,u),t.set(n,u),this.count++,l=en.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),o?o.parentNode.insertBefore(u,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),a.state.loading|=4}}var Ju={$$typeof:mt,Provider:null,Consumer:null,_currentValue:El,_currentValue2:El,_threadCount:0};function Zy(e,a,t,l,u,o,n,f,i){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ms(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ms(0),this.hiddenUpdates=ms(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=o,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.transitionTypes=null,this.incompleteTransitions=new Map}function Th(e,a,t,l,u,o,n,f,i,d,p,x){return e=new Zy(e,a,t,n,i,d,p,x,f),a=1,o===!0&&(a|=24),o=xa(3,null,null,a),e.current=o,o.stateNode=e,a=pd(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:l,isDehydrated:t,cache:a},gd(o),e}function kh(e){return e?(e=ku,e):ku}function Ah(e,a,t,l,u,o){u=kh(u),l.context===null?l.context=u:l.pendingContext=u,l=nl(a),l.payload={element:t},o=o===void 0?null:o,o!==null&&(l.callback=o),t=fl(e,l,a),t!==null&&(La(t,e,a),zo(t,e,a))}function Tm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Qd(e,a){Tm(e,a),(e=e.alternate)&&Tm(e,a)}function Mh(e){if(e.tag===13||e.tag===31){var a=Zl(e,67108864);a!==null&&La(a,e,67108864),Qd(e,67108864)}}function km(e){if(e.tag===13||e.tag===31){var a=za();a=ad(a);var t=Zl(e,a);t!==null&&La(t,e,a),Qd(e,a)}}var Wu=!0;function Ky(e,a,t,l){var u=N.T;N.T=null;var o=ee.p;try{ee.p=2,Zd(e,a,t,l)}finally{ee.p=o,N.T=u}}function Jy(e,a,t,l){var u=N.T;N.T=null;var o=ee.p;try{ee.p=8,Zd(e,a,t,l)}finally{ee.p=o,N.T=u}}function Zd(e,a,t,l){if(Wu){var u=Kr(l);if(u===null)Us(e,a,l,ci,t),Am(e,l);else if($y(u,e,a,t,l))l.stopPropagation();else if(Am(e,l),a&4&&-1<Wy.indexOf(e)){for(;u!==null;){var o=ao(u);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var n=Al(o.pendingLanes);if(n!==0){var f=o;for(f.pendingLanes|=2,f.entangledLanes|=2;n;){var i=1<<31-Ra(n);f.entanglements[1]|=i,n&=~i}bt(o),($&6)===0&&(ni=Ma()+500,pn(0,!1))}}break;case 31:case 13:f=Zl(o,2),f!==null&&La(f,o,2),Ai(),Qd(o,2)}if(o=Kr(l),o===null&&Us(e,a,l,ci,t),o===u)break;u=o}u!==null&&l.stopPropagation()}else Us(e,a,l,null,t)}}function Kr(e){return e=ud(e),Kd(e)}var ci=null;function Kd(e){if(ci=null,e=Rl(e),e!==null){var a=ln(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=Om(a),e!==null)return e;e=null}else if(t===31){if(e=Nm(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return ci=e,null}function Dh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(c0()){case Gm:return 2;case Fm:return 8;case Gf:case p0:return 32;case Pm:return 268435456;default:return 32}default:return 32}}var Jr=!1,dl=null,cl=null,pl=null,an=new Map,tn=new Map,Jt=[],Wy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Am(e,a){switch(e){case"focusin":case"focusout":dl=null;break;case"dragenter":case"dragleave":cl=null;break;case"mouseover":case"mouseout":pl=null;break;case"pointerover":case"pointerout":an.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":tn.delete(a.pointerId)}}function So(e,a,t,l,u,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:o,targetContainers:[u]},a!==null&&(a=ao(a),a!==null&&Mh(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,u!==null&&a.indexOf(u)===-1&&a.push(u),e)}function $y(e,a,t,l,u){switch(a){case"focusin":return dl=So(dl,e,a,t,l,u),!0;case"dragenter":return cl=So(cl,e,a,t,l,u),!0;case"mouseover":return pl=So(pl,e,a,t,l,u),!0;case"pointerover":var o=u.pointerId;return an.set(o,So(an.get(o)||null,e,a,t,l,u)),!0;case"gotpointercapture":return o=u.pointerId,tn.set(o,So(tn.get(o)||null,e,a,t,l,u)),!0}return!1}function Rh(e){var a=Rl(e.target);if(a!==null){var t=ln(a);if(t!==null){if(a=t.tag,a===13){if(a=Om(t),a!==null){e.blockedOn=a,ep(e.priority,function(){km(t)});return}}else if(a===31){if(a=Nm(t),a!==null){e.blockedOn=a,ep(e.priority,function(){km(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Uf(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Kr(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);er=l,t.target.dispatchEvent(l),er=null}else return a=ao(t),a!==null&&Mh(a),e.blockedOn=t,!1;a.shift()}return!0}function Mm(e,a,t){Uf(e)&&t.delete(a)}function e1(){Jr=!1,dl!==null&&Uf(dl)&&(dl=null),cl!==null&&Uf(cl)&&(cl=null),pl!==null&&Uf(pl)&&(pl=null),an.forEach(Mm),tn.forEach(Mm)}function hf(e,a){e.blockedOn===a&&(e.blockedOn=null,Jr||(Jr=!0,Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority,e1)))}var xf=null;function Dm(e){xf!==e&&(xf=e,Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority,function(){xf===e&&(xf=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],u=e[a+2];if(typeof l!="function"){if(Kd(l||t)===null)continue;break}var o=ao(t);o!==null&&(e.splice(a,3),a-=3,gr(o,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function $u(e){function a(i){return hf(i,e)}dl!==null&&hf(dl,e),cl!==null&&hf(cl,e),pl!==null&&hf(pl,e),an.forEach(a),tn.forEach(a);for(var t=0;t<Jt.length;t++){var l=Jt[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Jt.length&&(t=Jt[0],t.blockedOn===null);)Rh(t),t.blockedOn===null&&Jt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],o=t[l+1],n=u[Sa]||null;if(typeof o=="function")n||Dm(t);else if(n){var f=null;if(o&&o.hasAttribute("formAction")){if(u=o,n=o[Sa]||null)f=n.formAction;else if(Kd(u)!==null)continue}else f=n.action;typeof f=="function"?t[l+1]=f:(t.splice(l,3),l-=3),Dm(t)}}}function zh(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(n){return u=n})},focusReset:"manual",scroll:"manual"})}function a(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),u!==null&&(u(),u=null)}}}function Jd(e){this._internalRoot=e}Ri.prototype.render=Jd.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(I(409));var t=a.current,l=za();Ah(t,l,e,a,null,null)};Ri.prototype.unmount=Jd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Ah(e.current,2,null,e,null,null),Ai(),a[eo]=null}};function Ri(e){this._internalRoot=e}Ri.prototype.unstable_scheduleHydration=function(e){if(e){var a=Zm();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Jt.length&&a!==0&&a<Jt[t].priority;t++);Jt.splice(t,0,e),t===0&&Rh(e)}};var Rm=zm.version;if(Rm!=="19.3.1")throw Error(I(527,Rm,"19.3.1"));ee.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=a0(a),e=e!==null?Bm(e):null,e=e===null?null:e.stateNode,e};var a1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(bo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!bo.isDisabled&&bo.supportsFiber))try{un=bo.inject(a1),Da=bo}catch{}var bo;zi.createRoot=function(e,a){if(!Em(e))throw Error(I(299));var t=!1,l="",u=cg,o=pg,n=mg;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError)),a=Th(e,1,!1,null,null,t,l,null,u,o,n,zh),e[eo]=a.current,Fd(e),new Jd(a)};zi.hydrateRoot=function(e,a,t){if(!Em(e))throw Error(I(299));var l=!1,u="",o=cg,n=pg,f=mg,i=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(i=t.formState)),a=Th(e,1,!0,a,t??null,l,u,i,o,n,f,zh),a.context=kh(null),t=a.current,l=za(),l=ad(l),u=nl(l),u.callback=null,fl(t,u,l),t=l,a.current.lanes=t,nn(a,t),bt(a),e[eo]=a.current,Fd(e),new Ri(a)};zi.version="19.3.1"});var Bh=ft((b1,Nh)=>{"use strict";function Oh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Oh)}catch(e){console.error(e)}}Oh(),Nh.exports=Eh()});var Gh=ft(Ni=>{"use strict";var t1=Symbol.for("react.transitional.element"),l1=Symbol.for("react.fragment");function _h(e,a,t){var l=null;if(t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),"key"in a){t={};for(var u in a)u!=="key"&&(t[u]=a[u])}else t=a;return a=t.ref,{$$typeof:t1,type:e,key:l,ref:a!==void 0?a:null,props:t}}Ni.Fragment=l1;Ni.jsx=_h;Ni.jsxs=_h});var ae=ft((Qb,Fh)=>{"use strict";Fh.exports=Gh()});var hx=B(Ge(),1),xx=B(Bh(),1);var z=B(Ge(),1);var Il=B(Ge(),1);var Oi=B(Ge());var Uh=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ei=(...e)=>e.filter((a,t,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===t).join(" ").trim();var gn=B(Ge());var qh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Hh=(0,gn.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:l,className:u="",children:o,iconNode:n,...f},i)=>(0,gn.createElement)("svg",{ref:i,...qh,width:a,height:a,stroke:e,strokeWidth:l?Number(t)*24/Number(a):t,className:Ei("lucide",u),...f},[...n.map(([d,p])=>(0,gn.createElement)(d,p)),...Array.isArray(o)?o:[o]]));var M=(e,a)=>{let t=(0,Oi.forwardRef)(({className:l,...u},o)=>(0,Oi.createElement)(Hh,{ref:o,iconNode:a,className:Ei(`lucide-${Uh(e)}`,l),...u}));return t.displayName=`${e}`,t};var hn=M("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var xn=M("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);var Jl=M("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var Ln=M("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var Wl=M("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var yn=M("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var fo=M("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var $l=M("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var Sn=M("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var bn=M("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var Cn=M("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var In=M("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var Sl=M("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var eu=M("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var au=M("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var wn=M("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);var Tn=M("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);var Qa=M("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var kn=M("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var Xe=M("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var An=M("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var Mn=M("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var Dn=M("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var tu=M("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var Rn=M("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);var zn=M("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);var En=M("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var lu=M("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var uu=M("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var On=M("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var Nn=M("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var Za=M("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var ou=M("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var bl=M("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var Cl=M("SquareActivity",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7",key:"15hlnc"}]]);var Bn=M("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var Un=M("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var qn=M("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var nu=M("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var fu=M("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var Na=M("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var Ba=B(ae(),1);function Ph({task:e,demo:a,busy:t,error:l,onConfirm:u,onClose:o}){let n=(0,Il.useId)(),f=(0,Il.useId)(),i=(0,Il.useRef)(null),d=(0,Il.useRef)(null);return(0,Il.useEffect)(()=>{let p=document.activeElement;return d.current?.focus(),()=>{p?.isConnected&&p.focus()}},[]),(0,Ba.jsx)("div",{className:"vf-dialog-backdrop",onClick:p=>{p.target===p.currentTarget&&!t&&o()},children:(0,Ba.jsxs)("div",{ref:i,className:"vf-delete-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":n,"aria-describedby":f,"aria-busy":t,onKeyDown:p=>{if(p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),t||o()),p.key==="Tab"){let x=[...i.current?.querySelectorAll("button:not(:disabled)")??[]];if(!x.length){p.preventDefault();return}let c=x[0],v=x[x.length-1];p.shiftKey&&document.activeElement===c?(p.preventDefault(),v.focus()):!p.shiftKey&&document.activeElement===v&&(p.preventDefault(),c.focus())}},children:[(0,Ba.jsx)("h3",{id:n,children:"\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F"}),(0,Ba.jsx)("p",{className:"vf-delete-task-name",children:e.title||e.goal||"\u672A\u547D\u540D\u4EFB\u52A1"}),(0,Ba.jsx)("p",{id:f,children:a?"\u53EA\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u4E0D\u66F4\u6539\u78C1\u76D8\u6587\u4EF6\u3002":"\u5C06\u7EC8\u6B62\u8BE5\u4EFB\u52A1\u53CA\u5176\u5173\u8054\u4F1A\u8BDD\uFF0C\u5E76\u4ECE\u5217\u8868\u79FB\u9664\u3002\u6574\u4E2A\u4EFB\u52A1\u76EE\u5F55\u4F1A\u79FB\u5165\u539F\u5B58\u50A8\u4F4D\u7F6E\u7684 .trash\uFF0C\u6587\u4EF6\u4ECD\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\u3002\u5916\u90E8\u5DE5\u4F5C\u533A\u548C\u4F1A\u8BDD\u5386\u53F2\u4F1A\u4FDD\u7559\u3002"}),l&&(0,Ba.jsx)("p",{className:"vf-delete-error",role:"alert",children:l}),(0,Ba.jsxs)("div",{className:"vf-dialog-actions",children:[(0,Ba.jsx)("button",{ref:d,disabled:t,onClick:o,children:"\u53D6\u6D88"}),(0,Ba.jsxs)("button",{className:"vf-danger-button",disabled:t,onClick:u,children:[t?(0,Ba.jsx)(Xe,{size:13,className:"vf-spin"}):(0,Ba.jsx)(nu,{size:13}),t?"\u6B63\u5728\u79FB\u5165\u2026":l?"\u91CD\u8BD5\u79FB\u5165":"\u79FB\u5165\u56DE\u6536\u7AD9"]})]})]})})}function Wd(e){let a=`task:${e.taskId}`,t=[{id:a,kind:"goal",title:e.title||e.goal,status:e.status,raw:null,x:0,y:0},...e.intents.map(h=>({id:h.id,kind:"intent",title:h.summary,status:h.status,raw:h,x:0,y:0})),...e.facts.map(h=>({id:h.id,kind:"fact",title:h.summary,status:h.confidence||"observed",raw:h,x:0,y:0})),...e.findings.map(h=>({id:h.id,kind:"finding",title:h.title,status:h.status,raw:h,x:0,y:0}))],l=new Set(t.map(h=>h.id)),u=[],o=(h,C,m)=>{h!==C&&l.has(h)&&l.has(C)&&!u.some(s=>s.source===h&&s.target===C)&&u.push({source:h,target:C,label:m})};for(let h of e.intents){h.parentIds?.length||o(a,h.id,"\u89C4\u5212");for(let C of h.parentIds??[])o(C,h.id,"\u6D3E\u751F")}for(let h of e.facts)h.intentId&&o(h.intentId,h.id,"\u4EA7\u51FA");for(let h of e.findings)h.intentId&&o(h.intentId,h.id,"\u53D1\u73B0");let n=new Set(e.facts.map(h=>h.id));for(let h of e.findings)for(let C of h.factIds??[])n.has(C)&&o(C,h.id,"\u652F\u6491");for(let h of e.edges??[])o(h.src??h.source??"",h.dst??h.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[h.rel??""]??h.rel??"\u5173\u8054");let f=new Map,i=(h,C)=>{if(f.has(h))return f.get(h);if(C.has(h))return 0;let m=new Set(C).add(h),s=u.filter(y=>y.target===h&&!m.has(y.source)),g=s.length?Math.max(...s.map(y=>i(y.source,m)))+1:0;return f.set(h,g),g};t.forEach(h=>i(h.id,new Set));let d=Math.max(0,...f.values());t.filter(h=>h.kind==="finding"&&!u.some(C=>C.source===h.id||C.target===h.id)).forEach(h=>f.set(h.id,d+1));let p=new Map;t.forEach(h=>{let C=f.get(h.id)??0;p.set(C,[...p.get(C)??[],h])});let c=140+(Math.max(1,...[...p.values()].map(h=>h.length))-1)*120,v=new Map(t.map(h=>[h.id,h])),S=h=>{let C=u.filter(m=>m.target===h.id).map(m=>v.get(m.source));return C.length?C.reduce((m,s)=>m+s.y+92/2,0)/C.length:c/2};return[...p].sort(([h],[C])=>h-C).forEach(([h,C])=>{C.sort((m,s)=>S(m)-S(s)),C.forEach((m,s)=>{m.x=24+h*232,m.y=(c-(92+(C.length-1)*120))/2+s*120})}),{nodes:t,edges:u,width:216+Math.max(0,...p.keys())*232,height:c}}function Vh(e,a){let t=new Set,l=(u,o)=>{let n=new Set([u]),f=[u];for(;f.length;){let i=f.shift();for(let d of a){if(d[o]!==i)continue;let p=d[o==="source"?"target":"source"];n.has(p)||(n.add(p),t.add(p),f.push(p))}}};return e&&(t.add(e),l(e,"source"),l(e,"target")),t}var wl=B(Ge(),1);var Ct=B(Ge(),1);var ut=B(Ge(),1);var O=B(ae(),1),Xh="vulfinder.storage.reminderDays",Yh=[0,7,30,90,180],$d=(e,a)=>{if(a&&!e)return"\u672A\u80FD\u7EDF\u8BA1";let t=e>0?Math.min(4,Math.floor(Math.log(e)/Math.log(1024))):0,l=(e/1024**t).toLocaleString("zh-CN",{maximumFractionDigits:1});return(a?"\u81F3\u5C11 ":"")+l+" "+["B","KiB","MiB","GiB","TiB"][t]};function u1({usage:e,demo:a}){let[t,l]=(0,ut.useState)(()=>{if(a)return 30;try{let d=Number(localStorage.getItem(Xh)??30);if(Yh.includes(d))return d}catch{}return 30}),[u,o]=(0,ut.useState)(!1),{trash:n}=e,f=e.measuredAt-t*864e5,i=d=>{if(l(d),!a)try{localStorage.setItem(Xh,String(d)),o(!1)}catch{o(!0)}};return(0,O.jsxs)("div",{className:"vf-retention",children:[(0,O.jsxs)("label",{children:["\u4FDD\u7559\u63D0\u9192",(0,O.jsx)("select",{className:"vf-settings-input",value:t,onChange:d=>i(Number(d.target.value)),children:Yh.map(d=>(0,O.jsx)("option",{value:d,children:d?d+" \u5929":"\u5173\u95ED"},d))})]}),(0,O.jsxs)("p",{className:"vf-settings-hint",children:["\u6309\u56DE\u6536\u76EE\u5F55\u7684\u6700\u540E\u4FEE\u6539\u65F6\u95F4\u6807\u8BB0\uFF0C\u5B9E\u9645\u79FB\u5165\u65F6\u95F4\u53EF\u80FD\u4E0D\u540C\u3002",a||u?"\u8BBE\u7F6E\u4EC5\u5728\u6B64\u9875\u9762\u751F\u6548\u3002":"\u504F\u597D\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u3002","\u4E0D\u4F1A\u81EA\u52A8\u6E05\u7406\u6587\u4EF6\u3002"]}),n.records.length>0&&(0,O.jsxs)("details",{children:[(0,O.jsxs)("summary",{children:["\u67E5\u770B\u56DE\u6536\u8BB0\u5F55\uFF08",n.records.length,n.count>n.records.length?" \u6761\uFF0C\u6309\u4FEE\u6539\u65F6\u95F4\u622A\u53D6":" \u6761","\uFF09"]}),(0,O.jsx)("ul",{"aria-label":"\u56DE\u6536\u8BB0\u5F55",children:n.records.map((d,p)=>(0,O.jsxs)("li",{children:[(0,O.jsx)("code",{children:d.taskId}),(0,O.jsx)("span",{children:$d(d.bytes,d.partial)}),(0,O.jsxs)("small",{children:["\u4FEE\u6539\u4E8E ",new Date(d.modifiedAt).toLocaleDateString("zh-CN")]}),t>0&&d.modifiedAt<=f&&(0,O.jsxs)("strong",{children:["\u5DF2\u6EE1 ",t," \u5929"]})]},p))})]})]})}function jh({source:e,value:a}){let t=a.storageRoots?.length?a.storageRoots:[a.storageDir],[l,u]=(0,ut.useState)(Math.max(0,t.indexOf(a.storageDir))),[o,n]=(0,ut.useState)(null),[f,i]=(0,ut.useState)(!1),[d,p]=(0,ut.useState)(""),x=(0,ut.useRef)(null);(0,ut.useEffect)(()=>()=>x.current?.abort(),[]);let c=t[l],v=c.includes("\\")?"\\":"/";async function S(){if(x.current)return;let h=new AbortController;x.current=h,i(!0),n(null),p("");try{let C=await e.storageUsage(l,h.signal);if(C.root!==c)throw new Error("\u76EE\u5F55\u5217\u8868\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E\u3002");h.signal.aborted||n(C)}catch(C){h.signal.aborted||p(C.message)}finally{x.current=null,h.signal.aborted||i(!1)}}return(0,O.jsxs)("section",{className:"vf-storage-overview","aria-label":"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9",children:[(0,O.jsxs)("h3",{children:[(0,O.jsx)(Tn,{size:15,"aria-hidden":"true"}),"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9"]}),(0,O.jsx)("p",{className:"vf-settings-hint",children:"\u66F4\u6539\u8DEF\u5F84\u4E0D\u4F1A\u642C\u8FC1\u5386\u53F2\u6570\u636E\u3002\u79FB\u5165\u56DE\u6536\u7AD9\u540E\u6587\u4EF6\u4ECD\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\u3002"}),(0,O.jsxs)("details",{children:[(0,O.jsxs)("summary",{children:["\u67E5\u770B\u4FDD\u5B58\u4F4D\u7F6E\uFF08",t.length," \u4E2A\u76EE\u5F55\uFF09"]}),(0,O.jsxs)("dl",{className:"vf-settings-paths",children:[t.map(h=>(0,O.jsxs)("div",{children:[(0,O.jsx)("dt",{children:h===a.storageDir?"\u65B0\u4EFB\u52A1\u5F53\u524D\u4F7F\u7528":"\u5176\u4ED6\u5DF2\u767B\u8BB0\u76EE\u5F55"}),(0,O.jsx)("dd",{children:(0,O.jsx)("code",{children:h})})]},h)),(0,O.jsxs)("div",{children:[(0,O.jsx)("dt",{children:"\u8BBE\u7F6E\u6587\u4EF6"}),(0,O.jsx)("dd",{children:(0,O.jsx)("code",{children:a.settingsFile})})]})]})]}),(0,O.jsxs)("label",{className:"vf-settings-label",children:["\u7EDF\u8BA1\u76EE\u5F55",(0,O.jsx)("select",{className:"vf-settings-input",disabled:f,value:l,onChange:h=>{n(null),p(""),u(Number(h.target.value))},children:t.map((h,C)=>(0,O.jsxs)("option",{value:C,children:[h===a.storageDir?"\u5F53\u524D":"\u5DF2\u767B\u8BB0"," \xB7 ",h]},h))})]}),(0,O.jsxs)("div",{className:"vf-trash-location",children:[(0,O.jsx)(xn,{size:14,"aria-hidden":"true"}),(0,O.jsxs)("code",{children:[c.replace(/[\\/]+$/,""),v,".trash"]})]}),(0,O.jsx)("p",{className:"vf-settings-hint",children:e.kind==="demo"?"\u6F14\u793A\u7EDF\u8BA1\u4F7F\u7528\u793A\u4F8B\u6570\u636E\u3002":"\u4EC5\u5728\u70B9\u51FB\u540E\u7EDF\u8BA1\u4EFB\u52A1\u548C\u56DE\u6536\u7AD9\u7684\u6587\u4EF6\u5927\u5C0F\uFF0C\u4E0D\u8BFB\u53D6\u6587\u4EF6\u6B63\u6587\u3002"}),(0,O.jsx)("button",{type:"button",className:"vf-settings-button",disabled:f,onClick:S,children:f?"\u7EDF\u8BA1\u4E2D\u2026":o?"\u91CD\u65B0\u7EDF\u8BA1":"\u7EDF\u8BA1\u5B58\u50A8\u5360\u7528"}),d&&(0,O.jsx)("p",{role:"alert",className:"vf-settings-error",children:d}),o&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("dl",{className:"vf-settings-values",children:[(0,O.jsxs)("div",{children:[(0,O.jsxs)("dt",{children:["\u4EFB\u52A1\u76EE\u5F55 \xB7 ",o.tasks.partial?"\u90E8\u5206\u7EDF\u8BA1":o.tasks.count+" \u9879"]}),(0,O.jsx)("dd",{children:$d(o.tasks.bytes,o.tasks.partial)})]}),(0,O.jsxs)("div",{children:[(0,O.jsxs)("dt",{children:["\u56DE\u6536\u7AD9 \xB7 ",o.trash.partial?"\u90E8\u5206\u7EDF\u8BA1":o.trash.count+" \u9879"]}),(0,O.jsx)("dd",{children:$d(o.trash.bytes,o.trash.partial)})]})]}),(0,O.jsxs)("p",{role:"status",className:"vf-settings-hint",children:[o.tasks.partial||o.trash.partial?"\u90E8\u5206\u7EDF\u8BA1\u3002\u5DF2\u8DF3\u8FC7\u94FE\u63A5\u3001\u4E0D\u53EF\u8BFB\u9879\u6216\u8D85\u51FA\u7EDF\u8BA1\u4E0A\u9650\u7684\u6587\u4EF6\u3002":"\u7EDF\u8BA1\u5B8C\u6210\u3002","\u663E\u793A\u6587\u4EF6\u5927\u5C0F\u4E4B\u548C\uFF0C\u5B9E\u9645\u78C1\u76D8\u5360\u7528\u53EF\u80FD\u4E0D\u540C\u3002"]}),(0,O.jsx)(u1,{usage:o,demo:e.kind==="demo"})]})]})}var ue=B(ae(),1);function Qh({source:e,artifactDir:a,onSaved:t}){let[l,u]=(0,Ct.useState)(null),[o,n]=(0,Ct.useState)(""),[f,i]=(0,Ct.useState)(!0),[d,p]=(0,Ct.useState)(!1),[x,c]=(0,Ct.useState)(""),[v,S]=(0,Ct.useState)(""),[h,C]=(0,Ct.useState)(0);(0,Ct.useEffect)(()=>{let y=new AbortController,L=!0;return i(!0),c(""),e.settings(y.signal).then(w=>{L&&(u(w),n(w.storageDir))}).catch(w=>{L&&c(w.message)}).finally(()=>{L&&i(!1)}),()=>{L=!1,y.abort()}},[e,h]);let m=async()=>{p(!0),c(""),S("");try{let y=await e.saveSettings(o.trim());u(y),n(y.storageDir),S(e.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),t()}catch(y){c(y.message)}finally{p(!1)}},s=o.includes("\\")?"\\":"/",g=o.trim()?`${o.trim().replace(/[\\/]+$/,"")}${s}tasks${s}<task-id>`:"\u2014";return(0,ue.jsxs)("div",{className:"vf-settings-form",children:[(0,ue.jsx)("div",{className:"vf-settings-section-head",children:(0,ue.jsx)("h3",{children:"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E"})}),f?(0,ue.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"}):l&&(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("label",{className:"vf-settings-label",children:["\u5B58\u50A8\u6839\u76EE\u5F55",(0,ue.jsxs)("span",{className:"vf-settings-path-field",children:[(0,ue.jsx)(au,{size:15,"aria-hidden":"true"}),(0,ue.jsx)("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:o,disabled:d,onChange:y=>{n(y.target.value),S(""),c("")}})]})]}),(0,ue.jsxs)("dl",{className:"vf-settings-paths",children:[(0,ue.jsxs)("div",{children:[(0,ue.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u76EE\u5F55"}),(0,ue.jsx)("dd",{children:(0,ue.jsx)("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84",children:g})})]}),a&&(0,ue.jsxs)("div",{children:[(0,ue.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"}),(0,ue.jsx)("dd",{children:(0,ue.jsx)("code",{"aria-label":"\u5F53\u524D\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84",children:a})})]})]}),(0,ue.jsx)("p",{className:"vf-settings-hint",children:"\u4FDD\u5B58\u65F6\u68C0\u67E5\u76EE\u5F55\u5199\u5165\u6743\u9650\uFF0C\u53D8\u66F4\u4EC5\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,ue.jsxs)("div",{className:"vf-settings-actions",children:[(0,ue.jsx)("button",{type:"button",className:"vf-settings-button",disabled:d||o===l.defaultDir,onClick:()=>{n(l.defaultDir),S(""),c("")},children:"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"}),(0,ue.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:m,disabled:d||!o.trim()||o.trim()===l.storageDir,children:d?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"})]})]}),x&&(0,ue.jsxs)("div",{role:"alert",className:"vf-settings-error",children:[x,!l&&(0,ue.jsx)("button",{type:"button",className:"vf-settings-link",onClick:()=>C(y=>y+1),children:"\u91CD\u65B0\u8BFB\u53D6"})]}),v&&(0,ue.jsx)("p",{role:"status",className:"vf-settings-success",children:v}),l&&!f&&(0,ue.jsx)(jh,{source:e,value:l},l.storageDir)]})}var Ke=B(Ge(),1),de=B(ae(),1),Zh=e=>e===null?"\u4E0D\u8BBE\u4E0A\u9650":e===void 0?"\u2014":String(e);function Kh({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,Ke.useState)(!0),[n,f]=(0,Ke.useState)(3),[i,d]=(0,Ke.useState)(!1),[p,x]=(0,Ke.useState)("3"),[c,v]=(0,Ke.useState)(!1),[S,h]=(0,Ke.useState)(!1),C=(0,Ke.useRef)(!1),[m,s]=(0,Ke.useState)(""),[g,y]=(0,Ke.useState)(""),[L,w]=(0,Ke.useState)(0),[b,k]=(0,Ke.useState)(!1),A=(0,Ke.useRef)(null),D=(0,Ke.useRef)(!1);A.current?.taskId!==a&&(A.current=null),t?.taskId===a&&(A.current=t);let R=A.current,Y=!!R&&!["done","cancelled"].includes(R.status),Ae=V=>{d(V===null),x(String(V===null?3:V))};(0,Ke.useEffect)(()=>{let V=!0,K=new AbortController;return o(!0),k(!1),s(""),y(""),v(!1),D.current=!1,e.settings(K.signal).then(oa=>{if(!V)return;let E=oa.defaultWorkerLimit===void 0?3:oa.defaultWorkerLimit;f(E);let J=A.current,Ie=J&&!["done","cancelled"].includes(J.status)&&J.workerLimit!==void 0?J.workerLimit:E;Ae(Ie),D.current=!!J,k(!0)}).catch(oa=>{V&&s(oa.message)}).finally(()=>{V&&o(!1)}),()=>{V=!1,K.abort()}},[e,a,L]),(0,Ke.useEffect)(()=>{!b||c||D.current||!R||(Y&&R.workerLimit!==void 0&&Ae(R.workerLimit),D.current=!0)},[b,c,R,Y]);let _e=i||/^[1-9]\d*$/.test(p)&&Number.isSafeInteger(Number(p)),Me=i?null:Number(p),ze=Me!==n||Y&&R?.workerLimit!==Me,pe=()=>{v(!0),y(""),s("")},G=async()=>{if(!(!_e||C.current)){C.current=!0,h(!0),s(""),y("");try{let V=await e.configureWorkers(Y?R.taskId:null,Me);f(V.defaultWorkerLimit),v(!1),y(e.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":V.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),l()}catch(V){s(V.message)}finally{C.current=!1,h(!1)}}};return(0,de.jsxs)("div",{className:"vf-settings-form",children:[(0,de.jsx)("div",{className:"vf-settings-section-head",children:(0,de.jsx)("h3",{children:"Worker \u5E76\u53D1\u4E0A\u9650"})}),u?(0,de.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"}):b?(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("dl",{className:"vf-settings-values",children:[R&&(0,de.jsxs)("div",{children:[(0,de.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,de.jsx)("dd",{children:Zh(R.workerLimit)})]}),(0,de.jsxs)("div",{children:[(0,de.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,de.jsx)("dd",{children:Zh(n)})]})]}),(0,de.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,de.jsxs)("label",{className:"vf-settings-label",children:["\u5E76\u53D1\u6570\u91CF",(0,de.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:i?"":p,placeholder:"\u2014",disabled:S||i,onChange:V=>{x(V.target.value),pe()}})]}),(0,de.jsxs)("label",{className:"vf-settings-switch",children:[(0,de.jsx)("input",{type:"checkbox",role:"switch",checked:i,disabled:S,onChange:V=>{d(V.target.checked),pe()}}),"\u4E0D\u8BBE\u4E0A\u9650"]})]}),(0,de.jsx)("p",{className:"vf-settings-hint",children:Y?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),c&&!_e&&(0,de.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"}),(0,de.jsx)("div",{className:"vf-settings-actions",children:(0,de.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:G,disabled:S||!_e||!ze,children:S?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"})})]}):null,m&&(0,de.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[m,(0,de.jsx)("button",{type:"button",className:"vf-settings-link",onClick:b?G:()=>w(V=>V+1),disabled:S||b&&!_e,children:b?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),g&&(0,de.jsx)("p",{className:"vf-settings-success",role:"status",children:g})]})}var Oe=B(Ge(),1);var ce=B(ae(),1),Bi={planner:null,worker:null,verifier:null,builder:null},Jh=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function io(e){return{planner:e?.planner||null,worker:e?.worker||null,verifier:e?.verifier||null,builder:e?.builder||null}}function Wh(e,a){return e.planner===a.planner&&e.worker===a.worker&&e.verifier===a.verifier&&e.builder===a.builder}function $h({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,Oe.useState)(!0),[n,f]=(0,Oe.useState)(!1),[i,d]=(0,Oe.useState)({available:!1,defaultModel:null,models:[]}),[p,x]=(0,Oe.useState)(Bi),[c,v]=(0,Oe.useState)(Bi),[S,h]=(0,Oe.useState)(!1),[C,m]=(0,Oe.useState)(!1),[s,g]=(0,Oe.useState)(""),[y,L]=(0,Oe.useState)(""),[w,b]=(0,Oe.useState)(0),k=(0,Oe.useRef)(!1),A=(0,Oe.useRef)(null),D=(0,Oe.useRef)(!1);A.current?.taskId!==a&&(A.current=null),t?.taskId===a&&(A.current=t);let R=A.current,Y=!!R&&!["done","cancelled"].includes(R.status);(0,Oe.useEffect)(()=>{let E=!0,J=new AbortController;return o(!0),f(!1),g(""),L(""),h(!1),D.current=!1,Promise.all([e.settings(J.signal),e.models(J.signal)]).then(([Ie,ge])=>{if(!E)return;let ma=io(Ie.defaultRoleModels);d(ge),x(ma);let Se=A.current,Ka=Se&&!["done","cancelled"].includes(Se.status)&&Se.roleModels?io(Se.roleModels):ma;v(Ka),D.current=!!Se,f(!0)}).catch(Ie=>{E&&g(Ie.message)}).finally(()=>{E&&o(!1)}),()=>{E=!1,J.abort()}},[e,a,w]),(0,Oe.useEffect)(()=>{!n||S||D.current||!R||(Y&&R.roleModels&&v(io(R.roleModels)),D.current=!0)},[n,S,R,Y]);let Ae=(0,Oe.useMemo)(()=>{let E=new Map;for(let J of i.models){let Ie=J.provider,ge=E.get(Ie);ge||(ge={label:J.providerName||J.provider,items:[]},E.set(Ie,ge)),ge.items.push(J)}return[...E.entries()]},[i.models]),_e=(0,Oe.useMemo)(()=>new Set(i.models.map(E=>E.value)),[i.models]),Me=R?.roleModels?io(R.roleModels):Bi,ze=!Wh(c,p)||Y&&!Wh(c,Me),pe=Jh.some(E=>c[E.key]!==null),G=(E,J)=>{v(Ie=>({...Ie,[E]:J||null})),h(!0),L(""),g("")},V=()=>{v(Bi),h(!0),L(""),g("")},K=async()=>{if(!k.current){k.current=!0,m(!0),g(""),L("");try{let E=await e.configureRoleModels(Y?R.taskId:null,c);x(io(E.defaultRoleModels)),v(io(E.roleModels)),h(!1),L(e.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":E.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),l()}catch(E){g(E.message)}finally{k.current=!1,m(!1)}}},oa=i.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${i.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return(0,ce.jsxs)("div",{className:"vf-settings-form",children:[(0,ce.jsxs)("div",{className:"vf-settings-section-head",children:[(0,ce.jsx)("h3",{children:"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"}),(0,ce.jsxs)("button",{className:"vf-settings-button",type:"button",disabled:u||C,onClick:()=>b(E=>E+1),children:[(0,ce.jsx)(lu,{size:13,className:u?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868"]})]}),u?(0,ce.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"}):n?(0,ce.jsxs)(ce.Fragment,{children:[i.available?i.models.length===0?(0,ce.jsx)("p",{className:"vf-settings-hint",children:"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"}):null:(0,ce.jsx)("p",{className:"vf-settings-hint",children:"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"}),(0,ce.jsx)("div",{className:"vf-settings-models",children:Jh.map(({key:E,label:J,hint:Ie})=>{let ge=c[E]??"",ma=!!(ge&&!_e.has(ge));return(0,ce.jsxs)("label",{className:"vf-settings-model-row",title:Ie,children:[(0,ce.jsx)("span",{children:J}),(0,ce.jsxs)("select",{className:"vf-settings-input","aria-label":`${J}\u6A21\u578B`,value:ge,disabled:C||!i.available&&!ge,onChange:Se=>G(E,Se.target.value),children:[(0,ce.jsx)("option",{value:"",children:oa}),ma&&(0,ce.jsxs)("option",{value:ge,children:[ge,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"]}),Ae.map(([Se,Ka])=>(0,ce.jsx)("optgroup",{label:Ka.label,children:Ka.items.map(ba=>(0,ce.jsx)("option",{value:ba.value,children:ba.name===ba.id?ba.id:`${ba.name} (${ba.id})`},ba.value))},Se))]})]},E)})}),(0,ce.jsx)("p",{className:"vf-settings-hint",children:Y?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,ce.jsxs)("div",{className:"vf-settings-actions",children:[pe&&(0,ce.jsx)("button",{type:"button",className:"vf-settings-button",onClick:V,disabled:C,children:"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"}),(0,ce.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:K,disabled:C||!ze,children:C?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,s&&(0,ce.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[s,(0,ce.jsx)("button",{type:"button",className:"vf-settings-link",onClick:n?K:()=>b(E=>E+1),disabled:C,children:n?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),y&&(0,ce.jsx)("p",{className:"vf-settings-success",role:"status",children:y})]})}var ua=B(Ge(),1),se=B(ae(),1),Ui=4,o1=[{value:0,label:"\u4E0D\u9650\uFF08\u5168\u90E8\u590D\u6838\uFF09",desc:"\u6240\u6709\u53D1\u73B0\u5747\u81EA\u52A8\u9001 Verifier \u590D\u6D4B"},{value:.1,label:"\u4F4E\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 0.1\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30 0.0 \u5206\u6761\u76EE"},{value:4,label:"\u4E2D\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 4.0\uFF0C\u9ED8\u8BA4\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30\u4F4E\u5371\u6761\u76EE\uFF0C\u8282\u7701 Verifier \u5F00\u9500"},{value:7,label:"\u9AD8\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 7.0\uFF09",desc:"\u4EC5\u81EA\u52A8\u590D\u6838\u9884\u4F30\u9AD8\u5371\u4E0E\u5371\u6025\u6761\u76EE"}];function qi(e){return e===void 0?"\u2014":e<=0?"\u4E0D\u9650\uFF08\u5168\u90E8\uFF09":e===.1?"\u4F4E\u5371 \u2265 0.1":e===4?"\u4E2D\u5371 \u2265 4.0":e===7?"\u9AD8\u5371 \u2265 7.0":`CVSS \u2265 ${e.toFixed(1)}`}function ex({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,ua.useState)(!0),[n,f]=(0,ua.useState)(!1),[i,d]=(0,ua.useState)(Ui),[p,x]=(0,ua.useState)(Ui.toFixed(1)),[c,v]=(0,ua.useState)(!1),[S,h]=(0,ua.useState)(!1),[C,m]=(0,ua.useState)(""),[s,g]=(0,ua.useState)(""),[y,L]=(0,ua.useState)(0),w=(0,ua.useRef)(!1),b=(0,ua.useRef)(null),k=(0,ua.useRef)(!1);b.current?.taskId!==a&&(b.current=null),t?.taskId===a&&(b.current=t);let A=b.current,D=!!A&&!["done","cancelled"].includes(A.status);(0,ua.useEffect)(()=>{let G=!0,V=new AbortController;return o(!0),f(!1),m(""),g(""),v(!1),k.current=!1,e.settings(V.signal).then(K=>{if(!G)return;let oa=typeof K.defaultVerifyMinScore=="number"?K.defaultVerifyMinScore:Ui;d(oa);let E=b.current,J=E&&!["done","cancelled"].includes(E.status)&&typeof E.verifyMinScore=="number"?E.verifyMinScore:oa;x(String(J)),k.current=!!E,f(!0)}).catch(K=>{G&&m(K.message)}).finally(()=>{G&&o(!1)}),()=>{G=!1,V.abort()}},[e,a,y]),(0,ua.useEffect)(()=>{!n||c||k.current||!A||(D&&typeof A.verifyMinScore=="number"&&x(String(A.verifyMinScore)),k.current=!0)},[n,c,A,D]);let R=Number(p),Y=p.trim()!==""&&Number.isFinite(R)&&R>=0&&R<=10,Ae=Y?Math.round(R*10)/10:Ui,_e=typeof A?.verifyMinScore=="number"?A.verifyMinScore:i,Me=Ae!==i||D&&_e!==Ae,ze=G=>{x(String(G)),v(!0),g(""),m("")},pe=async()=>{if(!(!Y||w.current)){w.current=!0,h(!0),m(""),g("");try{let G=await e.configureVerifyThreshold(D?A.taskId:null,Ae);d(G.defaultVerifyMinScore??Ae),x(String(G.verifyMinScore)),v(!1),g(e.kind==="demo"?"\u6F14\u793A\u590D\u6838\u9608\u503C\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":G.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u53D1\u73B0\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u9608\u503C\u5206\u6D41\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u590D\u6838\u9608\u503C\u3002"),l()}catch(G){m(G.message)}finally{w.current=!1,h(!1)}}};return(0,se.jsxs)("div",{className:"vf-settings-form",children:[(0,se.jsx)("div",{className:"vf-settings-section-head",children:(0,se.jsx)("h3",{children:"\u81EA\u52A8\u590D\u6838\u6700\u4F4E\u6863\u4F4D"})}),u?(0,se.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u590D\u6838\u9608\u503C\u2026"}):n?(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("dl",{className:"vf-settings-values",children:[A&&(0,se.jsxs)("div",{children:[(0,se.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,se.jsx)("dd",{children:qi(A.verifyMinScore)})]}),(0,se.jsxs)("div",{children:[(0,se.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,se.jsx)("dd",{children:qi(i)})]})]}),(0,se.jsx)("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u5FEB\u6377\u590D\u6838\u6863\u4F4D",children:o1.map(G=>{let V=Y&&Ae===G.value;return(0,se.jsxs)("button",{type:"button",role:"radio","aria-checked":V,className:`vf-settings-preset ${V?"is-active":""}`,disabled:S,onClick:()=>ze(G.value),children:[(0,se.jsx)("strong",{children:G.label}),(0,se.jsx)("span",{children:G.desc})]},G.value)})}),(0,se.jsxs)("label",{className:"vf-settings-label",children:["\u81EA\u5B9A\u4E49\u6700\u4F4E CVSS \u5206\u6570\uFF080.0 \u2013 10.0\uFF09",(0,se.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u81EA\u5B9A\u4E49\u6700\u4F4E\u590D\u6838 CVSS \u5206\u6570",min:"0",max:"10",step:"0.1",value:p,disabled:S,onChange:G=>{x(G.target.value),v(!0),g(""),m("")}})]}),(0,se.jsx)("p",{className:"vf-settings-hint",children:"\u4F4E\u4E8E\u9608\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF08PR:H\uFF09\u7684\u53D1\u73B0\u4F1A\u9ED8\u8BA4\u6298\u53E0\u3001\u4E0D\u81EA\u52A8\u6D88\u8017 Verifier\uFF1B\u672C\u5730\u6743\u9650\uFF08AV:L\uFF09\u4E0D\u53D7\u6B64\u9650\u5236\u3002\u82E5\u8BE5\u6761\u76EE\u662F\u653B\u51FB\u94FE\u73AF\u8282\uFF0C\u4ECD\u53EF\u5728\u53D1\u73B0\u5217\u8868\u70B9\u51FB\u300C\u4ECD\u8981\u590D\u6838\u300D\u6216\u7531 Planner \u5F3A\u5236\u9001\u9A8C\u3002"}),c&&!Y&&(0,se.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165 0 \u5230 10 \u4E4B\u95F4\u7684\u6570\u5B57\uFF080 \u8868\u793A\u4E0D\u8BBE\u9608\u503C\u3001\u5168\u90E8\u590D\u6838\uFF09\u3002"}),(0,se.jsx)("div",{className:"vf-settings-actions",children:(0,se.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:pe,disabled:S||!Y||!Me,children:S?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u590D\u6838\u9608\u503C"})})]}):null,C&&(0,se.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[C,(0,se.jsx)("button",{type:"button",className:"vf-settings-link",onClick:n?pe:()=>L(G=>G+1),disabled:S||n&&!Y,children:n?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),s&&(0,se.jsx)("p",{className:"vf-settings-success",role:"status",children:s})]})}var Ne=B(Ge(),1),_=B(ae(),1),ot={maxWorkerExploreSteps:200,workerWrapupGraceSeconds:120,coldDebounceRounds:3};function Gt(e){return{maxWorkerExploreSteps:e&&Object.hasOwn(e,"maxWorkerExploreSteps")?e.maxWorkerExploreSteps??null:ot.maxWorkerExploreSteps,workerWrapupGraceSeconds:typeof e?.workerWrapupGraceSeconds=="number"?e.workerWrapupGraceSeconds:ot.workerWrapupGraceSeconds,coldDebounceRounds:e&&Object.hasOwn(e,"coldDebounceRounds")?e.coldDebounceRounds??null:ot.coldDebounceRounds}}function ax(e){let a=Gt(e),t=a.maxWorkerExploreSteps===null?"\u6B65\u6570\u4E0D\u9650":`${a.maxWorkerExploreSteps}\u6B65/${a.workerWrapupGraceSeconds}\u79D2\u62A2\u6551`,l=a.coldDebounceRounds===null?"\u4E0D\u6298\u53E0":`${a.coldDebounceRounds}\u8F6E\u51B7\u6298\u53E0`;return`${t} \xB7 ${l}`}function tx(e){if(!e)return"\u2014";let a=Gt(e);return a.maxWorkerExploreSteps===null?"\u4E0D\u8BBE\u4E0A\u9650":`${a.maxWorkerExploreSteps} \u6B65\uFF08\u5BBD\u9650 ${a.workerWrapupGraceSeconds} \u79D2\uFF09`}function lx(e){if(!e)return"\u2014";let a=Gt(e);return a.coldDebounceRounds===null?"\u4E0D\u81EA\u52A8\u6298\u53E0":`\u9759\u9ED8 \u2265 ${a.coldDebounceRounds} \u8F6E`}function ec(e,a){return e.maxWorkerExploreSteps===a.maxWorkerExploreSteps&&e.workerWrapupGraceSeconds===a.workerWrapupGraceSeconds&&e.coldDebounceRounds===a.coldDebounceRounds}function ux({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,Ne.useState)(!0),[n,f]=(0,Ne.useState)(!1),[i,d]=(0,Ne.useState)(ot),[p,x]=(0,Ne.useState)(!1),[c,v]=(0,Ne.useState)(String(ot.maxWorkerExploreSteps)),[S,h]=(0,Ne.useState)(String(ot.workerWrapupGraceSeconds)),[C,m]=(0,Ne.useState)(!1),[s,g]=(0,Ne.useState)(String(ot.coldDebounceRounds)),[y,L]=(0,Ne.useState)(!1),[w,b]=(0,Ne.useState)(!1),[k,A]=(0,Ne.useState)(""),[D,R]=(0,Ne.useState)(""),[Y,Ae]=(0,Ne.useState)(0),_e=(0,Ne.useRef)(!1),Me=(0,Ne.useRef)(null),ze=(0,Ne.useRef)(!1);Me.current?.taskId!==a&&(Me.current=null),t?.taskId===a&&(Me.current=t);let pe=Me.current,G=!!pe&&!["done","cancelled"].includes(pe.status),V=W=>{x(W.maxWorkerExploreSteps===null),v(String(W.maxWorkerExploreSteps??ot.maxWorkerExploreSteps)),h(String(W.workerWrapupGraceSeconds)),m(W.coldDebounceRounds===null),g(String(W.coldDebounceRounds??ot.coldDebounceRounds))};(0,Ne.useEffect)(()=>{let W=!0,Ft=new AbortController;return o(!0),f(!1),A(""),R(""),L(!1),ze.current=!1,e.settings(Ft.signal).then(Pt=>{if(!W)return;let co=Gt(Pt.defaultRuntimePolicy);d(co);let Ja=Me.current,Pn=Ja&&!["done","cancelled"].includes(Ja.status)&&Ja.runtimePolicy?Gt(Ja.runtimePolicy):co;V(Pn),ze.current=!!Ja,f(!0)}).catch(Pt=>{W&&A(Pt.message)}).finally(()=>{W&&o(!1)}),()=>{W=!1,Ft.abort()}},[e,a,Y]),(0,Ne.useEffect)(()=>{!n||y||ze.current||!pe||(G&&pe.runtimePolicy&&V(Gt(pe.runtimePolicy)),ze.current=!0)},[n,y,pe,G]);let K=Number(c),oa=p||/^[1-9]\d*$/.test(c.trim())&&Number.isInteger(K)&&K>=1&&K<=1e5,E=Number(S),J=/^[1-9]\d*$/.test(S.trim())&&Number.isInteger(E)&&E>=5&&E<=3600,Ie=Number(s),ge=C||/^[1-9]\d*$/.test(s.trim())&&Number.isInteger(Ie)&&Ie>=1&&Ie<=100,ma=oa&&J&&ge,Se={maxWorkerExploreSteps:p?null:oa?K:200,workerWrapupGraceSeconds:J?E:120,coldDebounceRounds:C?null:ge?Ie:3},Ka=pe?.runtimePolicy?Gt(pe.runtimePolicy):i,ba=!ec(Se,i)||G&&!ec(Se,Ka),Ca=()=>{L(!0),R(""),A("")},Fn=()=>{V(ot),Ca()},nt=async()=>{if(!(!ma||_e.current)){_e.current=!0,b(!0),A(""),R("");try{let W=await e.configureRuntimePolicy(G?pe.taskId:null,Se),Ft=Gt(W.defaultRuntimePolicy??W.runtimePolicy);d(Ft),V(Gt(W.runtimePolicy)),L(!1),R(e.kind==="demo"?"\u6F14\u793A\u8FD0\u884C\u7B56\u7565\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":W.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u8FD0\u884C\u7B56\u7565\u6267\u884C\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u8FD0\u884C\u7B56\u7565\u3002"),l()}catch(W){A(W.message)}finally{_e.current=!1,b(!1)}}};return(0,_.jsxs)("div",{className:"vf-settings-form",children:[(0,_.jsx)("div",{className:"vf-settings-section-head",children:(0,_.jsx)("h3",{children:"\u4E34\u7EC8\u62A2\u6551\u4E0E\u56FE\u8C31\u8BB0\u5FC6"})}),u?(0,_.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u7B56\u7565\u8BBE\u7F6E\u2026"}):n?(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("dl",{className:"vf-settings-values",children:[pe&&(0,_.jsxs)("div",{children:[(0,_.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,_.jsx)("dd",{children:ax(pe.runtimePolicy??i)})]}),(0,_.jsxs)("div",{children:[(0,_.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,_.jsx)("dd",{children:ax(i)})]})]}),(0,_.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,_.jsxs)("label",{className:"vf-settings-label",children:["\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\uFF081 \u2013 100000\uFF09",(0,_.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650",min:"1",max:"100000",step:"10",value:p?"":c,placeholder:"\u2014",disabled:w||p,onChange:W=>{v(W.target.value),Ca()}})]}),(0,_.jsxs)("label",{className:"vf-settings-switch",children:[(0,_.jsx)("input",{type:"checkbox",role:"switch",checked:p,disabled:w,onChange:W=>{x(W.target.checked),Ca()}}),"\u4E0D\u8BBE\u4E0A\u9650"]})]}),(0,_.jsxs)("label",{className:"vf-settings-label",children:["\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF0C5 \u2013 3600\uFF09",(0,_.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF09",min:"5",max:"3600",step:"10",value:S,disabled:w,onChange:W=>{h(W.target.value),Ca()}})]}),(0,_.jsx)("p",{className:"vf-settings-hint",children:"\u5355\u4E2A Worker \u8FBE\u5230\u63A2\u7D22\u6B65\u6570\u540E\u81EA\u52A8\u8FDB\u5165\u300C\u7981\u63A2\u6D4B\u3001\u53EA\u5199\u56DE\u300D\u9636\u6BB5\uFF0C\u5728\u5BBD\u9650\u65F6\u95F4\u5185\u628A\u5DF2\u53D1\u73B0\u7684\u4E8B\u5B9E\u4E0E\u7EBF\u7D22\u5199\u56DE\u56FE\u8C31\uFF1B\u8D85\u65F6\u4EC5\u7ED3\u7B97\u8BE5\u610F\u56FE\uFF0C\u4E0D\u4E2D\u65AD\u6574\u573A\u4EFB\u52A1\u3002"}),(0,_.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,_.jsxs)("label",{className:"vf-settings-label",children:["\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21\uFF081 \u2013 100\uFF09",(0,_.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21",min:"1",max:"100",step:"1",value:C?"":s,placeholder:"\u2014",disabled:w||C,onChange:W=>{g(W.target.value),Ca()}})]}),(0,_.jsxs)("label",{className:"vf-settings-switch",children:[(0,_.jsx)("input",{type:"checkbox",role:"switch",checked:C,disabled:w,onChange:W=>{m(W.target.checked),Ca()}}),"\u4E0D\u81EA\u52A8\u6298\u53E0"]})]}),(0,_.jsx)("p",{className:"vf-settings-hint",children:"\u5DF2\u5B8C\u7ED3\u3001\u65E0\u6D3B\u8DC3\u4E0B\u6E38\u4E14\u65E0\u6709\u6548\u6F0F\u6D1E\u7684\u5206\u652F\u9759\u9ED8\u6EE1\u8BE5\u8F6E\u6570\u540E\u81EA\u52A8\u6298\u53E0\u4E3A\u6458\u8981\uFF1B\u653B\u51FB\u9762\u4E0E\u9AD8\u5371 Sink \u70ED\u951A\u70B9\u59CB\u7EC8\u7F6E\u9876\u5E38\u9A7B\uFF0C\u5F15\u7528\u540E\u81EA\u52A8\u590D\u6D3B\u3002"}),y&&!oa&&(0,_.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\u8BF7\u8F93\u5165 1 \u2013 100000 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u8BBE\u4E0A\u9650\u3002"}),y&&!J&&(0,_.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u62A2\u6551\u5BBD\u9650\u65F6\u957F\u8BF7\u8F93\u5165 5 \u2013 3600 \u79D2\u4E4B\u95F4\u7684\u6574\u6570\u3002"}),y&&!ge&&(0,_.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u51B7\u5206\u652F\u6298\u53E0\u8F6E\u6B21\u8BF7\u8F93\u5165 1 \u2013 100 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u81EA\u52A8\u6298\u53E0\u3002"}),(0,_.jsxs)("div",{className:"vf-settings-actions",children:[(0,_.jsx)("button",{type:"button",className:"vf-settings-button",onClick:Fn,disabled:w||ec(Se,ot),children:"\u6062\u590D\u9ED8\u8BA4"}),(0,_.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:nt,disabled:w||!ma||!ba,children:w?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u7B56\u7565\u8BBE\u7F6E"})]})]}):null,k&&(0,_.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[k,(0,_.jsx)("button",{type:"button",className:"vf-settings-link",onClick:n?nt:()=>Ae(W=>W+1),disabled:w||n&&!ma,children:n?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),D&&(0,_.jsx)("p",{className:"vf-settings-success",role:"status",children:D})]})}var _n=B(Ge(),1);function so(e){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=0?e:null}function Hn(e){return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(a=>String(a).padStart(2,"0")).join(":")}var oe=B(ae(),1);function n1({task:e}){let a=e.timeBudget,t=so(a?.maxSeconds),l=so(a?.elapsedSeconds),u=e.status==="paused_budget";if(!a)return(0,oe.jsxs)("p",{className:"vf-settings-hint",children:[u?"\u5DF2\u56E0\u9884\u7B97\u6682\u505C\u3002":"","\u5F53\u524D\u5FEB\u7167\u6CA1\u6709\u672C\u8F6E\u8BA1\u65F6\u4FE1\u606F\u3002"]});let o=t&&l!==null?Math.floor(l/t*100):null;return(0,oe.jsxs)("div",{className:"vf-budget","data-warning":u||t===null||(o??0)>=80,children:[(0,oe.jsxs)("div",{className:"vf-settings-section-head",children:[(0,oe.jsx)("h3",{children:"\u672C\u8F6E\u65F6\u95F4\u9884\u7B97"}),(0,oe.jsx)("strong",{children:u?"\u9884\u7B97\u6682\u505C":a.maxSeconds===null?"\u672A\u8BBE\u7F6E\u4E0A\u9650":o!==null?o+"%":"\u2014"})]}),o!==null&&(0,oe.jsx)("progress",{"aria-label":"\u65F6\u95F4\u9884\u7B97\u4F7F\u7528\u7387",max:100,value:Math.min(100,o)}),(0,oe.jsxs)("div",{className:"vf-budget-time",children:[l!==null&&(0,oe.jsxs)("span",{children:["\u5DF2\u7528 ",Hn(l)]}),t!==null&&(0,oe.jsxs)("span",{children:["\u4E0A\u9650 ",Hn(t)]})]}),(0,oe.jsx)("p",{className:"vf-settings-hint",children:u?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u4EBA\u5DE5\u51B3\u5B9A\u3002":a.maxSeconds===null?"\u6B64\u8F6E\u6CA1\u6709\u65F6\u95F4\u4E0A\u9650\uFF0C\u8BF7\u7559\u610F\u8D44\u6E90\u6D88\u8017\u3002":"\u8BA1\u65F6\u4ECE\u672C\u8F6E\u542F\u52A8\u5F00\u59CB\u3002\u8FBE\u5230\u4E0A\u9650\u540E\uFF0C\u7CFB\u7EDF\u5728\u9884\u7B97\u68C0\u67E5\u65F6\u6682\u505C\u3002"})]})}function ox({task:e}){let[a,t]=(0,_n.useState)(!1),[l,u]=(0,_n.useState)("");if((0,_n.useEffect)(()=>{if(!a)return;let i=setTimeout(()=>t(!1),1800);return()=>clearTimeout(i)},[a]),!e)return(0,oe.jsx)("p",{className:"vf-settings-hint",children:"\u9009\u4E2D\u4EFB\u52A1\u540E\u53EF\u67E5\u770B\u8FD0\u884C\u6570\u636E\u548C\u590D\u5236\u5FEB\u7167\u3002"});let o=i=>so(i)?.toLocaleString("zh-CN")??"\u2014",n=[["Worker \u4E0A\u9650",e.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":e.workerLimit??"\u2014"],["\u590D\u6838\u9608\u503C",qi(e.verifyMinScore)],["\u5355\u610F\u56FE\u6B65\u6570",tx(e.runtimePolicy)],["\u51B7\u5206\u652F\u6298\u53E0",lx(e.runtimePolicy)],["\u6392\u961F Worker",e.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",o(e.usage?.calls)],["\u5DE5\u5177\u8C03\u7528",o(e.stats?.toolCalls)],["\u8F93\u5165 Token",o(e.usage?.inputTokens)],["\u8F93\u51FA Token",o(e.usage?.outputTokens)],["\u8D39\u7528","\u672A\u77E5"]],f=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(e,null,2)),t(!0),u("")}catch{t(!1),u("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}};return(0,oe.jsxs)("div",{className:"vf-settings-form",children:[(0,oe.jsx)("div",{className:"vf-settings-section-head",children:(0,oe.jsx)("h3",{children:"\u4EFB\u52A1\u4FE1\u606F"})}),(0,oe.jsxs)("div",{className:"vf-settings-task-id",children:[(0,oe.jsx)("span",{children:"\u4EFB\u52A1 ID"}),(0,oe.jsx)("code",{title:e.taskId,children:e.taskId})]}),(0,oe.jsx)(n1,{task:e}),(0,oe.jsx)("dl",{className:"vf-settings-values",children:n.map(([i,d])=>(0,oe.jsxs)("div",{children:[(0,oe.jsx)("dt",{children:i}),(0,oe.jsx)("dd",{children:d})]},i))}),(0,oe.jsx)("p",{className:"vf-settings-hint",children:"\u7528\u91CF\u4E3A\u5BBF\u4E3B\u4E0A\u62A5\u7684\u7D2F\u8BA1\u503C\uFF0C\u8D39\u7528\u4EE5\u8D26\u5355\u4E3A\u51C6\u3002"}),(0,oe.jsx)("div",{className:"vf-settings-actions",children:(0,oe.jsxs)("button",{type:"button",className:"vf-settings-button",onClick:f,children:[a?(0,oe.jsx)(Ln,{size:14}):(0,oe.jsx)(Sn,{size:14}),a?"\u5DF2\u590D\u5236\u5FEB\u7167":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167"]})}),l&&(0,oe.jsx)("p",{className:"vf-settings-error",role:"alert",children:l})]})}var He=B(ae(),1),Hi=[{key:"storage",label:"\u5B58\u50A8",Icon:au},{key:"workers",label:"\u5E76\u53D1",Icon:Qa},{key:"models",label:"\u6A21\u578B",Icon:bn},{key:"verify",label:"\u590D\u6838",Icon:Nn},{key:"policy",label:"\u7B56\u7565",Icon:ou},{key:"task",label:"\u4EFB\u52A1",Icon:Cl}];function nx({id:e,source:a,taskId:t,task:l,onSaved:u,onClose:o}){let[n,f]=(0,wl.useState)(0),i=(0,wl.useRef)([]),d=(0,wl.useRef)(null);(0,wl.useEffect)(()=>{i.current[0]?.focus()},[]),(0,wl.useEffect)(()=>{d.current?.scrollTo(0,0)},[n]);function p(c,v){let S=Hi.length-1,h;switch(c.key){case"ArrowLeft":h=v===0?S:v-1;break;case"ArrowRight":h=v===S?0:v+1;break;case"Home":h=0;break;case"End":h=S;break;default:return}c.preventDefault(),f(h),i.current[h]?.focus()}let x=[(0,He.jsx)(Qh,{source:a,artifactDir:l?.artifactDir,onSaved:u}),(0,He.jsx)(Kh,{source:a,taskId:t,task:l,onSaved:u},t),(0,He.jsx)($h,{source:a,taskId:t,task:l,onSaved:u},t),(0,He.jsx)(ex,{source:a,taskId:t,task:l,onSaved:u},t),(0,He.jsx)(ux,{source:a,taskId:t,task:l,onSaved:u},t),Hi[n].key==="task"&&(0,He.jsx)(ox,{task:l},t)];return(0,He.jsxs)("section",{className:"vf-settings",id:e,"aria-labelledby":`${e}-title`,onKeyDown:c=>{c.key!=="Escape"||c.defaultPrevented||(c.stopPropagation(),o())},children:[(0,He.jsxs)("header",{className:"vf-settings-header",children:[(0,He.jsx)("span",{className:"vf-settings-icon",children:(0,He.jsx)(On,{size:16})}),(0,He.jsx)("h2",{id:`${e}-title`,children:"\u63A7\u5236\u53F0\u8BBE\u7F6E"}),(0,He.jsx)("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:o,children:(0,He.jsx)(Na,{size:16})})]}),(0,He.jsx)("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B",children:Hi.map(({key:c,label:v,Icon:S},h)=>(0,He.jsxs)("button",{type:"button",role:"tab",id:`${e}-tab-${c}`,"aria-controls":`${e}-panel-${c}`,"aria-selected":n===h,tabIndex:n===h?0:-1,ref:C=>{i.current[h]=C},onClick:()=>f(h),onKeyDown:C=>p(C,h),children:[(0,He.jsx)(S,{size:14}),v]},c))}),(0,He.jsx)("div",{className:"vf-settings-content",ref:d,children:Hi.map(({key:c},v)=>(0,He.jsx)("div",{role:"tabpanel",className:"vf-settings-pane",id:`${e}-panel-${c}`,"aria-labelledby":`${e}-tab-${c}`,hidden:n!==v,children:x[v]},c))})]})}var Ua=B(Ge(),1);var be=B(ae(),1);function ac(e){if(!e)return"";let a=e.title?.replace(/\s+/g," ").trim();if(a)return a;let t=(e.goal||"").replace(/\s+/g," ").trim();if(!t)return"\u672A\u547D\u540D\u4EFB\u52A1";let l=t.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||t,u=l.length>=6?l:t;return u.length<=32?u:`${u.slice(0,31).trimEnd()}\u2026`}function fx(e){return!e||Number.isNaN(Date.parse(e))?"":new Date(e).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function ix({tasks:e,taskId:a,onChange:t,onDelete:l,renderStatus:u,disabled:o=!1}){let[n,f]=(0,Ua.useState)(!1),[i,d]=(0,Ua.useState)(""),p=(0,Ua.useRef)(null),x=(0,Ua.useRef)(null),c=(0,Ua.useRef)(null),v=(0,Ua.useRef)(null),S=(0,Ua.useId)(),h=e.find(s=>s.taskId===a),C=e.filter(s=>`${s.title??""} ${s.goal} ${s.taskId}`.toLowerCase().includes(i.trim().toLowerCase())),m=()=>{f(!1),x.current?.focus()};return(0,Ua.useEffect)(()=>{if(!n)return;d(""),c.current?.focus();let s=g=>{p.current?.contains(g.target)||f(!1)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[n]),(0,Ua.useEffect)(()=>{f(!1)},[a,o]),(0,be.jsxs)("div",{className:"vf-task-switcher",ref:p,onBlur:s=>{s.relatedTarget&&!s.currentTarget.contains(s.relatedTarget)&&f(!1)},children:[(0,be.jsxs)("button",{ref:x,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":n,"aria-controls":S,disabled:o||!e.length,title:h?.goal,onClick:()=>f(!n),onKeyDown:s=>{(s.key==="ArrowDown"||s.key==="ArrowUp")&&(s.preventDefault(),f(!0))},children:[(0,be.jsx)("span",{className:"vf-task-title",children:ac(h)||(e.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")}),h&&u(h.status),(0,be.jsx)(yn,{size:14,className:n?"is-open":""})]}),n&&(0,be.jsxs)("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:S,onKeyDown:s=>{if(s.nativeEvent.isComposing)return;if(s.key==="Escape"){s.preventDefault(),s.stopPropagation(),m();return}let g=[...v.current?.querySelectorAll(".vf-task-option")??[]];if(!g.length)return;let y=g.indexOf(document.activeElement);if(s.key==="ArrowDown"||s.key==="ArrowUp"){s.preventDefault();let L=y<0?s.key==="ArrowDown"?0:g.length-1:(y+(s.key==="ArrowDown"?1:-1)+g.length)%g.length;g[L].focus()}else y>=0&&(s.key==="Home"||s.key==="End")&&(s.preventDefault(),g[s.key==="Home"?0:g.length-1].focus())},children:[(0,be.jsxs)("div",{className:"vf-task-search",children:[(0,be.jsx)(uu,{size:14}),(0,be.jsx)("input",{ref:c,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:i,onChange:s=>d(s.target.value)}),i&&(0,be.jsx)("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{d(""),c.current?.focus()},children:(0,be.jsx)(Na,{size:13})}),(0,be.jsxs)("span",{children:[C.length," / ",e.length]})]}),(0,be.jsxs)("div",{ref:v,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868",children:[C.map(s=>(0,be.jsxs)("div",{className:`vf-task-row ${s.taskId===a?"is-selected":""}`,children:[(0,be.jsxs)("button",{className:`vf-task-option ${s.taskId===a?"is-selected":""}`,"data-task-id":s.taskId,"aria-current":s.taskId===a?"true":void 0,title:s.goal,onClick:()=>{t(s.taskId),m()},children:[(0,be.jsxs)("span",{className:"vf-task-option-heading",children:[(0,be.jsx)("span",{children:ac(s)}),s.taskId===a&&(0,be.jsx)(Wl,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})]}),(0,be.jsxs)("span",{className:"vf-task-option-meta",children:[u(s.status),(0,be.jsx)("code",{title:s.taskId,children:s.taskId}),fx(s.updatedAt)&&(0,be.jsx)("time",{dateTime:s.updatedAt,children:fx(s.updatedAt)})]})]}),(0,be.jsx)("button",{className:"vf-task-delete","aria-label":`\u79FB\u5165\u56DE\u6536\u7AD9 ${ac(s)}`,title:"\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4F1A\u4FDD\u7559",onClick:()=>{m(),l(s)},children:(0,be.jsx)(nu,{size:14})})]},s.taskId)),!C.length&&(0,be.jsx)("div",{className:"vf-task-no-results",role:"status",children:"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"})]})]})]})}var sx=B(Ge(),1);var Ce=B(ae(),1);function rx({task:e}){let[a,t]=(0,sx.useState)(!1),l=so(e.timeBudget?.maxSeconds),u=Date.parse(e.createdAt??""),o=e.scope,n=!o||Array.isArray(o)&&!o.length;return(0,Ce.jsxs)("details",{className:"vf-task-overview",onToggle:f=>t(f.currentTarget.open),children:[(0,Ce.jsxs)("summary",{children:["\u6388\u6743\u4E0E\u5B58\u50A8",e.status==="paused_budget"?(0,Ce.jsx)("strong",{children:"\u9884\u7B97\u6682\u505C"}):e.timeBudget?.maxSeconds===null?(0,Ce.jsx)("strong",{children:"\u672C\u8F6E\u672A\u9650\u65F6"}):l!==null&&(0,Ce.jsxs)("span",{children:["\u672C\u8F6E\u4E0A\u9650 ",Hn(l)]})]}),a&&(0,Ce.jsxs)("dl",{className:"vf-settings-paths",children:[(0,Ce.jsxs)("div",{children:[(0,Ce.jsx)("dt",{children:"\u8BB0\u5F55\u7684\u6388\u6743\u8303\u56F4"}),(0,Ce.jsx)("dd",{children:n?"\u5F53\u524D\u8BB0\u5F55\u672A\u63D0\u4F9B\u8303\u56F4\uFF0C\u8BF7\u5148\u6838\u5BF9\u6388\u6743\u3002":(0,Ce.jsx)("code",{children:typeof o=="string"?o:JSON.stringify(o)})})]}),e.constraints?.length?(0,Ce.jsxs)("div",{children:[(0,Ce.jsx)("dt",{children:"\u9650\u5236\u6761\u4EF6"}),(0,Ce.jsx)("dd",{children:e.constraints.join(" \xB7 ")})]}):null,(0,Ce.jsxs)("div",{children:[(0,Ce.jsx)("dt",{children:"\u521B\u5EFA\u65F6\u95F4"}),(0,Ce.jsx)("dd",{children:Number.isNaN(u)?"\u672A\u77E5":new Date(u).toLocaleString("zh-CN")})]}),(0,Ce.jsxs)("div",{children:[(0,Ce.jsx)("dt",{children:"\u6570\u636E\u4F4D\u7F6E"}),(0,Ce.jsx)("dd",{children:(0,Ce.jsx)("code",{children:e.artifactDir||"\u672A\u63D0\u4F9B"})})]}),e.reason&&e.status!=="running"&&(0,Ce.jsxs)("div",{children:[(0,Ce.jsx)("dt",{children:"\u6682\u505C\u6216\u7ED3\u675F\u539F\u56E0"}),(0,Ce.jsx)("dd",{children:e.reason})]})]})]})}var It=B(Ge(),1);var iu=B(ae(),1),dx={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},f1={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function Gn({finding:e}){let{rating:a,severity:t,estimate:l,verification:u}=e;if(a&&"score"in a)return(0,iu.jsxs)("span",{className:`vf-severity sev-${t}`,title:a.vector,children:[dx[t??""]," \xB7 CVSS 3.1 ",a.score.toFixed(1)]});if(a&&"exclusion"in a)return(0,iu.jsxs)("span",{className:"vf-severity sev-neutral",children:["\u4E0D\u8BA1 \xB7 ",f1[a.exclusion]??"\u5DF2\u6392\u9664"]});if(u?.status==="skipped")return(0,iu.jsx)("span",{className:"vf-severity sev-neutral",title:l?.vector??u.notes??void 0,children:l?`\u9884\u4F30 ${l.score.toFixed(1)} \xB7 \u672A\u590D\u6838`:"\u4F4E\u4EF7\u503C \xB7 \u672A\u590D\u6838"});if(l)return(0,iu.jsxs)("span",{className:"vf-severity sev-neutral",title:l.vector,children:["\u672A\u8BC4\u7EA7 \xB7 \u9884\u4F30 ",l.score.toFixed(1)]});let o=dx[t??""];return(0,iu.jsx)("span",{className:"vf-severity sev-neutral",children:o?`\u65E7\u8BC4\u7EA7 \xB7 ${o}`:"\u672A\u8BC4\u7EA7"})}var Q=B(ae(),1);function _i(e){let a=e?.verification?.status;return a==="verified"||a==="rejected"||a==="inconclusive"}function i1(e){let a=e.split(`
`),t=[],l=0;for(;l<a.length;){let u=a[l],o=l;if(!u.trim()){l++;continue}let n=u.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);if(n){let f=[];for(l++;l<a.length&&a[l]!==n[1];)f.push(a[l++]);l++,t.push((0,Q.jsx)("pre",{children:f.join(`
`)},o))}else if(u.startsWith("# "))t.push((0,Q.jsx)("h1",{children:u.slice(2)},o)),l++;else if(u.startsWith("## "))t.push((0,Q.jsx)("h2",{children:u.slice(3)},o)),l++;else if(u.startsWith("### "))t.push((0,Q.jsx)("h3",{children:u.slice(4)},o)),l++;else if(u.startsWith("> "))t.push((0,Q.jsx)("blockquote",{children:u.slice(2)},o)),l++;else if(u.startsWith("- ")){let f=[];for(;l<a.length&&a[l].startsWith("- ");)f.push(a[l++].slice(2));t.push((0,Q.jsx)("ul",{children:f.map((i,d)=>(0,Q.jsx)("li",{children:i},d))},o))}else if(/^\d+\.\s+/.test(u)){let f=[];for(;l<a.length&&/^\d+\.\s+/.test(a[l]);)f.push(a[l++].replace(/^\d+\.\s+/,""));t.push((0,Q.jsx)("ol",{children:f.map((i,d)=>(0,Q.jsx)("li",{children:i},d))},o))}else t.push((0,Q.jsx)("p",{children:u},o)),l++}return t}function cx({source:e,taskId:a,finding:t,kind:l="vulnerability",onChangeKind:u,onClose:o}){let[n,f]=(0,It.useState)(""),[i,d]=(0,It.useState)(""),[p,x]=(0,It.useState)(!0),[c,v]=(0,It.useState)(0),S=t.rating,h=S&&("vector"in S?S.vector:S.exclusion),C=`${t.verification?.status??"unverified"}:${t.verification?.verifiedAt??""}`,m=_i(t),s=l==="verification"&&m?"verification":"vulnerability",g=(0,It.useRef)(null);(0,It.useEffect)(()=>{let w=document.activeElement;return g.current?.focus(),()=>{w?.isConnected&&w.focus()}},[]),(0,It.useEffect)(()=>{let w=new AbortController,b=!0;return f(""),d(""),x(!0),(s==="verification"?e.verificationReport(a,t.id,w.signal):e.report(a,t.id,w.signal)).then(A=>{b&&f(A)}).catch(A=>{b&&d(A.message)}).finally(()=>{b&&x(!1)}),()=>{b=!1,w.abort()}},[e,a,t.id,s,c,h,C]);let y=()=>{let w=URL.createObjectURL(new Blob([n],{type:"text/markdown;charset=utf-8"})),b=document.createElement("a");b.href=w,b.download=s==="verification"?`${t.id}-verification.md`:`${t.id}.md`,document.body.appendChild(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(w),0)},L=s==="verification"?t.report?.verificationReportPath??`artifacts/verifications/${t.id}.md`:t.report?.path??`${t.id}.md`;return(0,Q.jsxs)("section",{className:"vf-report-panel","aria-label":s==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:g,onKeyDown:w=>{w.key==="Escape"&&(w.stopPropagation(),o())},children:[(0,Q.jsxs)("div",{className:"vf-section-heading",children:[(0,Q.jsxs)("span",{children:[s==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A"," ",(0,Q.jsx)("small",{children:s==="verification"?t.verification?.status==="verified"?"Verifier \u72EC\u7ACB\u590D\u73B0\u6B65\u9AA4":t.verification?.status==="rejected"?"Verifier \u672A\u901A\u8FC7\u7406\u7531":"Verifier \u590D\u6D4B\u8BB0\u5F55":`${t.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":t.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":t.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":t.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":""}\u6807\u51C6\u683C\u5F0F`})]}),(0,Q.jsxs)("div",{className:"vf-report-actions",children:[m&&u&&(0,Q.jsxs)("div",{className:"vf-report-switch",role:"tablist","aria-label":"\u5207\u6362\u62A5\u544A\u7C7B\u578B",children:[(0,Q.jsx)("button",{type:"button",role:"tab","aria-selected":s==="vulnerability",className:s==="vulnerability"?"is-active":"",onClick:()=>u("vulnerability"),children:"\u6F0F\u6D1E\u62A5\u544A"}),(0,Q.jsx)("button",{type:"button",role:"tab","aria-selected":s==="verification",className:s==="verification"?"is-active":"",onClick:()=>u("verification"),children:"\u9A8C\u8BC1\u62A5\u544A"})]}),(0,Q.jsxs)("button",{className:"vf-text-button",disabled:p||!!i||!n,onClick:y,children:[(0,Q.jsx)(In,{size:13})," \u4E0B\u8F7D Markdown"]}),(0,Q.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u62A5\u544A\u9762\u677F",onClick:o,children:(0,Q.jsx)(Na,{size:15})})]})]}),(0,Q.jsx)("p",{className:"vf-report-path",title:L,children:L}),(0,Q.jsx)("p",{className:"vf-context-note",children:"\u81EA\u52A8\u751F\u6210\u7684\u5185\u5BB9\u4ECD\u9700\u4EBA\u5DE5\u6838\u5B9E\u3002"}),!/^> 漏洞评级：/m.test(n)&&(0,Q.jsx)(Gn,{finding:t}),e.kind==="demo"&&(0,Q.jsx)("p",{className:"vf-muted",children:"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"}),p?(0,Q.jsxs)("p",{role:"status",children:[(0,Q.jsx)(Xe,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"]}):i?(0,Q.jsxs)("div",{role:"alert",children:[(0,Q.jsx)("p",{children:i}),(0,Q.jsx)("button",{className:"vf-text-button",onClick:()=>v(w=>w+1),children:"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A"})]}):(0,Q.jsx)("article",{className:"vf-report-content",children:i1(n)})]})}var r=B(ae(),1),nc={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u590D\u6838",confirmed:"\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7",rejected:"\u81EA\u52A8\u590D\u6838\u672A\u901A\u8FC7",skipped:"\u672A\u81EA\u52A8\u590D\u6838",verified:"\u81EA\u52A8\u590D\u6838\u901A\u8FC7",verifying:"\u81EA\u52A8\u590D\u6838\u4E2D",unverified:"\u672A\u81EA\u52A8\u590D\u6838",inconclusive:"\u7ED3\u8BBA\u4E0D\u786E\u5B9A",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},uc={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:qn},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:$l},fact:{text:"\u4E8B\u5B9E",icon:eu},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:Za}},Gi=e=>typeof e=="string"?e:e==null?"":JSON.stringify(e,null,2),oc=e=>e.length>26?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e,Fi=e=>e&&!Number.isNaN(Date.parse(e))?new Date(e).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function Pi({status:e}){return(0,r.jsxs)("span",{className:`vf-badge s-${e}`,children:[(0,r.jsx)("i",{}),nc[e]??e]})}function ro({title:e,detail:a}){return(0,r.jsxs)("div",{className:"vf-empty",children:[(0,r.jsx)(tu,{size:28}),(0,r.jsx)("strong",{children:e}),(0,r.jsx)("p",{children:a})]})}function s1(e,a){let[t,l]=(0,z.useState)([]),[u,o]=(0,z.useState)(()=>new URLSearchParams(window.location.search).get("taskId")??""),[n,f]=(0,z.useState)(null),[i,d]=(0,z.useState)(""),[p,x]=(0,z.useState)(""),[c,v]=(0,z.useState)(!0),[S,h]=(0,z.useState)(0),[C,m]=(0,z.useState)(),[s,g]=(0,z.useState)(),y=(0,z.useRef)(new Set),L=(0,z.useCallback)(()=>h(b=>b+1),[]),w=b=>{y.current.add(b),l(k=>k.filter(A=>A.taskId!==b)),o(k=>k===b?t.find(A=>A.taskId!==b)?.taskId??"":k),f(k=>k?.taskId===b?null:k),L()};return(0,z.useEffect)(()=>{if(!a)return;let b=!1,k,A=new AbortController,D=async()=>{try{let R=(await e.tasks(A.signal)).filter(Y=>!y.current.has(Y.taskId));if(b)return;l(R),g(new Date().toISOString()),o(Y=>R.some(Ae=>Ae.taskId===Y)?Y:R[0]?.taskId??""),d(""),R.length||(f(null),v(!1))}catch(R){b||(d(R.message),v(!1))}finally{!b&&e.kind==="live"&&(k=setTimeout(D,5e3))}};return D(),()=>{b=!0,A.abort(),clearTimeout(k)}},[e,a,S]),(0,z.useEffect)(()=>{if(f(R=>R?.taskId===u?R:null),v(!!u),m(void 0),x(""),!a||!u)return;let b=!1,k,A=new AbortController,D=async()=>{try{let R=await e.state(u,A.signal);if(b||y.current.has(u))return;f(R),m(new Date().toISOString()),x("")}catch(R){b||x(R.message)}finally{b||(v(!1),e.kind==="live"&&(k=setTimeout(D,2e3)))}};return D(),()=>{b=!0,A.abort(),clearTimeout(k)}},[u,e,a,S]),{tasks:t,taskId:u,setTaskId:o,snapshot:n?.taskId===u?n:null,listSynced:s,listError:i,detailError:p,error:i||p,loading:c,refresh:L,synced:C,forgetTask:w}}function r1({snapshot:e,selected:a,onSelect:t,query:l,filter:u}){let o=(0,z.useMemo)(()=>Wd(e),[e]),n=(0,z.useMemo)(()=>Vh(a,o.edges),[a,o.edges]),f=(0,z.useRef)(null),i=(0,z.useRef)(null),d=(0,z.useRef)(!1),[p,x]=(0,z.useState)({x:0,y:20,scale:1}),c=(0,z.useId)().replace(/:/g,""),v=(0,z.useCallback)(()=>{let L=f.current?.clientWidth??420,w=f.current?.clientHeight??440,b=Math.max(.65,Math.min(1,(L-48)/400,(w-64)/o.height));x({x:8,y:Math.max(16,(w-o.height*b)/2),scale:b})},[o.height]),S=()=>{let L=o.nodes.find(k=>k.id===a);if(!L||!f.current)return;let{clientWidth:w,clientHeight:b}=f.current;x(k=>({...k,x:w/2-(L.x+168/2)*k.scale,y:b/2-(L.y+92/2)*k.scale}))},h=(0,z.useRef)(v);h.current=()=>{v(),S()},(0,z.useEffect)(()=>{let L=new ResizeObserver(()=>h.current());return f.current&&L.observe(f.current),h.current(),()=>L.disconnect()},[e.taskId]),(0,z.useEffect)(()=>{S()},[a]);let C=()=>{let L=f.current?.clientWidth??420,w=f.current?.clientHeight??440,b=Math.min(1,(L-32)/o.width,(w-64)/o.height);x({x:(L-o.width*b)/2,y:(w-o.height*b)/2,scale:b})},m=(0,z.useCallback)((L,w,b)=>x(k=>{let A=Math.max(.05,Math.min(1.6,k.scale*L));return{scale:A,x:w-(w-k.x)*A/k.scale,y:b-(b-k.y)*A/k.scale}}),[]),s=L=>m(L,(f.current?.clientWidth??420)/2,(f.current?.clientHeight??420)/2);(0,z.useEffect)(()=>{let L=f.current;if(!L)return;let w=b=>{b.preventDefault();let{deltaX:k,deltaY:A,deltaMode:D,shiftKey:R,ctrlKey:Y,metaKey:Ae,clientX:_e,clientY:Me}=b,ze=L.getBoundingClientRect(),pe=D===1?16:D===2?ze.height:1;if(Y||Ae){let K=Math.max(-400,Math.min(400,(A||k)*pe));m(Math.exp(-K*.002),_e-ze.left,Me-ze.top);return}let G=(k||(R?0:A))*pe,V=(R?A:0)*pe;x(K=>({...K,x:K.x-G,y:K.y-V}))};return L.addEventListener("wheel",w,{passive:!1}),()=>L.removeEventListener("wheel",w)},[m]);let g=new Map(o.nodes.map(L=>[L.id,L])),y=L=>(!l||`${L.title} ${L.id}`.toLowerCase().includes(l.toLowerCase()))&&(u==="all"||L.status===u||u==="running"&&L.kind==="goal");return(0,r.jsxs)("div",{className:"vf-graph-wrap",children:[(0,r.jsx)("div",{className:"vf-graph",ref:f,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:L=>L.preventDefault(),onClickCapture:L=>{d.current&&L.detail!==0&&(L.preventDefault(),L.stopPropagation()),d.current=!1},onPointerDown:L=>{if(L.button!==0)return;L.preventDefault();let w=L.target.closest("button");w?.focus({preventScroll:!0});let b=window.getSelection();b?.anchorNode&&L.currentTarget.contains(b.anchorNode)&&b.removeAllRanges(),d.current=!1,i.current={x:L.clientX,y:L.clientY,ox:p.x,oy:p.y,pointerId:L.pointerId,moved:!1},w||L.currentTarget.setPointerCapture(L.pointerId)},onPointerMove:L=>{let w=i.current;if(!w||w.pointerId!==L.pointerId||!w.moved&&Math.hypot(L.clientX-w.x,L.clientY-w.y)<4)return;w.moved=!0,d.current=!0,L.currentTarget.setPointerCapture(L.pointerId);let b=w.ox+L.clientX-w.x,k=w.oy+L.clientY-w.y;x(A=>({...A,x:b,y:k}))},onPointerUp:()=>{i.current=null},onPointerCancel:()=>{i.current=null},onLostPointerCapture:()=>{i.current=null},children:(0,r.jsxs)("div",{className:"vf-stage",style:{width:o.width,height:o.height,transform:`translate(${p.x}px, ${p.y}px) scale(${p.scale})`},children:[(0,r.jsxs)("svg",{className:"vf-edges",width:o.width,height:o.height,"aria-hidden":"true",children:[(0,r.jsx)("defs",{children:(0,r.jsx)("marker",{id:c,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto",children:(0,r.jsx)("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"})})}),o.edges.map(L=>{let w=g.get(L.source),b=g.get(L.target),k=w.x+168,A=b.x,D=w.y+92/2,R=b.y+92/2,Y=a&&n.has(L.source)&&n.has(L.target),Ae=b.kind==="finding"&&w.kind==="intent",_e=b.kind==="finding"&&w.kind==="fact",Me=Ae&&A-k>100,ze=Me?`M${k},${D} C${k+24},${D} ${k+24},14 ${k+48},14 L${A-48},14 C${A-24},14 ${A-24},${R} ${A-3},${R}`:`M${k},${D} C${k+32},${D} ${A-32},${R} ${A-3},${R}`;return(0,r.jsxs)("g",{"data-source":L.source,"data-target":L.target,className:`${b.kind==="finding"?"vf-finding-edge":""} ${Ae?"vf-origin-edge":""} ${_e?"vf-support-edge":""} ${a&&!Y?"dim":""}`,children:[(0,r.jsx)("path",{className:Y?"traced":"",d:ze,markerEnd:`url(#${c})`}),(0,r.jsx)("text",{x:(k+A)/2,y:Me?10:(D+R)/2-7,textAnchor:"middle",children:L.label})]},`${L.source}-${L.target}`)})]}),o.nodes.map(L=>{let w=uc[L.kind].icon,b=!y(L)||a&&!n.has(L.id);return(0,r.jsxs)("button",{type:"button",className:`vf-node k-${L.kind} ${L.status==="running"?"is-running":""} ${a===L.id?"is-selected":""} ${b?"is-dim":""}`,style:{left:L.x,top:L.y},onClick:()=>t(L.id),"aria-pressed":a===L.id,title:L.title,children:[(0,r.jsxs)("span",{className:"vf-node-top",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(w,{size:12}),uc[L.kind].text]}),(0,r.jsx)("span",{className:`vf-node-status s-${L.status}`,children:nc[L.status]??L.status})]}),(0,r.jsx)("strong",{children:L.title}),(0,r.jsxs)("span",{className:"vf-node-bottom",children:[L.kind==="intent"?`P${L.raw.priority??5} \xB7 ${L.raw.attempts??0} \u6B21\u5C1D\u8BD5`:L.kind==="finding"&&!o.edges.some(k=>k.target===L.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":L.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":L.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":oc(L.id),(0,r.jsx)(Jl,{size:11})]})]},L.id)})]})}),(0,r.jsxs)("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E",children:[(0,r.jsx)("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"]}),(0,r.jsxs)("div",{className:"vf-zoom",children:[(0,r.jsx)("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>s(1/1.2),children:(0,r.jsx)(Mn,{size:14})}),(0,r.jsxs)("span",{children:[Math.round(p.scale*100),"%"]}),(0,r.jsx)("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>s(1.2),children:(0,r.jsx)(En,{size:14})}),(0,r.jsx)("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:v,children:(0,r.jsx)(An,{size:13})}),(0,r.jsx)("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:C,children:(0,r.jsx)(Cn,{size:13})})]}),!o.nodes.some(y)&&(0,r.jsx)("div",{className:"vf-graph-no-match",children:"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"})]})}function d1({snapshot:e,nodeId:a,onClose:t,onSelect:l,onReport:u,onVerify:o,verifyingId:n}){let{nodes:f,edges:i}=Wd(e),d=f.find(S=>S.id===a);if(!d)return null;let p=d.kind==="intent"?d.raw:null,x=d.kind==="finding"?d.raw:null,c=d.kind==="fact"?d.raw:null,v=i.filter(S=>(S.target===a||S.source===a)&&!(x&&S.target===a&&f.find(h=>h.id===S.source)?.kind==="fact"));return(0,r.jsxs)("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5",children:[(0,r.jsxs)("div",{className:"vf-section-heading",children:[(0,r.jsxs)("span",{children:[uc[d.kind].text,"\u8BE6\u60C5"]}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:t,children:(0,r.jsx)(Na,{size:14})})]}),(0,r.jsx)("h3",{children:d.title}),(0,r.jsxs)("div",{className:"vf-detail-meta",children:[(0,r.jsx)(Pi,{status:d.status}),x&&(0,r.jsx)(Gn,{finding:x}),x?.report?.impactCategory&&(0,r.jsx)("span",{className:"vf-impact-category",children:x.report.impactCategory}),(0,r.jsx)("code",{children:oc(d.id)})]}),p&&(0,r.jsxs)("div",{className:"vf-detail-grid",children:[(0,r.jsxs)("span",{children:["\u4F18\u5148\u7EA7 ",(0,r.jsxs)("b",{children:["P",p.priority??5]})]}),(0,r.jsxs)("span",{children:["\u6267\u884C\u5C1D\u8BD5 ",(0,r.jsxs)("b",{children:[p.attempts??0," \u6B21"]})]}),(0,r.jsxs)("span",{children:["\u6765\u6E90 ",(0,r.jsx)("b",{children:p.origin??"\u672A\u63D0\u4F9B"})]}),(0,r.jsxs)("span",{children:["\u66F4\u65B0\u65F6\u95F4 ",(0,r.jsx)("b",{children:Fi(p.updatedAt)})]})]}),p?.checkpoint?(0,r.jsxs)("div",{className:"vf-detail-text",children:[(0,r.jsx)("span",{children:"\u6267\u884C\u68C0\u67E5\u70B9"}),(0,r.jsx)("pre",{children:Gi(p.checkpoint)})]}):null,p?.result?(0,r.jsxs)("div",{className:"vf-detail-text",children:[(0,r.jsx)("span",{children:"\u6267\u884C\u7ED3\u679C"}),(0,r.jsx)("pre",{children:Gi(p.result)})]}):null,d.kind==="goal"&&(0,r.jsxs)("div",{className:"vf-detail-text",children:[(0,r.jsx)("span",{children:"\u6388\u6743\u8303\u56F4"}),(0,r.jsx)("pre",{children:Gi(e.scope)}),e.constraints?.map(S=>(0,r.jsx)("p",{children:S},S))]}),d.kind==="finding"&&(0,r.jsxs)("p",{className:"vf-muted",children:["\u8BC1\u636E ID\uFF1A",e.findings.find(S=>S.id===d.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"]}),c&&(0,r.jsxs)("p",{className:"vf-muted",children:["\u5173\u8054\u8BC1\u636E\uFF1A",c.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"]}),x&&(0,r.jsxs)("div",{className:"vf-support-facts",children:[x.verification?.status==="rejected"&&x.verification.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary is-rejected",children:[(0,r.jsx)("b",{children:"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"}),x.verification.notes]}),x.verification?.status==="skipped"&&x.verification.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary",children:[(0,r.jsx)("b",{children:"\u5DF2\u8DF3\u8FC7\u590D\u6838\uFF1A"}),x.verification.notes]}),(0,r.jsxs)("div",{className:"vf-finding-actions",children:[(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>u(x.id,"vulnerability"),children:[(0,r.jsx)(Sl,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"]}),_i(x)&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>u(x.id,"verification"),children:[(0,r.jsx)(Za,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A"]}),x.verification?.status==="skipped"&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",disabled:e.status!=="running"||n===x.id,title:e.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>o(x.id),children:[n===x.id?(0,r.jsx)(Xe,{size:12,className:"vf-spin"}):(0,r.jsx)(Za,{size:13}),n===x.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"]}),x.verification?.status==="verifying"&&(0,r.jsxs)("span",{className:"vf-muted",children:[(0,r.jsx)(Xe,{size:11,className:"vf-spin"})," Verifier \u590D\u6D4B\u4E2D\u2026"]})]}),(0,r.jsxs)("div",{className:"vf-section-heading",children:["\u652F\u6491\u4E8B\u5B9E ",(0,r.jsxs)("span",{children:[x.factIds?.length??0," \u6761"]})]}),(x.factIds??[]).map(S=>{let h=e.facts.find(C=>C.id===S);return h?(0,r.jsxs)("button",{className:"vf-support-fact",onClick:()=>l(S),children:[(0,r.jsx)(eu,{size:12}),(0,r.jsx)("span",{children:h.summary}),(0,r.jsx)(fo,{size:12})]},S):(0,r.jsxs)("p",{className:"vf-muted",children:["\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",oc(S)]},S)}),!x.factIds?.length&&(0,r.jsx)("p",{className:"vf-muted",children:"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002"})]}),(0,r.jsxs)("div",{className:"vf-relations",children:[v.map(S=>{let h=f.find(C=>C.id===(S.source===a?S.target:S.source));return h&&(0,r.jsxs)("button",{onClick:()=>l(h.id),children:[(0,r.jsx)("span",{children:S.source===a?S.label:`\u4E0A\u6E38 \xB7 ${S.label}`}),(0,r.jsx)("b",{children:h.title}),(0,r.jsx)(fo,{size:13})]},`${S.source}-${S.target}`)}),!v.length&&!x?.factIds?.length&&(0,r.jsx)("p",{className:"vf-muted",children:"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002"})]})]})}function px({source:e,visible:a=!0,renderAgentSessions:t}){let{tasks:l,taskId:u,setTaskId:o,snapshot:n,error:f,loading:i,refresh:d,synced:p,listSynced:x,listError:c,detailError:v,forgetTask:S}=s1(e,a),[h,C]=(0,z.useState)("chain"),[m,s]=(0,z.useState)(!1),[g,y]=(0,z.useState)("graph"),[L,w]=(0,z.useState)("all"),[b,k]=(0,z.useState)(""),[A,D]=(0,z.useState)(null),[R,Y]=(0,z.useState)(!1),Ae=(0,z.useId)(),_e=(0,z.useRef)(null),[Me,ze]=(0,z.useState)(null),pe=(T,te="vulnerability")=>ze({id:T,kind:te}),[G,V]=(0,z.useState)("light"),[K,oa]=(0,z.useState)(!1),[E,J]=(0,z.useState)(null),Ie=(0,z.useRef)(!1),ge=(0,z.useRef)(!1),[ma,Se]=(0,z.useState)(null),[Ka,ba]=(0,z.useState)(null),[Ca,Fn]=(0,z.useState)(!1),nt=(0,z.useRef)(!1),[W,Ft]=(0,z.useState)(""),[Pt,co]=(0,z.useState)(null),[Ja,Pn]=(0,z.useState)(null),[Xi,Yi]=(0,z.useState)(null),ic=async T=>{if(!(!n||n.status!=="running"||Ja)){Pn(T),Yi(null);try{await e.verifyFinding(u,T),d()}catch(te){Yi({taskId:u,error:te.message})}finally{Pn(null)}}},yx=T=>{Ft(""),ba(T)},Sx=async()=>{if(!Ka||nt.current||Ie.current||ge.current)return;let T=Ka.taskId;nt.current=!0,Fn(!0),Ft("");try{let te=await e.deleteTask(T);if(te.taskId!==T||!te.deleted)throw new Error("\u672A\u80FD\u786E\u8BA4\u4EFB\u52A1\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u8BF7\u91CD\u8BD5\u3002");co({path:te.trashDir}),S(T),ba(null)}catch(te){Ft(te.message),d()}finally{nt.current=!1,Fn(!1)}};(0,z.useEffect)(()=>{D(null),ze(null),k(""),w("all"),Se(null),Yi(null)},[u]);let sc=T=>{D(te=>te===T?null:T)},bx=n?.intents.filter(T=>T.status==="running").length??0,Vn=n?.findings.find(T=>T.id===Me?.id),Xn=ma?.taskId===u&&ma.error||n?.terminationError,ji=n?.status==="done"||n?.status==="cancelled"&&n.terminationStatus==="complete"&&!Xn,rc=!!(n&&n.status==="running"),dc=!!(n&&["paused","paused_model","paused_error","paused_budget","paused_env","cancelled","done"].includes(n.status)),Cx=async()=>{if(!(!n||!rc||ge.current||Ie.current||nt.current)){ge.current=!0,J("pause"),Se(null);try{let T=await e.pause(u);Se({taskId:u,message:T.status==="paused"?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u6062\u590D\u65F6\u5C06\u76F4\u63A5\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),d()}catch(T){Se({taskId:u,error:T.message})}finally{ge.current=!1,J(null)}}},Ix=async()=>{if(!(!n||!dc||ge.current||Ie.current||nt.current)){ge.current=!0,J("resume"),Se(null);try{let T=n.status==="done",te=await e.resume(u);Se({taskId:u,message:te.status==="running"?T?"\u5DF2\u91CD\u65B0\u5F00\u542F\u4EFB\u52A1\u5E76\u590D\u7528\u539F Planner \u4F1A\u8BDD\u7EE7\u7EED\u6316\u6398\u3002":"\u4EFB\u52A1\u5DF2\u6062\u590D\uFF0C\u6B63\u5728\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),d()}catch(T){Se({taskId:u,error:T.message})}finally{ge.current=!1,J(null)}}},cc=async()=>{if(!(!n||Ie.current||ge.current||nt.current||ji)){Ie.current=!0,oa(!0),Se(null);try{let T=await e.cancel(u);if(T.taskId!==u||!["cancelled","done"].includes(T.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");Se({taskId:u,message:T.status==="cancelled"?e.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),d()}catch(T){Se({taskId:u,error:T.message})}finally{Ie.current=!1,oa(!1)}}},wx=()=>{Y(!1),_e.current?.focus()};return a?(0,r.jsxs)("div",{className:"vf-console","data-vf-theme":G,children:[(0,r.jsxs)("header",{className:"vf-header",children:[(0,r.jsxs)("div",{className:"vf-brand",children:[(0,r.jsx)(wn,{size:15}),(0,r.jsx)("span",{children:"\u6F0F\u6D1E\u63A7\u5236\u53F0"})]}),(0,r.jsxs)("div",{className:"vf-header-actions",children:[(0,r.jsxs)("span",{className:`vf-connection ${c?"offline":""}`,"aria-live":"polite",title:"\u4EFB\u52A1\u5217\u8868\u8FDE\u63A5\u72B6\u6001",children:[(0,r.jsx)("i",{}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E":c?"\u8FDE\u63A5\u5F02\u5E38":x?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"]}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>V(G==="dark"?"light":"dark"),children:G==="dark"?(0,r.jsx)(Un,{size:14}):(0,r.jsx)(Dn,{size:14})}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let T=n?.taskId??u;T&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(T)}`,`vulfinder-${T}`,"popup=yes,width=1440,height=960")},children:(0,r.jsx)(Jl,{size:15})}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:d,children:(0,r.jsx)(lu,{size:15,className:i?"vf-spin":""})}),(0,r.jsx)("button",{ref:_e,className:`vf-icon-button ${R?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":R,"aria-controls":R?Ae:void 0,onClick:()=>Y(T=>!T),children:(0,r.jsx)(ou,{size:15})})]})]}),(0,r.jsxs)("div",{className:"vf-body",children:[(0,r.jsxs)("section",{className:"vf-task",children:[(0,r.jsx)(ix,{tasks:l,taskId:u,onChange:o,onDelete:yx,disabled:K||Ca||E!==null,renderStatus:T=>(0,r.jsx)(Pi,{status:T})}),rc&&(0,r.jsxs)("button",{className:"vf-lifecycle-button is-pause","aria-label":"\u6682\u505C\u4EFB\u52A1",title:"\u6682\u505C\u5F53\u524D\u4EFB\u52A1\uFF0C\u4FDD\u7559\u9776\u573A\u5BB9\u5668\u53CA\u6240\u6709\u672A\u5B8C\u6210\u4F1A\u8BDD\u4EE5\u4FBF\u540E\u7EED\u65E0\u7F1D\u6062\u590D",disabled:!n||K||Ca||E!==null,onClick:Cx,children:[E==="pause"?(0,r.jsx)(Xe,{size:13,className:"vf-spin"}):(0,r.jsx)(Rn,{size:12}),E==="pause"?"\u6682\u505C\u4E2D":"\u6682\u505C"]}),dc&&(0,r.jsxs)("button",{className:"vf-lifecycle-button is-resume","aria-label":n?.status==="done"?"\u7EE7\u7EED\u6316\u6398":"\u6062\u590D\u4EFB\u52A1",title:"\u76F4\u63A5\u590D\u7528\u539F\u6765\u7684 Planner \u4F1A\u8BDD\u548C\u672A\u6267\u884C\u5B8C\u6BD5\u7684 Worker \u4F1A\u8BDD\u7EE7\u7EED\u8FD0\u884C",disabled:!n||K||Ca||E!==null,onClick:Ix,children:[E==="resume"?(0,r.jsx)(Xe,{size:13,className:"vf-spin"}):(0,r.jsx)(zn,{size:12}),E==="resume"?"\u6062\u590D\u4E2D":n?.status==="done"?"\u7EE7\u7EED":"\u6062\u590D"]}),(0,r.jsxs)("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!n||K||Ca||E!==null||ji,onClick:cc,children:[K?(0,r.jsx)(Xe,{size:13,className:"vf-spin"}):(0,r.jsx)(Bn,{size:12}),K?"\u7EC8\u6B62\u4E2D":ji&&n?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":Xn?"\u91CD\u8BD5\u7EC8\u6B62":"\u7EC8\u6B62"]})]}),n&&(0,r.jsx)(rx,{task:n},n.taskId),Pt&&(0,r.jsxs)("div",{className:"vf-retention-notice",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("span",{role:"status",children:e.kind==="demo"?"\u5DF2\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u78C1\u76D8\u672A\u6539\u52A8\u3002":"\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4FDD\u7559\u5728\u78C1\u76D8\u4E0A\u3002"}),Pt.path&&(0,r.jsxs)("details",{children:[(0,r.jsx)("summary",{children:"\u67E5\u770B\u5B58\u653E\u4F4D\u7F6E"}),(0,r.jsx)("code",{children:Pt.path})]},Pt.path)]}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u56DE\u6536\u63D0\u793A",onClick:()=>co(null),children:(0,r.jsx)(Na,{size:14})})]}),K&&(0,r.jsx)("p",{className:"vf-termination-feedback",role:"status",children:"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"}),Xn&&!K?(0,r.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,r.jsx)(fu,{size:14}),(0,r.jsxs)("span",{children:[(0,r.jsx)("b",{children:"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"}),Xn]}),(0,r.jsx)("button",{onClick:cc,disabled:K||Ca,children:"\u91CD\u8BD5\u7EC8\u6B62"})]}):ma?.taskId===u&&ma.message&&(0,r.jsx)("p",{className:"vf-termination-feedback",role:"status",children:ma.message}),f&&(0,r.jsxs)("div",{role:"alert",className:"vf-alert",children:[(0,r.jsx)(fu,{size:15}),(0,r.jsxs)("span",{children:[(0,r.jsx)("b",{children:c?"\u4EFB\u52A1\u5217\u8868\u540C\u6B65\u5931\u8D25":"\u4EFB\u52A1\u8BE6\u60C5\u540C\u6B65\u5931\u8D25"}),f,n&&v?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""]}),(0,r.jsx)("button",{onClick:d,children:"\u91CD\u8BD5"})]}),R&&(0,r.jsx)(nx,{id:Ae,source:e,taskId:u,task:n,onSaved:d,onClose:wx}),(0,r.jsxs)("div",{className:"vf-metrics",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("span",{children:[(0,r.jsx)($l,{size:13}),"\u63A2\u7D22\u4E2D"]}),(0,r.jsx)("strong",{children:bx.toString().padStart(2,"0")})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(eu,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"]}),(0,r.jsx)("strong",{children:(n?.totals?.facts??n?.facts.length??0).toString().padStart(2,"0")})]}),(0,r.jsxs)("div",{className:"vf-metric-findings",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(Za,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"]}),(0,r.jsxs)("strong",{children:[(n?.findings.length??0).toString().padStart(2,"0"),(0,r.jsxs)("small",{children:[n?.findings.filter(T=>T.status==="confirmed"&&T.severity!=="not_counted"&&T.verification?.status!=="skipped").length??0," ","\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7"]})]})]})]}),(0,r.jsx)("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE",children:[{id:"chain",label:"\u610F\u56FE\u94FE",icon:tu,count:n?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:Za,count:n?.findings.length},{id:"activity",label:"\u6D3B\u52A8",icon:hn},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:Qa}].map(T=>(0,r.jsxs)("button",{onClick:()=>{C(T.id),T.id==="sessions"&&s(!0)},"aria-current":h===T.id?"page":void 0,className:h===T.id?"is-active":"",children:[(0,r.jsx)(T.icon,{size:14}),T.label,T.count!=null&&(0,r.jsx)("span",{children:T.count})]},T.id))}),m&&(0,r.jsx)("div",{className:"vf-sessions-panel",hidden:h!=="sessions","aria-label":"Agent\u4F1A\u8BDD",children:t?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("p",{className:"vf-context-note",children:"\u8FD9\u91CC\u663E\u793A\u5F53\u524D Harness \u4F1A\u8BDD\u3002\u5207\u6362\u4E0A\u65B9\u4EFB\u52A1\u4E0D\u4F1A\u5207\u6362\u6B64\u5904\u7684\u4F1A\u8BDD\u3002"}),t(a&&h==="sessions")]}):(0,r.jsx)(ro,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})}),h==="sessions"?null:i&&!n?(0,r.jsxs)("div",{className:"vf-empty",role:"status",children:[(0,r.jsx)(Xe,{className:"vf-spin",size:24}),(0,r.jsx)("p",{children:"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026"})]}):n?(0,r.jsxs)(r.Fragment,{children:[h==="chain"&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{className:"vf-chain-toolbar",children:[(0,r.jsxs)("div",{className:"vf-mode",children:[(0,r.jsx)("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":g==="graph",className:g==="graph"?"is-active":"",onClick:()=>y("graph"),children:(0,r.jsx)(tu,{size:14})}),(0,r.jsx)("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":g==="list",className:g==="list"?"is-active":"",onClick:()=>y("list"),children:(0,r.jsx)(kn,{size:14})})]}),(0,r.jsxs)("label",{className:"vf-search",children:[(0,r.jsx)(uu,{size:13}),(0,r.jsx)("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:b,onChange:T=>k(T.target.value)}),b&&(0,r.jsx)("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>k(""),children:(0,r.jsx)(Na,{size:12})})]}),(0,r.jsxs)("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:L,onChange:T=>w(T.target.value),children:[(0,r.jsx)("option",{value:"all",children:"\u5168\u90E8\u72B6\u6001"}),(0,r.jsx)("option",{value:"running",children:"\u8FDB\u884C\u4E2D"}),(0,r.jsx)("option",{value:"done",children:"\u5DF2\u5B8C\u6210"}),(0,r.jsx)("option",{value:"pending",children:"\u5F85\u6267\u884C"}),(0,r.jsx)("option",{value:"failed",children:"\u5931\u8D25"}),(0,r.jsx)("option",{value:"cancelled",children:"\u5DF2\u7EC8\u6B62"})]})]}),n.intents.length===0&&n.facts.length===0&&n.findings.length===0?(0,r.jsx)(ro,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):g==="graph"?(0,r.jsx)(r1,{snapshot:n,selected:A,onSelect:sc,query:b,filter:L}):(0,r.jsxs)("div",{className:"vf-intent-list",children:[n.intents.filter(T=>(L==="all"||T.status===L)&&`${T.summary} ${T.id}`.toLowerCase().includes(b.toLowerCase())).map((T,te)=>(0,r.jsxs)("button",{className:`vf-intent-row ${A===T.id?"is-selected":""}`,onClick:()=>sc(T.id),children:[(0,r.jsx)("span",{className:`vf-step s-${T.status}`,children:T.status==="done"?(0,r.jsx)(Wl,{size:13}):String(te+1).padStart(2,"0")}),(0,r.jsxs)("span",{children:[(0,r.jsx)("strong",{children:T.summary}),(0,r.jsxs)("small",{children:[T.parentIds?.length?`\u4F9D\u636E ${T.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",T.priority??5]})]}),(0,r.jsx)(Pi,{status:T.status})]},T.id)),!n.intents.some(T=>(L==="all"||T.status===L)&&`${T.summary} ${T.id}`.toLowerCase().includes(b.toLowerCase()))&&(0,r.jsx)(ro,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})]}),(0,r.jsxs)("div",{className:"vf-legend",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:"intent"}),"\u610F\u56FE"]}),(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:"fact"}),"\u4E8B\u5B9E"]}),(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:"finding"}),"\u53D1\u73B0"]}),(0,r.jsx)("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF",children:"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90"})]}),A&&(0,r.jsx)(d1,{snapshot:n,nodeId:A,onClose:()=>D(null),onSelect:D,onReport:pe,onVerify:ic,verifyingId:Ja})]}),h==="findings"&&(()=>{let T=n.findings.filter(j=>j.verification?.status!=="skipped"),te=n.findings.filter(j=>j.verification?.status==="skipped"),pc=j=>{let Qi=j.verification?.status==="skipped";return(0,r.jsxs)("article",{className:`vf-finding-card ${Qi?"is-skipped":""}`,children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("span",{className:"vf-finding-tags",children:[(0,r.jsx)(Gn,{finding:j}),j.report?.impactCategory&&(0,r.jsx)("span",{className:"vf-impact-category",children:j.report.impactCategory})]}),(0,r.jsx)(Pi,{status:j.verification?.status??j.status})]}),(0,r.jsx)("h3",{children:j.title}),j.verification?.status==="rejected"&&j.verification.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary is-rejected",children:[(0,r.jsx)("b",{children:"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"}),j.verification.notes]}),Qi&&j.verification?.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary",children:[(0,r.jsx)("b",{children:"\u8DF3\u8FC7\u8BF4\u660E\uFF1A"}),j.verification.notes]}),(0,r.jsxs)("p",{children:[(0,r.jsx)(Sl,{size:13}),j.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E"]}),(0,r.jsxs)("div",{className:"vf-finding-actions",children:[(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>pe(j.id,"vulnerability"),children:[(0,r.jsx)(Sl,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",j.report?.origin==="worker"?(0,r.jsx)("small",{children:"Worker \u64B0\u5199"}):j.report?.origin==="legacy-template"?(0,r.jsx)("small",{children:"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"}):j.report?.missingFields.length?(0,r.jsxs)("small",{children:["\u5F85\u8865\u5145 ",j.report.missingFields.length," \u9879"]}):null]}),_i(j)&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>pe(j.id,"verification"),children:[(0,r.jsx)(Za,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A",(0,r.jsx)("small",{children:j.verification?.status==="verified"?"\u542B\u590D\u73B0\u6B65\u9AA4":j.verification?.status==="rejected"?"\u542B\u672A\u901A\u8FC7\u7406\u7531":"\u590D\u6D4B\u53D7\u963B"})]}),Qi&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",disabled:n.status!=="running"||Ja===j.id,title:n.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>ic(j.id),children:[Ja===j.id?(0,r.jsx)(Xe,{size:12,className:"vf-spin"}):(0,r.jsx)(Za,{size:13}),Ja===j.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"]}),j.verification?.status==="verifying"&&(0,r.jsxs)("span",{className:"vf-muted vf-verifying-pill",children:[(0,r.jsx)(Xe,{size:11,className:"vf-spin"})," \u590D\u6D4B\u8BC4\u7EA7\u4E2D\u2026"]}),(0,r.jsxs)("button",{className:"vf-text-button",onClick:()=>{D(j.id),C("chain"),y("graph")},children:["\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",(0,r.jsx)(Jl,{size:13})]})]}),(0,r.jsxs)("details",{children:[(0,r.jsx)("summary",{children:"\u8BC1\u636E\u7D22\u5F15"}),j.evidenceIds?.map(mc=>(0,r.jsx)("code",{children:mc},mc)),(0,r.jsx)("p",{className:"vf-muted",children:"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002"})]})]},j.id)};return(0,r.jsxs)("div",{className:"vf-findings",children:[(0,r.jsxs)("div",{className:"vf-list-heading",children:[(0,r.jsx)("span",{children:"\u81EA\u52A8\u5316\u7ED3\u679C\u4ECD\u9700\u4EBA\u5DE5\u6838\u5B9E"}),(0,r.jsxs)("span",{children:[n.totals?.evidence??0," \u4EFD\u8BC1\u636E"]})]}),Xi?.taskId===u&&Xi.error&&(0,r.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,r.jsx)(fu,{size:14}),(0,r.jsxs)("span",{children:[(0,r.jsx)("b",{children:"\u65E0\u6CD5\u53D1\u8D77\u590D\u6838"}),Xi.error]})]}),!n.findings.length&&(0,r.jsx)(ro,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"\u7CFB\u7EDF\u8F93\u51FA\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002\u81EA\u52A8\u590D\u6838\u7684\u7ED3\u8BBA\u4ECD\u9700\u4EBA\u5DE5\u5224\u65AD\u3002"}),n.findings.length>0&&!T.length&&(0,r.jsxs)("p",{className:"vf-muted vf-skipped-empty-note",children:["\u4EE5\u4E0B ",te.length," \u6761\u672A\u81EA\u52A8\u590D\u6838\u7684\u8BB0\u5F55\u5DF2\u9ED8\u8BA4\u6298\u53E0\u3002"]}),T.map(pc),te.length>0&&(0,r.jsxs)("details",{className:"vf-skipped-group",children:[(0,r.jsxs)("summary",{children:["\u672A\u81EA\u52A8\u590D\u6838\uFF08",te.length," \u6761 \xB7 \u4F4E\u4EF7\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF09"]}),(0,r.jsx)("div",{className:"vf-skipped-list",children:te.map(pc)})]})]})})(),h==="activity"&&(0,r.jsxs)("div",{className:"vf-activity",children:[(0,r.jsxs)("div",{className:"vf-list-heading",children:[(0,r.jsx)("span",{children:"\u6700\u8FD1\u91CC\u7A0B\u7891"}),(0,r.jsx)("span",{children:"\u6700\u591A 40 \u6761"})]}),!n.milestones?.length&&(0,r.jsx)(ro,{title:"\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55",detail:"\u4EFB\u52A1\u91CC\u7A0B\u7891\u5C06\u6309\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u3002"}),[...n.milestones??[]].sort((T,te)=>te.seq-T.seq).map(T=>(0,r.jsxs)("div",{className:"vf-event",children:[(0,r.jsx)("span",{className:"vf-event-dot"}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:{finding_reported:"\u8BB0\u5F55\u6F0F\u6D1E\u53D1\u73B0",worker_started:"Worker \u5F00\u59CB\u63A2\u7D22",agent_resumed:"\u590D\u7528\u539F\u4F1A\u8BDD\u6062\u590D Agent",intent_done:"\u610F\u56FE\u6267\u884C\u5B8C\u6210",task_done:"\u4EFB\u52A1\u5B8C\u6210",resumed:"\u4EFB\u52A1\u5DF2\u6062\u590D",reopened:"\u4EFB\u52A1\u91CD\u65B0\u5F00\u542F",pause_requested:"\u8BF7\u6C42\u6682\u505C\u4EFB\u52A1",recovered_stale_owner:"\u5F02\u5E38\u4E2D\u65AD\u72B6\u6001\u6062\u590D"}[T.name]??T.name}),(0,r.jsx)("time",{children:Fi(T.at)})]}),(0,r.jsx)("p",{children:Gi(T.detail||T.data)||"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0"})]})]},T.seq))]}),(0,r.jsxs)("details",{className:"vf-agents",children:[(0,r.jsxs)("summary",{className:"vf-section-heading",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(Qa,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",(0,r.jsx)("b",{children:n.activeAgents?.length??0})]}),(0,r.jsxs)("span",{className:"vf-muted",children:[n.environment&&n.environment.status!=="idle"?`Docker: ${n.environment.status==="ready"?n.environment.endpoints?.[0]??"\u5C31\u7EEA":nc[n.environment.status]??n.environment.status} \xB7 `:"","Workers"," ",n.activeAgents?.filter(T=>T.role==="worker").length??0," ","/ ",n.workerLimit===null?"\u221E":n.workerLimit??3]})]}),(0,r.jsxs)("div",{className:"vf-agent-items",children:[n.activeAgents?.map(T=>(0,r.jsxs)("button",{disabled:!T.intentId,title:T.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":T.role==="verifier"?n.findings.find(te=>te.id===T.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":T.intentId?n.intents.find(te=>te.id===T.intentId)?.summary??T.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{T.intentId&&(D(T.intentId),C("chain"))},children:[(0,r.jsx)("span",{className:`vf-agent-icon ${T.role}`,children:T.role==="planner"?(0,r.jsx)(bl,{size:13}):T.role==="builder"?(0,r.jsx)(Qa,{size:13}):T.role==="verifier"?(0,r.jsx)(Za,{size:13}):(0,r.jsx)($l,{size:13})}),(0,r.jsxs)("span",{children:[(0,r.jsx)("strong",{children:T.label||T.role}),(0,r.jsx)("small",{children:T.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":T.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":T.role==="verifier"?n.findings.find(te=>te.id===T.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":n.intents.find(te=>te.id===T.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE"})]}),(0,r.jsx)("span",{className:"vf-live-dot"})]},T.key)),!n.activeAgents?.length&&(0,r.jsx)("p",{className:"vf-muted",children:"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent"})]})]})]}):(0,r.jsx)(ro,{title:f?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:f?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})]}),Vn&&Me&&(0,r.jsx)(cx,{source:e,taskId:u,finding:Vn,kind:Me.kind,onChangeKind:T=>ze({id:Vn.id,kind:T}),onClose:()=>ze(null)},`${u}:${Vn.id}`),Ka&&(0,r.jsx)(Ph,{task:Ka,demo:e.kind==="demo",busy:Ca,error:W,onConfirm:Sx,onClose:()=>{nt.current||ba(null)}}),(0,r.jsxs)("footer",{className:"vf-footer",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)("span",{className:`vf-live-dot ${f?"offline":""}`}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":f?"\u540C\u6B65\u4E2D\u65AD":u?p?`\u8BE6\u60C5\u540C\u6B65 ${Fi(p)}`:"\u6B63\u5728\u8BFB\u53D6\u8BE6\u60C5":x?`\u6682\u65E0\u4EFB\u52A1 \xB7 \u5217\u8868\u540C\u6B65 ${Fi(x)}`:"\u6B63\u5728\u8BFB\u53D6\u5217\u8868"]}),(0,r.jsxs)("span",{children:[n?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",(0,r.jsx)(Sl,{size:11})]})]})]}):null}async function Vi(e,a){let t=await fetch(e,{signal:a,cache:"no-store"}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l}var mx={kind:"live",async models(e){return Vi("/vulfinder/api/models",e)},async configureRoleModels(e,a){let t=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},roleModels:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.defaultRoleModels!="object"||typeof l.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configureVerifyThreshold(e,a){let t=await fetch("/vulfinder/api/verify-threshold",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},verifyMinScore:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.verifyMinScore!="number")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u590D\u6838\u9608\u503C\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configureRuntimePolicy(e,a){let t=await fetch("/vulfinder/api/runtime-policy",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},runtimePolicy:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.runtimePolicy!="object"||l.runtimePolicy===null)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u8FD0\u884C\u7B56\u7565\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async verifyFinding(e,a){let t=await fetch("/vulfinder/api/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async configureWorkers(e,a){let t=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},workerLimit:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!Object.hasOwn(l,"defaultWorkerLimit")||l.defaultWorkerLimit!==a||l.workerLimit!==a)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async pause(e){let a=await fetch("/vulfinder/api/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async resume(e,a){let t=await fetch("/vulfinder/api/resume",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,...a?{hint:a}:{}})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async cancel(e){let a=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async deleteTask(e){let a=await fetch("/vulfinder/api/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async report(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),u=await fetch(`/vulfinder/api/report?${l}`,{signal:t,cache:"no-store"});if(!u.ok){let o=await u.json();throw new Error(o.error||`HTTP ${u.status}`)}return u.text()},async verificationReport(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),u=await fetch(`/vulfinder/api/verification-report?${l}`,{signal:t,cache:"no-store"});if(!u.ok){let o=await u.json();throw new Error(o.error||`HTTP ${u.status}`)}return u.text()},async tasks(e){return(await Vi("/vulfinder/api/tasks",e)).tasks??[]},state(e,a){return Vi(`/vulfinder/api/state?taskId=${encodeURIComponent(e)}`,a)},settings(e){return Vi("/vulfinder/api/settings",e)},async storageUsage(e,a){let t=await fetch("/vulfinder/api/storage-usage?index="+e,{headers:{"X-Storage-Summary":"1"},signal:a,cache:"no-store"});if(!t.headers.get("content-type")?.includes("application/json"))throw new Error("\u5F53\u524D\u670D\u52A1\u672A\u63D0\u4F9B\u5B58\u50A8\u7EDF\u8BA1\u3002");let l=await t.json();if(!t.ok)throw new Error(l.error||"\u6682\u65F6\u65E0\u6CD5\u7EDF\u8BA1\u5B58\u50A8\u7528\u91CF\u3002");return l},async saveSettings(e){let a=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t}};var vx=`.vf-console {
  --vf-bg: #101713;
  --vf-panel: #141d18;
  --vf-raised: #1b2620;
  --vf-text: #e0e9e2;
  --vf-muted: #8d9d92;
  --vf-line: #2a372f;
  --vf-accent: #b4e3bd;
  --vf-green: #8bd5a2;
  --vf-amber: #e8bf77;
  --vf-red: #ef9c97;
  --vf-input: #111a15;
  --vf-edge: #586d5d;
  --vf-planner: #b9acdb;
  --vf-shadow: #0000000c;
  --vf-overlay-shadow: #0003;
  color-scheme: dark;
  color: var(--vf-text);
  background: var(--vf-bg);
  font:
    12px/1.5 Inter,
    "Segoe UI",
    "Microsoft YaHei",
    sans-serif;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  isolation: isolate;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
.vf-console *:not(.vf-native-surface *) {
  box-sizing: border-box;
}
.vf-console button:not(.vf-native-surface *),
.vf-console input:not(.vf-native-surface *),
.vf-console select:not(.vf-native-surface *) {
  font: inherit;
}
.vf-console button:not(.vf-native-surface *),
.vf-console select:not(.vf-native-surface *) {
  cursor: pointer;
}
.vf-console button:not(.vf-native-surface *) {
  color: inherit;
}
.vf-console button:not(.vf-native-surface *):disabled {
  cursor: default;
  opacity: 0.65;
}
.vf-console button:not(.vf-native-surface *):focus-visible,
.vf-console input:not(.vf-native-surface *):focus-visible,
.vf-console select:not(.vf-native-surface *):focus-visible,
.vf-console summary:not(.vf-native-surface *):focus-visible {
  outline: 2px solid var(--vf-accent);
  outline-offset: 3px;
}
.vf-console button:not(.vf-native-surface *) {
  border: 0;
  background: none;
}
.vf-console svg:not(.vf-native-surface *) {
  flex-shrink: 0;
}
.vf-console h3:not(.vf-native-surface *),
.vf-console p:not(.vf-native-surface *) {
  margin: 0;
}
.vf-console code:not(.vf-native-surface *),
.vf-console pre:not(.vf-native-surface *) {
  font-family: "Cascadia Code", Consolas, monospace;
}
.vf-console button:not(.vf-native-surface *),
.vf-console input:not(.vf-native-surface *),
.vf-console select:not(.vf-native-surface *) {
  -webkit-tap-highlight-color: transparent;
}
.vf-console :not(.vf-native-surface *)::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
.vf-console :not(.vf-native-surface *)::-webkit-scrollbar-thumb {
  background: var(--vf-line);
  border-radius: 6px;
}
.vf-console :not(.vf-native-surface *)::selection {
  background: var(--vf-accent);
  color: #fff;
}
.vf-console[data-vf-theme="light"] {
  --vf-bg: #ffffff;
  --vf-panel: #ffffff;
  --vf-raised: #f3f5f8;
  --vf-text: #30343b;
  --vf-muted: #737c89;
  --vf-line: #e6e9ee;
  --vf-accent: #4d78dd;
  --vf-green: #2e8662;
  --vf-amber: #a3721e;
  --vf-red: #c05b59;
  --vf-input: #fafbfc;
  --vf-edge: #b5bfcd;
  --vf-planner: #8064a9;
  --vf-shadow: #1e365009;
  --vf-overlay-shadow: #23395812;
  color-scheme: light;
}

.vf-header {
  height: 70px;
  min-height: 70px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--vf-line);
  gap: 12px;
}
.vf-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.vf-brand-icon {
  width: 33px;
  height: 36px;
  display: grid;
  place-items: center;
  color: var(--vf-accent);
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
  border-radius: 10px;
}
.vf-brand > span {
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 2px;
  line-height: 1.35;
}
.vf-brand small {
  font-size: 10px;
  font-weight: 400;
  color: var(--vf-muted);
  letter-spacing: 2px;
  display: block;
  margin-top: 4px;
}
.vf-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.vf-connection {
  color: var(--vf-muted);
  font-size: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.vf-connection i,
.vf-live-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--vf-green);
  flex-shrink: 0;
}
.vf-connection.offline i,
.vf-live-dot.offline {
  background: var(--vf-red);
}
.vf-icon-button {
  width: 25px;
  height: 27px;
  display: inline-grid;
  place-items: center;
  border-radius: 5px;
  color: var(--vf-muted) !important;
}
.vf-icon-button:hover,
.vf-icon-button.is-active {
  background: var(--vf-raised);
  color: var(--vf-text) !important;
}
.vf-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overflow-x: hidden;
}
.vf-task {
  padding: 22px 22px 17px;
}
.vf-task-switcher {
  position: relative;
  min-width: 0;
}
.vf-console button.vf-task-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  min-height: 34px;
  padding: 6px 8px;
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  background: var(--vf-panel);
  text-align: left;
}
.vf-console .vf-task-trigger:hover,
.vf-console .vf-task-trigger[aria-expanded="true"] {
  border-color: color-mix(in srgb, var(--vf-accent) 40%, var(--vf-line));
  background: var(--vf-raised);
}
.vf-task-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 500;
}
.vf-task-trigger > svg {
  flex-shrink: 0;
  color: var(--vf-muted);
  transition: transform .15s;
}
.vf-task-trigger > svg.is-open { transform: rotate(180deg); }
.vf-task-popover {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  right: 0;
  z-index: 7;
  overflow: hidden;
  border: 1px solid var(--vf-line);
  border-radius: 8px;
  background: var(--vf-panel);
  box-shadow: 0 8px 28px var(--vf-overlay-shadow);
}
.vf-task-search {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 10px;
  border-bottom: 1px solid var(--vf-line);
  color: var(--vf-muted);
}
.vf-console .vf-task-search input {
  min-width: 0;
  flex: 1;
  width: 0;
  padding: 2px 0;
  border: 0;
  outline-offset: 2px;
  background: transparent;
  color: var(--vf-text);
  font-size: 12px;
}
.vf-task-search > span { font-size: 10px; white-space: nowrap; }
.vf-task-search:focus-within { box-shadow: inset 0 -1px 0 var(--vf-accent); }
.vf-console .vf-task-search input:focus-visible { outline: none; }
.vf-console .vf-task-search button { display: flex; padding: 2px; }
.vf-task-options {
  max-height: min(360px, 48vh);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 4px;
}
.vf-console .vf-task-option {
  display: block;
  width: 100%;
  border-radius: 5px;
  padding: 9px 8px;
  text-align: left;
}
.vf-task-row { display: flex; align-items: center; border-radius: 5px; }
.vf-task-row + .vf-task-row { margin-top: 2px; }
.vf-task-row.is-selected { background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel)); }
.vf-task-row .vf-task-option { flex: 1; min-width: 0; width: 0; }
.vf-console .vf-task-delete { display: flex; flex-shrink: 0; padding: 8px; margin-right: 2px; color: var(--vf-muted); border-radius: 5px; }
.vf-console .vf-task-delete:hover { color: var(--vf-red); background: color-mix(in srgb, var(--vf-red) 7%, var(--vf-panel)); }
.vf-console .vf-dialog-backdrop { position: absolute; inset: 0; z-index: 15; display: flex; align-items: center; justify-content: center; padding: 14px; background: #17203338; }
.vf-delete-dialog { width: min(360px, 100%); min-width: 0; padding: 18px; border: 1px solid var(--vf-line); border-radius: 10px; background: var(--vf-panel); box-shadow: 0 10px 35px var(--vf-overlay-shadow); }
.vf-delete-dialog h3 { margin: 0 0 10px; font-size: 14px; }
.vf-delete-dialog p { margin: 8px 0; color: var(--vf-muted); font-size: 12px; line-height: 1.7; overflow-wrap: anywhere; }
.vf-delete-dialog .vf-delete-task-name { color: var(--vf-text); font-weight: 500; max-height: 100px; overflow: auto; }
.vf-delete-dialog .vf-delete-error { color: var(--vf-red); max-height: 130px; overflow: auto; }
.vf-dialog-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px; }
.vf-console .vf-dialog-actions button { display: flex; align-items: center; gap: 5px; padding: 7px 10px; border: 1px solid var(--vf-line); border-radius: 6px; }
.vf-console .vf-dialog-actions .vf-danger-button { color: var(--vf-red); border-color: color-mix(in srgb, var(--vf-red) 30%, var(--vf-line)); }
.vf-console .vf-task-option:hover,
.vf-console .vf-task-option:focus-visible { background: var(--vf-raised); }
.vf-console .vf-task-option.is-selected {
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
}
.vf-task-option-heading { display: flex; align-items: flex-start; gap: 8px; }
.vf-task-option-heading > span {
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: 1.6;
}
.vf-task-option-heading > svg { flex-shrink: 0; color: var(--vf-accent); margin-top: 3px; }
.vf-task-option-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  color: var(--vf-muted);
}
.vf-console .vf-task-option-meta code {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 10px;
}
.vf-task-option-meta time { flex-shrink: 0; font-size: 10px; }
.vf-task-no-results { padding: 22px 10px; text-align: center; color: var(--vf-muted); font-size: 12px; }
.vf-eyebrow {
  font-size: 10px;
  letter-spacing: 1px;
  color: var(--vf-muted);
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
.vf-eyebrow > span {
  font:
    10px Consolas,
    monospace;
  letter-spacing: 1px;
}
.vf-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--vf-muted);
  font-size: 10px;
  border-radius: 4px;
  padding: 2px 6px;
  background: color-mix(in srgb, currentColor 9%, transparent);
  white-space: nowrap;
  flex-shrink: 0;
  line-height: 1.5;
}
.vf-badge i {
  height: 4px;
  width: 4px;
  border-radius: 50%;
  background: currentColor;
}
.vf-badge.s-running,
.vf-node-status.s-running,
.vf-step.s-running {
  color: var(--vf-green);
}
.vf-badge.s-suspected,
.vf-badge.s-paused_model,
.vf-badge.s-paused_budget,
.vf-badge.s-paused,
.vf-step.s-paused {
  color: var(--vf-amber);
}
.vf-badge.s-failed,
.vf-badge.s-rejected {
  color: var(--vf-red);
}
.vf-badge.s-done,
.vf-badge.s-confirmed,
.vf-badge.s-active {
  color: var(--vf-green);
}
.vf-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr 1.2fr;
  padding: 2px 22px 20px;
  gap: 12px;
}
.vf-metrics > div {
  padding: 12px 0 0;
  border-top: 1px solid var(--vf-line);
}
.vf-metrics > div > span {
  color: var(--vf-muted);
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
}
.vf-metrics strong {
  font-family: Consolas, monospace;
  font-size: 24px;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 5px;
  line-height: 1.3;
}
.vf-metric-findings strong {
  color: var(--vf-amber);
}
.vf-metrics small {
  font-size: 9px;
  color: var(--vf-muted);
  font-family: inherit;
  font-weight: 400;
}
.vf-tabs {
  display: flex;
  gap: 22px;
  padding: 0 22px;
  border-bottom: 1px solid var(--vf-line);
}
.vf-tabs button {
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
  padding: 0 0 12px;
  color: var(--vf-muted);
  font-size: 11px;
}
.vf-tabs button.is-active {
  color: var(--vf-accent);
}
.vf-tabs button.is-active:after {
  content: "";
  position: absolute;
  bottom: -1px;
  height: 2px;
  border-radius: 2px;
  left: 0;
  right: 0;
  background: var(--vf-accent);
}
.vf-tabs button > span {
  font:
    9px Consolas,
    monospace;
  background: var(--vf-raised);
  border-radius: 4px;
  padding: 0 4px;
  min-width: 16px;
  line-height: 16px;
  text-align: center;
  color: var(--vf-muted);
}
.vf-chain-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
}
.vf-mode {
  display: flex;
  border: 1px solid var(--vf-line);
  padding: 2px;
  border-radius: 5px;
  flex-shrink: 0;
  gap: 2px;
}
.vf-mode button {
  width: 24px;
  height: 23px;
  display: grid;
  place-items: center;
  border-radius: 3px;
  color: var(--vf-muted);
}
.vf-mode button.is-active {
  background: var(--vf-raised);
  color: var(--vf-accent);
}
.vf-search {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
  color: var(--vf-muted);
}
.vf-search input {
  border: 0;
  background: transparent;
  width: 100%;
  min-width: 0;
  padding: 5px 0;
  color: var(--vf-text);
  font-size: 10px;
  outline-offset: 1px;
}
.vf-search input::placeholder {
  color: var(--vf-muted);
}
.vf-search button {
  padding: 2px;
  color: var(--vf-muted);
  display: grid;
  place-items: center;
}
.vf-filter {
  color: var(--vf-muted);
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  border-radius: 4px;
  padding: 4px 2px 4px 6px;
  font-size: 10px !important;
  max-width: 96px;
}
.vf-graph-wrap {
  position: relative;
  border-top: 1px solid var(--vf-line);
  border-bottom: 1px solid var(--vf-line);
  background-color: var(--vf-input);
}
.vf-graph {
  height: 440px;
  overflow: hidden;
  position: relative;
  background-image: radial-gradient(var(--vf-line) 0.75px, transparent 0.75px);
  background-size: 16px 16px;
  touch-action: none;
  cursor: grab;
}
.vf-graph:active {
  cursor: grabbing;
}
.vf-graph,
.vf-graph * {
  -webkit-user-select: none;
  user-select: none;
}
.vf-stage {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  will-change: transform;
}
.vf-edges {
  position: absolute;
  left: 0;
  top: 0;
  overflow: visible;
  pointer-events: none;
}
.vf-edges path {
  stroke: var(--vf-edge);
  stroke-width: 1.2;
  fill: none;
}
.vf-edges text {
  fill: var(--vf-muted);
  font-size: 9px;
  paint-order: stroke;
  stroke: var(--vf-input);
  stroke-width: 4px;
  stroke-linejoin: round;
}
.vf-edges .traced {
  stroke: var(--vf-accent);
  stroke-width: 2;
}
.vf-edges .vf-finding-edge path {
  stroke: var(--vf-red);
}
.vf-edges .vf-finding-edge text {
  fill: var(--vf-red);
}
.vf-edges .vf-origin-edge path {
  stroke: var(--vf-edge);
  stroke-dasharray: 4 3;
}
.vf-edges .vf-origin-edge text {
  fill: var(--vf-muted);
}
.vf-edges .vf-origin-edge path.traced {
  stroke: var(--vf-accent);
}
.vf-edges .vf-support-edge path {
  stroke-width: 1.6;
}
.vf-edges .vf-support-edge path.traced {
  stroke-width: 2.2;
}
.vf-support-facts {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--vf-line);
}
.vf-support-facts > p {
  margin-top: 7px;
}
.vf-support-fact {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
  padding: 7px 0 !important;
  font-size: 10px !important;
}
.vf-support-fact > span {
  flex: 1;
}
.vf-support-fact:hover {
  color: var(--vf-accent);
}
.vf-edges .dim {
  opacity: 0.15;
}
.vf-node {
  position: absolute;
  width: 168px;
  height: 92px;
  text-align: left;
  background: var(--vf-panel) !important;
  border: 1px solid var(--vf-line) !important;
  border-radius: 7px;
  padding: 9px 10px !important;
  transition:
    border-color 0.2s,
    opacity 0.2s,
    box-shadow 0.2s;
  box-shadow: 0 2px 6px var(--vf-shadow);
  display: flex;
  flex-direction: column;
  z-index: 1;
}
.vf-node:hover {
  border-color: var(--vf-muted) !important;
}
.vf-node.is-selected {
  border-color: var(--vf-accent) !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--vf-accent) 10%, transparent);
}
.vf-node.is-running {
  border-color: color-mix(
    in srgb,
    var(--vf-green) 45%,
    var(--vf-line)
  ) !important;
}
.vf-node.k-goal {
  border-style: dashed !important;
  background: var(--vf-raised) !important;
}
.vf-node.k-fact {
  background: color-mix(
    in srgb,
    var(--vf-panel) 97%,
    var(--vf-amber)
  ) !important;
}
.vf-node.k-finding {
  border-color: color-mix(
    in srgb,
    var(--vf-red) 40%,
    var(--vf-line)
  ) !important;
}
.vf-node.is-dim {
  opacity: 0.22;
}
.vf-node-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  margin-bottom: 6px;
  color: var(--vf-muted);
}
.vf-node-top > span:first-child {
  display: flex;
  align-items: center;
  gap: 5px;
}
.vf-node.k-intent .vf-node-top > span:first-child {
  color: var(--vf-accent);
}
.vf-node.k-fact .vf-node-top > span:first-child {
  color: var(--vf-amber);
}
.vf-node.k-finding .vf-node-top > span:first-child {
  color: var(--vf-red);
}
.vf-node-status {
  font-size: 8px;
}
.vf-node strong {
  font-size: 12px;
  line-height: 1.5;
  font-weight: 500;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.vf-node-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--vf-muted);
  font-size: 8px;
  margin-top: auto;
  padding-top: 4px;
  letter-spacing: 0.2px;
}
.vf-map-hint {
  position: absolute;
  left: 15px;
  bottom: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--vf-muted);
  font-size: 9px;
  pointer-events: none;
  background: var(--vf-input);
  padding: 4px;
  border-radius: 4px;
}
.vf-zoom {
  position: absolute;
  right: 14px;
  bottom: 13px;
  display: flex;
  align-items: center;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 5px;
  box-shadow: 0 2px 8px var(--vf-shadow);
  height: 29px;
  gap: 1px;
}
.vf-zoom button {
  display: grid;
  place-items: center;
  width: 27px;
  height: 25px;
  color: var(--vf-muted);
}
.vf-zoom button:hover {
  color: var(--vf-accent);
  background: var(--vf-raised);
}
.vf-zoom > span {
  font:
    9px Consolas,
    monospace;
  color: var(--vf-muted);
  min-width: 30px;
  text-align: center;
}
.vf-zoom button:last-child {
  border-left: 1px solid var(--vf-line);
  margin-left: 2px;
}
.vf-graph-no-match {
  position: absolute;
  left: 50%;
  top: 35%;
  transform: translateX(-50%);
  padding: 10px 15px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 6px;
  white-space: nowrap;
  color: var(--vf-muted);
}
.vf-legend {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 11px 21px;
  color: var(--vf-muted);
  font-size: 9px;
}
.vf-legend > span {
  display: flex;
  align-items: center;
  gap: 5px;
}
.vf-legend i {
  width: 5px;
  height: 5px;
  border: 1px solid var(--vf-accent);
  border-radius: 1px;
}
.vf-legend i.fact {
  border-color: var(--vf-amber);
  border-radius: 50%;
}
.vf-legend i.finding {
  border-color: var(--vf-red);
  transform: rotate(45deg);
}
.vf-legend-tip {
  margin-left: auto;
  font-size: 9px;
  opacity: 0.75;
}
.vf-section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--vf-text);
  font-size: 10px;
  gap: 8px;
}
.vf-section-heading > span {
  display: flex;
  align-items: center;
  gap: 7px;
}
.vf-section-heading b {
  font:
    9px Consolas,
    monospace;
  color: var(--vf-muted);
  background: var(--vf-raised);
  padding: 0 4px;
  border-radius: 3px;
}
.vf-agents {
  margin: 2px 20px 17px;
  padding-top: 16px;
  border-top: 1px solid var(--vf-line);
}
.vf-agent-items {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.vf-agent-items > button {
  display: flex;
  align-items: center;
  gap: 9px;
  text-align: left;
  padding: 7px 0;
  opacity: 1 !important;
}
.vf-agent-items > button:hover:not(:disabled) {
  background: var(--vf-raised);
  border-radius: 5px;
}
.vf-agent-icon {
  width: 27px;
  height: 27px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  display: grid;
  place-items: center;
  color: var(--vf-green);
  background: var(--vf-panel);
}
.vf-agent-icon.planner {
  color: var(--vf-planner);
}
.vf-agent-items > button > span:nth-child(2) {
  flex: 1;
  min-width: 0;
}
.vf-agent-items strong {
  display: block;
  font:
    10px Consolas,
    monospace;
  font-weight: 500;
}
.vf-agent-items small {
  display: block;
  font-size: 9px;
  color: var(--vf-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-top: 2px;
}
.vf-agent-items .vf-live-dot {
  margin-right: 3px;
}
.vf-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 11px 20px;
  border-top: 1px solid var(--vf-line);
  font-size: 9px;
  color: var(--vf-muted);
  gap: 10px;
  min-height: 36px;
  background: var(--vf-bg);
}
.vf-footer > span {
  display: flex;
  align-items: center;
  gap: 6px;
}
.vf-footer .vf-live-dot {
  width: 4px;
  height: 4px;
}
.vf-detail {
  margin: 3px 20px 16px;
  background: var(--vf-panel);
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  padding: 12px;
}
.vf-detail h3 {
  font-size: 12px;
  font-weight: 500;
  margin: 8px 0;
}
.vf-detail-meta {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
.vf-detail-meta code {
  font-size: 9px;
  color: var(--vf-muted);
  overflow-wrap: anywhere;
}
.vf-detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin: 14px 0;
  color: var(--vf-muted);
  font-size: 10px;
}
.vf-detail-grid b {
  font-weight: 400;
  color: var(--vf-text);
  margin-left: 8px;
}
.vf-callout {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  background: color-mix(in srgb, var(--vf-amber) 7%, transparent);
  color: var(--vf-amber);
  padding: 10px;
  border-radius: 5px;
  font-size: 10px;
  overflow-wrap: anywhere;
}
.vf-reason {
  margin: 0 20px 16px;
}
.vf-detail-text {
  font-size: 10px;
  margin-top: 12px;
  overflow-wrap: anywhere;
}
.vf-detail-text > span {
  color: var(--vf-muted);
}
.vf-detail-text pre {
  white-space: pre-wrap;
  word-break: break-word;
  margin: 7px 0;
  padding: 9px;
  background: var(--vf-bg);
  border-radius: 4px;
  font-size: 10px;
  max-height: 160px;
  overflow: auto;
}
.vf-detail-text p {
  margin-top: 4px;
}
.vf-relations {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
}
.vf-relations button {
  display: flex;
  align-items: center;
  gap: 6px;
  text-align: left;
  font-size: 10px;
  padding: 7px 0;
  border-top: 1px solid var(--vf-line);
}
.vf-relations button > span {
  font-size: 8px;
  color: var(--vf-muted);
  flex-shrink: 0;
}
.vf-relations b {
  font-weight: 400;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}
.vf-relations button:hover {
  color: var(--vf-accent);
}
.vf-muted {
  color: var(--vf-muted) !important;
  font-size: 10px;
}
.vf-intent-list {
  padding: 0 20px;
  min-height: 250px;
}
.vf-intent-row {
  display: flex;
  align-items: center;
  gap: 9px;
  text-align: left;
  width: 100%;
  padding: 14px 0 !important;
  border-bottom: 1px solid var(--vf-line) !important;
}
.vf-intent-row.is-selected {
  background: var(--vf-raised);
}
.vf-step {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  font:
    10px Consolas,
    monospace;
  color: var(--vf-muted);
  flex-shrink: 0;
}
.vf-intent-row > span:nth-child(2) {
  flex: 1;
  min-width: 0;
}
.vf-intent-row strong {
  font-size: 11px;
  font-weight: 400;
  display: block;
}
.vf-intent-row small {
  font-size: 9px;
  color: var(--vf-muted);
  display: block;
  margin-top: 4px;
}
.vf-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 260px;
  padding: 35px 25px;
  color: var(--vf-muted);
  text-align: center;
}
.vf-empty > svg {
  opacity: 0.5;
}
.vf-empty strong {
  font-size: 12px;
  font-weight: 500;
  color: var(--vf-text);
}
.vf-empty p {
  font-size: 10px;
  line-height: 1.8;
  max-width: 260px;
}
.vf-alert {
  margin: 0 20px 16px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 7%, transparent);
  padding: 10px;
  border-radius: 5px;
  font-size: 10px;
  overflow-wrap: anywhere;
}
.vf-alert span {
  flex: 1;
  min-width: 0;
}
.vf-alert b {
  display: block;
  font-weight: 500;
  margin-bottom: 3px;
}
.vf-alert button {
  color: var(--vf-red);
  white-space: nowrap;
  text-decoration: underline;
}
.vf-text-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px !important;
  color: var(--vf-accent) !important;
  padding: 0;
}
.vf-text-button:hover {
  text-decoration: underline;
}
.vf-findings,
.vf-activity {
  padding: 18px 20px 6px;
  min-height: 290px;
}
.vf-list-heading {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  color: var(--vf-muted);
  margin-bottom: 15px;
}
.vf-finding-card {
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 7px;
  padding: 14px;
  margin-bottom: 12px;
}
.vf-finding-card > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.vf-severity {
  font-size: 9px;
  color: var(--vf-amber);
  border: 1px solid color-mix(in srgb, var(--vf-amber) 30%, transparent);
  border-radius: 3px;
  padding: 1px 5px;
}
.vf-severity.sev-critical {
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 16%, transparent);
  border-color: color-mix(in srgb, var(--vf-red) 55%, transparent);
  font-weight: 600;
}
.vf-severity.sev-high {
  color: var(--vf-red);
  border-color: color-mix(in srgb, var(--vf-red) 32%, transparent);
}
.vf-severity.sev-low {
  color: var(--vf-green);
  border-color: color-mix(in srgb, var(--vf-green) 32%, transparent);
}
.vf-severity.sev-neutral {
  color: var(--vf-muted);
  border-color: var(--vf-line);
}
.vf-finding-card h3 {
  font-size: 13px;
  font-weight: 500;
  margin: 13px 0 9px;
}
.vf-finding-card > p {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  color: var(--vf-muted);
  margin-bottom: 15px;
}
.vf-finding-card details {
  margin-top: 12px;
  border-top: 1px solid var(--vf-line);
  padding-top: 9px;
  font-size: 10px;
}
.vf-finding-card summary {
  cursor: pointer;
  color: var(--vf-muted);
}
.vf-finding-card details code {
  display: block;
  margin: 7px 0;
  overflow-wrap: anywhere;
}
.vf-event {
  display: flex;
  gap: 12px;
  padding: 2px 0 21px;
  position: relative;
}
.vf-event:before {
  content: "";
  width: 1px;
  background: var(--vf-line);
  position: absolute;
  left: 3px;
  top: 11px;
  bottom: 0;
}
.vf-event:last-child:before {
  display: none;
}
.vf-event-dot {
  border-radius: 50%;
  width: 7px;
  height: 7px;
  background: var(--vf-accent);
  margin-top: 5px;
  flex-shrink: 0;
}
.vf-event > div {
  flex: 1;
  min-width: 0;
}
.vf-event > div > div {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.vf-event strong {
  font-size: 11px;
  font-weight: 500;
}
.vf-event time {
  font:
    9px Consolas,
    monospace;
  color: var(--vf-muted);
  padding-top: 2px;
}
.vf-event p {
  font-size: 10px;
  color: var(--vf-muted);
  margin-top: 5px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.vf-spin {
  animation: vf-spin 1.2s linear infinite;
}
@keyframes vf-spin {
  to {
    transform: rotate(360deg);
  }
}
@container (max-width:360px) {
  .vf-header {
    padding: 0 14px;
  }
  .vf-header-actions {
    gap: 4px;
  }
  .vf-connection {
    font-size: 9px;
  }
  .vf-brand > span {
    font-size: 10px;
    letter-spacing: 1px;
  }
  .vf-brand small {
    font-size: 9px;
  }
  .vf-task {
    padding-left: 14px;
    padding-right: 14px;
  }
  .vf-metrics {
    padding-left: 14px;
    padding-right: 14px;
  }
  .vf-chain-toolbar {
    padding-left: 12px;
    padding-right: 12px;
    gap: 6px;
  }
  .vf-legend {
    padding-left: 14px;
    padding-right: 14px;
    gap: 10px;
  }
  .vf-legend-tip {
    font-size: 8px;
  }
  .vf-tabs {
    padding-left: 14px;
  }
  .vf-metrics small {
    display: none;
  }
  .vf-footer {
    padding-left: 14px;
    padding-right: 14px;
  }
  .vf-intent-row {
    flex-wrap: wrap;
  }
  .vf-intent-row > .vf-badge {
    margin-left: 35px;
  }
  .vf-filter {
    max-width: 82px;
  }
  .vf-graph {
    height: 390px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vf-console *:not(.vf-native-surface *) {
    animation: none !important;
    transition: none !important;
  }
}
`;var gx=`/* Compact sidebar: the canvas consumes the remaining space. */
.vf-console .vf-header {
  height: 38px;
  min-height: 38px;
  padding: 0 10px;
}
.vf-console .vf-brand {
  gap: 6px;
  color: var(--vf-accent);
}
.vf-console .vf-brand > span {
  font-size: 11px;
  letter-spacing: 0;
  font-weight: 500;
}
.vf-console .vf-header-actions {
  gap: 5px;
}
.vf-console .vf-body {
  display: flex;
  flex-direction: column;
  position: relative;
}
.vf-console .vf-body > * {
  flex-shrink: 0;
}
.vf-console .vf-sessions-panel {
  flex: 1 1 240px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.vf-console .vf-sessions-panel[hidden] {
  display: none;
}
.vf-native-surface {
  display: flex;
  flex: 1;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.vf-console .vf-task {
  position: relative;
  padding: 7px 10px 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.vf-console .vf-task-switcher { flex: 1; min-width: 0; position: static; }
.vf-console .vf-task-popover { left: 10px; right: 10px; top: calc(100% - 1px); }
.vf-console button.vf-lifecycle-button,
.vf-console button.vf-terminate-button {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 11px;
}
.vf-console button.vf-lifecycle-button.is-pause {
  border: 1px solid color-mix(in srgb, var(--vf-amber) 35%, var(--vf-line));
  color: var(--vf-amber);
}
.vf-console button.vf-lifecycle-button.is-pause:hover:enabled {
  background: color-mix(in srgb, var(--vf-amber) 10%, var(--vf-panel));
}
.vf-console button.vf-lifecycle-button.is-resume {
  border: 1px solid color-mix(in srgb, var(--vf-accent) 40%, var(--vf-line));
  color: var(--vf-accent);
}
.vf-console button.vf-lifecycle-button.is-resume:hover:enabled {
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}
.vf-console button.vf-terminate-button {
  border: 1px solid color-mix(in srgb, var(--vf-red) 25%, var(--vf-line));
  color: var(--vf-red);
}
.vf-console button.vf-terminate-button:hover:enabled { background: color-mix(in srgb, var(--vf-red) 8%, var(--vf-panel)); }
.vf-console .vf-termination-feedback { padding: 0 10px 6px; color: var(--vf-muted); font-size: 10px; }
.vf-console .vf-context-note, .vf-retention-notice {
  flex: none;
  margin: 4px 10px 7px;
  padding: 7px 9px;
  font-size: 11px;
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.vf-retention-notice { display: flex; justify-content: space-between; align-items: start; }
.vf-retention-notice > * { min-width: 0; }
.vf-retention-notice button { flex-shrink: 0; }
.vf-retention-notice summary, .vf-storage-overview summary, .vf-task-overview summary {
  cursor: pointer; color: var(--vf-accent); width: fit-content;
}
.vf-task-overview { margin: 0 10px 5px; font-size: 11px; overflow-wrap: anywhere; }
.vf-task-overview summary { color: var(--vf-muted); padding: 2px 0; }
.vf-task-overview summary > * { margin-left: 10px; font-variant-numeric: tabular-nums; }
.vf-task-overview strong, .vf-retention strong { color: var(--vf-amber); }
.vf-task-overview dl, .vf-storage-overview details dl { max-height: 170px; overflow: auto; margin-top: 5px; }
.vf-delete-dialog { max-height: 100%; overflow: auto; }
.vf-console .vf-metrics {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 4px 10px 7px;
}
.vf-console .vf-metrics > div {
  border: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 5px;
}
.vf-console .vf-metrics strong {
  font-size: 12px;
  margin: 0;
  font-weight: 500;
  gap: 5px;
}
.vf-console .vf-metrics small {
  display: none;
}
.vf-console .vf-metrics > div > span {
  font-size: 9px;
  gap: 4px;
}
.vf-console .vf-tabs {
  padding: 0 10px;
  gap: 14px;
  overflow-x: auto;
  scrollbar-width: none;
}
.vf-console .vf-tabs button {
  flex-shrink: 0;
  white-space: nowrap;
  padding-bottom: 7px;
  font-size: 10px;
}
.vf-console .vf-chain-toolbar {
  padding: 6px 10px;
  gap: 8px;
}
.vf-console .vf-graph-wrap {
  flex: 1 0 180px;
  min-height: 180px;
}
.vf-console .vf-graph {
  height: 100%;
  position: absolute;
  inset: 0;
}
.vf-console .vf-legend {
  padding: 5px 10px;
}
.vf-console .vf-agents {
  margin: 0;
  padding: 7px 10px;
  border-top: 1px solid var(--vf-line);
  max-height: 200px;
  overflow: auto;
}
.vf-console .vf-agents summary {
  list-style: none;
  cursor: pointer;
}
.vf-console .vf-agents summary::-webkit-details-marker {
  display: none;
}
.vf-console .vf-agents summary:after {
  content: "\u2304";
  color: var(--vf-muted);
}
.vf-console .vf-agents summary > .vf-muted {
  margin-left: auto;
}
.vf-console .vf-agents[open] summary:after {
  content: "\u2303";
}
.vf-console .vf-agent-items {
  margin-top: 5px;
  gap: 2px;
}
.vf-console .vf-agent-items > button {
  padding: 4px 0;
}
.vf-console .vf-footer {
  min-height: 25px;
  padding: 5px 10px;
  font-size: 9px;
}
.vf-console .vf-intent-list,
.vf-console .vf-findings,
.vf-console .vf-activity {
  flex: 1 0 180px;
  min-height: 0;
  overflow: auto;
  padding: 10px;
}
.vf-console .vf-detail {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 5;
  margin: 0;
  border-radius: 0;
  max-height: 48%;
  overflow: auto;
  border-width: 1px 0 0;
  box-shadow: 0 -5px 20px var(--vf-overlay-shadow);
  padding: 10px;
}
.vf-console .vf-detail h3 {
  margin: 4px 0;
}
.vf-console .vf-detail .vf-section-heading {
  position: sticky;
  top: -10px;
  margin-top: -1px;
  background: var(--vf-panel);
  z-index: 1;
  padding: 2px 0;
}
.vf-console .vf-settings {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 6;
  width: min(440px, calc(100% - 16px));
  max-height: calc(100% - 16px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vf-line);
  border-radius: 11px;
  background: var(--vf-panel);
  box-shadow: 0 10px 28px var(--vf-overlay-shadow), 0 2px 4px var(--vf-shadow);
  --vf-settings-tint: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}
.vf-settings-header {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 9px;
  padding: 10px 12px 8px;
}
.vf-settings-icon {
  display: grid;
  place-items: center;
  width: 27px;
  height: 27px;
  border-radius: 7px;
  background: var(--vf-settings-tint);
  color: var(--vf-accent);
}
.vf-settings-header h2 { flex: 1; margin: 0; font-size: 14px; font-weight: 650; }
.vf-settings-tabs {
  display: grid;
  flex-shrink: 0;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 2px;
  margin: 0 12px 2px;
  padding: 3px;
  border: 1px solid var(--vf-line);
  border-radius: 8px;
  background: var(--vf-input);
}
.vf-console .vf-settings-tabs button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 29px;
  padding: 0 2px;
  border-radius: 5px;
  color: var(--vf-muted);
  font-size: 11px;
  white-space: nowrap;
}
.vf-console .vf-settings-tabs button:hover { background: var(--vf-raised); color: var(--vf-text); }
.vf-console .vf-settings-tabs button[aria-selected="true"] {
  background: var(--vf-settings-tint);
  color: var(--vf-accent);
  font-weight: 650;
}
.vf-console .vf-settings-tabs button:focus-visible { outline-offset: -2px; }
.vf-settings-content { min-height: 0; overflow: auto; overscroll-behavior: contain; }
.vf-settings-pane { padding: 13px 14px 14px; }
.vf-settings-pane[hidden] { display: none; }
.vf-settings-form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; min-width: 0; }
.vf-settings-form > * { min-width: 0; }
.vf-storage-overview, .vf-retention, .vf-budget {
  display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px;
  padding-top: 11px; border-top: 1px solid var(--vf-line); overflow-wrap: anywhere;
}
.vf-storage-overview > h3, .vf-trash-location {
  display: flex; align-items: center; gap: 6px; font-size: 13px;
}
.vf-storage-overview h3 svg, .vf-trash-location svg { color: var(--vf-accent); }
.vf-console .vf-storage-overview button.vf-settings-button { justify-content: center; }
.vf-trash-location code, .vf-storage-overview select { min-width: 0; max-width: 100%; }
.vf-retention > label, .vf-budget-time { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; }
.vf-retention select { width: 7.5em; }
.vf-retention ul { max-height: 200px; overflow-y: auto; padding: 0; margin: 4px 0 0; }
.vf-retention li {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 10px;
  padding: 7px 0; border-bottom: 1px solid var(--vf-line); font-size: 11px;
}
.vf-retention li > :nth-child(even) { text-align: right; }
.vf-retention small { color: var(--vf-muted); font-size: 10px; }
.vf-budget {
  --budget-color: var(--vf-accent); background: var(--vf-input); padding: 9px 10px;
  border: 1px solid var(--vf-line); border-radius: 7px; font-variant-numeric: tabular-nums;
}
.vf-budget[data-warning=true] { --budget-color: var(--vf-amber); }
.vf-budget strong { color: var(--budget-color); }
.vf-budget progress { width: 100%; height: 7px; border: none; border-radius: 4px; accent-color: var(--budget-color); overflow: hidden; }
.vf-budget progress::-webkit-progress-bar { background: var(--vf-line); }
.vf-budget progress::-webkit-progress-value { background: var(--budget-color); }
.vf-budget-time { font-size: 11px; }
.vf-settings-values dd { overflow-wrap: anywhere; }
.vf-settings-section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.vf-settings-section-head h3 { font-size: 13px; font-weight: 650; }
.vf-settings-label { display: grid; gap: 5px; min-width: 0; font-weight: 500; }
.vf-settings-input {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 34px;
  padding: 5px 8px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  color: var(--vf-text);
  background: var(--vf-input);
  text-overflow: ellipsis;
}
.vf-settings-input:disabled { opacity: 0.6; }
.vf-settings-path-field { position: relative; display: block; min-width: 0; }
.vf-settings-path-field > svg {
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translateY(-50%);
  color: var(--vf-muted);
  pointer-events: none;
}
.vf-settings-path-field input { padding-left: 32px; }
.vf-settings-paths, .vf-settings-values {
  margin: 0;
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  background: var(--vf-input);
}
.vf-settings-paths > div { padding: 7px 9px; }
.vf-settings-paths > div + div { border-top: 1px solid var(--vf-line); }
.vf-settings-paths dt, .vf-settings-values dt, .vf-settings-task-id > span { font-size: 11px; color: var(--vf-muted); }
.vf-settings-paths dd { margin: 3px 0 0; }
.vf-settings-paths code, .vf-settings-task-id code { font-size: 11px; overflow-wrap: anywhere; }
.vf-settings-values { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.vf-settings-values > div { padding: 7px 10px; }
.vf-settings-values > div:nth-child(even) { border-left: 1px solid var(--vf-line); }
.vf-settings-values > div:nth-child(n + 3) { border-top: 1px solid var(--vf-line); }
.vf-settings-values dd { margin: 1px 0 0; font-size: 14px; font-weight: 650; font-variant-numeric: tabular-nums; }
.vf-settings-task-id { display: grid; gap: 3px; }
.vf-settings-worker-controls { display: grid; grid-template-columns: minmax(0, 120px) auto; align-items: end; gap: 10px; }
.vf-settings-switch { display: flex; align-items: center; gap: 6px; min-height: 34px; width: fit-content; cursor: pointer; }
.vf-settings-switch input {
  appearance: none;
  position: relative;
  width: 27px;
  height: 16px;
  margin: 0;
  border-radius: 12px;
  background: var(--vf-edge);
  cursor: pointer;
}
.vf-settings-switch input::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: white;
}
.vf-settings-switch input:checked { background: var(--vf-accent); }
.vf-settings-switch input:checked::after { left: 13px; }
.vf-settings-switch input:disabled { cursor: default; opacity: 0.6; }
@media (forced-colors: active) {
  .vf-settings-switch input { appearance: auto; }
  .vf-settings-switch input::after { display: none; }
}
.vf-settings-models { display: grid; gap: 6px; }
.vf-settings-model-row { display: grid; grid-template-columns: minmax(90px, 1fr) minmax(0, 2fr); align-items: center; gap: 8px; }
.vf-settings-presets { display: grid; gap: 5px; }
.vf-console .vf-settings button.vf-settings-preset {
  display: grid;
  gap: 2px;
  text-align: left;
  padding: 7px 9px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  background: var(--vf-input);
}
.vf-console .vf-settings button.vf-settings-preset strong { font-size: 11px; font-weight: 600; color: var(--vf-text); }
.vf-console .vf-settings button.vf-settings-preset span { font-size: 10px; color: var(--vf-muted); }
.vf-console .vf-settings button.vf-settings-preset:hover:enabled { background: var(--vf-raised); }
.vf-console .vf-settings button.vf-settings-preset.is-active {
  border-color: color-mix(in srgb, var(--vf-accent) 60%, var(--vf-line));
  background: var(--vf-settings-tint);
}
.vf-console .vf-settings button.vf-settings-preset.is-active strong { color: var(--vf-accent); }
.vf-settings-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 7px; }
.vf-console .vf-settings button.vf-settings-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 30px;
  padding: 4px 9px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  background: var(--vf-panel);
  font-weight: 500;
}
.vf-console .vf-settings button.vf-settings-button:hover:enabled { background: var(--vf-raised); }
.vf-console .vf-settings button.is-primary:enabled {
  border-color: transparent;
  color: #fff;
  background: color-mix(in srgb, var(--vf-accent) 74%, #243c65);
}
.vf-console .vf-settings button.is-primary:hover:enabled { background: color-mix(in srgb, var(--vf-accent) 60%, #243c65); }
.vf-console .vf-settings button.is-primary:disabled { background: var(--vf-raised); color: var(--vf-muted); }
.vf-settings-hint, .vf-settings-success, .vf-settings-error { font-size: 11px; overflow-wrap: anywhere; }
.vf-settings-hint { color: var(--vf-muted); }
.vf-settings-success, .vf-settings-error { padding: 6px 8px; border-radius: 5px; }
.vf-settings-success { color: var(--vf-green); background: color-mix(in srgb, var(--vf-green) 8%, var(--vf-panel)); }
.vf-settings-error { color: var(--vf-red); background: color-mix(in srgb, var(--vf-red) 8%, var(--vf-panel)); }
.vf-console .vf-settings button.vf-settings-link { margin-left: 8px; padding: 0; color: var(--vf-accent); text-decoration: underline; }
.vf-console { position: relative; }
.vf-console .vf-report-panel {
  position: absolute;
  inset: 38px 0 25px;
  z-index: 8;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
  padding: 10px;
  background: var(--vf-panel);
  overflow: hidden;
}
.vf-console .vf-report-panel .vf-section-heading { flex-wrap: wrap; gap: 8px; }
.vf-report-panel .vf-section-heading small { color: var(--vf-muted); font-size: 10px; font-weight: 400; }
.vf-report-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; flex-wrap: wrap; }
.vf-report-switch {
  display: inline-flex;
  border: 1px solid var(--vf-line);
  border-radius: 5px;
  padding: 2px;
  gap: 2px;
  background: var(--vf-input);
}
.vf-console .vf-report-switch button {
  padding: 2px 7px;
  border-radius: 3px;
  font-size: 10px;
  color: var(--vf-muted);
}
.vf-console .vf-report-switch button.is-active {
  background: var(--vf-raised);
  color: var(--vf-accent);
  font-weight: 500;
}
.vf-report-path { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--vf-muted); font-size: 10px; }
.vf-console .vf-report-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overflow-wrap: anywhere;
  padding: 10px;
  border: 1px solid var(--vf-line);
  border-radius: 6px;
  background: var(--vf-input);
  font-size: 11px;
  line-height: 1.8;
}
.vf-report-content h1 { font-size: 15px; margin: 0 0 12px; }
.vf-report-content h2 { font-size: 12px; margin: 20px 0 8px; padding-top: 10px; border-top: 1px solid var(--vf-line); }
.vf-report-content h3 { font-size: 11px; margin: 14px 0 6px; color: var(--vf-text); }
.vf-console .vf-report-content p { margin: 6px 0; color: var(--vf-muted); }
.vf-console .vf-report-content pre { white-space: pre-wrap; overflow-wrap: anywhere; margin: 5px 0 12px; padding: 8px; border-radius: 4px; background: var(--vf-raised); font-size: 11px; }
.vf-report-content blockquote { margin: 12px 0; padding: 6px 10px; border-left: 2px solid var(--vf-accent); color: var(--vf-muted); }
.vf-report-content ul, .vf-report-content ol { padding-left: 18px; margin: 6px 0; }
.vf-finding-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 4px; }
.vf-console .vf-report-entry { margin-right: 0; }
.vf-report-entry small { color: var(--vf-muted); font-size: 10px; }
.vf-verifying-pill { display: inline-flex; align-items: center; gap: 4px; }
.vf-verification-summary {
  margin: 0 0 8px;
  padding: 6px 8px;
  border-radius: 5px;
  background: var(--vf-raised);
  color: var(--vf-muted);
  font-size: 10px;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.vf-verification-summary.is-rejected b { color: var(--vf-red); font-weight: 500; }
.vf-skipped-empty-note { margin: 0 0 10px; }
.vf-skipped-group {
  margin-top: 12px;
  border: 1px dashed var(--vf-line);
  border-radius: 7px;
  padding: 8px 10px;
  background: var(--vf-input);
}
.vf-skipped-group > summary {
  cursor: pointer;
  font-size: 11px;
  color: var(--vf-muted);
  user-select: none;
}
.vf-skipped-list { margin-top: 10px; }
.vf-finding-card.is-skipped { opacity: 0.92; }
.vf-finding-tags { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 5px; }
.vf-impact-category {
  display: inline-flex;
  align-items: center;
  font-size: 9px;
  color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-accent) 30%, transparent);
  border-radius: 3px;
  padding: 1px 5px;
}
.vf-console .vf-empty {
  flex: 1 0 160px;
  min-height: 160px;
}
.vf-console .vf-alert {
  margin: 0 10px 7px;
  padding: 7px;
}
@container (max-width: 360px) {
  .vf-console .vf-metrics {
    gap: 13px;
  }
  .vf-console .vf-map-hint {
    font-size: 8px;
    left: 6px;
  }
  .vf-console .vf-zoom {
    right: 6px;
  }
}
`;var fc=B(ae(),1),Lx=document.createElement("style");Lx.textContent=vx+gx;document.head.append(Lx);document.body.style.margin="0";document.body.style.background="#101713";(0,xx.createRoot)(document.getElementById("root")).render((0,fc.jsx)(hx.default.StrictMode,{children:(0,fc.jsx)(px,{source:mx,visible:!0})}));})();
