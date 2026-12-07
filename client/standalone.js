"use strict";(()=>{var rh=Object.create;var hr=Object.defineProperty;var ch=Object.getOwnPropertyDescriptor;var ph=Object.getOwnPropertyNames;var mh=Object.getPrototypeOf,gh=Object.prototype.hasOwnProperty;var _a=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var vh=(e,a,t,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let u of ph(a))!gh.call(e,u)&&u!==t&&hr(e,u,{get:()=>a[u],enumerable:!(l=ch(a,u))||l.enumerable});return e};var Y=(e,a,t)=>(t=e!=null?rh(mh(e)):{},vh(a||!e||!e.__esModule?hr(t,"default",{value:e,enumerable:!0}):t,e));var kr=_a(O=>{"use strict";var nd=Symbol.for("react.transitional.element"),hh=Symbol.for("react.portal"),xh=Symbol.for("react.fragment"),Lh=Symbol.for("react.strict_mode"),yh=Symbol.for("react.profiler"),Sh=Symbol.for("react.consumer"),Ch=Symbol.for("react.context"),Ih=Symbol.for("react.forward_ref"),bh=Symbol.for("react.suspense"),wh=Symbol.for("react.memo"),Cr=Symbol.for("react.lazy"),Th=Symbol.for("react.activity"),Ah=Symbol.for("react.view_transition"),xr=Symbol.iterator;function Mh(e){return e===null||typeof e!="object"?null:(e=xr&&e[xr]||e["@@iterator"],typeof e=="function"?e:null)}var Ir={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},br=Object.assign,wr={};function ql(e,a,t){this.props=e,this.context=a,this.refs=wr,this.updater=t||Ir}ql.prototype.isReactComponent={};ql.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};ql.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Tr(){}Tr.prototype=ql.prototype;function dd(e,a,t){this.props=e,this.context=a,this.refs=wr,this.updater=t||Ir}var id=dd.prototype=new Tr;id.constructor=dd;br(id,ql.prototype);id.isPureReactComponent=!0;var Lr=Array.isArray;function fd(){}var ue={H:null,A:null,T:null,S:null},Ar=Object.prototype.hasOwnProperty;function sd(e,a,t){var l=t.ref;return{$$typeof:nd,type:e,key:a,ref:l!==void 0?l:null,props:t}}function Dh(e,a){return sd(e.type,a,e.props)}function rd(e){return typeof e=="object"&&e!==null&&e.$$typeof===nd}function kh(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var yr=/\/+/g;function od(e,a){return typeof e=="object"&&e!==null&&e.key!=null?kh(""+e.key):a.toString(36)}function zh(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(fd,fd):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ul(e,a,t,l,u){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var f=!1;if(e===null)f=!0;else switch(o){case"bigint":case"string":case"number":f=!0;break;case"object":switch(e.$$typeof){case nd:case hh:f=!0;break;case Cr:return f=e._init,Ul(f(e._payload),a,t,l,u)}}if(f)return u=u(e),f=l===""?"."+od(e,0):l,Lr(u)?(t="",f!=null&&(t=f.replace(yr,"$&/")+"/"),Ul(u,a,t,"",function(p){return p})):u!=null&&(rd(u)&&(u=Dh(u,t+(u.key==null||e&&e.key===u.key?"":(""+u.key).replace(yr,"$&/")+"/")+f)),a.push(u)),1;f=0;var n=l===""?".":l+":";if(Lr(e))for(var d=0;d<e.length;d++)l=e[d],o=n+od(l,d),f+=Ul(l,a,t,o,u);else if(d=Mh(e),typeof d=="function")for(e=d.call(e),d=0;!(l=e.next()).done;)l=l.value,o=n+od(l,d++),f+=Ul(l,a,t,o,u);else if(o==="object"){if(typeof e.then=="function")return Ul(zh(e),a,t,l,u);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return f}function rf(e,a,t){if(e==null)return e;var l=[],u=0;return Ul(e,l,"","",function(o){return a.call(t,o,u++)}),l}function Oh(e){if(e._status===-1){var a=e._result,t=a();t.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,t.status===void 0&&(t.status="fulfilled",t.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,t.status===void 0&&(t.status="rejected",t.reason=l))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Sr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Mr(e){var a=ue.T,t={};t.types=a!==null?a.types:null,ue.T=t;try{var l=e(),u=ue.S;u!==null&&u(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(fd,Sr)}catch(o){Sr(o)}finally{a!==null&&t.types!==null&&(a.types=t.types),ue.T=a}}function Dr(e){var a=ue.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Mr(Dr.bind(null,e))}var Rh={map:rf,forEach:function(e,a,t){rf(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return rf(e,function(){a++}),a},toArray:function(e){return rf(e,function(a){return a})||[]},only:function(e){if(!rd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};O.Activity=Th;O.Children=Rh;O.Component=ql;O.Fragment=xh;O.Profiler=yh;O.PureComponent=dd;O.StrictMode=Lh;O.Suspense=bh;O.ViewTransition=Ah;O.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ue;O.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ue.H.useMemoCache(e)}};O.addTransitionType=Dr;O.cache=function(e){return function(){return e.apply(null,arguments)}};O.cacheSignal=function(){return null};O.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=br({},e.props),u=e.key;if(a!=null)for(o in a.key!==void 0&&(u=""+a.key),a)!Ar.call(a,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&a.ref===void 0||(l[o]=a[o]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var f=Array(o),n=0;n<o;n++)f[n]=arguments[n+2];l.children=f}return sd(e.type,u,l)};O.createContext=function(e){return e={$$typeof:Ch,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Sh,_context:e},e};O.createElement=function(e,a,t){var l,u={},o=null;if(a!=null)for(l in a.key!==void 0&&(o=""+a.key),a)Ar.call(a,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(u[l]=a[l]);var f=arguments.length-2;if(f===1)u.children=t;else if(1<f){for(var n=Array(f),d=0;d<f;d++)n[d]=arguments[d+2];u.children=n}if(e&&e.defaultProps)for(l in f=e.defaultProps,f)u[l]===void 0&&(u[l]=f[l]);return sd(e,o,u)};O.createRef=function(){return{current:null}};O.forwardRef=function(e){return{$$typeof:Ih,render:e}};O.isValidElement=rd;O.lazy=function(e){return{$$typeof:Cr,_payload:{_status:-1,_result:e},_init:Oh}};O.memo=function(e,a){return{$$typeof:wh,type:e,compare:a===void 0?null:a}};O.startTransition=Mr;O.unstable_useCacheRefresh=function(){return ue.H.useCacheRefresh()};O.use=function(e){return ue.H.use(e)};O.useActionState=function(e,a,t){return ue.H.useActionState(e,a,t)};O.useCallback=function(e,a){return ue.H.useCallback(e,a)};O.useContext=function(e){return ue.H.useContext(e)};O.useDebugValue=function(){};O.useDeferredValue=function(e,a){return ue.H.useDeferredValue(e,a)};O.useEffect=function(e,a){return ue.H.useEffect(e,a)};O.useEffectEvent=function(e){return ue.H.useEffectEvent(e)};O.useId=function(){return ue.H.useId()};O.useImperativeHandle=function(e,a,t){return ue.H.useImperativeHandle(e,a,t)};O.useInsertionEffect=function(e,a){return ue.H.useInsertionEffect(e,a)};O.useLayoutEffect=function(e,a){return ue.H.useLayoutEffect(e,a)};O.useMemo=function(e,a){return ue.H.useMemo(e,a)};O.useOptimistic=function(e,a){return ue.H.useOptimistic(e,a)};O.useReducer=function(e,a,t){return ue.H.useReducer(e,a,t)};O.useRef=function(e){return ue.H.useRef(e)};O.useState=function(e){return ue.H.useState(e)};O.useSyncExternalStore=function(e,a,t){return ue.H.useSyncExternalStore(e,a,t)};O.useTransition=function(){return ue.H.useTransition()};O.version="19.3.1"});var la=_a(($0,zr)=>{"use strict";zr.exports=kr()});var Gr=_a(de=>{"use strict";function gd(e,a){var t=e.length;e.push(a);e:for(;0<t;){var l=t-1>>>1,u=e[l];if(0<cf(u,a))e[l]=a,e[t]=u,t=l;else break e}}function Ga(e){return e.length===0?null:e[0]}function mf(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var l=0,u=e.length,o=u>>>1;l<o;){var f=2*(l+1)-1,n=e[f],d=f+1,p=e[d];if(0>cf(n,t))d<u&&0>cf(p,n)?(e[l]=p,e[d]=t,l=d):(e[l]=n,e[f]=t,l=f);else if(d<u&&0>cf(p,t))e[l]=p,e[d]=t,l=d;else break e}}return a}function cf(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}de.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Or=performance,de.unstable_now=function(){return Or.now()}):(cd=Date,Rr=cd.now(),de.unstable_now=function(){return cd.now()-Rr});var Or,cd,Rr,ot=[],Ct=[],Bh=1,ya=null,He=3,vd=!1,Hu=!1,_u=!1,hd=!1,Nr=typeof setTimeout=="function"?setTimeout:null,Ur=typeof clearTimeout=="function"?clearTimeout:null,Br=typeof setImmediate<"u"?setImmediate:null;function pf(e){for(var a=Ga(Ct);a!==null;){if(a.callback===null)mf(Ct);else if(a.startTime<=e)mf(Ct),a.sortIndex=a.expirationTime,gd(ot,a);else break;a=Ga(Ct)}}function xd(e){if(_u=!1,pf(e),!Hu)if(Ga(ot)!==null)Hu=!0,_l||(_l=!0,Hl());else{var a=Ga(Ct);a!==null&&Ld(xd,a.startTime-e)}}var _l=!1,Gu=-1,qr=5,Hr=-1;function _r(){return hd?!0:!(de.unstable_now()-Hr<qr)}function pd(){if(hd=!1,_l){var e=de.unstable_now();Hr=e;var a=!0;try{e:{Hu=!1,_u&&(_u=!1,Ur(Gu),Gu=-1),vd=!0;var t=He;try{a:{for(pf(e),ya=Ga(ot);ya!==null&&!(ya.expirationTime>e&&_r());){var l=ya.callback;if(typeof l=="function"){ya.callback=null,He=ya.priorityLevel;var u=l(ya.expirationTime<=e);if(e=de.unstable_now(),typeof u=="function"){ya.callback=u,pf(e),a=!0;break a}ya===Ga(ot)&&mf(ot),pf(e)}else mf(ot);ya=Ga(ot)}if(ya!==null)a=!0;else{var o=Ga(Ct);o!==null&&Ld(xd,o.startTime-e),a=!1}}break e}finally{ya=null,He=t,vd=!1}a=void 0}}finally{a?Hl():_l=!1}}}var Hl;typeof Br=="function"?Hl=function(){Br(pd)}:typeof MessageChannel<"u"?(md=new MessageChannel,Er=md.port2,md.port1.onmessage=pd,Hl=function(){Er.postMessage(null)}):Hl=function(){Nr(pd,0)};var md,Er;function Ld(e,a){Gu=Nr(function(){e(de.unstable_now())},a)}de.unstable_IdlePriority=5;de.unstable_ImmediatePriority=1;de.unstable_LowPriority=4;de.unstable_NormalPriority=3;de.unstable_Profiling=null;de.unstable_UserBlockingPriority=2;de.unstable_cancelCallback=function(e){e.callback=null};de.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):qr=0<e?Math.floor(1e3/e):5};de.unstable_getCurrentPriorityLevel=function(){return He};de.unstable_next=function(e){switch(He){case 1:case 2:case 3:var a=3;break;default:a=He}var t=He;He=a;try{return e()}finally{He=t}};de.unstable_requestPaint=function(){hd=!0};de.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=He;He=e;try{return a()}finally{He=t}};de.unstable_scheduleCallback=function(e,a,t){var l=de.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,e){case 1:var u=-1;break;case 2:u=250;break;case 5:u=1073741823;break;case 4:u=1e4;break;default:u=5e3}return u=t+u,e={id:Bh++,callback:a,priorityLevel:e,startTime:t,expirationTime:u,sortIndex:-1},t>l?(e.sortIndex=t,gd(Ct,e),Ga(ot)===null&&e===Ga(Ct)&&(_u?(Ur(Gu),Gu=-1):_u=!0,Ld(xd,t-l))):(e.sortIndex=u,gd(ot,e),Hu||vd||(Hu=!0,_l||(_l=!0,Hl()))),e};de.unstable_shouldYield=_r;de.unstable_wrapCallback=function(e){var a=He;return function(){var t=He;He=a;try{return e.apply(this,arguments)}finally{He=t}}}});var Vr=_a((a1,Fr)=>{"use strict";Fr.exports=Gr()});var Yr=_a(_e=>{"use strict";var Eh=la();function Xr(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function It(){}var Fe={d:{f:It,r:function(){throw Error(Xr(522))},D:It,C:It,L:It,m:It,X:It,S:It,M:It},p:0,findDOMNode:null},Nh=Symbol.for("react.portal"),Uh=Symbol.for("react.recoverable"),Pr=Symbol.for("react.optimistic_key");function qh(e,a,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Nh,key:l==null?null:l===Pr?Pr:""+l,children:e,containerInfo:a,implementation:t}}var Fu=Eh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function gf(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}_e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fe;_e.browser=function(e){return{$$typeof:Uh,_reason:e}};_e.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(Xr(299));return qh(e,a,null,t)};_e.flushSync=function(e){var a=Fu.T,t=Fe.p;try{if(Fu.T=null,Fe.p=2,e)return e()}finally{Fu.T=a,Fe.p=t,Fe.d.f()}};_e.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Fe.d.C(e,a))};_e.prefetchDNS=function(e){typeof e=="string"&&Fe.d.D(e)};_e.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,l=gf(t,a.crossOrigin),u=typeof a.integrity=="string"?a.integrity:void 0,o=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Fe.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:l,integrity:u,fetchPriority:o}):t==="script"&&Fe.d.X(e,{crossOrigin:l,integrity:u,fetchPriority:o,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};_e.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=gf(a.as,a.crossOrigin);Fe.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Fe.d.M(e)};_e.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,l=gf(t,a.crossOrigin);Fe.d.L(e,t,{crossOrigin:l,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};_e.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=gf(a.as,a.crossOrigin);Fe.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Fe.d.m(e)};_e.requestFormReset=function(e){Fe.d.r(e)};_e.unstable_batchedUpdates=function(e,a){return e(a)};_e.useFormState=function(e,a,t){return Fu.H.useFormState(e,a,t)};_e.useFormStatus=function(){return Fu.H.useHostTransitionStatus()};_e.version="19.3.1"});var jr=_a((l1,Zr)=>{"use strict";function Qr(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qr)}catch(e){console.error(e)}}Qr(),Zr.exports=Yr()});var Ev=_a(Jn=>{"use strict";var be=Vr(),Bp=la(),Hh=jr();function C(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ep(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ko(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function Np(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Up(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Kr(e){if(ko(e)!==e)throw Error(C(188))}function _h(e){var a=e.alternate;if(!a){if(a=ko(e),a===null)throw Error(C(188));return a!==e?null:e}for(var t=e,l=a;;){var u=t.return;if(u===null)break;var o=u.alternate;if(o===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===o.child){for(o=u.child;o;){if(o===t)return Kr(u),e;if(o===l)return Kr(u),a;o=o.sibling}throw Error(C(188))}if(t.return!==l.return)t=u,l=o;else{for(var f=!1,n=u.child;n;){if(n===t){f=!0,t=u,l=o;break}if(n===l){f=!0,l=u,t=o;break}n=n.sibling}if(!f){for(n=o.child;n;){if(n===t){f=!0,t=o,l=u;break}if(n===l){f=!0,l=o,t=u;break}n=n.sibling}if(!f)throw Error(C(189))}}if(t.alternate!==l)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?e:a}function qp(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=qp(e),a!==null)return a;e=e.sibling}return null}function ea(e,a,t,l,u,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,u,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&ea(e.child,a,t,l,u,o))return!0;e=e.sibling}return!1}function bl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Jr(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function Hp(e){var a=[null,null],t=bl(e);return t===null||_p(a,e,t.child,{foundSelf:!1}),a}function _p(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&_p(e,a,t.child,l))return!0;t=t.sibling}return!1}function Ie(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(C(559))}}var Ql=null,Jd=null;function Gh(e,a,t){return e===t?!0:e===a?(Ql=e,!0):!1}function Fh(e,a,t){return e===t?(Jd=e,!1):e===a?(Jd!==null&&(Ql=e),!0):!1}function Wr(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Wd(e,a,t){for(var l=0,u=e;u;u=t(u))l++;u=0;for(var o=a;o;o=t(o))u++;for(;0<l-u;)e=t(e),l--;for(;0<u-l;)a=t(a),u--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var te=Object.assign,Vh=Symbol.for("react.element"),vf=Symbol.for("react.transitional.element"),ju=Symbol.for("react.portal"),Zl=Symbol.for("react.fragment"),Gp=Symbol.for("react.strict_mode"),$d=Symbol.for("react.profiler"),Fp=Symbol.for("react.consumer"),Qa=Symbol.for("react.context"),ds=Symbol.for("react.forward_ref"),ei=Symbol.for("react.suspense"),ai=Symbol.for("react.suspense_list"),is=Symbol.for("react.memo"),At=Symbol.for("react.lazy");Symbol.for("react.scope");var ti=Symbol.for("react.activity"),Ph=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var Xh=Symbol.for("react.memo_cache_sentinel"),li=Symbol.for("react.view_transition"),Yh=Symbol.for("react.recoverable"),$r=Symbol.iterator;function Vu(e){return e===null||typeof e!="object"?null:(e=$r&&e[$r]||e["@@iterator"],typeof e=="function"?e:null)}var Qh=Symbol.for("react.client.reference");function ui(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Qh?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Zl:return"Fragment";case $d:return"Profiler";case Gp:return"StrictMode";case ei:return"Suspense";case ai:return"SuspenseList";case ti:return"Activity";case li:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ju:return"Portal";case Qa:return e.displayName||"Context";case Fp:return(e._context.displayName||"Context")+".Consumer";case ds:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case is:return a=e.displayName||null,a!==null?a:ui(e.type)||"Memo";case At:a=e._payload,e=e._init;try{return ui(e(a))}catch{}}return null}var Ku=Array.isArray,z=Bp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,P=Hh.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,rl={pending:!1,data:null,method:null,action:null},oi=[],jl=-1;function et(e){return{current:e}}function Ee(e){0>jl||(e.current=oi[jl],oi[jl]=null,jl--)}function ne(e,a){jl++,oi[jl]=e.current,e.current=a}var Ja=et(null),mo=et(null),Nt=et(null),tn=et(null);function ln(e,a){switch(ne(Nt,a),ne(mo,e),ne(Ja,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?pp(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=pp(a),e=sv(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ee(Ja),ne(Ja,e)}function gu(){Ee(Ja),Ee(mo),Ee(Nt)}function fi(e){var a=e.memoizedState;a!==null&&(wu._currentValue=a.memoizedState,ne(tn,e)),a=Ja.current;var t=sv(a,e.type);a!==t&&(ne(mo,e),ne(Ja,t))}function un(e){mo.current===e&&(Ee(Ja),Ee(mo)),tn.current===e&&(Ee(tn),wu._currentValue=rl)}var yd,ec;function wt(e){if(yd===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);yd=a&&a[1]||"",ec=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yd+e+ec}var Sd=!1;function Cd(e,a){if(!e||Sd)return"";Sd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(S){var s=S}Reflect.construct(e,[],L)}else{try{L.call()}catch(S){s=S}L=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),L=!0,new e}finally{L&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(S){s=S}(L=e())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(S){if(S&&s&&typeof S.stack=="string")return[S.stack,s.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=l.DetermineComponentFrameRoot(),f=o[0],n=o[1];if(f&&n){var d=f.split(`
`),p=n.split(`
`);for(u=l=0;l<d.length&&!d[l].includes("DetermineComponentFrameRoot");)l++;for(;u<p.length&&!p[u].includes("DetermineComponentFrameRoot");)u++;if(l===d.length||u===p.length)for(l=d.length-1,u=p.length-1;1<=l&&0<=u&&d[l]!==p[u];)u--;for(;1<=l&&0<=u;l--,u--)if(d[l]!==p[u]){if(l!==1||u!==1)do if(l--,u--,0>u||d[l]!==p[u]){var v=`
`+d[l].replace(" at new "," at ");return e.displayName&&v.includes("<anonymous>")&&(v=v.replace("<anonymous>",e.displayName)),v}while(1<=l&&0<=u);break}}}finally{Sd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?wt(t):""}function Zh(e,a){switch(e.tag){case 26:case 27:case 5:return wt(e.type);case 16:return wt("Lazy");case 13:return e.child!==a&&a!==null?wt("Suspense Fallback"):wt("Suspense");case 19:return wt("SuspenseList");case 0:case 15:return Cd(e.type,!1);case 11:return Cd(e.type.render,!1);case 1:return Cd(e.type,!0);case 31:return wt("Activity");case 30:return wt("ViewTransition");default:return""}}function ac(e){try{var a="",t=null;do a+=Zh(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ni=Object.prototype.hasOwnProperty,ss=be.unstable_scheduleCallback,Id=be.unstable_cancelCallback,jh=be.unstable_shouldYield,Kh=be.unstable_requestPaint,ia=be.unstable_now,Jh=be.unstable_getCurrentPriorityLevel,Vp=be.unstable_ImmediatePriority,Pp=be.unstable_UserBlockingPriority,on=be.unstable_NormalPriority,Wh=be.unstable_LowPriority,Xp=be.unstable_IdlePriority,$h=be.log,ex=be.unstable_setDisableYieldValue,zo=null,sa=null;function kt(e){if(typeof $h=="function"&&ex(e),sa&&typeof sa.setStrictMode=="function")try{sa.setStrictMode(zo,e)}catch{}}var ra=Math.clz32?Math.clz32:lx,ax=Math.log,tx=Math.LN2;function lx(e){return e>>>=0,e===0?32:31-(ax(e)/tx|0)|0}var hf=256,xf=262144,Lf=4194304;function fl(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function On(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var u=0,o=e.suspendedLanes,f=e.pingedLanes;e=e.warmLanes;var n=l&134217727;return n!==0?(l=n&~o,l!==0?u=fl(l):(f&=n,f!==0?u=fl(f):t||(t=n&~e,t!==0&&(u=fl(t))))):(n=l&~o,n!==0?u=fl(n):f!==0?u=fl(f):t||(t=l&~e,t!==0&&(u=fl(t)))),u===0?0:a!==0&&a!==u&&(a&o)===0&&(o=u&-u,t=a&-a,o>=t||o===32&&(t&4194048)!==0)?a:u}function Oo(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Yp(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-ra(t),u=1<<l;a|=e[l],t&=~u}return a}function ux(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qp(){var e=Lf;return Lf<<=1,(Lf&62914560)===0&&(Lf=4194304),e}function bd(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function Ro(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ox(e,a,t,l,u,o){var f=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var n=e.entanglements,d=e.expirationTimes,p=e.hiddenUpdates;for(t=f&~t;0<t;){var v=31-ra(t),L=1<<v;n[v]=0,d[v]=-1;var s=p[v];if(s!==null)for(p[v]=null,v=0;v<s.length;v++){var m=s[v];m!==null&&(m.lane&=-536870913)}t&=~L}l!==0&&Zp(e,l,0),o!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=o&~(f&~a))}function Zp(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-ra(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function jp(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-ra(t),u=1<<l;u&a|e[l]&a&&(e[l]|=a),t&=~u}}function Kp(e,a){var t=a&-a;return t=(t&42)!==0?1:rs(t),(t&(e.suspendedLanes|a))!==0?0:t}function rs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Jp(){var e=P.p;return e!==0?e:(e=window.event,e===void 0?32:Ov(e.type))}function tc(e,a){var t=P.p;try{return P.p=e,a()}finally{P.p=t}}var xt=Math.random().toString(36).slice(2),Re="__reactFiber$"+xt,aa="__reactProps$"+xt,Mu="__reactContainer$"+xt,lc="__reactEvents$"+xt,fx="__reactListeners$"+xt,nx="__reactHandles$"+xt,uc="__reactResources$"+xt,Bo="__reactMarker$"+xt,fn="__reactLoad$"+xt;function Rn(e){delete e[Re],delete e[aa],delete e[fx],delete e[nx]}function il(e){var a;if(a=e[Re])return a;for(var t=e.parentNode;t;){if(a=t[Mu]||t[Re]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Sp(e);e!==null;){if(t=e[Re])return t;e=Sp(e)}return a}e=t,t=e.parentNode}return null}function Du(e){if(e=e[Re]||e[Mu]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Ju(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(C(33))}function ou(e){var a=e[uc];return a||(a=e[uc]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Me(e){e[Bo]=!0}function Wp(e){e[fn]=void 0}var $p=new Set,em={};function wl(e,a){vu(e,a),vu(e+"Capture",a)}function vu(e,a){for(em[e]=a,e=0;e<a.length;e++)$p.add(a[e])}var dx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),oc={},fc={};function ix(e){return ni.call(fc,e)?!0:ni.call(oc,e)?!1:dx.test(e)?fc[e]=!0:(oc[e]=!0,!1)}var F=!1;function nc(){var e=F;return F=!1,e}function Uf(e,a,t){if(ix(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function yf(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function ft(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function oa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function am(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function sx(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,o=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return u.call(this)},set:function(f){t=""+f,o.call(this,f)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(f){t=""+f},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function di(e){if(!e._valueTracker){var a=am(e)?"checked":"value";e._valueTracker=sx(e,a,""+e[a])}}function tm(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=am(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var rx=/[\n"\\]/g;function wa(e){return e.replace(rx,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function ii(e,a,t,l,u,o,f,n){e.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.type=f:e.removeAttribute("type"),a!=null?f==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+oa(a)):e.value!==""+oa(a)&&(e.value=""+oa(a)):f!=="submit"&&f!=="reset"||e.removeAttribute("value"),a!=null?f==="number"&&e.value==a?wd(e,oa(e.value)):wd(e,oa(a)):t!=null?wd(e,oa(t)):l!=null&&e.removeAttribute("value"),u==null&&o!=null&&(e.defaultChecked=!!o),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.name=""+oa(n):e.removeAttribute("name")}function lm(e,a,t,l,u,o,f,n){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||t!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){di(e);return}t=t!=null?""+oa(t):"",a=a!=null?""+oa(a):t,n||a===e.value||(e.value=a),e.defaultValue=a}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=n?e.checked:!!l,e.defaultChecked=!!l,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.name=f),di(e)}function wd(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function fu(e,a,t,l){if(e=e.options,a){a={};for(var u=0;u<t.length;u++)a["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=a.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&l&&(e[t].defaultSelected=!0)}else{for(t=""+oa(t),a=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}a!==null||e[u].disabled||(a=e[u])}a!==null&&(a.selected=!0)}}function um(e,a,t){if(a!=null&&(a=""+oa(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+oa(t):""}function om(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(C(92));if(Ku(l)){if(1<l.length)throw Error(C(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=oa(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),di(e)}function hu(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var cx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dc(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||cx.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function fm(e,a,t){if(a!=null&&typeof a!="object")throw Error(C(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",F=!0);for(var u in a)l=a[u],a.hasOwnProperty(u)&&t[u]!==l&&(dc(e,u,l),F=!0)}else for(var o in a)a.hasOwnProperty(o)&&dc(e,o,a[o])}function ps(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var px=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),mx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qf(e){return mx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Za(){}var si=null;function ms(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Kl=null,nu=null;function ic(e){var a=Du(e);if(a&&(e=a.stateNode)){var t=e[aa]||null;e:switch(e=a.stateNode,a.type){case"input":if(ii(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+wa(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var u=l[aa]||null;if(!u)throw Error(C(90));ii(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&tm(l)}break e;case"textarea":um(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&fu(e,!!t.multiple,a,!1)}}}var Td=!1;function nm(e,a,t){if(Td)return e(a,t);Td=!0;try{var l=e(a);return l}finally{if(Td=!1,(Kl!==null||nu!==null)&&(Qn(),Kl&&(a=Kl,e=nu,nu=Kl=null,ic(a),e)))for(a=0;a<e.length;a++)ic(e[a])}}function go(e,a){var t=e.stateNode;if(t===null)return null;var l=t[aa]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(C(231,a,typeof t));return t}var ct=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ri=!1;if(ct)try{Gl={},Object.defineProperty(Gl,"passive",{get:function(){ri=!0}}),window.addEventListener("test",Gl,Gl),window.removeEventListener("test",Gl,Gl)}catch{ri=!1}var Gl,zt=null,gs=null,Hf=null;function dm(){if(Hf)return Hf;var e,a=gs,t=a.length,l,u="value"in zt?zt.value:zt.textContent,o=u.length;for(e=0;e<t&&a[e]===u[e];e++);var f=t-e;for(l=1;l<=f&&a[t-l]===u[o-l];l++);return Hf=u.slice(e,1<l?1-l:void 0)}function _f(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Sf(){return!0}function sc(){return!1}function Ye(e){function a(t,l,u,o,f){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=o,this.target=f,this.currentTarget=null;for(var n in e)e.hasOwnProperty(n)&&(t=e[n],this[n]=t?t(o):o[n]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Sf:sc,this.isPropagationStopped=sc,this}return te(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Sf)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Sf)},persist:function(){},isPersistent:Sf}),a}var Jt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bn=Ye(Jt),Eo=te({},Jt,{view:0,detail:0}),gx=Ye(Eo),Ad,Md,Pu,En=te({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pu&&(Pu&&e.type==="mousemove"?(Ad=e.screenX-Pu.screenX,Md=e.screenY-Pu.screenY):Md=Ad=0,Pu=e),Ad)},movementY:function(e){return"movementY"in e?e.movementY:Md}}),rc=Ye(En),vx=te({},En,{dataTransfer:0}),hx=Ye(vx),xx=te({},Eo,{relatedTarget:0}),Dd=Ye(xx),Lx=te({},Jt,{animationName:0,elapsedTime:0,pseudoElement:0}),yx=Ye(Lx),Sx=te({},Jt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cx=Ye(Sx),Ix=te({},Jt,{data:0}),cc=Ye(Ix),bx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Tx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ax(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Tx[e])?!!a[e]:!1}function vs(){return Ax}var Mx=te({},Eo,{key:function(e){if(e.key){var a=bx[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=_f(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vs,charCode:function(e){return e.type==="keypress"?_f(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_f(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dx=Ye(Mx),kx=te({},En,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pc=Ye(kx),zx=te({},Jt,{submitter:0}),Ox=Ye(zx),Rx=te({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vs}),Bx=Ye(Rx),Ex=te({},Jt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nx=Ye(Ex),Ux=te({},En,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qx=Ye(Ux),Hx=te({},Jt,{newState:0,oldState:0,source:0}),_x=Ye(Hx),Gx=[9,13,27,32],hs=ct&&"CompositionEvent"in window,eo=null;ct&&"documentMode"in document&&(eo=document.documentMode);var Fx=ct&&"TextEvent"in window&&!eo,im=ct&&(!hs||eo&&8<eo&&11>=eo),mc=" ",gc=!1;function sm(e,a){switch(e){case"keyup":return Gx.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jl=!1;function Vx(e,a){switch(e){case"compositionend":return rm(a);case"keypress":return a.which!==32?null:(gc=!0,mc);case"textInput":return e=a.data,e===mc&&gc?null:e;default:return null}}function Px(e,a){if(Jl)return e==="compositionend"||!hs&&sm(e,a)?(e=dm(),Hf=gs=zt=null,Jl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return im&&a.locale!=="ko"?null:a.data;default:return null}}var Xx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!Xx[e.type]:a==="textarea"}function cm(e,a,t,l){Kl?nu?nu.push(l):nu=[l]:Kl=l,a=Dn(a,"onChange"),0<a.length&&(t=new Bn("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var ao=null,vo=null;function Yx(e){nv(e,0)}function Nn(e){var a=Ju(e);if(tm(a))return e}function hc(e,a){if(e==="change")return a}var pm=!1;ct&&(ct?(If="oninput"in document,If||(kd=document.createElement("div"),kd.setAttribute("oninput","return;"),If=typeof kd.oninput=="function"),Cf=If):Cf=!1,pm=Cf&&(!document.documentMode||9<document.documentMode));var Cf,If,kd;function xc(){ao&&(ao.detachEvent("onpropertychange",mm),vo=ao=null)}function mm(e){if(e.propertyName==="value"&&Nn(vo)){var a=[];cm(a,vo,e,ms(e)),nm(Yx,a)}}function Qx(e,a,t){e==="focusin"?(xc(),ao=a,vo=t,ao.attachEvent("onpropertychange",mm)):e==="focusout"&&xc()}function Zx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nn(vo)}function jx(e,a){if(e==="click")return Nn(a)}function Kx(e,a){if(e==="input"||e==="change")return Nn(a)}function Jx(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var pa=typeof Object.is=="function"?Object.is:Jx;function ho(e,a){if(pa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!ni.call(a,u)||!pa(e[u],a[u]))return!1}return!0}function ci(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yc(e,a){var t=Lc(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Lc(t)}}function gm(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?gm(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function vm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=ci(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=ci(e.document)}return a}function xs(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var Wx=ct&&"documentMode"in document&&11>=document.documentMode,Wl=null,pi=null,to=null,mi=!1;function Sc(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;mi||Wl==null||Wl!==ci(l)||(l=Wl,"selectionStart"in l&&xs(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),to&&ho(to,l)||(to=l,l=Dn(pi,"onSelect"),0<l.length&&(a=new Bn("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=Wl)))}function ul(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var $l={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionrun:ul("Transition","TransitionRun"),transitionstart:ul("Transition","TransitionStart"),transitioncancel:ul("Transition","TransitionCancel"),transitionend:ul("Transition","TransitionEnd")},zd={},hm={};ct&&(hm=document.createElement("div").style,"AnimationEvent"in window||(delete $l.animationend.animation,delete $l.animationiteration.animation,delete $l.animationstart.animation),"TransitionEvent"in window||delete $l.transitionend.transition);function Tl(e){if(zd[e])return zd[e];if(!$l[e])return e;var a=$l[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in hm)return zd[e]=a[t];return e}var xm=Tl("animationend"),Lm=Tl("animationiteration"),ym=Tl("animationstart"),$x=Tl("transitionrun"),eL=Tl("transitionstart"),aL=Tl("transitioncancel"),Sm=Tl("transitionend"),Cm=new Map,gi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gi.push("scrollEnd");function Ua(e,a){Cm.set(e,a),wl(a,[e])}var tL=0;function pt(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Na.identifierPrefix;var t=tL++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Cc(e){if(e==null||typeof e=="string")return e;var a=null,t=mu;if(t!==null)for(var l=0;l<t.length;l++){var u=e[t[l]];if(u!=null){if(u==="none")return"none";a=a==null?u:a+(" "+u)}}return a??e.default}function Lt(e,a){return e=Cc(e),a=Cc(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var nn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ca=[],eu=0,Ls=0;function Un(){for(var e=eu,a=Ls=eu=0;a<e;){var t=Ca[a];Ca[a++]=null;var l=Ca[a];Ca[a++]=null;var u=Ca[a];Ca[a++]=null;var o=Ca[a];if(Ca[a++]=null,l!==null&&u!==null){var f=l.pending;f===null?u.next=u:(u.next=f.next,f.next=u),l.pending=u}o!==0&&Im(t,u,o)}}function qn(e,a,t,l){Ca[eu++]=e,Ca[eu++]=a,Ca[eu++]=t,Ca[eu++]=l,Ls|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ys(e,a,t,l){return qn(e,a,t,l),dn(e)}function Al(e,a){return qn(e,null,null,a),dn(e)}function Im(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var u=!1,o=e.return;o!==null;)o.childLanes|=t,l=o.alternate,l!==null&&(l.childLanes|=t),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(u=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,u&&a!==null&&(u=31-ra(t),e=o.hiddenUpdates,l=e[u],l===null?e[u]=[a]:l.push(a),a.lane=t|536870912),o):null}function dn(e){if(50<po)throw po=0,Kf=null,Error(C(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var au={};function lL(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function We(e,a,t,l){return new lL(e,a,t,l)}function Ss(e){return e=e.prototype,!(!e||!e.isReactComponent)}function st(e,a){var t=e.alternate;return t===null?(t=We(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function bm(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Gf(e,a,t,l,u,o){var f=0;if(l=e,typeof l=="function")Ss(l)&&(f=1);else if(typeof l=="string")f=D0(e,t,Ja.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case ti:return e=We(31,t,a,u),e.elementType=ti,e.lanes=o,e;case Zl:return cl(t.children,u,o,a);case Gp:f=8,u|=24;break;case $d:return e=We(12,t,a,u|2),e.elementType=$d,e.lanes=o,e;case ei:return e=We(13,t,a,u),e.elementType=ei,e.lanes=o,e;case ai:return e=We(19,t,a,u),e.elementType=ai,e.lanes=o,e;case Ph:case li:return e=u|32,e=We(30,t,a,e),e.elementType=li,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Qa:f=10;break e;case Fp:f=9;break e;case ds:f=11;break e;case is:f=14;break e;case At:f=16,l=null;break e}f=29,t=Error(C(130,e===null?"null":typeof e,"")),l=null}return a=We(f,t,a,u),a.elementType=e,a.type=l,a.lanes=o,a}function cl(e,a,t,l){return e=We(7,e,l,a),e.lanes=t,e}function Od(e,a,t){return e=We(6,e,null,a),e.lanes=t,e}function wm(e){var a=We(18,null,null,0);return a.stateNode=e,a}function Rd(e,a,t){return a=We(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Ic=new WeakMap;function Ta(e,a){if(typeof e=="object"&&e!==null){var t=Ic.get(e);return t!==void 0?t:(a={value:e,source:a,stack:ac(a)},Ic.set(e,a),a)}return{value:e,source:a,stack:ac(a)}}var tu=[],lu=0,sn=null,xo=0,Ia=[],ba=0,Yt=null,ja=1,Ka="";function dt(e,a){tu[lu++]=xo,tu[lu++]=sn,sn=e,xo=a}function Tm(e,a,t){Ia[ba++]=ja,Ia[ba++]=Ka,Ia[ba++]=Yt,Yt=e;var l=ja;e=Ka;var u=32-ra(l)-1;l&=~(1<<u),t+=1;var o=32-ra(a)+u;if(30<o){var f=u-u%5;o=(l&(1<<f)-1).toString(32),l>>=f,u-=f,ja=1<<32-ra(a)+u|t<<u|l,Ka=o+e}else ja=1<<o|t<<u|l,Ka=e}function Hn(e){e.return!==null&&(dt(e,1),Tm(e,1,0))}function Cs(e){for(;e===sn;)sn=tu[--lu],tu[lu]=null,xo=tu[--lu],tu[lu]=null;for(;e===Yt;)Yt=Ia[--ba],Ia[ba]=null,Ka=Ia[--ba],Ia[ba]=null,ja=Ia[--ba],Ia[ba]=null}function Am(e,a){Ia[ba++]=ja,Ia[ba++]=Ka,Ia[ba++]=Yt,ja=a.id,Ka=a.overflow,Yt=e}var De=null,fe=null,N=!1,Ut=null,Aa=!1,vi=Error(C(519));function Qt(e){var a=Error(C(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(Ta(a,e)),vi}function bc(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[Re]=e,a[aa]=l,t){case"dialog":U("cancel",a),U("close",a);break;case"iframe":case"object":case"embed":U("load",a);break;case"video":case"audio":for(t=0;t<Io.length;t++)U(Io[t],a);break;case"source":U("error",a);break;case"img":case"image":case"link":U("error",a),U("load",a);break;case"details":U("toggle",a);break;case"input":U("invalid",a),lm(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":U("invalid",a);break;case"textarea":U("invalid",a),om(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||iv(a.textContent,t)?(l.popover!=null&&(U("beforetoggle",a),U("toggle",a)),l.onScroll!=null&&U("scroll",a),l.onScrollEnd!=null&&U("scrollend",a),l.onClick!=null&&(a.onclick=Za),a=!0):a=!1,a||Qt(e,!0)}function rn(e){for(De=e.return;De;)switch(De.tag){case 5:case 31:case 13:Aa=!1;return;case 27:case 3:Aa=!0;return;default:De=De.return}}function Fl(e){if(e!==De)return!1;if(!N)return rn(e),N=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||es(e.type,e.memoizedProps)),t=!t),t&&fe&&Qt(e),rn(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));fe=yp(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));fe=yp(e)}else a===27?(a=fe,Wt(e.type)?(e=us,us=null,fe=e):fe=a):fe=De?Ma(e.stateNode.nextSibling):null;return!0}function vl(){fe=De=null,N=!1}function Bd(){var e=Ut;return e!==null&&(Ke===null?Ke=e:Ke.push.apply(Ke,e),Ut=null),e}function Lo(e){Ut===null?Ut=[e]:Ut.push(e)}var hi=et(null),Ml=null,it=null;function Ot(e,a,t){ne(hi,a._currentValue),a._currentValue=t}function rt(e){e._currentValue=hi.current,Ee(hi)}function Ff(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function xi(e,a,t,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var o=u.dependencies;if(o!==null){var f=u.child;o=o.firstContext;e:for(;o!==null;){var n=o;o=u;for(var d=0;d<a.length;d++)if(n.context===a[d]){o.lanes|=t,n=o.alternate,n!==null&&(n.lanes|=t),Ff(o.return,t,e),l||(f=null);break e}o=n.next}}else if(u.tag===18){if(f=u.return,f===null)throw Error(C(341));f.lanes|=t,o=f.alternate,o!==null&&(o.lanes|=t),Ff(f,t,e),f=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=t,f=u.alternate,f!==null&&(f.lanes|=t),Ff(u.return,t,e),f=u.child,f=f!==null?f.sibling:null):f=u.child;if(f!==null)f.return=u;else for(f=u;f!==null;){if(f===e){f=null;break}if(u=f.sibling,u!==null){u.return=f.return,f=u;break}f=f.return}u=f}}function hl(e,a,t,l){e=null;for(var u=a,o=!1;u!==null;){if(!o){if((u.flags&524288)!==0)o=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var f=u.alternate;if(f===null)throw Error(C(387));if(f=f.memoizedProps,f!==null){var n=u.type;pa(u.pendingProps.value,f.value)||(e!==null?e.push(n):e=[n])}}else if(u===tn.current){if(f=u.alternate,f===null)throw Error(C(387));f.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(wu):e=[wu])}u=u.return}return e!==null&&xi(a,e,t,l),a.flags|=262144,e!==null}function cn(e){for(e=e.firstContext;e!==null;){if(!pa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function xl(e){Ml=e,it=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Be(e){return Mm(Ml,e)}function bf(e,a){return Ml===null&&xl(e),Mm(e,a)}function Mm(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},it===null){if(e===null)throw Error(C(308));it=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else it=it.next=a;return t}var uL=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},oL=be.unstable_scheduleCallback,fL=be.unstable_NormalPriority,ye={$$typeof:Qa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Is(){return{controller:new uL,data:new Map,refCount:0}}function No(e){e.refCount--,e.refCount===0&&oL(fL,function(){e.controller.abort()})}function wc(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var Wu=null;function nL(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var lo=null,Li=0,Ll=0,du=null;function dL(e,a){if(lo===null){var t=lo=[];Li=0,Ll=Js(),du={status:"pending",value:void 0,then:function(l){t.push(l)}}}return Li++,a.then(Tc,Tc),a}function Tc(){if(--Li===0&&(Wu=null,lo!==null)){du!==null&&(du.status="fulfilled");var e=lo;lo=null,Ll=0,du=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function iL(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var u=0;u<t.length;u++)(0,t[u])(a)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var Ac=z.S;z.S=function(e,a){if(Yg=ia(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&dL(e,a),Wu!==null)for(var t=Cu;t!==null;)wc(t,Wu),t=t.next;if(t=e.types,t!==null){for(var l=Cu;l!==null;)wc(l,t),l=l.next;if(Ll!==0){l=Wu,l===null&&(l=Wu=[]);for(var u=0;u<t.length;u++){var o=t[u];l.indexOf(o)===-1&&l.push(o)}}}Ac!==null&&Ac(e,a)};var pl=et(null);function bs(){var e=pl.current;return e!==null?e:ae.pooledCache}function Vf(e,a){a===null?ne(pl,pl.current):ne(pl,a.pool)}function Dm(){var e=bs();return e===null?null:{parent:ye._currentValue,pool:e}}var ku=Error(C(460)),ws=Error(C(474)),_n=Error(C(542)),pn={then:function(){}};function Mc(e){return e=e.status,e==="fulfilled"||e==="rejected"}function km(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(Za,Za),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,kc(e),e===void 0&&!("reason"in a)?Error(C(600)):e;default:if(typeof a.status=="string")a.then(Za,Za);else{if(e=ae,e!==null&&100<e.shellSuspendCounter)throw Error(C(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var u=a;u.status="fulfilled",u.value=l}},function(l){if(a.status==="pending"){var u=a;u.status="rejected",u.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,kc(e),e}throw ml=a,ku}}function nl(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ml=t,ku):t}}var ml=null;function Dc(){if(ml===null)throw Error(C(459));var e=ml;return ml=null,e}function kc(e){if(e===ku||e===_n)throw Error(C(483))}var iu=null,yo=0;function wf(e){var a=yo;return yo+=1,iu===null&&(iu=[]),km(iu,e,a)}function bt(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Tf(e,a){throw a.$$typeof===Vh?Error(C(525)):(e=Object.prototype.toString.call(a),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function zm(e){function a(i,r){if(e){var g=i.deletions;g===null?(i.deletions=[r],i.flags|=16):g.push(r)}}function t(i,r){if(!e)return null;for(;r!==null;)a(i,r),r=r.sibling;return null}function l(i){for(var r=new Map;i!==null;)i.key===null?r.set(i.index,i):r.set(i.key,i),i=i.sibling;return r}function u(i,r){return i=st(i,r),i.index=0,i.sibling=null,i}function o(i,r,g){return i.index=g,e?(g=i.alternate,g!==null?(g=g.index,g<r?(i.flags|=2,r):g):(i.flags|=134217730,r)):(i.flags|=1048576,r)}function f(i){return e&&i.alternate===null&&(i.flags|=134217730),i}function n(i,r,g,y){return r===null||r.tag!==6?(r=Od(g,i.mode,y),r.return=i,r):(r=u(r,g),r.return=i,r)}function d(i,r,g,y){var x=g.type;return x===Zl?(i=v(i,r,g.props.children,y,g.key),bt(i,g),i):r!==null&&(r.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===At&&nl(x)===r.type)?(r=u(r,g.props),bt(r,g),r.return=i,r):(r=Gf(g.type,g.key,g.props,null,i.mode,y),bt(r,g),r.return=i,r)}function p(i,r,g,y){return r===null||r.tag!==4||r.stateNode.containerInfo!==g.containerInfo||r.stateNode.implementation!==g.implementation?(r=Rd(g,i.mode,y),r.return=i,r):(r=u(r,g.children||[]),r.return=i,r)}function v(i,r,g,y,x){return r===null||r.tag!==7?(r=cl(g,i.mode,y,x),r.return=i,r):(r=u(r,g),r.return=i,r)}function L(i,r,g){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=Od(""+r,i.mode,g),r.return=i,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case vf:return g=Gf(r.type,r.key,r.props,null,i.mode,g),bt(g,r),g.return=i,g;case ju:return r=Rd(r,i.mode,g),r.return=i,r;case At:return r=nl(r),L(i,r,g)}if(Ku(r)||Vu(r))return r=cl(r,i.mode,g,null),r.return=i,r;if(typeof r.then=="function")return L(i,wf(r),g);if(r.$$typeof===Qa)return L(i,bf(i,r),g);Tf(i,r)}return null}function s(i,r,g,y){var x=r!==null?r.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return x!==null?null:n(i,r,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case vf:return g.key===x?d(i,r,g,y):null;case ju:return g.key===x?p(i,r,g,y):null;case At:return g=nl(g),s(i,r,g,y)}if(Ku(g)||Vu(g))return x!==null?null:v(i,r,g,y,null);if(typeof g.then=="function")return s(i,r,wf(g),y);if(g.$$typeof===Qa)return s(i,r,bf(i,g),y);Tf(i,g)}return null}function m(i,r,g,y,x){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return i=i.get(g)||null,n(r,i,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vf:return i=i.get(y.key===null?g:y.key)||null,d(r,i,y,x);case ju:return i=i.get(y.key===null?g:y.key)||null,p(r,i,y,x);case At:return y=nl(y),m(i,r,g,y,x)}if(Ku(y)||Vu(y))return i=i.get(g)||null,v(r,i,y,x,null);if(typeof y.then=="function")return m(i,r,g,wf(y),x);if(y.$$typeof===Qa)return m(i,r,g,bf(r,y),x);Tf(r,y)}return null}function S(i,r,g,y){for(var x=null,T=null,w=r,A=r=0,D=null;w!==null&&A<g.length;A++){w.index>A?(D=w,w=null):D=w.sibling;var k=s(i,w,g[A],y);if(k===null){w===null&&(w=D);break}e&&w&&k.alternate===null&&a(i,w),r=o(k,r,A),T===null?x=k:T.sibling=k,T=k,w=D}if(A===g.length)return t(i,w),N&&dt(i,A),x;if(w===null){for(;A<g.length;A++)w=L(i,g[A],y),w!==null&&(r=o(w,r,A),T===null?x=w:T.sibling=w,T=w);return N&&dt(i,A),x}for(w=l(w);A<g.length;A++)D=m(w,i,A,g[A],y),D!==null&&(e&&(k=D.alternate,k!==null&&w.delete(k.key===null?A:k.key)),r=o(D,r,A),T===null?x=D:T.sibling=D,T=D);return e&&w.forEach(function(E){return a(i,E)}),N&&dt(i,A),x}function h(i,r,g,y){if(g==null)throw Error(C(151));for(var x=null,T=null,w=r,A=r=0,D=null,k=g.next();w!==null&&!k.done;A++,k=g.next()){w.index>A?(D=w,w=null):D=w.sibling;var E=s(i,w,k.value,y);if(E===null){w===null&&(w=D);break}e&&w&&E.alternate===null&&a(i,w),r=o(E,r,A),T===null?x=E:T.sibling=E,T=E,w=D}if(k.done)return t(i,w),N&&dt(i,A),x;if(w===null){for(;!k.done;A++,k=g.next())k=L(i,k.value,y),k!==null&&(r=o(k,r,A),T===null?x=k:T.sibling=k,T=k);return N&&dt(i,A),x}for(w=l(w);!k.done;A++,k=g.next())k=m(w,i,A,k.value,y),k!==null&&(e&&(D=k.alternate,D!==null&&w.delete(D.key===null?A:D.key)),r=o(k,r,A),T===null?x=k:T.sibling=k,T=k);return e&&w.forEach(function(se){return a(i,se)}),N&&dt(i,A),x}function b(i,r,g,y){if(typeof g=="object"&&g!==null&&g.type===Zl&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case vf:e:{for(var x=g.key;r!==null;){if(r.key===x){if(x=g.type,x===Zl){if(r.tag===7){t(i,r.sibling),y=u(r,g.props.children),bt(y,g),y.return=i,i=y;break e}}else if(r.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===At&&nl(x)===r.type){t(i,r.sibling),y=u(r,g.props),bt(y,g),y.return=i,i=y;break e}t(i,r);break}else a(i,r);r=r.sibling}g.type===Zl?(y=cl(g.props.children,i.mode,y,g.key),bt(y,g),y.return=i,i=y):(y=Gf(g.type,g.key,g.props,null,i.mode,y),bt(y,g),y.return=i,i=y)}return f(i);case ju:e:{for(x=g.key;r!==null;){if(r.key===x)if(r.tag===4&&r.stateNode.containerInfo===g.containerInfo&&r.stateNode.implementation===g.implementation){t(i,r.sibling),y=u(r,g.children||[]),y.return=i,i=y;break e}else{t(i,r);break}else a(i,r);r=r.sibling}y=Rd(g,i.mode,y),y.return=i,i=y}return f(i);case At:return g=nl(g),b(i,r,g,y)}if(Ku(g))return S(i,r,g,y);if(Vu(g)){if(x=Vu(g),typeof x!="function")throw Error(C(150));return g=x.call(g),h(i,r,g,y)}if(typeof g.then=="function")return b(i,r,wf(g),y);if(g.$$typeof===Qa)return b(i,r,bf(i,g),y);Tf(i,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,r!==null&&r.tag===6?(t(i,r.sibling),y=u(r,g),y.return=i,i=y):(t(i,r),y=Od(g,i.mode,y),y.return=i,i=y),f(i)):t(i,r)}return function(i,r,g,y){try{yo=0;var x=b(i,r,g,y);return iu=null,x}catch(w){if(w===ku||w===_n)throw w;var T=We(29,w,null,i.mode);return T.lanes=y,T.return=i,T}finally{}}}var yl=zm(!0),Om=zm(!1),Mt=!1;function Ts(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yi(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ht(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(V&2)!==0){var u=l.pending;return u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a,a=dn(e),Im(e,null,t),a}return qn(e,l,a,t),dn(e)}function uo(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,jp(e,t)}}function Ed(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var f={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};o===null?u=o=f:o=o.next=f,t=t.next}while(t!==null);o===null?u=o=a:o=o.next=a}else u=o=a;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:o,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Si=!1;function oo(){if(Si){var e=du;if(e!==null)throw e}}function fo(e,a,t,l){Si=!1;var u=e.updateQueue;Mt=!1;var o=u.firstBaseUpdate,f=u.lastBaseUpdate,n=u.shared.pending;if(n!==null){u.shared.pending=null;var d=n,p=d.next;d.next=null,f===null?o=p:f.next=p,f=d;var v=e.alternate;v!==null&&(v=v.updateQueue,n=v.lastBaseUpdate,n!==f&&(n===null?v.firstBaseUpdate=p:n.next=p,v.lastBaseUpdate=d))}if(o!==null){var L=u.baseState;f=0,v=p=d=null,n=o;do{var s=n.lane&-536870913,m=s!==n.lane;if(m?(H&s)===s:(l&s)===s){s!==0&&s===Ll&&(Si=!0),v!==null&&(v=v.next={lane:0,tag:n.tag,payload:n.payload,callback:null,next:null});e:{var S=e,h=n;s=a;var b=t;switch(h.tag){case 1:if(S=h.payload,typeof S=="function"){L=S.call(b,L,s);break e}L=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=h.payload,s=typeof S=="function"?S.call(b,L,s):S,s==null)break e;L=te({},L,s);break e;case 2:Mt=!0}}s=n.callback,s!==null&&(e.flags|=64,m&&(e.flags|=8192),m=u.callbacks,m===null?u.callbacks=[s]:m.push(s))}else m={lane:s,tag:n.tag,payload:n.payload,callback:n.callback,next:null},v===null?(p=v=m,d=L):v=v.next=m,f|=s;if(n=n.next,n===null){if(n=u.shared.pending,n===null)break;m=n,n=m.next,m.next=null,u.lastBaseUpdate=m,u.shared.pending=null}}while(!0);v===null&&(d=L),u.baseState=d,u.firstBaseUpdate=p,u.lastBaseUpdate=v,o===null&&(u.shared.lanes=0),Kt|=f,e.lanes=f,e.memoizedState=L}}function Rm(e,a){if(typeof e!="function")throw Error(C(191,e));e.call(a)}function Bm(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Rm(t[e],a)}var Zt=et(null),mn=et(0);function zc(e,a){e=ht,ne(mn,e),ne(Zt,a),ht=e|a.baseLanes}function Ci(){ne(mn,ht),ne(Zt,Zt.current)}function As(){ht=mn.current,Ee(Zt),Ee(mn)}var qe=et(null),Ge=null;function _t(e){var a=e.alternate;ne(Ne,Ne.current&1),ne(qe,e),Ge===null&&(a===null||Zt.current!==null||a.memoizedState!==null)&&(Ge=e)}function Ii(e){ne(Ne,Ne.current),ne(qe,e),Ge===null&&(Ge=e)}function Em(e){e.tag===22?(ne(Ne,Ne.current),ne(qe,e),Ge===null&&(Ge=e)):Gt()}function Gt(){ne(Ne,Ne.current),ne(qe,qe.current)}function fa(e){Ee(qe),Ge===e&&(Ge=null),Ee(Ne)}var Ne=et(0);function So(e,a){ne(qe,qe.current),ne(Ne,a)}function Ms(e){Ee(Ne),Ee(qe),Ge===e&&(Ge=null)}function gn(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||ls(t)||ar(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var mt=0,B=null,W=null,Le=null,vn=!1,su=!1,Sl=!1,hn=0,Co=0,ru=null,sL=0;function pe(){throw Error(C(321))}function Ds(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!pa(e[t],a[t]))return!1;return!0}function ks(e,a,t,l,u,o){return mt=o,B=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,z.H=e===null||e.memoizedState===null?cg:pg,Sl=!1,o=t(l,u),Sl=!1,su&&(o=Um(a,t,l,u)),Nm(e),o}function Nm(e){z.H=xn;var a=W!==null&&W.next!==null;if(mt=0,Le=W=B=null,vn=!1,Co=0,ru=null,a)throw Error(C(300));e===null||Se||(e=e.dependencies,e!==null&&cn(e)&&(Se=!0))}function Um(e,a,t,l){B=e;var u=0;do{if(su&&(ru=null),Co=0,su=!1,25<=u)throw Error(C(301));if(u+=1,Le=W=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}z.H=xL,o=a(t,l)}while(su);return o}function rL(){var e=z.H,a=e.useState()[0];return a=typeof a.then=="function"?Uo(a):a,e=e.useState()[0],(W!==null?W.memoizedState:null)!==e&&(B.flags|=1024),a}function zs(){var e=hn!==0;return hn=0,e}function Os(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Rs(e){if(vn){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}vn=!1}mt=0,Le=W=B=null,su=!1,Co=hn=0,ru=null}function Xe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Le===null?B.memoizedState=Le=e:Le=Le.next=e,Le}function he(){if(W===null){var e=B.alternate;e=e!==null?e.memoizedState:null}else e=W.next;var a=Le===null?B.memoizedState:Le.next;if(a!==null)Le=a,W=e;else{if(e===null)throw B.alternate===null?Error(C(467)):Error(C(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},Le===null?B.memoizedState=Le=e:Le=Le.next=e}return Le}function Gn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Uo(e){var a=Co;return Co+=1,ru===null&&(ru=[]),e=km(ru,e,a),a=B,(Le===null?a.memoizedState:Le.next)===null&&(a=a.alternate,z.H=a===null||a.memoizedState===null?cg:pg),e}function Fn(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Uo(e);if(e.$$typeof===Yh)return;if(e.$$typeof===Qa)return Be(e)}throw Error(C(438,String(e)))}function Bs(e){var a=null,t=B.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=B.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(u){return u.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=Gn(),B.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=Xh;return a.index++,t}function gt(e,a){return typeof a=="function"?a(e):a}function Pf(e){var a=he();return Es(a,W,e)}function Es(e,a,t){var l=e.queue;if(l===null)throw Error(C(311));l.lastRenderedReducer=t;var u=e.baseQueue,o=l.pending;if(o!==null){if(u!==null){var f=u.next;u.next=o.next,o.next=f}a.baseQueue=u=o,l.pending=null}if(o=e.baseState,u===null)e.memoizedState=o;else{a=u.next;var n=f=null,d=null,p=a,v=!1;do{var L=p.lane&-536870913;if(L!==p.lane?(H&L)===L:(mt&L)===L){var s=p.revertLane;if(s===0)d!==null&&(d=d.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),L===Ll&&(v=!0);else if((mt&s)===s){p=p.next,s===Ll&&(v=!0);continue}else L={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},d===null?(n=d=L,f=o):d=d.next=L,B.lanes|=s,Kt|=s;L=p.action,Sl&&t(o,L),o=p.hasEagerState?p.eagerState:t(o,L)}else s={lane:L,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},d===null?(n=d=s,f=o):d=d.next=s,B.lanes|=L,Kt|=L;p=p.next}while(p!==null&&p!==a);if(d===null?f=o:d.next=n,!pa(o,e.memoizedState)&&(Se=!0,v&&(t=du,t!==null)))throw t;e.memoizedState=o,e.baseState=f,e.baseQueue=d,l.lastRenderedState=o}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Nd(e){var a=he(),t=a.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var l=t.dispatch,u=t.pending,o=a.memoizedState;if(u!==null){t.pending=null;var f=u=u.next;do o=e(o,f.action),f=f.next;while(f!==u);pa(o,a.memoizedState)||(Se=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,l]}function qm(e,a,t){var l=B,u=he(),o=N;if(o){if(t===void 0)throw Error(C(407));t=t()}else t=a();var f=!pa((W||u).memoizedState,t);if(f&&(u.memoizedState=t,Se=!0),u=u.queue,Ns(Gm.bind(null,l,u,e),[e]),e=u.getSnapshot!==a||f||Le!==null&&(Le.memoizedState.tag&1)!==0,xu(e?9:8,{destroy:void 0},_m.bind(null,l,u,t,a),null),e){if(l.flags|=2048,ae===null)throw Error(C(349));o||(mt&127)!==0||Hm(l,a,t)}return t}function Hm(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=B.updateQueue,a===null?(a=Gn(),B.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function _m(e,a,t,l){a.value=t,a.getSnapshot=l,Fm(a)&&Vm(e)}function Gm(e,a,t){return t(function(){Fm(a)&&Vm(e)})}function Fm(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!pa(e,t)}catch{return!0}}function Vm(e){var a=Al(e,2);a!==null&&$e(a,e,2)}function bi(e){var a=Xe();if(typeof e=="function"){var t=e;if(e=t(),Sl){kt(!0);try{t()}finally{kt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gt,lastRenderedState:e},a}function Pm(e,a,t,l){return e.baseState=t,Es(e,W,typeof l=="function"?l:gt)}function cL(e,a,t,l,u){if(Pn(e))throw Error(C(485));if(e=a.action,e!==null){var o={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){o.listeners.push(f)}};z.T!==null?t(!0):o.isTransition=!1,l(o),t=a.pending,t===null?(o.next=a.pending=o,Xm(a,o)):(o.next=t.next,a.pending=t.next=o)}}function Xm(e,a){var t=a.action,l=a.payload,u=e.state;if(a.isTransition){var o=z.T,f={};f.types=o!==null?o.types:null,z.T=f;try{var n=t(u,l),d=z.S;d!==null&&d(f,n),Oc(e,a,n)}catch(p){wi(e,a,p)}finally{o!==null&&f.types!==null&&(o.types=f.types),z.T=o}}else try{o=t(u,l),Oc(e,a,o)}catch(p){wi(e,a,p)}}function Oc(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Rc(e,a,l)},function(l){return wi(e,a,l)}):Rc(e,a,t)}function Rc(e,a,t){a.status="fulfilled",a.value=t,Ym(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,Xm(e,t)))}function wi(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,Ym(a),a=a.next;while(a!==l)}e.action=null}function Ym(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Qm(e,a){return a}function Bc(e,a){if(N){var t=ae.formState;if(t!==null){e:{var l=B;if(N){if(fe){a:{for(var u=fe,o=Aa;u.nodeType!==8;){if(!o){u=null;break a}if(u=Ma(u.nextSibling),u===null){u=null;break a}}o=u.data,u=o==="F!"||o==="F"?u:null}if(u){fe=Ma(u.nextSibling),l=u.data==="F!";break e}}Qt(l)}l=!1}l&&(a=t[0])}}return t=Xe(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qm,lastRenderedState:a},t.queue=l,t=ig.bind(null,B,l),l.dispatch=t,l=bi(!1),o=_s.bind(null,B,!1,l.queue),l=Xe(),u={state:a,dispatch:null,action:e,pending:null},l.queue=u,t=cL.bind(null,B,u,o,t),u.dispatch=t,l.memoizedState=e,[a,t,!1]}function Ec(e){var a=he();return Zm(a,W,e)}function Zm(e,a,t){if(a=Es(e,a,Qm)[0],e=Pf(gt)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=Uo(a)}catch(f){throw f===ku?_n:f}else l=a;a=he();var u=a.queue,o=u.dispatch;return t!==a.memoizedState&&(B.flags|=2048,xu(9,{destroy:void 0},pL.bind(null,u,t),null)),[l,o,e]}function pL(e,a){e.action=a}function Nc(e){var a=he(),t=W;if(t!==null)return Zm(a,t,e);he(),a=a.memoizedState,t=he();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function xu(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=B.updateQueue,a===null&&(a=Gn(),B.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function jm(){return he().memoizedState}function Xf(e,a,t,l){var u=Xe();B.flags|=e,u.memoizedState=xu(1|a,{destroy:void 0},t,l===void 0?null:l)}function Vn(e,a,t,l){var u=he();l=l===void 0?null:l;var o=u.memoizedState.inst;W!==null&&l!==null&&Ds(l,W.memoizedState.deps)?u.memoizedState=xu(a,o,t,l):(B.flags|=e,u.memoizedState=xu(1|a,o,t,l))}function Uc(e,a){Xf(8390656,8,e,a)}function Ns(e,a){Vn(2048,8,e,a)}function mL(e){B.flags|=4;var a=B.updateQueue;if(a===null)a=Gn(),B.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function Km(e){var a=he().memoizedState;return mL({ref:a,nextImpl:e}),function(){if((V&2)!==0)throw Error(C(440));return a.impl.apply(void 0,arguments)}}function Jm(e,a){return Vn(4,2,e,a)}function Wm(e,a){return Vn(4,4,e,a)}function $m(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function eg(e,a,t){t=t!=null?t.concat([e]):null,Vn(4,4,$m.bind(null,a,e),t)}function Us(){}function ag(e,a){var t=he();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&Ds(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function tg(e,a){var t=he();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&Ds(a,l[1]))return l[0];if(l=e(),Sl){kt(!0);try{e()}finally{kt(!1)}}return t.memoizedState=[l,a],l}function qs(e,a,t){return t===void 0||(mt&1073741824)!==0&&(H&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=Zg(),B.lanes|=e,Kt|=e,t)}function lg(e,a,t,l){return pa(t,a)?t:Zt.current!==null?(e=qs(e,t,l),pa(e,a)||(Se=!0),e):(mt&106)===0||(mt&1073741824)!==0&&(H&261930)===0?(Se=!0,e.memoizedState=t):(e=Zg(),B.lanes|=e,Kt|=e,a)}function ug(e,a,t,l,u){var o=P.p;P.p=o!==0&&8>o?o:8;var f=z.T,n={};n.types=f!==null?f.types:null,z.T=n,_s(e,!1,a,t);try{var d=u(),p=z.S;if(p!==null&&p(n,d),d!==null&&typeof d=="object"&&typeof d.then=="function"){var v=iL(d,l);no(e,a,v,ca(e))}else no(e,a,l,ca(e))}catch(L){no(e,a,{then:function(){},status:"rejected",reason:L},ca())}finally{P.p=o,f!==null&&n.types!==null&&(f.types=n.types),z.T=f}}function gL(){}function Ti(e,a,t,l){if(e.tag!==5)throw Error(C(476));var u=og(e).queue;ug(e,u,a,rl,t===null?gL:function(){return fg(e),t(l)})}function og(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:rl,baseState:rl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gt,lastRenderedState:rl},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:gt,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function fg(e){var a=og(e);a.next===null&&(a=e.alternate.memoizedState),no(e,a.next.queue,{},ca())}function Hs(){return Be(wu)}function ng(){return he().memoizedState}function dg(){return he().memoizedState}function vL(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=ca();e=qt(t);var l=Ht(a,e,t);l!==null&&($e(l,a,t),uo(l,a,t)),a={cache:Is()},e.payload=a;return}a=a.return}}function hL(e,a,t){var l=ca();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Pn(e)?sg(a,t):(t=ys(e,a,t,l),t!==null&&($e(t,e,l),rg(t,a,l)))}function ig(e,a,t){var l=ca();no(e,a,t,l)}function no(e,a,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Pn(e))sg(a,u);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var f=a.lastRenderedState,n=o(f,t);if(u.hasEagerState=!0,u.eagerState=n,pa(n,f))return qn(e,a,u,0),ae===null&&Un(),!1}catch{}finally{}if(t=ys(e,a,u,l),t!==null)return $e(t,e,l),rg(t,a,l),!0}return!1}function _s(e,a,t,l){if(l={lane:2,revertLane:Js(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Pn(e)){if(a)throw Error(C(479))}else a=ys(e,t,l,2),a!==null&&$e(a,e,2)}function Pn(e){var a=e.alternate;return e===B||a!==null&&a===B}function sg(e,a){su=vn=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function rg(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,jp(e,t)}}var xn={readContext:Be,use:Fn,useCallback:pe,useContext:pe,useEffect:pe,useImperativeHandle:pe,useLayoutEffect:pe,useInsertionEffect:pe,useMemo:pe,useReducer:pe,useRef:pe,useState:pe,useDebugValue:pe,useDeferredValue:pe,useTransition:pe,useSyncExternalStore:pe,useId:pe,useHostTransitionStatus:pe,useFormState:pe,useActionState:pe,useOptimistic:pe,useMemoCache:pe,useCacheRefresh:pe,useEffectEvent:pe},cg={readContext:Be,use:Fn,useCallback:function(e,a){return Xe().memoizedState=[e,a===void 0?null:a],e},useContext:Be,useEffect:Uc,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,Xf(4194308,4,$m.bind(null,a,e),t)},useLayoutEffect:function(e,a){return Xf(4194308,4,e,a)},useInsertionEffect:function(e,a){Xf(4,2,e,a)},useMemo:function(e,a){var t=Xe();a=a===void 0?null:a;var l=e();if(Sl){kt(!0);try{e()}finally{kt(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=Xe();if(t!==void 0){var u=t(a);if(Sl){kt(!0);try{t(a)}finally{kt(!1)}}}else u=a;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=hL.bind(null,B,e),[l.memoizedState,e]},useRef:function(e){var a=Xe();return e={current:e},a.memoizedState=e},useState:function(e){e=bi(e);var a=e.queue,t=ig.bind(null,B,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:Us,useDeferredValue:function(e,a){var t=Xe();return qs(t,e,a)},useTransition:function(){var e=bi(!1);return e=ug.bind(null,B,e.queue,!0,!1),Xe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=B,u=Xe();if(N){if(t===void 0)throw Error(C(407));t=t()}else{if(t=a(),ae===null)throw Error(C(349));(H&127)!==0||Hm(l,a,t)}u.memoizedState=t;var o={value:t,getSnapshot:a};return u.queue=o,Uc(Gm.bind(null,l,o,e),[e]),l.flags|=2048,xu(9,{destroy:void 0},_m.bind(null,l,o,t,a),null),t},useId:function(){var e=Xe(),a=ae.identifierPrefix;if(N){var t=Ka,l=ja;t=(l&~(1<<32-ra(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=hn++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=sL++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Hs,useFormState:Bc,useActionState:Bc,useOptimistic:function(e){var a=Xe();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=_s.bind(null,B,!0,t),t.dispatch=a,[e,a]},useMemoCache:Bs,useCacheRefresh:function(){return Xe().memoizedState=vL.bind(null,B)},useEffectEvent:function(e){var a=Xe(),t={impl:e};return a.memoizedState=t,function(){if((V&2)!==0)throw Error(C(440));return t.impl.apply(void 0,arguments)}}},pg={readContext:Be,use:Fn,useCallback:ag,useContext:Be,useEffect:Ns,useImperativeHandle:eg,useInsertionEffect:Jm,useLayoutEffect:Wm,useMemo:tg,useReducer:Pf,useRef:jm,useState:function(){return Pf(gt)},useDebugValue:Us,useDeferredValue:function(e,a){var t=he();return lg(t,W.memoizedState,e,a)},useTransition:function(){var e=Pf(gt)[0],a=he().memoizedState;return[typeof e=="boolean"?e:Uo(e),a]},useSyncExternalStore:qm,useId:ng,useHostTransitionStatus:Hs,useFormState:Ec,useActionState:Ec,useOptimistic:function(e,a){var t=he();return Pm(t,W,e,a)},useMemoCache:Bs,useCacheRefresh:dg,useEffectEvent:Km},xL={readContext:Be,use:Fn,useCallback:ag,useContext:Be,useEffect:Ns,useImperativeHandle:eg,useInsertionEffect:Jm,useLayoutEffect:Wm,useMemo:tg,useReducer:Nd,useRef:jm,useState:function(){return Nd(gt)},useDebugValue:Us,useDeferredValue:function(e,a){var t=he();return W===null?qs(t,e,a):lg(t,W.memoizedState,e,a)},useTransition:function(){var e=Nd(gt)[0],a=he().memoizedState;return[typeof e=="boolean"?e:Uo(e),a]},useSyncExternalStore:qm,useId:ng,useHostTransitionStatus:Hs,useFormState:Nc,useActionState:Nc,useOptimistic:function(e,a){var t=he();return W!==null?Pm(t,W,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Bs,useCacheRefresh:dg,useEffectEvent:Km};function Ud(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:te({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Ai={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=ca(),u=qt(l);u.payload=a,t!=null&&(u.callback=t),a=Ht(e,u,l),a!==null&&($e(a,e,l),uo(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=ca(),u=qt(l);u.tag=1,u.payload=a,t!=null&&(u.callback=t),a=Ht(e,u,l),a!==null&&($e(a,e,l),uo(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=ca(),l=qt(t);l.tag=2,a!=null&&(l.callback=a),a=Ht(e,l,t),a!==null&&($e(a,e,t),uo(a,e,t))}};function qc(e,a,t,l,u,o,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,o,f):a.prototype&&a.prototype.isPureReactComponent?!ho(t,l)||!ho(u,o):!0}function Hc(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&Ai.enqueueReplaceState(a,a.state,null)}function Cl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=te({},t));for(var u in e)t[u]===void 0&&(t[u]=e[u])}return t}function mg(e){nn(e)}function gg(e){console.error(e)}function vg(e){nn(e)}function Ln(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function _c(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Mi(e,a,t){return t=qt(t),t.tag=3,t.payload={element:null},t.callback=function(){Ln(e,a)},t}function hg(e){return e=qt(e),e.tag=3,e}function xg(e,a,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var o=l.value;e.payload=function(){return u(o)},e.callback=function(){_c(a,t,l)}}var f=t.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(e.callback=function(){_c(a,t,l),typeof u!="function"&&(Ft===null?Ft=new Set([this]):Ft.add(this));var n=l.stack;this.componentDidCatch(l.value,{componentStack:n!==null?n:""})})}function LL(e,a,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&hl(a,t,u,!0),t=qe.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Ge===null?An():t.alternate===null&&me===0&&(me=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===pn?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),Pd(e,l,u)),!1;case 22:return t.flags|=65536,l===pn?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),Pd(e,l,u)),!1}throw Error(C(435,t.tag))}return Pd(e,l,u),An(),!1}if(N)return a=qe.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=u,l!==vi&&(e=Error(C(422),{cause:l}),Lo(Ta(e,t)))):(l!==vi&&(a=Error(C(423),{cause:l}),Lo(Ta(a,t))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=Ta(l,t),u=Mi(e.stateNode,l,u),Ed(e,u),me!==4&&(me=2)),!1;var o=Error(C(520),{cause:l});if(o=Ta(o,t),co===null?co=[o]:co.push(o),me!==4&&(me=2),a===null)return!0;l=Ta(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=u&-u,t.lanes|=e,e=Mi(t.stateNode,l,e),Ed(t,e),!1;case 1:if(a=t.type,o=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Ft===null||!Ft.has(o))))return t.flags|=65536,u&=-u,t.lanes|=u,u=hg(u),xg(u,e,t,l),Ed(t,u),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Gs=Error(C(461)),Se=!1;function Ce(e,a,t,l){a.child=e===null?Om(a,null,t,l):yl(a,e.child,t,l)}function Gc(e,a,t,l,u){t=t.render;var o=a.ref;if("ref"in l){var f={};for(var n in l)n!=="ref"&&(f[n]=l[n])}else f=l;return xl(a),l=ks(e,a,t,f,o,u),n=zs(),e!==null&&!Se?(Os(e,a,u),vt(e,a,u)):(N&&n&&Hn(a),a.flags|=1,Ce(e,a,l,u),a.child)}function Fc(e,a,t,l,u){if(e===null){var o=t.type;return typeof o=="function"&&!Ss(o)&&o.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=o,Lg(e,a,o,l,u)):(e=Gf(t.type,null,l,a,a.mode,u),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!Vs(e,u)){var f=o.memoizedProps;if(t=t.compare,t=t!==null?t:ho,t(f,l)&&e.ref===a.ref)return vt(e,a,u)}return a.flags|=1,e=st(o,l),e.ref=a.ref,e.return=a,a.child=e}function Lg(e,a,t,l,u){if(e!==null){var o=e.memoizedProps;if(ho(o,l)&&e.ref===a.ref)if(Se=!1,a.pendingProps=l=o,Vs(e,u))(e.flags&131072)!==0&&(Se=!0);else return a.lanes=e.lanes,vt(e,a,u)}return Di(e,a,t,l,u)}function yg(e,a,t,l){var u=l.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|t:t,e!==null){for(l=a.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~o}else l=0,a.child=null;return Vc(e,a,o,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Vf(a,o!==null?o.cachePool:null),o!==null?zc(a,o):Ci(),Em(a);else return l=a.lanes=536870912,Vc(e,a,o!==null?o.baseLanes|t:t,t,l)}else o!==null?(Vf(a,o.cachePool),zc(a,o),Gt(),a.memoizedState=null):(e!==null&&Vf(a,null),Ci(),Gt());return Ce(e,a,u,t),a.child}function io(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Vc(e,a,t,l,u){var o=bs();return o=o===null?null:{parent:ye._currentValue,pool:o},a.memoizedState={baseLanes:t,cachePool:o},e!==null&&Vf(a,null),Ci(),Em(a),e!==null&&hl(e,a,l,!0),a.childLanes=u,null}function Yf(e,a){return a=Xn({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Pc(e,a,t){return yl(a,e.child,null,t),e=Yf(a,a.pendingProps),e.flags|=2,fa(a),a.memoizedState=null,e}function yL(e,a,t){var l=a.pendingProps,u=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(N){if(l.mode==="hidden")return e=Yf(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},io(null,e);if(Ii(a),(e=fe)?(e=yv(e,Aa),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Yt!==null?{id:ja,overflow:Ka}:null,retryLane:536870912,hydrationErrors:null},t=wm(e),t.return=a,a.child=t,De=a,fe=null)):e=null,e===null)throw Qt(a);return a.lanes=536870912,null}return Yf(a,l)}var o=e.memoizedState;if(o!==null){var f=o.dehydrated;if(Ii(a),u)if(a.flags&256)a.flags&=-257,a=Pc(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(C(558));else if(Se||hl(e,a,t,!1),u=(t&e.childLanes)!==0,Se||u){if(Zt.current===null){if(l=ae,l!==null&&(f=Kp(l,t),f!==0&&f!==o.retryLane))throw o.retryLane=f,Al(e,f),$e(l,e,f),Gs;An()}a=Pc(e,a,t)}else e=o.treeContext,fe=Ma(f.nextSibling),De=a,N=!0,Ut=null,Aa=!1,e!==null&&Am(a,e),a=Yf(a,l),a.flags|=134221824;return a}return e=st(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Pl(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(C(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function Di(e,a,t,l,u){return xl(a),t=ks(e,a,t,l,void 0,u),l=zs(),e!==null&&!Se?(Os(e,a,u),vt(e,a,u)):(N&&l&&Hn(a),a.flags|=1,Ce(e,a,t,u),a.child)}function Xc(e,a,t,l,u,o){return xl(a),a.updateQueue=null,t=Um(a,l,t,u),Nm(e),l=zs(),e!==null&&!Se?(Os(e,a,o),vt(e,a,o)):(N&&l&&Hn(a),a.flags|=1,Ce(e,a,t,o),a.child)}function Yc(e,a,t,l,u){if(xl(a),a.stateNode===null){var o=au,f=t.contextType;typeof f=="object"&&f!==null&&(o=Be(f)),o=new t(l,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Ai,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=l,o.state=a.memoizedState,o.refs={},Ts(a),f=t.contextType,o.context=typeof f=="object"&&f!==null?Be(f):au,o.state=a.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(Ud(a,t,f,l),o.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(f=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),f!==o.state&&Ai.enqueueReplaceState(o,o.state,null),fo(a,l,o,u),oo(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){o=a.stateNode;var n=a.memoizedProps,d=Cl(t,n);o.props=d;var p=o.context,v=t.contextType;f=au,typeof v=="object"&&v!==null&&(f=Be(v));var L=t.getDerivedStateFromProps;v=typeof L=="function"||typeof o.getSnapshotBeforeUpdate=="function",n=a.pendingProps!==n,v||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n||p!==f)&&Hc(a,o,l,f),Mt=!1;var s=a.memoizedState;o.state=s,fo(a,l,o,u),oo(),p=a.memoizedState,n||s!==p||Mt?(typeof L=="function"&&(Ud(a,t,L,l),p=a.memoizedState),(d=Mt||qc(a,t,d,l,s,p,f))?(v||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=p),o.props=l,o.state=p,o.context=f,l=d):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{o=a.stateNode,yi(e,a),f=a.memoizedProps,v=Cl(t,f),o.props=v,L=a.pendingProps,s=o.context,p=t.contextType,d=au,typeof p=="object"&&p!==null&&(d=Be(p)),n=t.getDerivedStateFromProps,(p=typeof n=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(f!==L||s!==d)&&Hc(a,o,l,d),Mt=!1,s=a.memoizedState,o.state=s,fo(a,l,o,u),oo();var m=a.memoizedState;f!==L||s!==m||Mt||e!==null&&e.dependencies!==null&&cn(e.dependencies)?(typeof n=="function"&&(Ud(a,t,n,l),m=a.memoizedState),(v=Mt||qc(a,t,v,l,s,m,d)||e!==null&&e.dependencies!==null&&cn(e.dependencies))?(p||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(l,m,d),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(l,m,d)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||f===e.memoizedProps&&s===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&s===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=m),o.props=l,o.state=m,o.context=d,l=v):(typeof o.componentDidUpdate!="function"||f===e.memoizedProps&&s===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&s===e.memoizedState||(a.flags|=1024),l=!1)}return o=l,Pl(e,a),l=(a.flags&128)!==0,o||l?(o=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&l?(a.child=yl(a,e.child,null,u),a.child=yl(a,null,t,u)):Ce(e,a,t,u),a.memoizedState=o.state,e=a.child):e=vt(e,a,u),e}function Qc(e,a,t,l){return vl(),a.flags|=256,Ce(e,a,t,l),a.child}var ki={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zi(e){return{baseLanes:e,cachePool:Dm()}}function Oi(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=da),e}function Sg(e,a,t){var l=a.pendingProps,u=!1,o=(a.flags&128)!==0,f;if((f=o)||(f=e!==null&&e.memoizedState===null?!1:(Ne.current&2)!==0),f&&(u=!0,a.flags&=-129),f=(a.flags&32)!==0,a.flags&=-33,e===null){if(N){if(u?_t(a):Gt(),(e=fe)?(e=yv(e,Aa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Yt!==null?{id:ja,overflow:Ka}:null,retryLane:536870912,hydrationErrors:null},t=wm(e),t.return=a,a.child=t,De=a,fe=null)):e=null,e===null)throw Qt(a);return ar(e)?a.lanes=32:a.lanes=536870912,null}return o=l.children,l=l.fallback,u?(Gt(),u=a.mode,o=Xn({mode:"hidden",children:o},u),l=cl(l,u,t,null),o.return=a,l.return=a,o.sibling=l,a.child=o,l=a.child,l.memoizedState=zi(t),l.childLanes=Oi(e,f,t),a.memoizedState=ki,io(null,l)):(_t(a),Fs(a,o))}var n=e.memoizedState;if(n!==null){var d=n.dehydrated;if(d!==null)return SL(e,a,o,f,l,d,n,t)}return u?(Gt(),u=l.fallback,o=a.mode,n=e.child,d=n.sibling,l=st(n,{mode:"hidden",children:l.children}),l.subtreeFlags=n.subtreeFlags&1206910976,d!==null?u=st(d,u):(u=cl(u,o,t,null),u.flags|=2),u.return=a,l.return=a,l.sibling=u,a.child=l,io(null,l),l=a.child,u=e.child.memoizedState,u===null?u=zi(t):(o=u.cachePool,o!==null?(n=ye._currentValue,o=o.parent!==n?{parent:n,pool:n}:o):o=Dm(),u={baseLanes:u.baseLanes|t,cachePool:o}),l.memoizedState=u,l.childLanes=Oi(e,f,t),a.memoizedState=ki,io(e.child,l)):(_t(a),t=e.child,e=t.sibling,t=st(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(f=a.deletions,f===null?(a.deletions=[e],a.flags|=16):f.push(e)),a.child=t,a.memoizedState=null,t)}function Fs(e,a){return a=Xn({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Xn(e,a){return e=We(22,e,null,a),e.lanes=0,e}function Af(e,a,t){return yl(a,e.child,null,t),e=Fs(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function SL(e,a,t,l,u,o,f,n){if(t)return a.flags&256?(_t(a),a.flags&=-257,Af(e,a,n)):a.memoizedState!==null?(Gt(),a.child=e.child,a.flags|=128,null):(Gt(),o=u.fallback,f=a.mode,u=Xn({mode:"visible",children:u.children},f),o=cl(o,f,n,null),o.flags|=2,u.return=a,o.return=a,u.sibling=o,a.child=u,yl(a,e.child,null,n),u=a.child,u.memoizedState=zi(n),u.childLanes=Oi(e,l,n),a.memoizedState=ki,io(null,u));if(_t(a),ar(o)){if(l=o.nextSibling&&o.nextSibling.dataset,l)var d=l.dgst;return l=d,l!==""&&(u=Error(C(419)),u.stack="",u.digest=l,Lo({value:u,source:null,stack:null})),Af(e,a,n)}if(Se||hl(e,a,n,!1),l=(n&e.childLanes)!==0,Se||l){if(Zt.current!==null)return Af(e,a,n);if(l=ae,l!==null&&(u=Kp(l,n),u!==0&&u!==f.retryLane))throw f.retryLane=u,Al(e,u),$e(l,e,u),Gs;return ls(o)||An(),Af(e,a,n)}return ls(o)?(a.flags|=192,a.child=e.child,null):(e=f.treeContext,fe=Ma(o.nextSibling),De=a,N=!0,Ut=null,Aa=!1,e!==null&&Am(a,e),a=Fs(a,u.children),a.flags|=134221824,a)}function Zc(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),Ff(e.return,a,t)}function jc(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&gn(t)===null&&(a=e),e=e.sibling}return a}function Mf(e,a,t,l,u,o){var f=e.memoizedState;f===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:o}:(f.isBackwards=a,f.rendering=null,f.renderingStartTime=0,f.last=l,f.tail=t,f.tailMode=u,f.treeForkCount=o)}function qd(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function Ri(e,a,t){var l=a.pendingProps,u=l.revealOrder,o=l.tail;l=l.children;var f=Ne.current;if(a.flags&128)return So(a,f),null;var n=(f&2)!==0;if(n?(f=f&1|2,a.flags|=128):f&=1,So(a,f),u==="backwards"&&e!==null?(qd(e),Ce(e,a,l,t),qd(e)):Ce(e,a,l,t),l=N?xo:0,!n&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Zc(e,t,a);else if(e.tag===19)Zc(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":t=jc(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null,qd(a)),Mf(a,!0,u,null,o,l);break;case"unstable_legacy-backwards":for(t=null,u=a.child,a.child=null;u!==null;){if(e=u.alternate,e!==null&&gn(e)===null){a.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}Mf(a,!0,t,null,o,l);break;case"together":Mf(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=jc(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null),Mf(a,!1,u,t,o,l)}return a.child}function Kc(e,a,t){var l=a.pendingProps;return Ot(a,a.type,l.value),Ce(e,a,l.children,t),a.child}function vt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Kt|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(hl(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(C(153));if(a.child!==null){for(e=a.child,t=st(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=st(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function Vs(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&cn(e)))}function CL(e,a,t){switch(a.tag){case 3:ln(a,a.stateNode.containerInfo),Ot(a,ye,e.memoizedState.cache),vl();break;case 27:case 5:fi(a);break;case 4:ln(a,a.stateNode.containerInfo);break;case 10:Ot(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Ii(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return _t(a),a.flags|=128,null;l=hl(e,a,t,!1);var u=a.child.childLanes;return l||(t&u)!==0?Sg(e,a,t):(_t(a),e=vt(e,a,t),e!==null?e.sibling:null)}_t(a);break;case 19:if(a.flags&128)return Ri(e,a,t);if(u=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(hl(e,a,t,!1),l=(t&a.childLanes)!==0),u){if(l)return Ri(e,a,t);a.flags|=128}if(u=a.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),So(a,Ne.current),l)break;return null;case 22:return a.lanes=0,yg(e,a,t,a.pendingProps);case 24:Ot(a,ye,e.memoizedState.cache)}return vt(e,a,t)}function Cg(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)Se=!0;else{if(!Vs(e,t)&&(a.flags&128)===0)return Se=!1,CL(e,a,t);Se=(e.flags&131072)!==0}else Se=!1,N&&(a.flags&1048576)!==0&&Tm(a,xo,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=nl(a.elementType),a.type=e,typeof e=="function")Ss(e)?(l=Cl(e,l),a.tag=1,a=Yc(null,a,e,l,t)):(a.tag=0,a=Di(null,a,e,l,t));else{if(e!=null){var u=e.$$typeof;if(u===ds){a.tag=11,a=Gc(null,a,e,l,t);break e}else if(u===is){a.tag=14,a=Fc(null,a,e,l,t);break e}else if(u===Qa){a.tag=10,a.type=e,a=Kc(null,a,t);break e}}throw a=ui(e)||e,Error(C(306,a,""))}}return a;case 0:return Di(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,u=Cl(l,a.pendingProps),Yc(e,a,l,u,t);case 3:e:{if(ln(a,a.stateNode.containerInfo),e===null)throw Error(C(387));l=a.pendingProps;var o=a.memoizedState;u=o.element,yi(e,a),fo(a,l,null,t);var f=a.memoizedState;if(l=f.cache,Ot(a,ye,l),l!==o.cache&&xi(a,[ye],t,!0),oo(),l=f.element,o.isDehydrated)if(o={element:l,isDehydrated:!1,cache:f.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=Qc(e,a,l,t);break e}else if(l!==u){u=Ta(Error(C(424)),a),Lo(u),a=Qc(e,a,l,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(fe=Ma(e.firstChild),De=a,N=!0,Ut=null,Aa=!0,t=Om(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(vl(),l===u){a=vt(e,a,t);break e}Ce(e,a,l,t)}a=a.child}return a;case 26:return Pl(e,a),e===null?(t=Ip(a.type,null,a.pendingProps,null))?a.memoizedState=t:N||(a.stateNode=rv(a.type,a.pendingProps,Nt.current,a)):a.memoizedState=Ip(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return fi(a),e===null&&N&&(l=a.stateNode=Sv(a.type,a.pendingProps,Nt.current),De=a,Aa=!0,u=fe,Wt(a.type)?(us=u,fe=Ma(l.firstChild)):fe=u),Ce(e,a,a.pendingProps.children,t),Pl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&N&&((u=l=fe)&&(l=m0(l,a.type,a.pendingProps,Aa),l!==null?(a.stateNode=l,De=a,fe=Ma(l.firstChild),Aa=!1,u=!0):u=!1),u||Qt(a)),fi(a),u=a.type,o=a.pendingProps,f=e!==null?e.memoizedProps:null,l=o.children,es(u,o)?l=null:f!==null&&es(u,f)&&(a.flags|=32),a.memoizedState!==null&&(u=ks(e,a,rL,null,null,t),wu._currentValue=u),Pl(e,a),Ce(e,a,l,t),a.child;case 6:return e===null&&N&&((e=t=fe)&&(t=g0(t,a.pendingProps,Aa),t!==null?(a.stateNode=t,De=a,fe=null,e=!0):e=!1),e||Qt(a)),null;case 13:return Sg(e,a,t);case 4:return ln(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=yl(a,null,l,t):Ce(e,a,l,t),a.child;case 11:return Gc(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,Pl(e,a),Ce(e,a,l,t),a.child;case 8:return Ce(e,a,a.pendingProps.children,t),a.child;case 12:return Ce(e,a,a.pendingProps.children,t),a.child;case 10:return Kc(e,a,t);case 9:return u=a.type._context,l=a.pendingProps.children,xl(a),u=Be(u),l=l(u),a.flags|=1,Ce(e,a,l,t),a.child;case 14:return Fc(e,a,a.type,a.pendingProps,t);case 15:return Lg(e,a,a.type,a.pendingProps,t);case 19:return Ri(e,a,t);case 31:return yL(e,a,t);case 22:return yg(e,a,t,a.pendingProps);case 24:return xl(a),l=Be(ye),e===null?(u=bs(),u===null&&(u=ae,o=Is(),u.pooledCache=o,o.refCount++,o!==null&&(u.pooledCacheLanes|=t),u=o),a.memoizedState={parent:l,cache:u},Ts(a),Ot(a,ye,u)):((e.lanes&t)!==0&&(yi(e,a),fo(a,null,null,t),oo()),u=e.memoizedState,o=a.memoizedState,u.parent!==l?(u={parent:l,cache:l},a.memoizedState=u,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=u),Ot(a,ye,l)):(l=o.cache,Ot(a,ye,l),l!==u.cache&&xi(a,[ye],t,!0))),Ce(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:N&&Hn(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:Pl(e,a),Ce(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(C(156,a.tag))}function nt(e){e.flags|=4}function Hd(e,a,t,l,u){var o;if((o=(e.mode&32)!==0)&&(o=t===null?Tp(a,l):Tp(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),o){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Jg())e.flags|=8192;else throw ml=pn,ws}else e.flags&=-16777217}function Jc(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!wv(a))if(Jg())e.flags|=8192;else throw ml=pn,ws}function Df(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Qp():536870912,e.lanes|=a,Lu|=a)}function Xu(e,a){if(!N)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function oe(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&1206910976,l|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function IL(e,a,t){var l=a.pendingProps;switch(Cs(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return oe(a),null;case 1:return oe(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),rt(ye),gu(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Fl(a)?nt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Bd())),oe(a),null;case 26:var u=a.type,o=a.memoizedState;return e===null?(nt(a),o!==null?(oe(a),Jc(a,o)):(oe(a),Hd(a,u,null,l,t))):o?o!==e.memoizedState?(nt(a),oe(a),Jc(a,o)):(oe(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&nt(a),oe(a),Hd(a,u,e,l,t)),null;case 27:if(un(a),t=Nt.current,u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&nt(a);else{if(!l){if(a.stateNode===null)throw Error(C(166));return oe(a),a.subtreeFlags&=-33554433,null}e=Ja.current,Fl(a)?bc(a,e):(e=Sv(u,l,t),a.stateNode=e,nt(a))}return oe(a),a.subtreeFlags&=-33554433,null;case 5:if(un(a),u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&nt(a);else{if(!l){if(a.stateNode===null)throw Error(C(166));return oe(a),a.subtreeFlags&=-33554433,null}if(o=Ja.current,Fl(a))bc(a,o);else{var f=wo(Nt.current);switch(o){case 1:o=f.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:o=f.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":o=f.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":o=f.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":o=f.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof l.is=="string"?f.createElement("select",{is:l.is}):f.createElement("select"),l.multiple?o.multiple=!0:l.size&&(o.size=l.size);break;default:o=typeof l.is=="string"?f.createElement(u,{is:l.is}):f.createElement(u)}}o[Re]=a,o[aa]=l;e:for(f=a.child;f!==null;){if(f.tag===5||f.tag===6)o.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===a)break e;for(;f.sibling===null;){if(f.return===null||f.return===a)break e;f=f.return}f.sibling.return=f.return,f=f.sibling}a.stateNode=o;e:switch(Ue(o,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&nt(a)}}return oe(a),a.subtreeFlags&=-33554433,Hd(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&nt(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(C(166));if(e=Nt.current,Fl(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,u=De,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[Re]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||iv(e.nodeValue,t)),e||Qt(a,!0)}else e=wo(e).createTextNode(l),e[Re]=a,a.stateNode=e}return oe(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=Fl(a),t!==null){if(e===null){if(!l)throw Error(C(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(557));e[Re]=a}else vl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;oe(a),e=!1}else t=Bd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(fa(a),a):(fa(a),null);if((a.flags&128)!==0)throw Error(C(558))}return oe(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Fl(a),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(C(318));if(u=a.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(C(317));u[Re]=a}else vl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;oe(a),u=!1}else u=Bd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return a.flags&256?(fa(a),a):(fa(a),null)}return fa(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),o=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(o=l.memoizedState.cachePool.pool),o!==u&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),Df(a,a.updateQueue),oe(a),null);case 4:return gu(),e===null&&Ws(a.stateNode.containerInfo),a.flags|=67108864,oe(a),null;case 10:return rt(a.type),oe(a),null;case 19:if(Ms(a),l=a.memoizedState,l===null)return oe(a),null;if(u=(a.flags&128)!==0,o=l.rendering,o===null)if(u)Xu(l,!1);else{if(me!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=gn(e),o!==null){for(a.flags|=128,Xu(l,!1),e=o.updateQueue,a.updateQueue=e,Df(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)bm(t,e),t=t.sibling;return So(a,Ne.current&1|2),N&&dt(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&ia()>wn&&(a.flags|=128,u=!0,Xu(l,!1),a.lanes=4194304)}else{if(!u)if(e=gn(o),e!==null){if(a.flags|=128,u=!0,e=e.updateQueue,a.updateQueue=e,Df(a,e),Xu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!o.alternate&&!N)return oe(a),null}else 2*ia()-l.renderingStartTime>wn&&t!==536870912&&(a.flags|=128,u=!0,Xu(l,!1),a.lanes=4194304);l.isBackwards?(o.sibling=a.child,a.child=o):(e=l.last,e!==null?e.sibling=o:a.child=o,l.last=o)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ia(),e.sibling=null,o=Ne.current,o=u?o&1|2:o&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||N?So(a,o):(t=o,ne(qe,a),ne(Ne,t),Ge===null&&(Ge=a)),N&&dt(a,l.treeForkCount),e}return oe(a),null;case 22:case 23:return fa(a),As(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(oe(a),a.subtreeFlags&6&&(a.flags|=8192)):oe(a),t=a.updateQueue,t!==null&&Df(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&Ee(pl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),rt(ye),oe(a),null;case 25:return null;case 30:return a.flags|=33554432,oe(a),null}throw Error(C(156,a.tag))}function bL(e,a){switch(Cs(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return rt(ye),gu(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return un(a),null;case 31:if(a.memoizedState!==null){if(fa(a),a.alternate===null)throw Error(C(340));vl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(fa(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(C(340));vl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Ms(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return gu(),null;case 10:return rt(a.type),null;case 22:case 23:return fa(a),As(),e!==null&&Ee(pl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return rt(ye),null;case 25:return null;default:return null}}function Ig(e,a){switch(Cs(a),a.tag){case 3:rt(ye),gu();break;case 26:case 27:case 5:un(a);break;case 4:gu();break;case 31:a.memoizedState!==null&&fa(a);break;case 13:fa(a);break;case 19:Ms(a);break;case 10:rt(a.type);break;case 22:case 23:fa(a),As(),e!==null&&Ee(pl);break;case 24:rt(ye)}}function qo(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&e)===e){l=void 0;var o=t.create,f=t.inst;l=o(),f.destroy=l}t=t.next}while(t!==u)}}catch(n){j(a,a.return,n)}}function jt(e,a,t){try{var l=a.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var o=u.next;l=o;do{if((l.tag&e)===e){var f=l.inst,n=f.destroy;if(n!==void 0){f.destroy=void 0,u=a;var d=t,p=n;try{p()}catch(v){j(u,d,v)}}}l=l.next}while(l!==o)}}catch(v){j(a,a.return,v)}}function bg(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{Bm(a,t)}catch(l){j(e,e.return,l)}}}function wg(e,a,t){t.props=Cl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){j(e,a,l)}}function Xa(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var u=e.stateNode,o=pt(e.memoizedProps,u);(u.ref===null||u.ref.name!==o)&&(u.ref=gv(o)),l=u.ref;break;case 7:if(e.stateNode===null){var f=new ma(e);ea(e.child,!1,c0,f,void 0,void 0),e.stateNode=f}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(n){j(e,a,n)}}function Oe(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){j(e,a,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){j(e,a,u)}else t.current=null}function yn(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Lv(e.stateNode,a[t])}function Wc(e){for(var a=e.return;a!==null&&(Xs(a)&&Lv(e.stateNode,a.stateNode),!Ps(a));)a=a.return}function so(e){for(var a=e.return;a!==null&&(Xs(a)&&p0(e.stateNode,a.stateNode),!Ps(a));)a=a.return}function Ps(e){return e.tag===5||e.tag===3||e.tag===27}function Xs(e){return e&&e.tag===7&&e.stateNode!==null}function Bi(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){j(e,e.return,u)}}function _d(e,a,t){try{var l=e.stateNode;ZL(l,e.type,t,a),l[aa]=a}catch(u){j(e,e.return,u)}}function Tg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Wt(e.type)||e.tag===4}function Gd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Tg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Wt(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ei(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(u,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(u),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Za)),yn(e,l),F=!0;else if(u!==4&&(u===27&&(yn(e,l),l=null,Wt(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(Ei(e,a,t,l),e=e.sibling;e!==null;)Ei(e,a,t,l),e=e.sibling}function Sn(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?t.insertBefore(u,a):t.appendChild(u),yn(e,l),F=!0;else if(u!==4&&(u===27&&(yn(e,l),l=null,Wt(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Sn(e,a,t,l),e=e.sibling;e!==null;)Sn(e,a,t,l),e=e.sibling}function Ag(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,u=a.attributes;u.length;)a.removeAttributeNode(u[0]);Ue(a,l,t),a[Re]=e,a[aa]=t}catch(o){j(e,e.return,o)}}var Cn=!1,na=null;function $c(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Cn=!0)}var Ya=null;function ep(){var e=Ya;return Ya=null,e}var Je=0;function zu(e,a,t,l,u){return Je=0,Mg(e.child,a,t,l,u)}function Mg(e,a,t,l,u){for(var o=!1;e!==null;){if(e.tag===5){var f=e.stateNode;if(l!==null){var n=as(f);l.push(n),n.view&&(o=!0)}else o||as(f).view&&(o=!0);Cn=!0,cv(f,Je===0?a:a+"_"+Je,t),Je++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Mg(e.child,a,t,l,u)&&(o=!0));e=e.sibling}return o}function $a(e,a){for(;e!==null;)e.tag===5?pv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||$a(e.child,a)),e=e.sibling}function Qf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(C(544));var t=a.name;a=Lt(a.default,a.share),a!=="none"&&(zu(e,t,a,null,!1)||$a(e.child,!1))}e=e.sibling}}function Ni(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,u=pt(l,t),o=Lt(l.default,t.paired?l.share:l.enter);o!=="none"?zu(e,u,o,null,!1)?(Qf(e),t.paired||a||yu(e,l.onEnter)):$a(e.child,!1):Qf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ni(e,a),e=e.sibling;else Qf(e)}function Ui(e){if(na!==null&&na.size!==0){var a=na;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var u=a.get(l);if(u!==void 0){var o=Lt(t.default,t.share);if(o!=="none"&&(zu(e,l,o,null,!1)?(o=e.stateNode,u.paired=o,o.paired=u,yu(e,t.onShare)):$a(e.child,!1)),a.delete(l),a.size===0)break}}}Ui(e)}e=e.sibling}}}function qi(e){if(e.tag===30){var a=e.memoizedProps,t=pt(a,e.stateNode),l=na!==null?na.get(t):void 0,u=Lt(a.default,l!==void 0?a.share:a.exit);u!=="none"&&(zu(e,t,u,null,!1)?l!==void 0?(u=e.stateNode,l.paired=u,u.paired=l,na.delete(t),yu(e,a.onShare)):yu(e,a.onExit):$a(e.child,!1)),na!==null&&Ui(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)qi(e),e=e.sibling;else na!==null&&Ui(e)}function Dg(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=pt(a,e.stateNode);a=Lt(a.default,a.update),e.flags&=-5,a!=="none"&&zu(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Dg(e);e=e.sibling}}function Hi(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,$a(e.child,!1))}Hi(e)}e=e.sibling}}function Zf(e){if(e.tag===30)e.stateNode.paired=null,$a(e.child,!1),Hi(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zf(e),e=e.sibling;else Hi(e)}function kg(e){for(e=e.child;e!==null;)e.tag===30?$a(e.child,!1):(e.subtreeFlags&33554432)!==0&&kg(e),e=e.sibling}function Ys(e,a,t,l,u,o,f){for(var n=!1;a!==null;){if(a.tag===5){var d=a.stateNode;if(o!==null&&Je<o.length){var p=o[Je],v=as(d);(p.view||v.view)&&(n=!0);var L;if(L=(e.flags&4)===0)if(v.clip)L=!0;else{L=p.rect;var s=v.rect;L=L.y!==s.y||L.x!==s.x||L.height!==s.height||L.width!==s.width}L&&(e.flags|=4),v.abs?v=!p.abs:(p=p.rect,v=v.rect,v=p.height!==v.height||p.width!==v.width),v&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&cv(d,Je===0?t:t+"_"+Je,u),n&&(e.flags&4)!==0||(Ya===null&&(Ya=[]),Ya.push(d,Je===0?l:l+"_"+Je,a.memoizedProps)),Je++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&f?e.flags|=a.flags&32:Ys(e,a.child,t,l,u,o,f)&&(n=!0));a=a.sibling}return n}function zg(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,u=pt(t,l),o=Lt(t.default,t.update);if(a){l=l.clones;var f=l===null?null:l.map(e0)}else f=e.memoizedState,e.memoizedState=null;l=e;var n=e.child;Je=0,u=Ys(l,n,u,u,o,f,!1),(e.flags&4)!==0&&u&&(a||yu(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&zg(e,a);e=e.sibling}}var Te=!1,X=!1,Fa=!1,Fd=!1,ap=typeof WeakSet=="function"?WeakSet:Set,Ae=null,Va=!1,$u=!1,In=!1,_i=!1;function wL(e,a,t){if(e=e.containerInfo,Wi=Tu,e=vm(e),xs(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var o=u.anchorOffset,f=u.focusNode;u=u.focusOffset;try{l.nodeType,f.nodeType}catch{l=null;break e}var n=0,d=-1,p=-1,v=0,L=0,s=e,m=null;a:for(;;){for(var S;s!==l||o!==0&&s.nodeType!==3||(d=n+o),s!==f||u!==0&&s.nodeType!==3||(p=n+u),s.nodeType===3&&(n+=s.nodeValue.length),(S=s.firstChild)!==null;)m=s,s=S;for(;;){if(s===e)break a;if(m===l&&++v===o&&(d=n),m===f&&++L===u&&(p=n),(S=s.nextSibling)!==null)break;s=m,m=s.parentNode}s=S}l=d===-1||p===-1?null:{start:d,end:p}}else l=null}l=l||{start:0,end:0}}else l=null;for($i={focusedElem:e,selectionRange:l},Tu=!1,t=(t&335544064)===t,Ae=a,a=t?9270:1024;Ae!==null;){if(e=Ae,t&&(l=e.deletions,l!==null))for(o=0;o<l.length;o++)t&&qi(l[o]);if(e.alternate===null&&(e.flags&2)!==0)t&&$c(e),kf(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&qi(l),kf(t);continue}else if(l!==null&&l.memoizedState!==null){t&&$c(e),kf(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Ae=l):(t&&Dg(e),kf(t))}}na=null}function kf(e){for(;Ae!==null;){var a=Ae,t=e,l=a.alternate,u=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&l!==null){t=void 0,u=l.memoizedProps,l=l.memoizedState;var o=a.stateNode;try{var f=Cl(a.type,u);t=o.getSnapshotBeforeUpdate(f,l),o.__reactInternalSnapshotBeforeUpdate=t}catch(n){j(a,a.return,n)}}break;case 3:if((u&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)ts(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":ts(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=pt(l.memoizedProps,l.stateNode),u=a.memoizedProps,u=Lt(u.default,u.update),u!=="none"&&zu(l,t,u,l.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(C(163))}if(l=a.sibling,l!==null){l.return=a.return,Ae=l;break}Ae=a.return}}function Og(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Pa(e,t),l&4&&qo(5,t);break;case 1:if(Pa(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(f){j(t,t.return,f)}else{var u=Cl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(u,a,e.__reactInternalSnapshotBeforeUpdate)}catch(f){j(t,t.return,f)}}l&64&&bg(t),l&512&&Xa(t,t.return);break;case 3:if(Pa(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{Bm(e,a)}catch(f){j(t,t.return,f)}}break;case 27:a===null&&l&4&&Ag(t);case 26:case 5:Pa(e,t),a===null&&l&4&&Bi(t),l&512&&Xa(t,t.return);break;case 12:Pa(e,t);break;case 31:Pa(e,t),l&4&&Ng(e,t);break;case 13:Pa(e,t),l&4&&Ug(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=UL.bind(null,t),v0(e,t))));break;case 22:if(l=t.memoizedState!==null||Te,!l){var o=a!==null&&a.memoizedState!==null||X;a=Te,u=X,Te=l,(X=o)&&!u?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),Ra(e,t,l)):Pa(e,t),Te=a,X=u}break;case 30:Pa(e,t),l&512&&Xa(t,t.return);break;case 7:l&512&&Xa(t,t.return);default:Pa(e,t)}}function Gi(e,a){for(e=e.child;e!==null;)Rg(e,a),e=e.sibling}function Rg(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var u=e.stateNode,o=e.memoizedProps.style,f=o!=null&&o.hasOwnProperty("display")?o.display:null;u.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(d){j(e,e.return,d)}Fi(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,F=!0}catch(d){j(e,e.return,d)}break;case 18:try{var n=e.stateNode;a?hp(n,!0):hp(e.stateNode,!1)}catch(d){j(e,e.return,d)}break;case 22:case 23:e.memoizedState===null&&Gi(e,a);break;default:Gi(e,a)}}function Fi(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:Rg(t,l);break e;case 22:t.memoizedState===null&&Fi(t,l);break e;default:Fi(t,l)}}e=e.sibling}}function Bg(e){var a=e.alternate;a!==null&&(e.alternate=null,Bg(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Rn(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ie=null,je=!1;function Oa(e,a,t){for(t=t.child;t!==null;)Eg(e,a,t),t=t.sibling}function Eg(e,a,t){if(sa&&typeof sa.onCommitFiberUnmount=="function")try{sa.onCommitFiberUnmount(zo,t)}catch{}switch(t.tag){case 26:X||Oe(t,a),Oa(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!X&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:X||Oe(t,a),so(t);var l=ie,u=je;Wt(t.type)&&(ie=t.stateNode,je=!1),Oa(e,a,t),Cv(t.stateNode,t.type,t.memoizedProps),ie=l,je=u;break;case 5:X||Oe(t,a),so(t);case 6:if(t.tag===6&&so(t),l=ie,u=je,ie=null,Oa(e,a,t),ie=l,je=u,ie!==null)if(je)try{(ie.nodeType===9?ie.body:ie.nodeName==="HTML"?ie.ownerDocument.body:ie).removeChild(t.stateNode),F=!0}catch(o){j(t,a,o)}else try{ie.removeChild(t.stateNode),F=!0}catch(o){j(t,a,o)}break;case 18:ie!==null&&(je?(e=ie,vp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Au(e)):vp(ie,t.stateNode));break;case 4:l=ie,u=je,ie=t.stateNode.containerInfo,je=!0,Oa(e,a,t),ie=l,je=u;break;case 0:case 11:case 14:case 15:jt(2,t,a),X||jt(4,t,a),Oa(e,a,t);break;case 1:X||(Oe(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&wg(t,a,l)),Oa(e,a,t);break;case 21:Oa(e,a,t);break;case 22:X=(l=X)||t.memoizedState!==null,Oa(e,a,t),X=l;break;case 30:Oe(t,a),Oa(e,a,t);break;case 7:X||Oe(t,a),Oa(e,a,t);break;default:Oa(e,a,t)}}function Ng(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Au(e)}catch(t){j(a,a.return,t)}}}function Ug(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Au(e)}catch(t){j(a,a.return,t)}}function TL(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new ap),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new ap),a;default:throw Error(C(435,e.tag))}}function zf(e,a){var t=TL(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var u=qL.bind(null,e,l);l.then(u,u)}})}function Ve(e,a,t){var l=a.deletions;if(l!==null)for(var u=0;u<l.length;u++){var o=l[u],f=e,n=a,d=n;e:for(;d!==null;){switch(d.tag){case 27:if(Wt(d.type)){ie=d.stateNode,je=!1;break e}break;case 5:ie=d.stateNode,je=!1;break e;case 3:case 4:ie=d.stateNode.containerInfo,je=!0;break e}d=d.return}if(ie===null)throw Error(C(160));Eg(f,n,o),ie=null,je=!1,f=o.alternate,f!==null&&(f.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)qg(a,e,t),a=a.sibling}var Ba=null;function qg(e,a,t){var l=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var o=0;o<l.length;o++){var f=l[o];f.ref.impl=f.nextImpl}Ve(a,e,t),Pe(e),u&4&&(jt(3,e,e.return),qo(3,e),jt(5,e,e.return));break;case 1:Ve(a,e,t),Pe(e),u&512&&(X||l===null||Oe(l,l.return)),u&64&&Te&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(o=Ba,Ve(a,e,t),Pe(e),u&512&&(X||l===null||Oe(l,l.return)),u&4)if(u=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(Te)e.stateNode=rv(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,u=o.ownerDocument||o;a:switch(a){case"title":l=u.getElementsByTagName("title")[0],(!l||l[Bo]||l[Re]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=u.createElement(a),u.head.insertBefore(l,u.querySelector("head > title"))),Ue(l,a,t),l[Re]=e,Me(l),a=l;break e;case"link":if(o=wp("link","href",u).get(a+(t.href||""))){for(f=0;f<o.length;f++)if(l=o[f],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(f,1);break a}}l=u.createElement(a),Ue(l,a,t),u.head.appendChild(l);break;case"meta":if(o=wp("meta","content",u).get(a+(t.content||""))){for(f=0;f<o.length;f++)if(l=o[f],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(f,1);break a}}l=u.createElement(a),Ue(l,a,t),u.head.appendChild(l);break;default:throw Error(C(468,a))}l[Re]=e,Me(l),a=l}e.stateNode=a}else Te||os(o,e.type,e.stateNode);else e.stateNode=bp(o,t,e.memoizedProps);else u!==t?(u===null?(a=l.stateNode,a===null||X||a.parentNode.removeChild(a)):u.count--,t===null?Te||os(o,e.type,e.stateNode):bp(o,t,e.memoizedProps)):t===null&&e.stateNode!==null&&_d(e,e.memoizedProps,l.memoizedProps);break;case 27:Ve(a,e,t),Pe(e),u&512&&(X||l===null||Oe(l,l.return)),l!==null&&u&4&&_d(e,e.memoizedProps,l.memoizedProps);break;case 5:if(o=Fa,Fa=!1,Ve(a,e,t),Fa=o,Pe(e),u&512&&(X||l===null||Oe(l,l.return)),e.flags&32){a=e.stateNode;try{hu(a,""),F=!0}catch(v){j(e,e.return,v)}}u&4&&e.stateNode!=null&&(a=e.memoizedProps,_d(e,a,l!==null?l.memoizedProps:a)),u&1024&&(Fd=!0);break;case 6:if(Ve(a,e,t),Pe(e),u&4){if(e.stateNode===null)throw Error(C(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,F=!0}catch(v){j(e,e.return,v)}}break;case 3:if(F=!1,Wf=null,o=Ba,Ba=To(a.containerInfo),Ve(a,e,t),Ba=o,Pe(e),u&4&&l!==null&&l.memoizedState.isDehydrated)try{Au(a.containerInfo)}catch(v){j(e,e.return,v)}Fd&&(Fd=!1,Hg(e)),F=!1;break;case 4:u=Fa,Fa=Te,l=nc(),o=Ba,Ba=To(e.stateNode.containerInfo),Ve(a,e,t),Pe(e),Ba=o,F&&$u&&(In=!0),F=l,Fa=u;break;case 12:Ve(a,e,t),Pe(e);break;case 31:Ve(a,e,t),Pe(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,zf(e,a)));break;case 13:Ve(a,e,t),Pe(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Yn=ia()),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,zf(e,a)));break;case 22:o=e.memoizedState!==null,f=l!==null&&l.memoizedState!==null;var n=Te,d=X,p=Fa;Te=n||o,Fa=p||o,X=d||f,Ve(a,e,t),X=d,Fa=p,Te=n,Pe(e),u&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||l===null||f||Te||X||(a=f||X,t=Te,l=X,Te=o||Te,X=a,Tt(e,2),Te=t,X=l),!o&&Fa||Gi(e,o)),u&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,zf(e,t))));break;case 19:Ve(a,e,t),Pe(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,zf(e,a)));break;case 30:u&512&&(X||l===null||Oe(l,l.return)),u=nc(),o=$u,f=(t&335544064)===t,n=e.memoizedProps,$u=f&&Lt(n.default,n.update)!=="none",Ve(a,e,t),Pe(e),f&&l!==null&&F&&(e.flags|=4),$u=o,F=u;break;case 21:break;case 7:u&512&&(X||l===null||Oe(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:Ve(a,e,t),Pe(e)}}function Pe(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(Tg(l)){t=l;break}l=l.return}l=null;for(var u=e.return;u!==null;){if(Xs(u)){var o=u.stateNode;l===null?l=[o]:l.push(o)}if(Ps(u))break;u=u.return}var f=l;if(t==null)throw Error(C(160));switch(t.tag){case 27:var n=t.stateNode,d=Gd(e);Sn(e,d,n,f);break;case 5:var p=t.stateNode;t.flags&32&&(hu(p,""),t.flags&=-33);var v=Gd(e);Sn(e,v,p,f);break;case 3:case 4:var L=t.stateNode.containerInfo,s=Gd(e);Ei(e,s,L,f);break;default:throw Error(C(161))}}catch(m){j(e,e.return,m)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Hg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Hg(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Tu=!0,a.reset(),Tu=!1),e=e.sibling}}function Vl(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)_g(a,e),a=a.sibling;else zg(a,!1)}function _g(e,a){var t=e.alternate;if(t===null)Ni(e,!1);else switch(e.tag){case 3:if(_i=Va=!1,ep(),Vl(a,e),!Va&&!In){if(e=Ya,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var u=e[l+1];pv(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),_i=!0}Ya=null;break;case 5:Vl(a,e);break;case 4:l=Va,Va=!1,Vl(a,e),Va&&(In=!0),Va=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Ni(e,!1):Vl(a,e));break;case 30:l=Va,u=ep(),Va=!1,Vl(a,e),Va&&(e.flags|=4);var o=e.memoizedProps,f=e.stateNode;a=pt(o,f),f=pt(t.memoizedProps,f);var n=Lt(o.default,o.update);n==="none"?a=!1:(o=t.memoizedState,t.memoizedState=null,t=e.child,Je=0,a=Ys(e,t,a,f,n,o,!0),Je!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(yu(e,e.memoizedProps.onUpdate),Ya=u):u!==null&&(u.push.apply(u,Ya),Ya=u),Va=(e.flags&32)!==0?!0:l;break;default:Vl(a,e)}}function Pa(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Og(e,a.alternate,a),a=a.sibling}function Tt(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:jt(4,t,t.return),Tt(t,l);break;case 1:Oe(t,t.return);var u=t.stateNode;typeof u.componentWillUnmount=="function"&&wg(t,t.return,u),Tt(t,l);break;case 27:(l&2)!==0&&Cv(t.stateNode,t.type,t.memoizedProps);case 5:Oe(t,t.return),t.tag!==5&&t.tag!==27||so(t),Tt(t,l);break;case 6:so(t);break;case 26:Oe(t,t.return),u=t.stateNode,t.memoizedState!==null||u===null||X||u.parentNode.removeChild(u),Tt(t,l);break;case 22:t.memoizedState===null&&Tt(t,l);break;case 30:Oe(t,t.return),Tt(t,l);break;case 7:Oe(t,t.return);default:Tt(t,l)}e=e.sibling}}function Ra(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,u=e,o=a,f=o.flags,n=(t&1)!==0;switch(o.tag){case 0:case 11:case 15:Ra(u,o,t),qo(4,o);break;case 1:if(Ra(u,o,t),l=o,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(v){j(l,l.return,v)}if(l=o,u=l.updateQueue,u!==null){var d=l.stateNode;try{var p=u.shared.hiddenCallbacks;if(p!==null)for(u.shared.hiddenCallbacks=null,u=0;u<p.length;u++)Rm(p[u],d)}catch(v){j(l,l.return,v)}}n&&f&64&&bg(o),Xa(o,o.return);break;case 27:(t&2)!==0&&Ag(o);case 5:o.tag!==5&&o.tag!==27||Wc(o),Ra(u,o,t),n&&l===null&&f&4&&Bi(o),Xa(o,o.return);break;case 6:Wc(o);break;case 26:d=o.stateNode,o.memoizedState!==null||d===null||Te||os(To(d.ownerDocument),o.type,d),Ra(u,o,t),n&&l===null&&f&4&&Bi(o),Xa(o,o.return);break;case 12:Ra(u,o,t);break;case 31:Ra(u,o,t),n&&f&4&&Ng(u,o);break;case 13:Ra(u,o,t),n&&f&4&&Ug(u,o);break;case 22:o.memoizedState===null&&Ra(u,o,t),Xa(o,o.return);break;case 30:Ra(u,o,t),Xa(o,o.return);break;case 7:Xa(o,o.return);default:Ra(u,o,t)}a=a.sibling}}function Qs(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&No(t))}function Zs(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&No(e))}function Sa(e,a,t,l){var u=(t&335544064)===t;if(a.subtreeFlags&(u?10262:10256))for(a=a.child;a!==null;)Gg(e,a,t,l),a=a.sibling;else u&&kg(a)}function Gg(e,a,t,l){var u=(t&335544064)===t;u&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Zf(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:Sa(e,a,t,l),o&2048&&qo(9,a);break;case 1:Sa(e,a,t,l);break;case 3:Sa(e,a,t,l),u&&_i&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&No(o)));break;case 12:if(o&2048){Sa(e,a,t,l),o=a.stateNode;try{var f=a.memoizedProps,n=f.id,d=f.onPostCommit;typeof d=="function"&&d(n,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(p){j(a,a.return,p)}}else Sa(e,a,t,l);break;case 31:Sa(e,a,t,l);break;case 13:Sa(e,a,t,l);break;case 23:break;case 22:f=a.stateNode,n=a.alternate,a.memoizedState!==null?(u&&n!==null&&n.memoizedState===null&&Zf(n),f._visibility&2?Sa(e,a,t,l):ro(e,a)):(u&&n!==null&&n.memoizedState!==null&&Zf(a),f._visibility&2?Sa(e,a,t,l):(f._visibility|=2,Xl(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),o&2048&&Qs(n,a);break;case 24:Sa(e,a,t,l),o&2048&&Zs(a.alternate,a);break;case 30:u&&(o=a.alternate,o!==null&&($a(o.child,!0),$a(a.child,!0))),Sa(e,a,t,l);break;default:Sa(e,a,t,l)}}function Xl(e,a,t,l,u){for(u=u&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,f=a,n=t,d=l,p=f.flags;switch(f.tag){case 0:case 11:case 15:Xl(o,f,n,d,u),qo(8,f);break;case 23:break;case 22:var v=f.stateNode;f.memoizedState!==null?v._visibility&2?Xl(o,f,n,d,u):ro(o,f):(v._visibility|=2,Xl(o,f,n,d,u)),u&&p&2048&&Qs(f.alternate,f);break;case 24:Xl(o,f,n,d,u),u&&p&2048&&Zs(f.alternate,f);break;default:Xl(o,f,n,d,u)}a=a.sibling}}function ro(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,u=l.flags;switch(l.tag){case 22:ro(t,l),u&2048&&Qs(l.alternate,l);break;case 24:ro(t,l),u&2048&&Zs(l.alternate,l);break;default:ro(t,l)}a=a.sibling}}var dl=8192;function ol(e,a,t){if(e.subtreeFlags&dl)for(e=e.child;e!==null;)Fg(e,a,t),e=e.sibling}function Fg(e,a,t){switch(e.tag){case 26:ol(e,a,t),e.flags&dl&&(e.memoizedState!==null?k0(t,Ba,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Ap(t,e)));break;case 5:ol(e,a,t),e.flags&dl&&(e=e.stateNode,(a&335544128)===a&&Ap(t,e));break;case 3:case 4:var l=Ba;Ba=To(e.stateNode.containerInfo),ol(e,a,t),Ba=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=dl,dl=16777216,ol(e,a,t),dl=l):ol(e,a,t));break;case 30:if((e.flags&dl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var u=e.stateNode;u.paired=null,na===null&&(na=new Map),na.set(l,u)}ol(e,a,t);break;default:ol(e,a,t)}}function Vg(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Yu(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ae=l,Xg(l,e)}Vg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pg(e),e=e.sibling}function Pg(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&jt(9,e,e.return);break;case 3:Yu(e);break;case 12:Yu(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,jf(e)):Yu(e);break;default:Yu(e)}}function jf(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ae=l,Xg(l,e)}Vg(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:jt(8,a,a.return),jf(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,jf(a));break;default:jf(a)}e=e.sibling}}function Xg(e,a){for(;Ae!==null;){var t=Ae;switch(t.tag){case 0:case 11:case 15:jt(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:No(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Ae=l;else e:for(t=e;Ae!==null;){l=Ae;var u=l.sibling,o=l.return;if(Bg(l),l===t){Ae=null;break e}if(u!==null){u.return=o,Ae=u;break e}Ae=o}}}var AL={getCacheForType:function(e){var a=Be(ye),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Be(ye).controller.signal}},ML=typeof WeakMap=="function"?WeakMap:Map,V=0,ae=null,q=null,H=0,Q=0,ua=null,Rt=!1,Ou=!1,js=!1,ht=0,me=0,Kt=0,gl=0,bn=0,da=0,Lu=0,co=null,Ke=null,Vi=!1,Yn=0,Yg=0,wn=1/0,Tn=null,Ft=null,ce=0,Na=null,Il=null,Wa=0,Pi=0,Xi=null,Qg=null,cu=null,pu=null,mu=null,po=0,Kf=null;function ca(){return(V&2)!==0&&H!==0?H&-H:z.T!==null?Js():Jp()}function Zg(){if(da===0)if((H&536870912)===0||N){var e=xf;xf<<=1,(xf&3932160)===0&&(xf=262144),da=e}else da=536870912;return e=qe.current,e!==null&&(e.flags|=32),da}function yu(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=gv(pt(e.memoizedProps,t))),pu===null&&(pu=[]),pu.push(a.bind(null,l))}}function $e(e,a,t){(e===ae&&(Q===2||Q===9)||e.cancelPendingCommit!==null)&&(Su(e,0),Bt(e,H,da,!1)),Ro(e,t),((V&2)===0||e!==ae)&&(e===ae&&((V&2)===0&&(gl|=t),me===4&&Bt(e,H,da,!1)),at(e))}function jg(e,a,t){if((V&6)!==0)throw Error(C(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||Oo(e,a),u=l?zL(e,a):Vd(e,a,!0),o=l;do{if(u===0){Ou&&!l&&Bt(e,a,0,!1);break}else{if(t=e.current.alternate,o&&!DL(t)){u=Vd(e,a,!1),o=!1;continue}if(u===2){if(o=a,e.errorRecoveryDisabledLanes&o)var f=0;else f=e.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){a=f;e:{var n=e;u=co;var d=n.current.memoizedState.isDehydrated;if(d&&(Su(n,f).flags|=256),f=Vd(n,f,!1),f!==2&&f!==6){if(js&&!d){n.errorRecoveryDisabledLanes|=o,gl|=o,u=4;break e}o=Ke,Ke=u,o!==null&&(Ke===null?Ke=o:Ke.push.apply(Ke,o))}u=f}if(o=!1,u!==2)continue}}if(u===1){Su(e,0),Bt(e,a,0,!0);break}e:{switch(l=e,o=u,o){case 0:case 1:throw Error(C(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Bt(l,a,da,!Rt);break e;case 2:Ke=null;break;case 3:case 5:break;default:throw Error(C(329))}if((a&62914560)===a&&(u=Yn+300-ia(),10<u)){if(Bt(l,a,da,!Rt),On(l,0,!0)!==0)break e;Wa=a,l.timeoutHandle=$s(tp.bind(null,l,t,Ke,Tn,Vi,a,da,gl,Lu,Rt,o,"Throttled",-0,0),u);break e}tp(l,t,Ke,Tn,Vi,a,da,gl,Lu,Rt,o,null,-0,0)}}break}while(!0);at(e)}function tp(e,a,t,l,u,o,f,n,d,p,v,L,s,m){e.timeoutHandle=-1;var S=a.subtreeFlags,h=(o&335544064)===o;if(L=null,(h||S&8192||(S&16785408)===16785408)&&(L={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Za},na=null,Fg(a,o,L),h&&(S=L,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(S.count++,S.waitingForViewTransition=!0,S=Ao.bind(S),h.finished.then(S,S))),S=(o&62914560)===o?Yn-ia():(o&4194048)===o?Yg-ia():0,S=z0(L,S),S!==null)){Wa=o,e.cancelPendingCommit=S(up.bind(null,e,a,o,t,l,u,f,n,d,p,v,L,null,s,m)),Bt(e,o,f,!p);return}up(e,a,o,t,l,u,f,n,d,p,v,L)}function DL(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],o=u.getSnapshot;u=u.value;try{if(!pa(o(),u))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Bt(e,a,t,l){a=Yp(e,a),a&=~bn,a&=~gl,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var u=a;0<u;){var o=31-ra(u),f=1<<o;l[o]=-1,u&=~f}t!==0&&Zp(e,t,a)}function Qn(){return(V&6)===0?(Ho(0,!1),!1):!0}function Ks(){if(q!==null){if(Q===0)var e=q.return;else e=q,it=Ml=null,Rs(e),iu=null,yo=0,e=q;for(;e!==null;)Ig(e.alternate,e),e=e.return;q=null}}function Su(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,JL(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Wa=0,Ks(),ae=e,q=t=st(e.current,null),H=a,Q=0,ua=null,Rt=!1,Ou=Oo(e,a),js=!1,Lu=da=bn=gl=Kt=me=0,Ke=co=null,Vi=!1,ht=Yp(e,a),Un(),t}function Kg(e,a){B=null,z.H=xn,a===ku||a===_n?(a=Dc(),Q=3):a===ws?(a=Dc(),Q=4):Q=a===Gs?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,ua=a,q===null&&(me=1,Ln(e,Ta(a,e.current)))}function Jg(){var e=qe.current;return e===null?!0:(H&4194048)===H?Ge===null:(H&62914560)===H||(H&536870912)!==0?e===Ge:!1}function Wg(){var e=z.H;return z.H=xn,e===null?xn:e}function $g(){var e=z.A;return z.A=AL,e}function An(){me=4,Rt||(H&4194048)!==H&&qe.current!==null||(Ou=!0),(Kt&134217727)===0&&(gl&134217727)===0||ae===null||Bt(ae,H,da,!1)}function Vd(e,a,t){var l=V;V|=2;var u=Wg(),o=$g();(ae!==e||H!==a)&&(Tn=null,Su(e,a)),a=!1;var f=me;e:do try{if(Q!==0&&q!==null){var n=q,d=ua;switch(Q){case 8:Ks(),f=6;break e;case 3:case 2:case 9:case 6:qe.current===null&&(a=!0);var p=Q;if(Q=0,ua=null,uu(e,n,d,p),t&&Ou){f=0;break e}break;default:p=Q,Q=0,ua=null,uu(e,n,d,p)}}kL(),f=me;break}catch(v){Kg(e,v)}while(!0);return a&&e.shellSuspendCounter++,it=Ml=null,V=l,z.H=u,z.A=o,q===null&&(ae=null,H=0,Un()),f}function kL(){for(;q!==null;)ev(q)}function zL(e,a){var t=V;V|=2;var l=Wg(),u=$g();ae!==e||H!==a?(Tn=null,wn=ia()+500,Su(e,a)):Ou=Oo(e,a);e:do try{if(Q!==0&&q!==null){a=q;var o=ua;a:switch(Q){case 1:Q=0,ua=null,uu(e,a,o,1);break;case 2:case 9:if(Mc(o)){Q=0,ua=null,lp(a);break}a=function(){Q!==2&&Q!==9||ae!==e||(Q=7),at(e)},o.then(a,a);break e;case 3:Q=7;break e;case 4:Q=5;break e;case 7:Mc(o)?(Q=0,ua=null,lp(a)):(Q=0,ua=null,uu(e,a,o,7));break;case 5:var f=null;switch(q.tag){case 26:f=q.memoizedState;case 5:case 27:var n=q;if(f?wv(f):n.stateNode.complete){Q=0,ua=null;var d=n.sibling;if(d!==null)q=d;else{var p=n.return;p!==null?(q=p,Zn(p)):q=null}break a}}Q=0,ua=null,uu(e,a,o,5);break;case 6:Q=0,ua=null,uu(e,a,o,6);break;case 8:Ks(),me=6;break e;default:throw Error(C(462))}}OL();break}catch(v){Kg(e,v)}while(!0);return it=Ml=null,z.H=l,z.A=u,V=t,q!==null?0:(ae=null,H=0,Un(),me)}function OL(){for(;q!==null&&!jh();)ev(q)}function ev(e){var a=Cg(e.alternate,e,ht);e.memoizedProps=e.pendingProps,a===null?Zn(e):q=a}function lp(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=Xc(t,a,a.pendingProps,a.type,void 0,H);break;case 11:a=Xc(t,a,a.pendingProps,a.type.render,a.ref,H);break;case 5:Rs(a);var l=a;l===De&&(N?(rn(l),l.tag===5&&l.stateNode!=null&&(fe=l.stateNode)):(rn(l),N=!0));default:Ig(t,a),a=q=bm(a,ht),a=Cg(t,a,ht)}e.memoizedProps=e.pendingProps,a===null?Zn(e):q=a}function uu(e,a,t,l){it=Ml=null,Rs(a),iu=null,yo=0;var u=a.return;try{if(LL(e,u,a,t,H)){me=1,Ln(e,Ta(t,e.current)),q=null;return}}catch(o){if(u!==null)throw q=u,o;me=1,Ln(e,Ta(t,e.current)),q=null;return}a.flags&32768?(N||l===1?e=!0:Ou||(H&536870912)!==0?e=!1:(Rt=e=!0,(l===2||l===9||l===3||l===6)&&(l=qe.current,l!==null&&l.tag===13&&(l.flags|=16384))),av(a,e)):Zn(a)}function Zn(e){var a=e;do{if((a.flags&32768)!==0){av(a,Rt);return}e=a.return;var t=IL(a.alternate,a,ht);if(t!==null){q=t;return}if(a=a.sibling,a!==null){q=a;return}q=a=e}while(a!==null);me===0&&(me=5)}function av(e,a){do{var t=bL(e.alternate,e);if(t!==null){t.flags&=32767,q=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){q=e;return}q=e=t}while(e!==null);me=6,q=null}function up(e,a,t,l,u,o,f,n,d,p,v,L){e.cancelPendingCommit=null;do jn();while(ce!==0);if((V&6)!==0)throw Error(C(327));if(a!==null){if(a===e.current)throw Error(C(177));e===ae&&(q=ae=null,H=0),Il=a,Na=e,Wa=t,Xi=u,Qg=l,RL(e,a,t,f,n,d,L)}}function RL(e,a,t,l,u,o,f){var n=a.lanes|a.childLanes;if(Pi=n,n|=Ls,ox(e,t,n,l,u,o),pu=null,(t&335544064)===t?(mu=nL(e),l=10262):(mu=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,HL(on,function(){return ji(),null})):(e.callbackNode=null,e.callbackPriority=0),Cn=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=z.T,z.T=null,u=P.p,P.p=2,o=V,V|=4;try{wL(e,a,t)}finally{V=o,P.p=u,z.T=l}}ce=1,Cn?cu=l0(f,e.containerInfo,mu,Yi,Qi,EL,Zi,ji,BL,null,null):(Yi(),Qi(),Zi())}function BL(e){if(ce!==0){var a=Na.onRecoverableError;a(e,{componentStack:null})}}function EL(){ce===3&&(ce=0,_g(Il,Na),ce=4)}function Yi(){if(ce===1){ce=0;var e=Na,a=Il,t=Wa,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=z.T,z.T=null;var u=P.p;P.p=2;var o=V;V|=4;try{$u=In=!1,qg(a,e,t),t=$i;var f=vm(e.containerInfo),n=t.focusedElem,d=t.selectionRange;if(f!==n&&n&&n.ownerDocument&&gm(n.ownerDocument.documentElement,n)){if(d!==null&&xs(n)){var p=d.start,v=d.end;if(v===void 0&&(v=p),"selectionStart"in n)n.selectionStart=p,n.selectionEnd=Math.min(v,n.value.length);else{var L=n.ownerDocument||document,s=L&&L.defaultView||window;if(s.getSelection){var m=s.getSelection(),S=n.textContent.length,h=Math.min(d.start,S),b=d.end===void 0?h:Math.min(d.end,S);!m.extend&&h>b&&(f=b,b=h,h=f);var i=yc(n,h),r=yc(n,b);if(i&&r&&(m.rangeCount!==1||m.anchorNode!==i.node||m.anchorOffset!==i.offset||m.focusNode!==r.node||m.focusOffset!==r.offset)){var g=L.createRange();g.setStart(i.node,i.offset),m.removeAllRanges(),h>b?(m.addRange(g),m.extend(r.node,r.offset)):(g.setEnd(r.node,r.offset),m.addRange(g))}}}}for(L=[],m=n;m=m.parentNode;)m.nodeType===1&&L.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<L.length;n++){var y=L[n];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Tu=!!Wi,$i=Wi=null}finally{V=o,P.p=u,z.T=l}}e.current=a,ce=2}}function Qi(){if(ce===2){ce=0;var e=Na,a=Il,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=z.T,z.T=null;var l=P.p;P.p=2;var u=V;V|=4;try{Og(e,a.alternate,a)}finally{V=u,P.p=l,z.T=t}}ce=3}}function Zi(){if(ce===4||ce===3){ce=0;var e=cu;cu=null,Kh();var a=Na,t=Il,l=Wa,u=Qg,o=(l&335544064)===l?10262:10256;if((t.subtreeFlags&o)!==0||(t.flags&o)!==0?ce=5:(ce=0,Il=Na=null,tv(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(Ft=null),cs(l),t=t.stateNode,sa&&typeof sa.onCommitFiberRoot=="function")try{sa.onCommitFiberRoot(zo,t,void 0,(t.current.flags&128)===128)}catch{}if(u!==null){t=z.T,o=P.p,P.p=2,z.T=null;try{for(var f=a.onRecoverableError,n=0;n<u.length;n++){var d=u[n];f(d.value,{componentStack:d.stack})}}finally{z.T=t,P.p=o}}if(u=pu,f=mu,mu=null,u!==null&&(pu=null,f===null&&(f=[]),e!==null))for(d=0;d<u.length;d++)t=(0,u[d])(f),t!==void 0&&e.finished.finally(t);(Wa&3)!==0&&jn(),at(a),o=a.pendingLanes,(l&261930)!==0&&(o&42)!==0?a===Kf?po++:(po=0,Kf=a):(po=0,Kf=null),Ho(0,!1)}}function tv(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,No(a)))}function jn(){return cu!==null&&(cu.skipTransition(),cu=null),Yi(),Qi(),Zi(),ji()}function ji(){if(ce!==5)return!1;var e=Na,a=Pi;Pi=0;var t=cs(Wa),l=z.T,u=P.p;try{P.p=32>t?32:t,z.T=null,t=Xi,Xi=null;var o=Na,f=Wa;if(ce=0,Il=Na=null,Wa=0,(V&6)!==0)throw Error(C(331));var n=V;if(V|=4,Pg(o.current),Gg(o,o.current,f,t),V=n,Ho(0,!1),sa&&typeof sa.onPostCommitFiberRoot=="function")try{sa.onPostCommitFiberRoot(zo,o)}catch{}return!0}finally{P.p=u,z.T=l,tv(e,a)}}function op(e,a,t){a=Ta(t,a),a=Mi(e.stateNode,a,2),e=Ht(e,a,2),e!==null&&(Ro(e,2),at(e))}function j(e,a,t){if(e.tag===3)op(e,e,t);else for(;a!==null;){if(a.tag===3){op(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ft===null||!Ft.has(l))){e=Ta(t,e),t=hg(2),l=Ht(a,t,2),l!==null&&(xg(t,l,a,e),Ro(l,2),at(l));break}}a=a.return}}function Pd(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new ML;var u=new Set;l.set(a,u)}else u=l.get(a),u===void 0&&(u=new Set,l.set(a,u));u.has(t)||(js=!0,u.add(t),e=NL.bind(null,e,a,t),a.then(e,e))}function NL(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,ae===e&&(H&t)===t&&((me===4||me===3&&(H&62914560)===H&&300>ia()-Yn)&&(V&2)===0?Su(e,0):bn|=t,Lu===H&&(Lu=0)),at(e)}function lv(e,a){a===0&&(a=Qp()),e=Al(e,a),e!==null&&(Ro(e,a),at(e))}function UL(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),lv(e,t)}function qL(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(C(314))}l!==null&&l.delete(a),lv(e,t)}function HL(e,a){return ss(e,a)}var Cu=null,Yl=null,Ki=!1,Mn=!1,Xd=!1,Et=0;function at(e){e!==Yl&&e.next===null&&(Yl===null?Cu=Yl=e:Yl=Yl.next=e),Mn=!0,Ki||(Ki=!0,GL())}function Ho(e,a){if(!Xd&&Mn){Xd=!0;do for(var t=!1,l=Cu;l!==null;){if(!a)if(e!==0){var u=l.pendingLanes;if(u===0)var o=0;else{var f=l.suspendedLanes,n=l.pingedLanes;o=(1<<31-ra(42|e)+1)-1,o&=u&~(f&~n),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(t=!0,fp(l,o))}else o=H,o=On(l,l===ae?o:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(o&3)===0||Oo(l,o)||(t=!0,fp(l,o));l=l.next}while(t);Xd=!1}}function _L(){uv()}function uv(){Mn=Ki=!1;var e=0;Et!==0&&KL()&&(e=Et);for(var a=ia(),t=null,l=Cu;l!==null;){var u=l.next,o=ov(l,a);o===0?(l.next=null,t===null?Cu=u:t.next=u,u===null&&(Yl=t)):(t=l,(e!==0||(o&3)!==0)&&(Mn=!0)),l=u}ce!==0&&ce!==5||Ho(e,!1),Et!==0&&(Et=0)}function ov(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var f=31-ra(o),n=1<<f,d=u[f];d===-1?((n&t)===0||(n&l)!==0)&&(u[f]=ux(n,a)):d<=a&&(e.expiredLanes|=n),o&=~n}if(a=ae,t=H,t=On(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(Q===2||Q===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Id(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Oo(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&Id(l),cs(t)){case 2:case 8:t=Pp;break;case 32:t=on;break;case 268435456:t=Xp;break;default:t=on}return l=fv.bind(null,e),t=ss(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&Id(l),e.callbackPriority=2,e.callbackNode=null,2}function fv(e,a){if(ce!==0&&ce!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(jn()&&e.callbackNode!==t)return null;var l=H;return l=On(e,e===ae?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(jg(e,l,a),ov(e,ia()),e.callbackNode!=null&&e.callbackNode===t?fv.bind(null,e):null)}function fp(e,a){if(jn())return null;jg(e,a,!0)}function GL(){WL(function(){(V&6)!==0?ss(Vp,_L):uv()})}function Js(){if(Et===0){var e=Ll;e===0&&(e=hf,hf<<=1,(hf&261888)===0&&(hf=256)),Et=e}return Et}function np(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qf(e)}function FL(e,a,t,l,u){if(a==="submit"&&t&&t.stateNode===u){var o=np((u[aa]||null).action),f=l.submitter;f&&(a=(a=f[aa]||null)?np(a.formAction):f.getAttribute("formAction"),a!==null&&(o=a,f=null));var n=new Bn("action","action",null,l,u);e.push({event:n,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Et!==0){var d=new FormData(u,f);Ti(t,{pending:!0,data:d,method:u.method,action:o},null,d)}}else typeof o=="function"&&(n.preventDefault(),d=new FormData(u,f),Ti(t,{pending:!0,data:d,method:u.method,action:o},o,d))},currentTarget:u}]})}}for(Of=0;Of<gi.length;Of++)Rf=gi[Of],dp=Rf.toLowerCase(),ip=Rf[0].toUpperCase()+Rf.slice(1),Ua(dp,"on"+ip);var Rf,dp,ip,Of;Ua(xm,"onAnimationEnd");Ua(Lm,"onAnimationIteration");Ua(ym,"onAnimationStart");Ua("dblclick","onDoubleClick");Ua("focusin","onFocus");Ua("focusout","onBlur");Ua($x,"onTransitionRun");Ua(eL,"onTransitionStart");Ua(aL,"onTransitionCancel");Ua(Sm,"onTransitionEnd");vu("onMouseEnter",["mouseout","mouseover"]);vu("onMouseLeave",["mouseout","mouseover"]);vu("onPointerEnter",["pointerout","pointerover"]);vu("onPointerLeave",["pointerout","pointerover"]);wl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wl("onBeforeInput",["compositionend","keypress","textInput","paste"]);wl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VL=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Io));function nv(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],u=l.event;l=l.listeners;e:{var o=void 0;if(a)for(var f=l.length-1;0<=f;f--){var n=l[f],d=n.instance,p=n.currentTarget;if(n=n.listener,d!==o&&u.isPropagationStopped())break e;o=n,u.currentTarget=p;try{o(u)}catch(v){nn(v)}u.currentTarget=null,o=d}else for(f=0;f<l.length;f++){if(n=l[f],d=n.instance,p=n.currentTarget,n=n.listener,d!==o&&u.isPropagationStopped())break e;o=n,u.currentTarget=p;try{o(u)}catch(v){nn(v)}u.currentTarget=null,o=d}}}}function U(e,a){var t=a[lc];t===void 0&&(t=a[lc]=new Set);var l=e+"__bubble";t.has(l)||(dv(a,e,2,!1),t.add(l))}function Yd(e,a,t){var l=0;a&&(l|=4),dv(t,e,l,a)}var Bf="_reactListening"+Math.random().toString(36).slice(2);function Ws(e){if(!e[Bf]){e[Bf]=!0,$p.forEach(function(t){t!=="selectionchange"&&(VL.has(t)||Yd(t,!1,e),Yd(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Bf]||(a[Bf]=!0,Yd("selectionchange",!1,a))}}function dv(e,a,t,l){switch(Ov(a)){case 2:var u=E0;break;case 8:u=N0;break;default:u=or}t=u.bind(null,a,t,e),u=void 0,!ri||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(a,t,{capture:!0,passive:u}):e.addEventListener(a,t,!0):u!==void 0?e.addEventListener(a,t,{passive:u}):e.addEventListener(a,t,!1)}function Qd(e,a,t,l,u){var o=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var f=l.tag;if(f===3||f===4){var n=l.stateNode.containerInfo;if(n===u)break;if(f===4)for(f=l.return;f!==null;){var d=f.tag;if((d===3||d===4)&&f.stateNode.containerInfo===u)return;f=f.return}for(;n!==null;){if(f=il(n),f===null)return;if(d=f.tag,d===5||d===6||d===26||d===27){l=o=f;continue e}n=n.parentNode}}l=l.return}nm(function(){var p=o,v=ms(t),L=[];e:{var s=Cm.get(e);if(s!==void 0){var m=Bn,S=e;switch(e){case"keypress":if(_f(t)===0)break e;case"keydown":case"keyup":m=Dx;break;case"focusin":S="focus",m=Dd;break;case"focusout":S="blur",m=Dd;break;case"beforeblur":case"afterblur":m=Dd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=rc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Bx;break;case xm:case Lm:case ym:m=yx;break;case Sm:m=Nx;break;case"scroll":case"scrollend":m=gx;break;case"wheel":m=qx;break;case"copy":case"cut":case"paste":m=Cx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=pc;break;case"submit":m=Ox;break;case"toggle":case"beforetoggle":m=_x}var h=(a&4)!==0,b=!h&&(e==="scroll"||e==="scrollend"),i=h?s!==null?s+"Capture":null:s;h=[];for(var r=p,g;r!==null;){var y=r;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||i===null||(y=go(r,i),y!=null&&h.push(bo(r,y,g))),b)break;r=r.return}0<h.length&&(s=new m(s,S,null,t,v),L.push({event:s,listeners:h}))}}if((a&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",s=e==="mouseout"||e==="pointerout",m&&t!==si&&(S=t.relatedTarget||t.fromElement)&&(il(S)||S[Mu]))break e;(s||m)&&(S=v.window===v?v:(m=v.ownerDocument)?m.defaultView||m.parentWindow:window,s?(m=t.relatedTarget||t.toElement,s=p,m=m?il(m):null,m!==null&&(b=ko(m),h=m.tag,m!==b||h!==5&&h!==27&&h!==6)&&(m=null)):(s=null,m=p),s!==m&&(h=rc,y="onMouseLeave",i="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(h=pc,y="onPointerLeave",i="onPointerEnter",r="pointer"),b=s==null?S:Ju(s),g=m==null?S:Ju(m),S=new h(y,r+"leave",s,t,v),S.target=b,S.relatedTarget=g,y=null,il(v)===p&&(h=new h(i,r+"enter",m,t,v),h.target=g,h.relatedTarget=b,y=h),b=y,h=s&&m?Wd(s,m,PL):null,s!==null&&sp(L,S,s,h,!1),m!==null&&b!==null&&sp(L,b,m,h,!0)))}e:{if(s=p?Ju(p):window,m=s.nodeName&&s.nodeName.toLowerCase(),m==="select"||m==="input"&&s.type==="file")var x=hc;else if(vc(s))if(pm)x=Kx;else{x=Zx;var T=Qx}else m=s.nodeName,!m||m.toLowerCase()!=="input"||s.type!=="checkbox"&&s.type!=="radio"?p&&ps(p.elementType)&&(x=hc):x=jx;if(x&&(x=x(e,p))){cm(L,x,t,v);break e}T&&T(e,s,p)}switch(T=p?Ju(p):window,e){case"focusin":(vc(T)||T.contentEditable==="true")&&(Wl=T,pi=p,to=null);break;case"focusout":to=pi=Wl=null;break;case"mousedown":mi=!0;break;case"contextmenu":case"mouseup":case"dragend":mi=!1,Sc(L,t,v);break;case"selectionchange":if(Wx)break;case"keydown":case"keyup":Sc(L,t,v)}var w;if(hs)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else Jl?sm(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(im&&t.locale!=="ko"&&(Jl||A!=="onCompositionStart"?A==="onCompositionEnd"&&Jl&&(w=dm()):(zt=v,gs="value"in zt?zt.value:zt.textContent,Jl=!0)),T=Dn(p,A),0<T.length&&(A=new cc(A,e,null,t,v),L.push({event:A,listeners:T}),w?A.data=w:(w=rm(t),w!==null&&(A.data=w)))),(w=Fx?Vx(e,t):Px(e,t))&&(A=Dn(p,"onBeforeInput"),0<A.length&&(T=new cc("onBeforeInput","beforeinput",null,t,v),L.push({event:T,listeners:A}),T.data=w)),FL(L,e,p,t,v)}nv(L,a)})}function bo(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Dn(e,a){for(var t=a+"Capture",l=[];e!==null;){var u=e,o=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||o===null||(u=go(e,t),u!=null&&l.unshift(bo(e,u,o)),u=go(e,a),u!=null&&l.push(bo(e,u,o))),e.tag===3)return l;e=e.return}return[]}function PL(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sp(e,a,t,l,u){for(var o=a._reactName,f=[];t!==null&&t!==l;){var n=t,d=n.alternate,p=n.stateNode;if(n=n.tag,d!==null&&d===l)break;n!==5&&n!==26&&n!==27||p===null||(d=p,u?(p=go(t,o),p!=null&&f.unshift(bo(t,p,d))):u||(p=go(t,o),p!=null&&f.push(bo(t,p,d)))),t=t.return}f.length!==0&&e.push({event:a,listeners:f})}var XL=/\r\n?/g,YL=/\u0000|\uFFFD/g;function rp(e){return(typeof e=="string"?e:""+e).replace(XL,`
`).replace(YL,"")}function iv(e,a){return a=rp(a),rp(e)===a}function Z(e,a,t,l,u,o){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||hu(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&hu(e,""+l);else return;break;case"className":yf(e,"class",l);break;case"tabIndex":yf(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":yf(e,t,l);break;case"style":fm(e,l,o);return;case"data":if(a!=="object"){yf(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=qf(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(t==="formAction"?(a!=="input"&&Z(e,a,"name",u.name,u,null),Z(e,a,"formEncType",u.formEncType,u,null),Z(e,a,"formMethod",u.formMethod,u,null),Z(e,a,"formTarget",u.formTarget,u,null)):(Z(e,a,"encType",u.encType,u,null),Z(e,a,"method",u.method,u,null),Z(e,a,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=qf(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=Za);return;case"onScroll":l!=null&&U("scroll",e);return;case"onScrollEnd":l!=null&&U("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(C(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(C(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=qf(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":U("beforetoggle",e),U("toggle",e),Uf(e,"popover",l);break;case"xlinkActuate":ft(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ft(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ft(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ft(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ft(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ft(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ft(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ft(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ft(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Uf(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=px.get(t)||t,Uf(e,t,l);else return}F=!0}function Ji(e,a,t,l,u,o){switch(t){case"style":fm(e,l,o);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(C(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(C(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")hu(e,l);else if(typeof l=="number"||typeof l=="bigint")hu(e,""+l);else return;break;case"onScroll":l!=null&&U("scroll",e);return;case"onScrollEnd":l!=null&&U("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Za);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!em.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),o=t.slice(2,u?t.length-7:void 0),a=e[aa]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(o,a,u),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(o,l,u);break e}F=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):Uf(e,t,l)}return}F=!0}function Ue(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":U("error",e),U("load",e);var l=!1,u=!1,o;for(o in t)if(t.hasOwnProperty(o)){var f=t[o];if(f!=null)switch(o){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(C(137,a));default:Z(e,a,o,f,t,null)}}u&&Z(e,a,"srcSet",t.srcSet,t,null),l&&Z(e,a,"src",t.src,t,null);return;case"input":U("invalid",e);var n=o=f=u=null,d=null,p=null;for(l in t)if(t.hasOwnProperty(l)){var v=t[l];if(v!=null)switch(l){case"name":u=v;break;case"type":f=v;break;case"checked":d=v;break;case"defaultChecked":p=v;break;case"value":o=v;break;case"defaultValue":n=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(C(137,a));break;default:Z(e,a,l,v,t,null)}}lm(e,o,n,d,p,f,u,!1);return;case"select":U("invalid",e),l=f=o=null;for(u in t)if(t.hasOwnProperty(u)&&(n=t[u],n!=null))switch(u){case"value":o=n;break;case"defaultValue":f=n;break;case"multiple":l=n;default:Z(e,a,u,n,t,null)}a=o,t=f,e.multiple=!!l,a!=null?fu(e,!!l,a,!1):t!=null&&fu(e,!!l,t,!0);return;case"textarea":U("invalid",e),o=u=l=null;for(f in t)if(t.hasOwnProperty(f)&&(n=t[f],n!=null))switch(f){case"value":l=n;break;case"defaultValue":u=n;break;case"children":o=n;break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(C(91));break;default:Z(e,a,f,n,t,null)}om(e,l,u,o);return;case"option":for(d in t)if(t.hasOwnProperty(d)&&(l=t[d],l!=null))switch(d){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Z(e,a,d,l,t,null)}return;case"dialog":U("beforetoggle",e),U("toggle",e),U("cancel",e),U("close",e);break;case"iframe":case"object":U("load",e);break;case"video":case"audio":for(l=0;l<Io.length;l++)U(Io[l],e);break;case"image":U("error",e),U("load",e);break;case"details":U("toggle",e);break;case"embed":case"source":case"link":U("error",e),U("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in t)if(t.hasOwnProperty(p)&&(l=t[p],l!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(C(137,a));default:Z(e,a,p,l,t,null)}return;default:if(ps(a)){for(v in t)t.hasOwnProperty(v)&&(l=t[v],l!==void 0&&Ji(e,a,v,l,t,void 0));return}}for(n in t)t.hasOwnProperty(n)&&(l=t[n],l!=null&&Z(e,a,n,l,t,null))}var QL={};function ZL(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,o=null,f=null,n=null,d=null,p=null,v=null;for(m in t){var L=t[m];if(t.hasOwnProperty(m)&&L!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":d=L;default:l.hasOwnProperty(m)||Z(e,a,m,null,l,L)}}for(var s in l){var m=l[s];if(L=t[s],l.hasOwnProperty(s)&&(m!=null||L!=null))switch(s){case"type":m!==L&&(F=!0),o=m;break;case"name":m!==L&&(F=!0),u=m;break;case"checked":m!==L&&(F=!0),p=m;break;case"defaultChecked":m!==L&&(F=!0),v=m;break;case"value":m!==L&&(F=!0),f=m;break;case"defaultValue":m!==L&&(F=!0),n=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(C(137,a));break;default:m!==L&&Z(e,a,s,m,l,L)}}ii(e,f,n,d,p,v,o,u);return;case"select":m=f=n=s=null;for(o in t)if(d=t[o],t.hasOwnProperty(o)&&d!=null)switch(o){case"value":break;case"multiple":m=d;default:l.hasOwnProperty(o)||Z(e,a,o,null,l,d)}for(u in l)if(o=l[u],d=t[u],l.hasOwnProperty(u)&&(o!=null||d!=null))switch(u){case"value":o!==d&&(F=!0),s=o;break;case"defaultValue":o!==d&&(F=!0),n=o;break;case"multiple":o!==d&&(F=!0),f=o;default:o!==d&&Z(e,a,u,o,l,d)}a=n,t=f,l=m,s!=null?fu(e,!!t,s,!1):!!l!=!!t&&(a!=null?fu(e,!!t,a,!0):fu(e,!!t,t?[]:"",!1));return;case"textarea":m=s=null;for(n in t)if(u=t[n],t.hasOwnProperty(n)&&u!=null&&!l.hasOwnProperty(n))switch(n){case"value":break;case"children":break;default:Z(e,a,n,null,l,u)}for(f in l)if(u=l[f],o=t[f],l.hasOwnProperty(f)&&(u!=null||o!=null))switch(f){case"value":u!==o&&(F=!0),s=u;break;case"defaultValue":u!==o&&(F=!0),m=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(C(91));break;default:u!==o&&Z(e,a,f,u,l,o)}um(e,s,m);return;case"option":for(var S in t)if(s=t[S],t.hasOwnProperty(S)&&s!=null&&!l.hasOwnProperty(S))switch(S){case"selected":e.selected=!1;break;default:Z(e,a,S,null,l,s)}for(d in l)if(s=l[d],m=t[d],l.hasOwnProperty(d)&&s!==m&&(s!=null||m!=null))switch(d){case"selected":s!==m&&(F=!0),e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Z(e,a,d,s,l,m)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var h in t)s=t[h],t.hasOwnProperty(h)&&s!=null&&!l.hasOwnProperty(h)&&Z(e,a,h,null,l,s);for(p in l)if(s=l[p],m=t[p],l.hasOwnProperty(p)&&s!==m&&(s!=null||m!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(C(137,a));break;default:Z(e,a,p,s,l,m)}return;default:if(ps(a)){for(var b in t)s=t[b],t.hasOwnProperty(b)&&s!==void 0&&!l.hasOwnProperty(b)&&Ji(e,a,b,void 0,l,s);for(v in l)s=l[v],m=t[v],!l.hasOwnProperty(v)||s===m||s===void 0&&m===void 0||Ji(e,a,v,s,l,m);return}}for(var i in t)s=t[i],t.hasOwnProperty(i)&&s!=null&&!l.hasOwnProperty(i)&&Z(e,a,i,null,l,s);for(L in l)s=l[L],m=t[L],!l.hasOwnProperty(L)||s===m||s==null&&m==null||Z(e,a,L,s,l,m)}function cp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jL(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],o=u.transferSize,f=u.initiatorType,n=u.duration;if(o&&n&&cp(f)){for(f=0,n=u.responseEnd,l+=1;l<t.length;l++){var d=t[l],p=d.startTime;if(p>n)break;var v=d.transferSize,L=d.initiatorType;v&&cp(L)&&(d=d.responseEnd,f+=v*(d<n?1:(n-p)/(d-p)))}if(--l,a+=8*(o+f)/(u.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wi=null,$i=null;function wo(e){return e.nodeType===9?e:e.ownerDocument}function pp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sv(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function rv(e,a,t,l){return t=wo(t).createElement(e),t[Re]=l,t[aa]=a,Ue(t,e,a),Me(t),t}function es(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Zd=null;function KL(){var e=window.event;return e&&e.type==="popstate"?e===Zd?!1:(Zd=e,!0):(Zd=null,!1)}var $s=typeof setTimeout=="function"?setTimeout:void 0,JL=typeof clearTimeout=="function"?clearTimeout:void 0,mp=typeof Promise=="function"?Promise:void 0,gp=typeof requestAnimationFrame=="function"?requestAnimationFrame:$s,WL=typeof queueMicrotask=="function"?queueMicrotask:typeof mp<"u"?function(e){return mp.resolve(null).then(e).catch($L)}:$s;function $L(e){setTimeout(function(){throw e})}function Wt(e){return e==="head"}function vp(e,a){var t=a,l=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(u),Au(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")Kd(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Kd(t);for(var o=t.firstChild;o;){var f=o.nextSibling,n=o.nodeName;o[Bo]||n==="SCRIPT"||n==="STYLE"||n==="LINK"&&o.rel.toLowerCase()==="stylesheet"||t.removeChild(o),o=f}}else t==="body"&&Kd(e.ownerDocument.body);t=u}while(t);Au(a)}function hp(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function cv(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var u=l=0;u<a.length;u++){var o=a[u];0<o.width&&0<o.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function pv(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function mv(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function as(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return mv(a,t,e)}function e0(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return mv(a,t,e)}function a0(e){return e.documentElement.clientHeight}function t0(e){this.addEventListener("load",e),this.addEventListener("error",e)}function l0(e,a,t,l,u,o,f,n,d){var p=a.nodeType===9?a:a.ownerDocument;try{var v=p.startViewTransition({update:function(){var s=p.defaultView,m=s.navigation&&s.navigation.transition,S=p.fonts.status;l();var h=[];if(S==="loaded"&&(a0(p),p.fonts.status==="loading"&&h.push(p.fonts.ready)),S=h.length,e!==null)for(var b=e.suspenseyImages,i=0,r=0;r<b.length;r++){var g=b[r];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<s.innerHeight&&y.left<s.innerWidth){if(i+=Tv(g),i>$f){h.length=S;break}g=new Promise(t0.bind(g)),h.push(g)}}}if(0<h.length)return s=Promise.race([Promise.all(h),new Promise(function(x){return setTimeout(x,500)})]).then(u,u),(m?Promise.allSettled([m.finished,s]):s).then(o,o);if(u(),m)return m.finished.then(o,o);o()},types:t});p.__reactViewTransition=v;var L=[];return v.ready.then(function(){for(var s=p.documentElement.getAnimations({subtree:!0}),m=0;m<s.length;m++){var S=s[m],h=S.effect,b=h.pseudoElement;if(b!=null&&b.startsWith("::view-transition")){L.push(S),S=h.getKeyframes();for(var i=b=void 0,r=!0,g=0;g<S.length;g++){var y=S[g],x=y.width;if(b===void 0)b=x;else if(b!==x){r=!1;break}if(x=y.height,i===void 0)i=x;else if(i!==x){r=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}r&&b!==void 0&&i!==void 0&&(h.setKeyframes(S),r=getComputedStyle(h.target,h.pseudoElement),r.width!==b||r.height!==i)&&(r=S[0],r.width=b,r.height=i,r=S[S.length-1],r.width=b,r.height=i,h.setKeyframes(S))}}f()},function(s){p.__reactViewTransition===v&&(p.__reactViewTransition=null);try{if(typeof s=="object"&&s!==null)switch(s.name){case"InvalidStateError":(s.message==="View transition was skipped because document visibility state is hidden."||s.message==="Skipping view transition because document visibility state has become hidden."||s.message==="Skipping view transition because viewport size changed."||s.message==="Transition was aborted because of invalid state")&&(s=null)}s!==null&&d(s)}finally{l(),u(),f()}}),v.finished.finally(function(){for(var s=0;s<L.length;s++)L[s].cancel();p.__reactViewTransition===v&&(p.__reactViewTransition=null),n()}),v}catch{return l(),u(),f(),null}}function sl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}sl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:te({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};sl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],u=0;u<t.length;u++){var o=t[u].effect;o!==null&&o.target===e&&o.pseudoElement===a&&l.push(t[u])}return l};sl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function gv(e){return{name:e,group:new sl("group",e),imagePair:new sl("image-pair",e),old:new sl("old",e),new:new sl("new",e)}}function ma(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ma.prototype.addEventListener=function(e,a,t){var l=null,u=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(vv(o,e,a,t)===-1){var f=this,n=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(n=function(d){f.removeEventListener(e,a,t),typeof a=="function"?a.call(this,d):a.handleEvent(d)}),l!==null&&(u=f.removeEventListener.bind(f,e,a,t),l.addEventListener("abort",u,{once:!0}),u=l.removeEventListener.bind(l,"abort",u)),l=Iu(t),o.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:n,cleanup:u}),ea(this._fragmentFiber.child,!1,u0,e,n,l)}this._eventListeners=o}};function u0(e,a,t,l){return Ie(e).addEventListener(a,t,l),!1}ma.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=vv(l,e,a,t),a!==-1)){var u=l[a];t=u.attachedListener;var o=u.cleanup;u=Iu(u.optionsOrUseCapture),ea(this._fragmentFiber.child,!1,o0,e,t,u),l.splice(a,1),o!==null&&o()}};function o0(e,a,t,l){return Ie(e).removeEventListener(a,t,l),!1}function Iu(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function xp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function vv(e,a,t,l){if(e.length===0)return-1;l=xp(l);for(var u=0;u<e.length;u++){var o=e[u];if(o.type===a&&o.listener===t&&xp(o.optionsOrUseCapture)===l)return u}return-1}ma.prototype.dispatchEvent=function(e){var a=bl(this._fragmentFiber);if(a===null)return!0;a=Ie(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var u=0;u<t.length;u++){var o=t[u];l.addEventListener(o.type,o.attachedListener,Iu(o.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(u=0;u<t.length;u++)o=t[u],l.removeEventListener(o.type,o.attachedListener,Iu(o.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)};ma.prototype.focus=function(e){ea(this._fragmentFiber.child,!0,hv,e,void 0,void 0)};function hv(e,a){return e.tag===6?!1:(e=Ie(e),h0(e,a))}ma.prototype.focusLast=function(e){var a=[];ea(this._fragmentFiber.child,!0,er,a,void 0,void 0);for(var t=a.length-1;0<=t&&!hv(a[t],e);t--);};function er(e,a){return a.push(e),!1}ma.prototype.blur=function(){var e=bl(this._fragmentFiber);e!==null&&(e=Ie(e),e=wo(e).activeElement,e!==null&&ea(this._fragmentFiber.child,!1,f0,e,void 0,void 0))};function f0(e,a){return e.tag===6?!1:(e=Ie(e),e===a||e.contains(a)?(a.blur(),!0):!1)}ma.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ea(this._fragmentFiber.child,!1,n0,e,void 0,void 0)};function n0(e,a){return e.tag===6||(e=Ie(e),a.observe(e)),!1}ma.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),ea(this._fragmentFiber.child,!1,d0,e,void 0,void 0);for(var t=a=0;t<Ea.length;t++){var l=Ea[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Ea[a++]=l}Ea.length=a}};function d0(e,a){return e.tag===6||(e=Ie(e),a.unobserve(e)),!1}var Ea=[],jd=!1;function i0(e,a,t){Ea.push({fragmentInstance:e,observer:a,instance:t}),jd||(jd=!0,x0(function(){jd=!1;var l=Ea;Ea=[];for(var u=0;u<l.length;u++){var o=l[u];o.observer.unobserve(o.instance)}}))}ma.prototype.getClientRects=function(){var e=[];return ea(this._fragmentFiber.child,!1,s0,e,void 0,void 0),e};function s0(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=Ie(e),a.push.apply(a,e.getClientRects());return!1}ma.prototype.getRootNode=function(e){var a=bl(this._fragmentFiber);return a===null?this:Ie(a).getRootNode(e)};ma.prototype.compareDocumentPosition=function(e){var a=bl(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];ea(this._fragmentFiber.child,!1,er,t,void 0,void 0);var l=Ie(a);if(t.length===0){if(t=l,Jr(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var u=l=t.compareDocumentPosition(e);return t===e?u=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Hp(a)[1],t===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=Ie(t).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=Ie(t[0]),u=Ie(t[t.length-1]);var o=Jr(this._fragmentFiber)?a.parentElement:l;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var f=a.compareDocumentPosition(e),n=u.compareDocumentPosition(e),d=f&Node.DOCUMENT_POSITION_CONTAINED_BY||n&Node.DOCUMENT_POSITION_CONTAINED_BY;return n=l&&o&&f&Node.DOCUMENT_POSITION_FOLLOWING&&n&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||o&&u===e||d||n?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!o&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:f,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||r0(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function r0(e,a,t,l,u){var o=il(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){t=!0;break e}o=o.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=u.ownerDocument,u===o||u===o.documentElement||u===o.body;e:{for(o=a,a=bl(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===t)&&(a=Wd(t,o,Wr),a===null?a=!1:(ea(a,!0,Gh,o,t),o=Ql,Ql=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===l)&&(a=Wd(l,o,Wr),a===null?a=!1:(ea(a,!0,Fh,o,l),o=Ql,Jd=Ql=null,a=o!==null)),a):!1}function Lp(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ma.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(C(566));var a=[];ea(this._fragmentFiber.child,!1,er,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=Hp(this._fragmentFiber);if(l=t?l[1]||l[0]||bl(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=Ie(l),Lp(e,t);return}if(l=Ie(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var u=a[l];u.tag===6?(u=Ie(u),Lp(u,t)):Ie(u).scrollIntoView(e),l+=t?-1:1}};function c0(e,a){return e=Ie(e),xv(e,a),!1}function xv(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Lv(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.addEventListener(u.type,u.attachedListener,Iu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){for(var f=0,n=0;n<Ea.length;n++){var d=Ea[n];(d.fragmentInstance!==a||d.observer!==o||d.instance!==e)&&(Ea[f++]=d)}Ea.length=f,o.observe(e)}),xv(e,a))}function p0(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.removeEventListener(u.type,u.attachedListener,Iu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){typeof o.rootMargin=="string"?i0(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function ts(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":ts(t),Rn(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function m0(e,a,t,l){for(;e.nodeType===1;){var u=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Bo])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Ma(e.nextSibling),e===null)break}return null}function g0(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ma(e.nextSibling),e===null))return null;return e}function yv(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ma(e.nextSibling),e===null))return null;return e}function ls(e){return e.data==="$?"||e.data==="$~"}function ar(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function v0(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ma(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var us=null;function yp(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Ma(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Sp(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function h0(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function x0(e){gp(function(){gp(function(a){return e(a)})})}function Sv(e,a,t){switch(a=wo(t),e){case"html":if(e=a.documentElement,!e)throw Error(C(452));return e;case"head":if(e=a.head,!e)throw Error(C(453));return e;case"body":if(e=a.body,!e)throw Error(C(454));return e;default:throw Error(C(451))}}function Cv(e,a,t){for(var l in t){var u=t[l];t.hasOwnProperty(l)&&u!=null&&Z(e,a,l,null,QL,u)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Za&&(e.onclick=null),Rn(e)}function Kd(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Rn(e)}var Da=new Map,Cp=new Set;function To(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var yt=P.d;P.d={f:L0,r:y0,D:S0,C:C0,L:I0,m:b0,X:T0,S:w0,M:A0};function L0(){var e=yt.f(),a=Qn();return e||a}function y0(e){var a=Du(e);a!==null&&a.tag===5&&a.type==="form"?fg(a):yt.r(e)}var Ru=typeof document>"u"?null:document;function Iv(e,a,t){var l=Ru;if(l&&typeof a=="string"&&a){var u=wa(a);u='link[rel="'+e+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),Cp.has(u)||(Cp.add(u),e={rel:e,crossOrigin:t,href:a},l.querySelector(u)===null&&(a=l.createElement("link"),Ue(a,"link",e),Me(a),l.head.appendChild(a)))}}function S0(e){yt.D(e),Iv("dns-prefetch",e,null)}function C0(e,a){yt.C(e,a),Iv("preconnect",e,a)}function I0(e,a,t){yt.L(e,a,t);var l=Ru;if(l&&e&&a){var u='link[rel="preload"][as="'+wa(a)+'"]';a==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+wa(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+wa(t.imageSizes)+'"]')):u+='[href="'+wa(e)+'"]';var o=u;switch(a){case"style":o=bu(e);break;case"script":o=Bu(e)}if(!(Da.has(o)||(e=te({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Da.set(o,e),l.querySelector(u)!==null||a==="style"&&l.querySelector(_o(o))||a==="script"&&l.querySelector(Go(o))))){var f=l.createElement("link");Ue(f,"link",e),a==="style"&&(f[fn]=!0,f.onload=f.onerror=function(){Wp(f)}),Me(f),l.head.appendChild(f)}}}function b0(e,a){yt.m(e,a);var t=Ru;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",u='link[rel="modulepreload"][as="'+wa(l)+'"][href="'+wa(e)+'"]',o=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Bu(e)}if(!Da.has(o)&&(e=te({rel:"modulepreload",href:e},a),Da.set(o,e),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Go(o)))return}l=t.createElement("link"),Ue(l,"link",e),Me(l),t.head.appendChild(l)}}}function w0(e,a,t){yt.S(e,a,t);var l=Ru;if(l&&e){var u=ou(l).hoistableStyles,o=bu(e);a=a||"default";var f=u.get(o);if(!f){var n={loading:0,preload:null};if(f=l.querySelector(_o(o)))n.loading=5;else{e=te({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Da.get(o))&&tr(e,t);var d=f=l.createElement("link");Me(d),Ue(d,"link",e),d._p=new Promise(function(p,v){d.onload=p,d.onerror=v}),d.addEventListener("load",function(){n.loading|=1}),d.addEventListener("error",function(){n.loading|=2}),n.loading|=4,Jf(f,a,l)}f={type:"stylesheet",instance:f,count:1,state:n},u.set(o,f)}}}function T0(e,a){yt.X(e,a);var t=Ru;if(t&&e){var l=ou(t).hoistableScripts,u=Bu(e),o=l.get(u);o||(o=t.querySelector(Go(u)),o||(e=te({src:e,async:!0},a),(a=Da.get(u))&&lr(e,a),o=t.createElement("script"),Me(o),Ue(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function A0(e,a){yt.M(e,a);var t=Ru;if(t&&e){var l=ou(t).hoistableScripts,u=Bu(e),o=l.get(u);o||(o=t.querySelector(Go(u)),o||(e=te({src:e,async:!0,type:"module"},a),(a=Da.get(u))&&lr(e,a),o=t.createElement("script"),Me(o),Ue(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function Ip(e,a,t,l){var u=(u=Nt.current)?To(u):null;if(!u)throw Error(C(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=bu(t.href),a=ou(u).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=bu(t.href);var o=ou(u).hoistableStyles,f=o.get(e);if(f||(u=u.ownerDocument||u,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,f),(o=u.querySelector(_o(e)))?o._p||(f.instance=o,f.state.loading=5):(o=Da.get(e),o||(o={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Da.set(e,o)),M0(u,e,o,f.state))),a&&l===null)throw Error(C(528,""));return f}if(a&&l!==null)throw Error(C(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=Bu(t),a=ou(u).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(C(444,e))}}function bu(e){return'href="'+wa(e)+'"'}function _o(e){return'link[rel="stylesheet"]['+e+"]"}function bv(e){return te({},e,{"data-precedence":e.precedence,precedence:null})}function M0(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[fn]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[fn]=!0,a.onload=a.onerror=Wp.bind(null,a),Ue(a,"link",t),Me(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function Bu(e){return'[src="'+wa(e)+'"]'}function Go(e){return"script[async]"+e}function bp(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+wa(t.href)+'"]');if(l)return a.instance=l,Me(l),l;var u=te({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Me(l),Ue(l,"style",u),Jf(l,t.precedence,e),a.instance=l;case"stylesheet":u=bu(t.href);var o=e.querySelector(_o(u));if(o)return a.state.loading|=4,a.instance=o,Me(o),o;l=bv(t),(u=Da.get(u))&&tr(l,u),o=(e.ownerDocument||e).createElement("link"),Me(o);var f=o;return f._p=new Promise(function(n,d){f.onload=n,f.onerror=d}),Ue(o,"link",l),a.state.loading|=4,Jf(o,t.precedence,e),a.instance=o;case"script":return o=Bu(t.src),(u=e.querySelector(Go(o)))?(a.instance=u,Me(u),u):(l=t,(u=Da.get(o))&&(l=te({},t),lr(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),Me(u),Ue(u,"link",l),e.head.appendChild(u),a.instance=u);case"void":return null;default:throw Error(C(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Jf(l,t.precedence,e));return a.instance}function Jf(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,o=u,f=0;f<l.length;f++){var n=l[f];if(n.dataset.precedence===a)o=n;else if(o!==u)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function tr(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function lr(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Wf=null;function wp(e,a,t){if(Wf===null){var l=new Map,u=Wf=new Map;u.set(t,l)}else u=Wf,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),u=0;u<t.length;u++){var o=t[u];if(!(o[Bo]||o[Re]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var f=o.getAttribute(a)||"";f=e+f;var n=l.get(f);n?n.push(o):l.set(f,[o])}}return l}function os(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function D0(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Tp(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function wv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Tv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ap(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=Tv(a),e.suspenseyImages.push(a)),e=O0.bind(e),a.decode().then(e,e))}function k0(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=bu(l.href),o=a.querySelector(_o(u));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Ao.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=o,Me(o);return}o=a.ownerDocument||a,l=bv(l),(u=Da.get(u))&&tr(l,u),o=o.createElement("link"),Me(o);var f=o;f._p=new Promise(function(n,d){f.onload=n,f.onerror=d}),Ue(o,"link",l),t.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Ao.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var $f=0;function z0(e,a){return e.stylesheets&&e.count===0&&en(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&en(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&$f===0&&($f=62500*jL());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&en(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>$f?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Av(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)en(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function Ao(){this.count--,Av(this)}function O0(){this.imgCount--,Av(this)}var kn=null;function en(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,kn=new Map,a.forEach(R0,e),kn=null,Ao.call(e))}function R0(e,a){if(!(a.state.loading&4)){var t=kn.get(e);if(t)var l=t.get(null);else{t=new Map,kn.set(e,t);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<u.length;o++){var f=u[o];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(t.set(f.dataset.precedence,f),l=f)}l&&t.set(null,l)}u=a.instance,f=u.getAttribute("data-precedence"),o=t.get(f)||l,o===l&&t.set(null,u),t.set(f,u),this.count++,l=Ao.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),o?o.parentNode.insertBefore(u,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),a.state.loading|=4}}var wu={$$typeof:Qa,Provider:null,Consumer:null,_currentValue:rl,_currentValue2:rl,_threadCount:0};function B0(e,a,t,l,u,o,f,n,d){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bd(0),this.hiddenUpdates=bd(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=o,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=d,this.transitionTypes=null,this.incompleteTransitions=new Map}function Mv(e,a,t,l,u,o,f,n,d,p,v,L){return e=new B0(e,a,t,f,d,p,v,L,n),a=1,o===!0&&(a|=24),o=We(3,null,null,a),e.current=o,o.stateNode=e,a=Is(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:l,isDehydrated:t,cache:a},Ts(o),e}function Dv(e){return e?(e=au,e):au}function kv(e,a,t,l,u,o){u=Dv(u),l.context===null?l.context=u:l.pendingContext=u,l=qt(a),l.payload={element:t},o=o===void 0?null:o,o!==null&&(l.callback=o),t=Ht(e,l,a),t!==null&&($e(t,e,a),uo(t,e,a))}function Mp(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function ur(e,a){Mp(e,a),(e=e.alternate)&&Mp(e,a)}function zv(e){if(e.tag===13||e.tag===31){var a=Al(e,67108864);a!==null&&$e(a,e,67108864),ur(e,67108864)}}function Dp(e){if(e.tag===13||e.tag===31){var a=ca();a=rs(a);var t=Al(e,a);t!==null&&$e(t,e,a),ur(e,a)}}var Tu=!0;function E0(e,a,t,l){var u=z.T;z.T=null;var o=P.p;try{P.p=2,or(e,a,t,l)}finally{P.p=o,z.T=u}}function N0(e,a,t,l){var u=z.T;z.T=null;var o=P.p;try{P.p=8,or(e,a,t,l)}finally{P.p=o,z.T=u}}function or(e,a,t,l){if(Tu){var u=fs(l);if(u===null)Qd(e,a,l,zn,t),kp(e,l);else if(q0(u,e,a,t,l))l.stopPropagation();else if(kp(e,l),a&4&&-1<U0.indexOf(e)){for(;u!==null;){var o=Du(u);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var f=fl(o.pendingLanes);if(f!==0){var n=o;for(n.pendingLanes|=2,n.entangledLanes|=2;f;){var d=1<<31-ra(f);n.entanglements[1]|=d,f&=~d}at(o),(V&6)===0&&(wn=ia()+500,Ho(0,!1))}}break;case 31:case 13:n=Al(o,2),n!==null&&$e(n,o,2),Qn(),ur(o,2)}if(o=fs(l),o===null&&Qd(e,a,l,zn,t),o===u)break;u=o}u!==null&&l.stopPropagation()}else Qd(e,a,l,null,t)}}function fs(e){return e=ms(e),fr(e)}var zn=null;function fr(e){if(zn=null,e=il(e),e!==null){var a=ko(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=Np(a),e!==null)return e;e=null}else if(t===31){if(e=Up(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return zn=e,null}function Ov(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Jh()){case Vp:return 2;case Pp:return 8;case on:case Wh:return 32;case Xp:return 268435456;default:return 32}default:return 32}}var ns=!1,Vt=null,Pt=null,Xt=null,Mo=new Map,Do=new Map,Dt=[],U0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kp(e,a){switch(e){case"focusin":case"focusout":Vt=null;break;case"dragenter":case"dragleave":Pt=null;break;case"mouseover":case"mouseout":Xt=null;break;case"pointerover":case"pointerout":Mo.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Do.delete(a.pointerId)}}function Qu(e,a,t,l,u,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:o,targetContainers:[u]},a!==null&&(a=Du(a),a!==null&&zv(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,u!==null&&a.indexOf(u)===-1&&a.push(u),e)}function q0(e,a,t,l,u){switch(a){case"focusin":return Vt=Qu(Vt,e,a,t,l,u),!0;case"dragenter":return Pt=Qu(Pt,e,a,t,l,u),!0;case"mouseover":return Xt=Qu(Xt,e,a,t,l,u),!0;case"pointerover":var o=u.pointerId;return Mo.set(o,Qu(Mo.get(o)||null,e,a,t,l,u)),!0;case"gotpointercapture":return o=u.pointerId,Do.set(o,Qu(Do.get(o)||null,e,a,t,l,u)),!0}return!1}function Rv(e){var a=il(e.target);if(a!==null){var t=ko(a);if(t!==null){if(a=t.tag,a===13){if(a=Np(t),a!==null){e.blockedOn=a,tc(e.priority,function(){Dp(t)});return}}else if(a===31){if(a=Up(t),a!==null){e.blockedOn=a,tc(e.priority,function(){Dp(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function an(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=fs(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);si=l,t.target.dispatchEvent(l),si=null}else return a=Du(t),a!==null&&zv(a),e.blockedOn=t,!1;a.shift()}return!0}function zp(e,a,t){an(e)&&t.delete(a)}function H0(){ns=!1,Vt!==null&&an(Vt)&&(Vt=null),Pt!==null&&an(Pt)&&(Pt=null),Xt!==null&&an(Xt)&&(Xt=null),Mo.forEach(zp),Do.forEach(zp)}function Ef(e,a){e.blockedOn===a&&(e.blockedOn=null,ns||(ns=!0,be.unstable_scheduleCallback(be.unstable_NormalPriority,H0)))}var Nf=null;function Op(e){Nf!==e&&(Nf=e,be.unstable_scheduleCallback(be.unstable_NormalPriority,function(){Nf===e&&(Nf=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],u=e[a+2];if(typeof l!="function"){if(fr(l||t)===null)continue;break}var o=Du(t);o!==null&&(e.splice(a,3),a-=3,Ti(o,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function Au(e){function a(d){return Ef(d,e)}Vt!==null&&Ef(Vt,e),Pt!==null&&Ef(Pt,e),Xt!==null&&Ef(Xt,e),Mo.forEach(a),Do.forEach(a);for(var t=0;t<Dt.length;t++){var l=Dt[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Dt.length&&(t=Dt[0],t.blockedOn===null);)Rv(t),t.blockedOn===null&&Dt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],o=t[l+1],f=u[aa]||null;if(typeof o=="function")f||Op(t);else if(f){var n=null;if(o&&o.hasAttribute("formAction")){if(u=o,f=o[aa]||null)n=f.formAction;else if(fr(u)!==null)continue}else n=f.action;typeof n=="function"?t[l+1]=n:(t.splice(l,3),l-=3),Op(t)}}}function Bv(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(f){return u=f})},focusReset:"manual",scroll:"manual"})}function a(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),u!==null&&(u(),u=null)}}}function nr(e){this._internalRoot=e}Kn.prototype.render=nr.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(C(409));var t=a.current,l=ca();kv(t,l,e,a,null,null)};Kn.prototype.unmount=nr.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;kv(e.current,2,null,e,null,null),Qn(),a[Mu]=null}};function Kn(e){this._internalRoot=e}Kn.prototype.unstable_scheduleHydration=function(e){if(e){var a=Jp();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Dt.length&&a!==0&&a<Dt[t].priority;t++);Dt.splice(t,0,e),t===0&&Rv(e)}};var Rp=Bp.version;if(Rp!=="19.3.1")throw Error(C(527,Rp,"19.3.1"));P.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=_h(a),e=e!==null?qp(e):null,e=e===null?null:e.stateNode,e};var _0={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Zu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Zu.isDisabled&&Zu.supportsFiber))try{zo=Zu.inject(_0),sa=Zu}catch{}var Zu;Jn.createRoot=function(e,a){if(!Ep(e))throw Error(C(299));var t=!1,l="",u=mg,o=gg,f=vg;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError)),a=Mv(e,1,!1,null,null,t,l,null,u,o,f,Bv),e[Mu]=a.current,Ws(e),new nr(a)};Jn.hydrateRoot=function(e,a,t){if(!Ep(e))throw Error(C(299));var l=!1,u="",o=mg,f=gg,n=vg,d=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(f=t.onCaughtError),t.onRecoverableError!==void 0&&(n=t.onRecoverableError),t.formState!==void 0&&(d=t.formState)),a=Mv(e,1,!0,a,t??null,l,u,d,o,f,n,Bv),a.context=Dv(null),t=a.current,l=ca(),l=rs(l),u=qt(l),u.callback=null,Ht(t,u,l),t=l,a.current.lanes=t,Ro(a,t),at(a),e[Mu]=a.current,Ws(e),new Kn(a)};Jn.version="19.3.1"});var qv=_a((o1,Uv)=>{"use strict";function Nv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nv)}catch(e){console.error(e)}}Nv(),Uv.exports=Ev()});var Pv=_a(ed=>{"use strict";var G0=Symbol.for("react.transitional.element"),F0=Symbol.for("react.fragment");function Vv(e,a,t){var l=null;if(t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),"key"in a){t={};for(var u in a)u!=="key"&&(t[u]=a[u])}else t=a;return a=t.ref,{$$typeof:G0,type:e,key:l,ref:a!==void 0?a:null,props:t}}ed.Fragment=F0;ed.jsx=Vv;ed.jsxs=Vv});var we=_a((mS,Xv)=>{"use strict";Xv.exports=Pv()});var dh=Y(la(),1),ih=Y(qv(),1);var R=Y(la(),1);var $n=Y(la());var Hv=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Wn=(...e)=>e.filter((a,t,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===t).join(" ").trim();var Fo=Y(la());var _v={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Gv=(0,Fo.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:l,className:u="",children:o,iconNode:f,...n},d)=>(0,Fo.createElement)("svg",{ref:d,..._v,width:a,height:a,stroke:e,strokeWidth:l?Number(t)*24/Number(a):t,className:Wn("lucide",u),...n},[...f.map(([p,v])=>(0,Fo.createElement)(p,v)),...Array.isArray(o)?o:[o]]));var M=(e,a)=>{let t=(0,$n.forwardRef)(({className:l,...u},o)=>(0,$n.createElement)(Gv,{ref:o,iconNode:a,className:Wn(`lucide-${Hv(e)}`,l),...u}));return t.displayName=`${e}`,t};var Vo=M("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var Dl=M("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var Po=M("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var kl=M("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var Xo=M("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Eu=M("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var zl=M("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var Yo=M("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Qo=M("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var Zo=M("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var jo=M("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var $t=M("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var Ol=M("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var Rl=M("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var Ko=M("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);var ka=M("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var Jo=M("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var qa=M("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var Wo=M("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var $o=M("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var ef=M("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Bl=M("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var af=M("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var El=M("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var Nl=M("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var tf=M("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var el=M("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var lf=M("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var al=M("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var tl=M("SquareActivity",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7",key:"15hlnc"}]]);var uf=M("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var of=M("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var ff=M("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var Nu=M("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var za=M("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function dr(e){let a=`task:${e.taskId}`,t=[{id:a,kind:"goal",title:e.title||e.goal,status:e.status,raw:null,x:0,y:0},...e.intents.map(h=>({id:h.id,kind:"intent",title:h.summary,status:h.status,raw:h,x:0,y:0})),...e.facts.map(h=>({id:h.id,kind:"fact",title:h.summary,status:h.confidence||"observed",raw:h,x:0,y:0})),...e.findings.map(h=>({id:h.id,kind:"finding",title:h.title,status:h.status,raw:h,x:0,y:0}))],l=new Set(t.map(h=>h.id)),u=[],o=(h,b,i)=>{h!==b&&l.has(h)&&l.has(b)&&!u.some(r=>r.source===h&&r.target===b)&&u.push({source:h,target:b,label:i})};for(let h of e.intents){h.parentIds?.length||o(a,h.id,"\u89C4\u5212");for(let b of h.parentIds??[])o(b,h.id,"\u6D3E\u751F")}for(let h of e.facts)h.intentId&&o(h.intentId,h.id,"\u4EA7\u51FA");for(let h of e.findings)h.intentId&&o(h.intentId,h.id,"\u53D1\u73B0");let f=new Set(e.facts.map(h=>h.id));for(let h of e.findings)for(let b of h.factIds??[])f.has(b)&&o(b,h.id,"\u652F\u6491");for(let h of e.edges??[])o(h.src??h.source??"",h.dst??h.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[h.rel??""]??h.rel??"\u5173\u8054");let n=new Map,d=(h,b)=>{if(n.has(h))return n.get(h);if(b.has(h))return 0;let i=new Set(b).add(h),r=u.filter(y=>y.target===h&&!i.has(y.source)),g=r.length?Math.max(...r.map(y=>d(y.source,i)))+1:0;return n.set(h,g),g};t.forEach(h=>d(h.id,new Set));let p=Math.max(0,...n.values());t.filter(h=>h.kind==="finding"&&!u.some(b=>b.source===h.id||b.target===h.id)).forEach(h=>n.set(h.id,p+1));let v=new Map;t.forEach(h=>{let b=n.get(h.id)??0;v.set(b,[...v.get(b)??[],h])});let s=140+(Math.max(1,...[...v.values()].map(h=>h.length))-1)*120,m=new Map(t.map(h=>[h.id,h])),S=h=>{let b=u.filter(i=>i.target===h.id).map(i=>m.get(i.source));return b.length?b.reduce((i,r)=>i+r.y+92/2,0)/b.length:s/2};return[...v].sort(([h],[b])=>h-b).forEach(([h,b])=>{b.sort((i,r)=>S(i)-S(r)),b.forEach((i,r)=>{i.x=24+h*232,i.y=(s-(92+(b.length-1)*120))/2+r*120})}),{nodes:t,edges:u,width:216+Math.max(0,...v.keys())*232,height:s}}function Fv(e,a){let t=new Set,l=(u,o)=>{let f=new Set([u]),n=[u];for(;n.length;){let d=n.shift();for(let p of a){if(p[o]!==d)continue;let v=p[o==="source"?"target":"source"];f.has(v)||(f.add(v),t.add(v),n.push(v))}}};return e&&(t.add(e),l(e,"source"),l(e,"target")),t}var Ha=Y(la(),1);var tt=Y(la(),1);var K=Y(we(),1);function Yv({source:e,artifactDir:a,onSaved:t}){let[l,u]=(0,tt.useState)(null),[o,f]=(0,tt.useState)(""),[n,d]=(0,tt.useState)(!0),[p,v]=(0,tt.useState)(!1),[L,s]=(0,tt.useState)(""),[m,S]=(0,tt.useState)(""),[h,b]=(0,tt.useState)(0);(0,tt.useEffect)(()=>{let y=new AbortController,x=!0;return d(!0),s(""),e.settings(y.signal).then(T=>{x&&(u(T),f(T.storageDir))}).catch(T=>{x&&s(T.message)}).finally(()=>{x&&d(!1)}),()=>{x=!1,y.abort()}},[e,h]);let i=async()=>{v(!0),s(""),S("");try{let y=await e.saveSettings(o.trim());u(y),f(y.storageDir),S(e.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),t()}catch(y){s(y.message)}finally{v(!1)}},r=o.includes("\\")?"\\":"/",g=o.trim()?`${o.trim().replace(/[\\/]+$/,"")}${r}tasks${r}<task-id>`:"\u2014";return(0,K.jsxs)("div",{className:"vf-settings-form",children:[(0,K.jsx)("div",{className:"vf-settings-section-head",children:(0,K.jsx)("h3",{children:"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E"})}),n?(0,K.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"}):l&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{className:"vf-settings-label",children:["\u5B58\u50A8\u6839\u76EE\u5F55",(0,K.jsxs)("span",{className:"vf-settings-path-field",children:[(0,K.jsx)(Rl,{size:15,"aria-hidden":"true"}),(0,K.jsx)("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:o,disabled:p,onChange:y=>{f(y.target.value),S(""),s("")}})]})]}),(0,K.jsxs)("dl",{className:"vf-settings-paths",children:[(0,K.jsxs)("div",{children:[(0,K.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u76EE\u5F55"}),(0,K.jsx)("dd",{children:(0,K.jsx)("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84",children:g})})]}),a&&(0,K.jsxs)("div",{children:[(0,K.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"}),(0,K.jsx)("dd",{children:(0,K.jsx)("code",{children:a})})]})]}),(0,K.jsx)("p",{className:"vf-settings-hint",children:"\u4FDD\u5B58\u65F6\u68C0\u67E5\u76EE\u5F55\u5199\u5165\u6743\u9650\uFF0C\u53D8\u66F4\u4EC5\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,K.jsxs)("div",{className:"vf-settings-actions",children:[(0,K.jsx)("button",{type:"button",className:"vf-settings-button",disabled:p||o===l.defaultDir,onClick:()=>{f(l.defaultDir),S(""),s("")},children:"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"}),(0,K.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:i,disabled:p||!o.trim()||o.trim()===l.storageDir,children:p?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"})]})]}),L&&(0,K.jsxs)("div",{role:"alert",className:"vf-settings-error",children:[L,!l&&(0,K.jsx)("button",{type:"button",className:"vf-settings-link",onClick:()=>b(y=>y+1),children:"\u91CD\u65B0\u8BFB\u53D6"})]}),m&&(0,K.jsx)("p",{role:"status",className:"vf-settings-success",children:m})]})}var ke=Y(la(),1),$=Y(we(),1),Qv=e=>e===null?"\u4E0D\u8BBE\u4E0A\u9650":e===void 0?"\u2014":String(e);function Zv({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,ke.useState)(!0),[f,n]=(0,ke.useState)(3),[d,p]=(0,ke.useState)(!1),[v,L]=(0,ke.useState)("3"),[s,m]=(0,ke.useState)(!1),[S,h]=(0,ke.useState)(!1),b=(0,ke.useRef)(!1),[i,r]=(0,ke.useState)(""),[g,y]=(0,ke.useState)(""),[x,T]=(0,ke.useState)(0),[w,A]=(0,ke.useState)(!1),D=(0,ke.useRef)(null),k=(0,ke.useRef)(!1);D.current?.taskId!==a&&(D.current=null),t?.taskId===a&&(D.current=t);let E=D.current,se=!!E&&!["done","cancelled"].includes(E.status),ta=J=>{p(J===null),L(String(J===null?3:J))};(0,ke.useEffect)(()=>{let J=!0,Qe=new AbortController;return o(!0),A(!1),r(""),y(""),m(!1),k.current=!1,e.settings(Qe.signal).then(St=>{if(!J)return;let _=St.defaultWorkerLimit===void 0?3:St.defaultWorkerLimit;n(_);let re=D.current,Ze=re&&!["done","cancelled"].includes(re.status)&&re.workerLimit!==void 0?re.workerLimit:_;ta(Ze),k.current=!!re,A(!0)}).catch(St=>{J&&r(St.message)}).finally(()=>{J&&o(!1)}),()=>{J=!1,Qe.abort()}},[e,a,x]),(0,ke.useEffect)(()=>{!w||s||k.current||!E||(se&&E.workerLimit!==void 0&&ta(E.workerLimit),k.current=!0)},[w,s,E,se]);let va=d||/^[1-9]\d*$/.test(v)&&Number.isSafeInteger(Number(v)),ze=d?null:Number(v),ha=ze!==f||se&&E?.workerLimit!==ze,xa=()=>{m(!0),y(""),r("")},La=async()=>{if(!(!va||b.current)){b.current=!0,h(!0),r(""),y("");try{let J=await e.configureWorkers(se?E.taskId:null,ze);n(J.defaultWorkerLimit),m(!1),y(e.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":J.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),l()}catch(J){r(J.message)}finally{b.current=!1,h(!1)}}};return(0,$.jsxs)("div",{className:"vf-settings-form",children:[(0,$.jsx)("div",{className:"vf-settings-section-head",children:(0,$.jsx)("h3",{children:"Worker \u5E76\u53D1\u4E0A\u9650"})}),u?(0,$.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"}):w?(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)("dl",{className:"vf-settings-values",children:[E&&(0,$.jsxs)("div",{children:[(0,$.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,$.jsx)("dd",{children:Qv(E.workerLimit)})]}),(0,$.jsxs)("div",{children:[(0,$.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,$.jsx)("dd",{children:Qv(f)})]})]}),(0,$.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,$.jsxs)("label",{className:"vf-settings-label",children:["\u5E76\u53D1\u6570\u91CF",(0,$.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:d?"":v,placeholder:"\u2014",disabled:S||d,onChange:J=>{L(J.target.value),xa()}})]}),(0,$.jsxs)("label",{className:"vf-settings-switch",children:[(0,$.jsx)("input",{type:"checkbox",role:"switch",checked:d,disabled:S,onChange:J=>{p(J.target.checked),xa()}}),"\u4E0D\u8BBE\u4E0A\u9650"]})]}),(0,$.jsx)("p",{className:"vf-settings-hint",children:se?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),s&&!va&&(0,$.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"}),(0,$.jsx)("div",{className:"vf-settings-actions",children:(0,$.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:La,disabled:S||!va||!ha,children:S?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"})})]}):null,i&&(0,$.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[i,(0,$.jsx)("button",{type:"button",className:"vf-settings-link",onClick:w?La:()=>T(J=>J+1),disabled:S||w&&!va,children:w?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),g&&(0,$.jsx)("p",{className:"vf-settings-success",role:"status",children:g})]})}var xe=Y(la(),1);var ee=Y(we(),1),ad={planner:null,worker:null,verifier:null,builder:null},jv=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function Uu(e){return{planner:e?.planner||null,worker:e?.worker||null,verifier:e?.verifier||null,builder:e?.builder||null}}function Kv(e,a){return e.planner===a.planner&&e.worker===a.worker&&e.verifier===a.verifier&&e.builder===a.builder}function Jv({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,xe.useState)(!0),[f,n]=(0,xe.useState)(!1),[d,p]=(0,xe.useState)({available:!1,defaultModel:null,models:[]}),[v,L]=(0,xe.useState)(ad),[s,m]=(0,xe.useState)(ad),[S,h]=(0,xe.useState)(!1),[b,i]=(0,xe.useState)(!1),[r,g]=(0,xe.useState)(""),[y,x]=(0,xe.useState)(""),[T,w]=(0,xe.useState)(0),A=(0,xe.useRef)(!1),D=(0,xe.useRef)(null),k=(0,xe.useRef)(!1);D.current?.taskId!==a&&(D.current=null),t?.taskId===a&&(D.current=t);let E=D.current,se=!!E&&!["done","cancelled"].includes(E.status);(0,xe.useEffect)(()=>{let _=!0,re=new AbortController;return o(!0),n(!1),g(""),x(""),h(!1),k.current=!1,Promise.all([e.settings(re.signal),e.models(re.signal)]).then(([Ze,I])=>{if(!_)return;let ve=Uu(Ze.defaultRoleModels);p(I),L(ve);let ut=D.current,sf=ut&&!["done","cancelled"].includes(ut.status)&&ut.roleModels?Uu(ut.roleModels):ve;m(sf),k.current=!!ut,n(!0)}).catch(Ze=>{_&&g(Ze.message)}).finally(()=>{_&&o(!1)}),()=>{_=!1,re.abort()}},[e,a,T]),(0,xe.useEffect)(()=>{!f||S||k.current||!E||(se&&E.roleModels&&m(Uu(E.roleModels)),k.current=!0)},[f,S,E,se]);let ta=(0,xe.useMemo)(()=>{let _=new Map;for(let re of d.models){let Ze=re.provider,I=_.get(Ze);I||(I={label:re.providerName||re.provider,items:[]},_.set(Ze,I)),I.items.push(re)}return[..._.entries()]},[d.models]),va=(0,xe.useMemo)(()=>new Set(d.models.map(_=>_.value)),[d.models]),ze=E?.roleModels?Uu(E.roleModels):ad,ha=!Kv(s,v)||se&&!Kv(s,ze),xa=jv.some(_=>s[_.key]!==null),La=(_,re)=>{m(Ze=>({...Ze,[_]:re||null})),h(!0),x(""),g("")},J=()=>{m(ad),h(!0),x(""),g("")},Qe=async()=>{if(!A.current){A.current=!0,i(!0),g(""),x("");try{let _=await e.configureRoleModels(se?E.taskId:null,s);L(Uu(_.defaultRoleModels)),m(Uu(_.roleModels)),h(!1),x(e.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":_.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),l()}catch(_){g(_.message)}finally{A.current=!1,i(!1)}}},St=d.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${d.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return(0,ee.jsxs)("div",{className:"vf-settings-form",children:[(0,ee.jsxs)("div",{className:"vf-settings-section-head",children:[(0,ee.jsx)("h3",{children:"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"}),(0,ee.jsxs)("button",{className:"vf-settings-button",type:"button",disabled:u||b,onClick:()=>w(_=>_+1),children:[(0,ee.jsx)(El,{size:13,className:u?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868"]})]}),u?(0,ee.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"}):f?(0,ee.jsxs)(ee.Fragment,{children:[d.available?d.models.length===0?(0,ee.jsx)("p",{className:"vf-settings-hint",children:"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"}):null:(0,ee.jsx)("p",{className:"vf-settings-hint",children:"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"}),(0,ee.jsx)("div",{className:"vf-settings-models",children:jv.map(({key:_,label:re,hint:Ze})=>{let I=s[_]??"",ve=!!(I&&!va.has(I));return(0,ee.jsxs)("label",{className:"vf-settings-model-row",title:Ze,children:[(0,ee.jsx)("span",{children:re}),(0,ee.jsxs)("select",{className:"vf-settings-input","aria-label":`${re}\u6A21\u578B`,value:I,disabled:b||!d.available&&!I,onChange:ut=>La(_,ut.target.value),children:[(0,ee.jsx)("option",{value:"",children:St}),ve&&(0,ee.jsxs)("option",{value:I,children:[I,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"]}),ta.map(([ut,sf])=>(0,ee.jsx)("optgroup",{label:sf.label,children:sf.items.map(ll=>(0,ee.jsx)("option",{value:ll.value,children:ll.name===ll.id?ll.id:`${ll.name} (${ll.id})`},ll.value))},ut))]})]},_)})}),(0,ee.jsx)("p",{className:"vf-settings-hint",children:se?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,ee.jsxs)("div",{className:"vf-settings-actions",children:[xa&&(0,ee.jsx)("button",{type:"button",className:"vf-settings-button",onClick:J,disabled:b,children:"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"}),(0,ee.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:Qe,disabled:b||!ha,children:b?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,r&&(0,ee.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[r,(0,ee.jsx)("button",{type:"button",className:"vf-settings-link",onClick:f?Qe:()=>w(_=>_+1),disabled:b,children:f?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),y&&(0,ee.jsx)("p",{className:"vf-settings-success",role:"status",children:y})]})}var G=Y(we(),1),ir=[{key:"storage",label:"\u5B58\u50A8",Icon:Rl},{key:"workers",label:"\u5E76\u53D1",Icon:ka},{key:"models",label:"\u6A21\u578B",Icon:Qo},{key:"task",label:"\u4EFB\u52A1",Icon:tl}];function V0({task:e}){let[a,t]=(0,Ha.useState)(!1),[l,u]=(0,Ha.useState)("");if((0,Ha.useEffect)(()=>{if(!a)return;let n=setTimeout(()=>t(!1),1800);return()=>clearTimeout(n)},[a]),!e)return(0,G.jsx)("p",{className:"vf-settings-hint",children:"\u9009\u4E2D\u4EFB\u52A1\u540E\u53EF\u67E5\u770B\u8FD0\u884C\u6570\u636E\u548C\u590D\u5236\u5FEB\u7167\u3002"});let o=[["Worker \u4E0A\u9650",e.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":e.workerLimit??"\u2014"],["\u6392\u961F Worker",e.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",e.usage?.calls??0],["\u5DE5\u5177\u8C03\u7528",Number(e.stats?.toolCalls??0)]],f=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(e,null,2)),t(!0),u("")}catch{t(!1),u("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}};return(0,G.jsxs)("div",{className:"vf-settings-form",children:[(0,G.jsx)("div",{className:"vf-settings-section-head",children:(0,G.jsx)("h3",{children:"\u4EFB\u52A1\u4FE1\u606F"})}),(0,G.jsxs)("div",{className:"vf-settings-task-id",children:[(0,G.jsx)("span",{children:"\u4EFB\u52A1 ID"}),(0,G.jsx)("code",{title:e.taskId,children:e.taskId})]}),(0,G.jsx)("dl",{className:"vf-settings-values",children:o.map(([n,d])=>(0,G.jsxs)("div",{children:[(0,G.jsx)("dt",{children:n}),(0,G.jsx)("dd",{children:d})]},n))}),(0,G.jsx)("div",{className:"vf-settings-actions",children:(0,G.jsxs)("button",{type:"button",className:"vf-settings-button",onClick:f,children:[a?(0,G.jsx)(Po,{size:14}):(0,G.jsx)(Yo,{size:14}),a?"\u5DF2\u590D\u5236\u5FEB\u7167":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167"]})}),l&&(0,G.jsx)("p",{className:"vf-settings-error",role:"alert",children:l})]})}function Wv({id:e,source:a,taskId:t,task:l,onSaved:u,onClose:o}){let[f,n]=(0,Ha.useState)(0),d=(0,Ha.useRef)([]),p=(0,Ha.useRef)(null);(0,Ha.useEffect)(()=>{d.current[0]?.focus()},[]),(0,Ha.useEffect)(()=>{p.current?.scrollTo(0,0)},[f]);function v(s,m){let S=ir.length-1,h;switch(s.key){case"ArrowLeft":h=m===0?S:m-1;break;case"ArrowRight":h=m===S?0:m+1;break;case"Home":h=0;break;case"End":h=S;break;default:return}s.preventDefault(),n(h),d.current[h]?.focus()}let L=[(0,G.jsx)(Yv,{source:a,artifactDir:l?.artifactDir,onSaved:u}),(0,G.jsx)(Zv,{source:a,taskId:t,task:l,onSaved:u},t),(0,G.jsx)(Jv,{source:a,taskId:t,task:l,onSaved:u},t),(0,G.jsx)(V0,{task:l},t)];return(0,G.jsxs)("section",{className:"vf-settings",id:e,"aria-labelledby":`${e}-title`,onKeyDown:s=>{s.key!=="Escape"||s.defaultPrevented||(s.stopPropagation(),o())},children:[(0,G.jsxs)("header",{className:"vf-settings-header",children:[(0,G.jsx)("span",{className:"vf-settings-icon",children:(0,G.jsx)(tf,{size:16})}),(0,G.jsx)("h2",{id:`${e}-title`,children:"\u63A7\u5236\u53F0\u8BBE\u7F6E"}),(0,G.jsx)("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:o,children:(0,G.jsx)(za,{size:16})})]}),(0,G.jsx)("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B",children:ir.map(({key:s,label:m,Icon:S},h)=>(0,G.jsxs)("button",{type:"button",role:"tab",id:`${e}-tab-${s}`,"aria-controls":`${e}-panel-${s}`,"aria-selected":f===h,tabIndex:f===h?0:-1,ref:b=>{d.current[h]=b},onClick:()=>n(h),onKeyDown:b=>v(b,h),children:[(0,G.jsx)(S,{size:14}),m]},s))}),(0,G.jsx)("div",{className:"vf-settings-content",ref:p,children:ir.map(({key:s},m)=>(0,G.jsx)("div",{role:"tabpanel",className:"vf-settings-pane",id:`${e}-panel-${s}`,"aria-labelledby":`${e}-tab-${s}`,hidden:f!==m,children:L[m]},s))})]})}var ga=Y(la(),1);var ge=Y(we(),1);function $v(e){if(!e)return"";let a=e.title?.replace(/\s+/g," ").trim();if(a)return a;let t=(e.goal||"").replace(/\s+/g," ").trim();if(!t)return"\u672A\u547D\u540D\u4EFB\u52A1";let l=t.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||t,u=l.length>=6?l:t;return u.length<=32?u:`${u.slice(0,31).trimEnd()}\u2026`}function eh(e){return!e||Number.isNaN(Date.parse(e))?"":new Date(e).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function ah({tasks:e,taskId:a,onChange:t,renderStatus:l,disabled:u=!1}){let[o,f]=(0,ga.useState)(!1),[n,d]=(0,ga.useState)(""),p=(0,ga.useRef)(null),v=(0,ga.useRef)(null),L=(0,ga.useRef)(null),s=(0,ga.useRef)(null),m=(0,ga.useId)(),S=e.find(i=>i.taskId===a),h=e.filter(i=>`${i.title??""} ${i.goal} ${i.taskId}`.toLowerCase().includes(n.trim().toLowerCase())),b=()=>{f(!1),v.current?.focus()};return(0,ga.useEffect)(()=>{if(!o)return;d(""),L.current?.focus();let i=r=>{p.current?.contains(r.target)||f(!1)};return document.addEventListener("pointerdown",i),()=>document.removeEventListener("pointerdown",i)},[o]),(0,ga.useEffect)(()=>{f(!1)},[a,u]),(0,ge.jsxs)("div",{className:"vf-task-switcher",ref:p,onBlur:i=>{i.relatedTarget&&!i.currentTarget.contains(i.relatedTarget)&&f(!1)},children:[(0,ge.jsxs)("button",{ref:v,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":o,"aria-controls":m,disabled:u||!e.length,title:S?.goal,onClick:()=>f(!o),onKeyDown:i=>{(i.key==="ArrowDown"||i.key==="ArrowUp")&&(i.preventDefault(),f(!0))},children:[(0,ge.jsx)("span",{className:"vf-task-title",children:$v(S)||(e.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")}),S&&l(S.status),(0,ge.jsx)(Xo,{size:14,className:o?"is-open":""})]}),o&&(0,ge.jsxs)("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:m,onKeyDown:i=>{if(i.nativeEvent.isComposing)return;if(i.key==="Escape"){i.preventDefault(),i.stopPropagation(),b();return}let r=[...s.current?.querySelectorAll(".vf-task-option")??[]];if(!r.length)return;let g=r.indexOf(document.activeElement);if(i.key==="ArrowDown"||i.key==="ArrowUp"){i.preventDefault();let y=g<0?i.key==="ArrowDown"?0:r.length-1:(g+(i.key==="ArrowDown"?1:-1)+r.length)%r.length;r[y].focus()}else g>=0&&(i.key==="Home"||i.key==="End")&&(i.preventDefault(),r[i.key==="Home"?0:r.length-1].focus())},children:[(0,ge.jsxs)("div",{className:"vf-task-search",children:[(0,ge.jsx)(Nl,{size:14}),(0,ge.jsx)("input",{ref:L,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:n,onChange:i=>d(i.target.value)}),n&&(0,ge.jsx)("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{d(""),L.current?.focus()},children:(0,ge.jsx)(za,{size:13})}),(0,ge.jsxs)("span",{children:[h.length," / ",e.length]})]}),(0,ge.jsxs)("div",{ref:s,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868",children:[h.map(i=>(0,ge.jsxs)("button",{className:`vf-task-option ${i.taskId===a?"is-selected":""}`,"data-task-id":i.taskId,"aria-current":i.taskId===a?"true":void 0,title:i.goal,onClick:()=>{t(i.taskId),b()},children:[(0,ge.jsxs)("span",{className:"vf-task-option-heading",children:[(0,ge.jsx)("span",{children:$v(i)}),i.taskId===a&&(0,ge.jsx)(kl,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})]}),(0,ge.jsxs)("span",{className:"vf-task-option-meta",children:[l(i.status),(0,ge.jsx)("code",{title:i.taskId,children:i.taskId}),eh(i.updatedAt)&&(0,ge.jsx)("time",{dateTime:i.updatedAt,children:eh(i.updatedAt)})]})]},i.taskId)),!h.length&&(0,ge.jsx)("div",{className:"vf-task-no-results",role:"status",children:"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"})]})]})]})}var lt=Y(la(),1);var nf=Y(we(),1),th={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},P0={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function df({finding:e}){let{rating:a,severity:t}=e;if(a&&"score"in a)return(0,nf.jsxs)("span",{className:`vf-severity sev-${t}`,title:a.vector,children:[th[t??""]," \xB7 CVSS 3.1 ",a.score.toFixed(1)]});if(a&&"exclusion"in a)return(0,nf.jsxs)("span",{className:"vf-severity sev-neutral",children:["\u4E0D\u8BA1 \xB7 ",P0[a.exclusion]??"\u5DF2\u6392\u9664"]});let l=th[t??""];return(0,nf.jsx)("span",{className:"vf-severity sev-neutral",children:l?`\u65E7\u8BC4\u7EA7 \xB7 ${l}`:"\u672A\u8BC4\u7EA7"})}var le=Y(we(),1);function X0(e){let a=e.split(`
`),t=[],l=0;for(;l<a.length;){let u=a[l],o=l;if(!u.trim()){l++;continue}let f=u.match(/^(`{3,})(?:[a-zA-Z]*)\s*$/);if(f){let n=[];for(l++;l<a.length&&a[l]!==f[1];)n.push(a[l++]);l++,t.push((0,le.jsx)("pre",{children:n.join(`
`)},o))}else if(u.startsWith("# "))t.push((0,le.jsx)("h1",{children:u.slice(2)},o)),l++;else if(u.startsWith("## "))t.push((0,le.jsx)("h2",{children:u.slice(3)},o)),l++;else if(u.startsWith("> "))t.push((0,le.jsx)("blockquote",{children:u.slice(2)},o)),l++;else if(u.startsWith("- ")){let n=[];for(;l<a.length&&a[l].startsWith("- ");)n.push(a[l++].slice(2));t.push((0,le.jsx)("ul",{children:n.map((d,p)=>(0,le.jsx)("li",{children:d},p))},o))}else t.push((0,le.jsx)("p",{children:u},o)),l++}return t}function lh({source:e,taskId:a,finding:t,onClose:l}){let[u,o]=(0,lt.useState)(""),[f,n]=(0,lt.useState)(""),[d,p]=(0,lt.useState)(!0),[v,L]=(0,lt.useState)(0),s=t.rating,m=s&&("vector"in s?s.vector:s.exclusion),S=(0,lt.useRef)(null);(0,lt.useEffect)(()=>{let b=document.activeElement;return S.current?.focus(),()=>{b?.isConnected&&b.focus()}},[]),(0,lt.useEffect)(()=>{let b=new AbortController,i=!0;return o(""),n(""),p(!0),e.report(a,t.id,b.signal).then(r=>{i&&o(r)}).catch(r=>{i&&n(r.message)}).finally(()=>{i&&p(!1)}),()=>{i=!1,b.abort()}},[e,a,t.id,v,m]);let h=()=>{let b=URL.createObjectURL(new Blob([u],{type:"text/markdown;charset=utf-8"})),i=document.createElement("a");i.href=b,i.download=`${t.id}.md`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(b),0)};return(0,le.jsxs)("section",{className:"vf-report-panel","aria-label":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:S,onKeyDown:b=>{b.key==="Escape"&&(b.stopPropagation(),l())},children:[(0,le.jsxs)("div",{className:"vf-section-heading",children:[(0,le.jsxs)("span",{children:["\u6F0F\u6D1E\u62A5\u544A ",(0,le.jsxs)("small",{children:[t.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":t.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":t.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":t.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":"","\u6807\u51C6\u683C\u5F0F"]})]}),(0,le.jsxs)("div",{className:"vf-report-actions",children:[(0,le.jsxs)("button",{className:"vf-text-button",disabled:d||!!f||!u,onClick:h,children:[(0,le.jsx)(jo,{size:13})," \u4E0B\u8F7D Markdown"]}),(0,le.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u6F0F\u6D1E\u62A5\u544A",onClick:l,children:(0,le.jsx)(za,{size:15})})]})]}),(0,le.jsx)("p",{className:"vf-report-path",title:t.report?.path,children:t.report?.path??`${t.id}.md`}),!/^> 漏洞评级：/m.test(u)&&(0,le.jsx)(df,{finding:t}),e.kind==="demo"&&(0,le.jsx)("p",{className:"vf-muted",children:"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"}),d?(0,le.jsxs)("p",{role:"status",children:[(0,le.jsx)(qa,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"]}):f?(0,le.jsxs)("div",{role:"alert",children:[(0,le.jsx)("p",{children:f}),(0,le.jsx)("button",{className:"vf-text-button",onClick:()=>L(b=>b+1),children:"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A"})]}):(0,le.jsx)("article",{className:"vf-report-content",children:X0(u)})]})}var c=Y(we(),1),gr={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u9A8C\u8BC1",confirmed:"\u5DF2\u786E\u8BA4",rejected:"\u672A\u901A\u8FC7",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},cr={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:ff},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:zl},fact:{text:"\u4E8B\u5B9E",icon:Ol},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:el}},td=e=>typeof e=="string"?e:e==null?"":JSON.stringify(e,null,2),pr=e=>e.length>26?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e,mr=e=>e&&!Number.isNaN(Date.parse(e))?new Date(e).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function ld({status:e}){return(0,c.jsxs)("span",{className:`vf-badge s-${e}`,children:[(0,c.jsx)("i",{}),gr[e]??e]})}function qu({title:e,detail:a}){return(0,c.jsxs)("div",{className:"vf-empty",children:[(0,c.jsx)(Bl,{size:28}),(0,c.jsx)("strong",{children:e}),(0,c.jsx)("p",{children:a})]})}function Y0(e,a){let[t,l]=(0,R.useState)([]),[u,o]=(0,R.useState)(()=>new URLSearchParams(window.location.search).get("taskId")??""),[f,n]=(0,R.useState)(null),[d,p]=(0,R.useState)(""),[v,L]=(0,R.useState)(""),[s,m]=(0,R.useState)(!0),[S,h]=(0,R.useState)(0),[b,i]=(0,R.useState)(),r=(0,R.useCallback)(()=>h(g=>g+1),[]);return(0,R.useEffect)(()=>{if(!a)return;let g=!1,y,x=new AbortController,T=async()=>{try{let w=await e.tasks(x.signal);if(g)return;l(w),o(A=>w.some(D=>D.taskId===A)?A:w[0]?.taskId??""),p(""),w.length||(n(null),m(!1))}catch(w){g||(p(w.message),m(!1))}finally{!g&&e.kind==="live"&&(y=setTimeout(T,5e3))}};return T(),()=>{g=!0,x.abort(),clearTimeout(y)}},[e,a,S]),(0,R.useEffect)(()=>{if(n(null),m(!!u),i(void 0),L(""),!a||!u)return;let g=!1,y,x=new AbortController,T=async()=>{try{let w=await e.state(u,x.signal);if(g)return;n(w),i(new Date().toISOString()),L("")}catch(w){g||L(w.message)}finally{g||(m(!1),e.kind==="live"&&(y=setTimeout(T,2e3)))}};return T(),()=>{g=!0,x.abort(),clearTimeout(y)}},[u,e,a,S]),{tasks:t,taskId:u,setTaskId:o,snapshot:f,error:d||v,loading:s,refresh:r,synced:b}}function Q0({snapshot:e,selected:a,onSelect:t,query:l,filter:u}){let o=(0,R.useMemo)(()=>dr(e),[e]),f=(0,R.useMemo)(()=>Fv(a,o.edges),[a,o.edges]),n=(0,R.useRef)(null),d=(0,R.useRef)(null),p=(0,R.useRef)(!1),[v,L]=(0,R.useState)({x:0,y:20,scale:1}),s=(0,R.useId)().replace(/:/g,""),m=(0,R.useCallback)(()=>{let x=n.current?.clientWidth??420,T=n.current?.clientHeight??440,w=Math.max(.65,Math.min(1,(x-48)/400,(T-64)/o.height));L({x:8,y:Math.max(16,(T-o.height*w)/2),scale:w})},[o.height]),S=()=>{let x=o.nodes.find(A=>A.id===a);if(!x||!n.current)return;let{clientWidth:T,clientHeight:w}=n.current;L(A=>({...A,x:T/2-(x.x+168/2)*A.scale,y:w/2-(x.y+92/2)*A.scale}))},h=(0,R.useRef)(m);h.current=()=>{m(),S()},(0,R.useEffect)(()=>{let x=new ResizeObserver(()=>h.current());return n.current&&x.observe(n.current),h.current(),()=>x.disconnect()},[e.taskId]),(0,R.useEffect)(()=>{S()},[a]);let b=()=>{let x=n.current?.clientWidth??420,T=n.current?.clientHeight??440,w=Math.min(1,(x-32)/o.width,(T-64)/o.height);L({x:(x-o.width*w)/2,y:(T-o.height*w)/2,scale:w})},i=(0,R.useCallback)((x,T,w)=>L(A=>{let D=Math.max(.05,Math.min(1.6,A.scale*x));return{scale:D,x:T-(T-A.x)*D/A.scale,y:w-(w-A.y)*D/A.scale}}),[]),r=x=>i(x,(n.current?.clientWidth??420)/2,(n.current?.clientHeight??420)/2);(0,R.useEffect)(()=>{let x=n.current;if(!x)return;let T=w=>{w.preventDefault();let{deltaX:A,deltaY:D,deltaMode:k,shiftKey:E,ctrlKey:se,metaKey:ta,clientX:va,clientY:ze}=w,ha=x.getBoundingClientRect(),xa=k===1?16:k===2?ha.height:1;if(se||ta){let Qe=Math.max(-400,Math.min(400,(D||A)*xa));i(Math.exp(-Qe*.002),va-ha.left,ze-ha.top);return}let La=(A||(E?0:D))*xa,J=(E?D:0)*xa;L(Qe=>({...Qe,x:Qe.x-La,y:Qe.y-J}))};return x.addEventListener("wheel",T,{passive:!1}),()=>x.removeEventListener("wheel",T)},[i]);let g=new Map(o.nodes.map(x=>[x.id,x])),y=x=>(!l||`${x.title} ${x.id}`.toLowerCase().includes(l.toLowerCase()))&&(u==="all"||x.status===u||u==="running"&&x.kind==="goal");return(0,c.jsxs)("div",{className:"vf-graph-wrap",children:[(0,c.jsx)("div",{className:"vf-graph",ref:n,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:x=>x.preventDefault(),onClickCapture:x=>{p.current&&x.detail!==0&&(x.preventDefault(),x.stopPropagation()),p.current=!1},onPointerDown:x=>{if(x.button!==0)return;x.preventDefault();let T=x.target.closest("button");T?.focus({preventScroll:!0});let w=window.getSelection();w?.anchorNode&&x.currentTarget.contains(w.anchorNode)&&w.removeAllRanges(),p.current=!1,d.current={x:x.clientX,y:x.clientY,ox:v.x,oy:v.y,pointerId:x.pointerId,moved:!1},T||x.currentTarget.setPointerCapture(x.pointerId)},onPointerMove:x=>{let T=d.current;if(!T||T.pointerId!==x.pointerId||!T.moved&&Math.hypot(x.clientX-T.x,x.clientY-T.y)<4)return;T.moved=!0,p.current=!0,x.currentTarget.setPointerCapture(x.pointerId);let w=T.ox+x.clientX-T.x,A=T.oy+x.clientY-T.y;L(D=>({...D,x:w,y:A}))},onPointerUp:()=>{d.current=null},onPointerCancel:()=>{d.current=null},onLostPointerCapture:()=>{d.current=null},children:(0,c.jsxs)("div",{className:"vf-stage",style:{width:o.width,height:o.height,transform:`translate(${v.x}px, ${v.y}px) scale(${v.scale})`},children:[(0,c.jsxs)("svg",{className:"vf-edges",width:o.width,height:o.height,"aria-hidden":"true",children:[(0,c.jsx)("defs",{children:(0,c.jsx)("marker",{id:s,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto",children:(0,c.jsx)("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"})})}),o.edges.map(x=>{let T=g.get(x.source),w=g.get(x.target),A=T.x+168,D=w.x,k=T.y+92/2,E=w.y+92/2,se=a&&f.has(x.source)&&f.has(x.target),ta=w.kind==="finding"&&T.kind==="intent",va=w.kind==="finding"&&T.kind==="fact",ze=ta&&D-A>100,ha=ze?`M${A},${k} C${A+24},${k} ${A+24},14 ${A+48},14 L${D-48},14 C${D-24},14 ${D-24},${E} ${D-3},${E}`:`M${A},${k} C${A+32},${k} ${D-32},${E} ${D-3},${E}`;return(0,c.jsxs)("g",{"data-source":x.source,"data-target":x.target,className:`${w.kind==="finding"?"vf-finding-edge":""} ${ta?"vf-origin-edge":""} ${va?"vf-support-edge":""} ${a&&!se?"dim":""}`,children:[(0,c.jsx)("path",{className:se?"traced":"",d:ha,markerEnd:`url(#${s})`}),(0,c.jsx)("text",{x:(A+D)/2,y:ze?10:(k+E)/2-7,textAnchor:"middle",children:x.label})]},`${x.source}-${x.target}`)})]}),o.nodes.map(x=>{let T=cr[x.kind].icon,w=!y(x)||a&&!f.has(x.id);return(0,c.jsxs)("button",{type:"button",className:`vf-node k-${x.kind} ${x.status==="running"?"is-running":""} ${a===x.id?"is-selected":""} ${w?"is-dim":""}`,style:{left:x.x,top:x.y},onClick:()=>t(x.id),"aria-pressed":a===x.id,title:x.title,children:[(0,c.jsxs)("span",{className:"vf-node-top",children:[(0,c.jsxs)("span",{children:[(0,c.jsx)(T,{size:12}),cr[x.kind].text]}),(0,c.jsx)("span",{className:`vf-node-status s-${x.status}`,children:gr[x.status]??x.status})]}),(0,c.jsx)("strong",{children:x.title}),(0,c.jsxs)("span",{className:"vf-node-bottom",children:[x.kind==="intent"?`P${x.raw.priority??5} \xB7 ${x.raw.attempts??0} \u6B21\u5C1D\u8BD5`:x.kind==="finding"&&!o.edges.some(A=>A.target===x.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":x.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":x.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":pr(x.id),(0,c.jsx)(Dl,{size:11})]})]},x.id)})]})}),(0,c.jsxs)("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E",children:[(0,c.jsx)("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"]}),(0,c.jsxs)("div",{className:"vf-zoom",children:[(0,c.jsx)("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>r(1/1.2),children:(0,c.jsx)($o,{size:14})}),(0,c.jsxs)("span",{children:[Math.round(v.scale*100),"%"]}),(0,c.jsx)("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>r(1.2),children:(0,c.jsx)(af,{size:14})}),(0,c.jsx)("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:m,children:(0,c.jsx)(Wo,{size:13})}),(0,c.jsx)("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:b,children:(0,c.jsx)(Zo,{size:13})})]}),!o.nodes.some(y)&&(0,c.jsx)("div",{className:"vf-graph-no-match",children:"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"})]})}function Z0({snapshot:e,nodeId:a,onClose:t,onSelect:l,onReport:u}){let{nodes:o,edges:f}=dr(e),n=o.find(s=>s.id===a);if(!n)return null;let d=n.kind==="intent"?n.raw:null,p=n.kind==="finding"?n.raw:null,v=n.kind==="fact"?n.raw:null,L=f.filter(s=>(s.target===a||s.source===a)&&!(p&&s.target===a&&o.find(m=>m.id===s.source)?.kind==="fact"));return(0,c.jsxs)("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5",children:[(0,c.jsxs)("div",{className:"vf-section-heading",children:[(0,c.jsxs)("span",{children:[cr[n.kind].text,"\u8BE6\u60C5"]}),(0,c.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:t,children:(0,c.jsx)(za,{size:14})})]}),(0,c.jsx)("h3",{children:n.title}),(0,c.jsxs)("div",{className:"vf-detail-meta",children:[(0,c.jsx)(ld,{status:n.status}),p&&(0,c.jsx)(df,{finding:p}),(0,c.jsx)("code",{children:pr(n.id)})]}),d&&(0,c.jsxs)("div",{className:"vf-detail-grid",children:[(0,c.jsxs)("span",{children:["\u4F18\u5148\u7EA7 ",(0,c.jsxs)("b",{children:["P",d.priority??5]})]}),(0,c.jsxs)("span",{children:["\u6267\u884C\u5C1D\u8BD5 ",(0,c.jsxs)("b",{children:[d.attempts??0," \u6B21"]})]}),(0,c.jsxs)("span",{children:["\u6765\u6E90 ",(0,c.jsx)("b",{children:d.origin??"\u672A\u63D0\u4F9B"})]}),(0,c.jsxs)("span",{children:["\u66F4\u65B0\u65F6\u95F4 ",(0,c.jsx)("b",{children:mr(d.updatedAt)})]})]}),d?.checkpoint?(0,c.jsxs)("div",{className:"vf-detail-text",children:[(0,c.jsx)("span",{children:"\u6267\u884C\u68C0\u67E5\u70B9"}),(0,c.jsx)("pre",{children:td(d.checkpoint)})]}):null,d?.result?(0,c.jsxs)("div",{className:"vf-detail-text",children:[(0,c.jsx)("span",{children:"\u6267\u884C\u7ED3\u679C"}),(0,c.jsx)("pre",{children:td(d.result)})]}):null,n.kind==="goal"&&(0,c.jsxs)("div",{className:"vf-detail-text",children:[(0,c.jsx)("span",{children:"\u6388\u6743\u8303\u56F4"}),(0,c.jsx)("pre",{children:td(e.scope)}),e.constraints?.map(s=>(0,c.jsx)("p",{children:s},s))]}),n.kind==="finding"&&(0,c.jsxs)("p",{className:"vf-muted",children:["\u8BC1\u636E ID\uFF1A",e.findings.find(s=>s.id===n.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"]}),v&&(0,c.jsxs)("p",{className:"vf-muted",children:["\u5173\u8054\u8BC1\u636E\uFF1A",v.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"]}),p&&(0,c.jsxs)("div",{className:"vf-support-facts",children:[(0,c.jsxs)("button",{className:"vf-text-button",onClick:()=>u(p.id),children:[(0,c.jsx)($t,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"]}),(0,c.jsxs)("div",{className:"vf-section-heading",children:["\u652F\u6491\u4E8B\u5B9E ",(0,c.jsxs)("span",{children:[p.factIds?.length??0," \u6761"]})]}),(p.factIds??[]).map(s=>{let m=e.facts.find(S=>S.id===s);return m?(0,c.jsxs)("button",{className:"vf-support-fact",onClick:()=>l(s),children:[(0,c.jsx)(Ol,{size:12}),(0,c.jsx)("span",{children:m.summary}),(0,c.jsx)(Eu,{size:12})]},s):(0,c.jsxs)("p",{className:"vf-muted",children:["\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",pr(s)]},s)}),!p.factIds?.length&&(0,c.jsx)("p",{className:"vf-muted",children:"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002"})]}),(0,c.jsxs)("div",{className:"vf-relations",children:[L.map(s=>{let m=o.find(S=>S.id===(s.source===a?s.target:s.source));return m&&(0,c.jsxs)("button",{onClick:()=>l(m.id),children:[(0,c.jsx)("span",{children:s.source===a?s.label:`\u4E0A\u6E38 \xB7 ${s.label}`}),(0,c.jsx)("b",{children:m.title}),(0,c.jsx)(Eu,{size:13})]},`${s.source}-${s.target}`)}),!L.length&&!p?.factIds?.length&&(0,c.jsx)("p",{className:"vf-muted",children:"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002"})]})]})}function uh({source:e,visible:a=!0,renderAgentSessions:t}){let{tasks:l,taskId:u,setTaskId:o,snapshot:f,error:n,loading:d,refresh:p,synced:v}=Y0(e,a),[L,s]=(0,R.useState)("chain"),[m,S]=(0,R.useState)(!1),[h,b]=(0,R.useState)("graph"),[i,r]=(0,R.useState)("all"),[g,y]=(0,R.useState)(""),[x,T]=(0,R.useState)(null),[w,A]=(0,R.useState)(!1),D=(0,R.useId)(),k=(0,R.useRef)(null),[E,se]=(0,R.useState)(null),[ta,va]=(0,R.useState)("light"),[ze,ha]=(0,R.useState)(!1),xa=(0,R.useRef)(!1),[La,J]=(0,R.useState)(null);(0,R.useEffect)(()=>{T(null),se(null),y(""),r("all"),J(null)},[u]);let Qe=I=>{T(ve=>ve===I?null:I)},St=f?.intents.filter(I=>I.status==="running").length??0,_=f?.findings.find(I=>I.id===E),re=async()=>{if(!(!f||xa.current||f.status==="done"||f.status==="cancelled"&&!La?.error)){xa.current=!0,ha(!0),J(null);try{let I=await e.cancel(u);if(I.taskId!==u||!["cancelled","done"].includes(I.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");J({taskId:u,message:I.status==="cancelled"?e.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),p()}catch(I){J({taskId:u,error:I.message})}finally{xa.current=!1,ha(!1)}}},Ze=()=>{A(!1),k.current?.focus()};return a?(0,c.jsxs)("div",{className:"vf-console","data-vf-theme":ta,children:[(0,c.jsxs)("header",{className:"vf-header",children:[(0,c.jsxs)("div",{className:"vf-brand",children:[(0,c.jsx)(Ko,{size:15}),(0,c.jsx)("span",{children:"\u6F0F\u6D1E\u63A7\u5236\u53F0"})]}),(0,c.jsxs)("div",{className:"vf-header-actions",children:[(0,c.jsxs)("span",{className:`vf-connection ${n?"offline":""}`,children:[(0,c.jsx)("i",{}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E":n?"\u8FDE\u63A5\u5F02\u5E38":v?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"]}),(0,c.jsx)("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>va(ta==="dark"?"light":"dark"),children:ta==="dark"?(0,c.jsx)(of,{size:14}):(0,c.jsx)(ef,{size:14})}),(0,c.jsx)("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let I=f?.taskId??u;I&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(I)}`,`vulfinder-${I}`,"popup=yes,width=1440,height=960")},children:(0,c.jsx)(Dl,{size:15})}),(0,c.jsx)("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:p,children:(0,c.jsx)(El,{size:15,className:d?"vf-spin":""})}),(0,c.jsx)("button",{ref:k,className:`vf-icon-button ${w?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":w,"aria-controls":w?D:void 0,onClick:()=>A(I=>!I),children:(0,c.jsx)(lf,{size:15})})]})]}),(0,c.jsxs)("div",{className:"vf-body",children:[(0,c.jsxs)("section",{className:"vf-task",children:[(0,c.jsx)(ah,{tasks:l,taskId:u,onChange:o,disabled:ze,renderStatus:I=>(0,c.jsx)(ld,{status:I})}),(0,c.jsxs)("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!f||ze||["done","cancelled"].includes(f.status),onClick:re,children:[ze?(0,c.jsx)(qa,{size:13,className:"vf-spin"}):(0,c.jsx)(uf,{size:12}),ze?"\u7EC8\u6B62\u4E2D":f?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":"\u7EC8\u6B62"]})]}),ze&&(0,c.jsx)("p",{className:"vf-termination-feedback",role:"status",children:"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"}),La?.taskId===u&&(La.error?(0,c.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,c.jsx)(Nu,{size:14}),(0,c.jsxs)("span",{children:[(0,c.jsx)("b",{children:"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"}),La.error]}),(0,c.jsx)("button",{onClick:re,disabled:ze,children:"\u91CD\u8BD5\u7EC8\u6B62"})]}):(0,c.jsx)("p",{className:"vf-termination-feedback",role:"status",children:La.message})),n&&(0,c.jsxs)("div",{role:"alert",className:"vf-alert",children:[(0,c.jsx)(Nu,{size:15}),(0,c.jsxs)("span",{children:[(0,c.jsx)("b",{children:"\u6570\u636E\u540C\u6B65\u5931\u8D25"}),n,f?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""]}),(0,c.jsx)("button",{onClick:p,children:"\u91CD\u8BD5"})]}),w&&(0,c.jsx)(Wv,{id:D,source:e,taskId:u,task:f,onSaved:p,onClose:Ze}),(0,c.jsxs)("div",{className:"vf-metrics",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("span",{children:[(0,c.jsx)(zl,{size:13}),"\u63A2\u7D22\u4E2D"]}),(0,c.jsx)("strong",{children:St.toString().padStart(2,"0")})]}),(0,c.jsxs)("div",{children:[(0,c.jsxs)("span",{children:[(0,c.jsx)(Ol,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"]}),(0,c.jsx)("strong",{children:(f?.totals?.facts??f?.facts.length??0).toString().padStart(2,"0")})]}),(0,c.jsxs)("div",{className:"vf-metric-findings",children:[(0,c.jsxs)("span",{children:[(0,c.jsx)(el,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"]}),(0,c.jsxs)("strong",{children:[(f?.findings.length??0).toString().padStart(2,"0"),(0,c.jsxs)("small",{children:[f?.findings.filter(I=>I.status==="confirmed"&&I.severity!=="not_counted").length??0," ","\u5DF2\u786E\u8BA4"]})]})]})]}),(0,c.jsx)("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE",children:[{id:"chain",label:"\u610F\u56FE\u94FE",icon:Bl,count:f?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:el,count:f?.findings.length},{id:"activity",label:"\u6D3B\u52A8",icon:Vo},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:ka}].map(I=>(0,c.jsxs)("button",{onClick:()=>{s(I.id),I.id==="sessions"&&S(!0)},"aria-current":L===I.id?"page":void 0,className:L===I.id?"is-active":"",children:[(0,c.jsx)(I.icon,{size:14}),I.label,I.count!=null&&(0,c.jsx)("span",{children:I.count})]},I.id))}),m&&(0,c.jsx)("div",{className:"vf-sessions-panel",hidden:L!=="sessions","aria-label":"Agent\u4F1A\u8BDD",children:t?t(a&&L==="sessions"):(0,c.jsx)(qu,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})}),L==="sessions"?null:d&&!f?(0,c.jsxs)("div",{className:"vf-empty",role:"status",children:[(0,c.jsx)(qa,{className:"vf-spin",size:24}),(0,c.jsx)("p",{children:"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026"})]}):f?(0,c.jsxs)(c.Fragment,{children:[L==="chain"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"vf-chain-toolbar",children:[(0,c.jsxs)("div",{className:"vf-mode",children:[(0,c.jsx)("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":h==="graph",className:h==="graph"?"is-active":"",onClick:()=>b("graph"),children:(0,c.jsx)(Bl,{size:14})}),(0,c.jsx)("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":h==="list",className:h==="list"?"is-active":"",onClick:()=>b("list"),children:(0,c.jsx)(Jo,{size:14})})]}),(0,c.jsxs)("label",{className:"vf-search",children:[(0,c.jsx)(Nl,{size:13}),(0,c.jsx)("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:g,onChange:I=>y(I.target.value)}),g&&(0,c.jsx)("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>y(""),children:(0,c.jsx)(za,{size:12})})]}),(0,c.jsxs)("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:i,onChange:I=>r(I.target.value),children:[(0,c.jsx)("option",{value:"all",children:"\u5168\u90E8\u72B6\u6001"}),(0,c.jsx)("option",{value:"running",children:"\u8FDB\u884C\u4E2D"}),(0,c.jsx)("option",{value:"done",children:"\u5DF2\u5B8C\u6210"}),(0,c.jsx)("option",{value:"pending",children:"\u5F85\u6267\u884C"}),(0,c.jsx)("option",{value:"failed",children:"\u5931\u8D25"}),(0,c.jsx)("option",{value:"cancelled",children:"\u5DF2\u7EC8\u6B62"})]})]}),f.intents.length===0&&f.facts.length===0&&f.findings.length===0?(0,c.jsx)(qu,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):h==="graph"?(0,c.jsx)(Q0,{snapshot:f,selected:x,onSelect:Qe,query:g,filter:i}):(0,c.jsxs)("div",{className:"vf-intent-list",children:[f.intents.filter(I=>(i==="all"||I.status===i)&&`${I.summary} ${I.id}`.toLowerCase().includes(g.toLowerCase())).map((I,ve)=>(0,c.jsxs)("button",{className:`vf-intent-row ${x===I.id?"is-selected":""}`,onClick:()=>Qe(I.id),children:[(0,c.jsx)("span",{className:`vf-step s-${I.status}`,children:I.status==="done"?(0,c.jsx)(kl,{size:13}):String(ve+1).padStart(2,"0")}),(0,c.jsxs)("span",{children:[(0,c.jsx)("strong",{children:I.summary}),(0,c.jsxs)("small",{children:[I.parentIds?.length?`\u4F9D\u636E ${I.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",I.priority??5]})]}),(0,c.jsx)(ld,{status:I.status})]},I.id)),!f.intents.some(I=>(i==="all"||I.status===i)&&`${I.summary} ${I.id}`.toLowerCase().includes(g.toLowerCase()))&&(0,c.jsx)(qu,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})]}),(0,c.jsxs)("div",{className:"vf-legend",children:[(0,c.jsxs)("span",{children:[(0,c.jsx)("i",{className:"intent"}),"\u610F\u56FE"]}),(0,c.jsxs)("span",{children:[(0,c.jsx)("i",{className:"fact"}),"\u4E8B\u5B9E"]}),(0,c.jsxs)("span",{children:[(0,c.jsx)("i",{className:"finding"}),"\u53D1\u73B0"]}),(0,c.jsx)("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF",children:"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90"})]}),x&&(0,c.jsx)(Z0,{snapshot:f,nodeId:x,onClose:()=>T(null),onSelect:T,onReport:se})]}),L==="findings"&&(0,c.jsxs)("div",{className:"vf-findings",children:[(0,c.jsxs)("div",{className:"vf-list-heading",children:[(0,c.jsx)("span",{children:"\u8BB0\u5F55\u53D1\u73B0\uFF0C\u8FFD\u6EAF\u8BC1\u636E"}),(0,c.jsxs)("span",{children:[f.totals?.evidence??0," \u4EFD\u8BC1\u636E"]})]}),!f.findings.length&&(0,c.jsx)(qu,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"Worker \u62A5\u544A\u7684\u53D1\u73B0\u5C06\u663E\u793A\u5728\u8FD9\u91CC\uFF0C\u5F85\u9A8C\u8BC1\u4E0E\u5DF2\u786E\u8BA4\u72B6\u6001\u5206\u5F00\u6807\u6CE8\u3002"}),f.findings.map(I=>(0,c.jsxs)("article",{className:"vf-finding-card",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)(df,{finding:I}),(0,c.jsx)(ld,{status:I.status})]}),(0,c.jsx)("h3",{children:I.title}),(0,c.jsxs)("p",{children:[(0,c.jsx)($t,{size:13}),I.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E"]}),(0,c.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>se(I.id),children:[(0,c.jsx)($t,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",I.report?.origin==="worker"?(0,c.jsx)("small",{children:"Worker \u64B0\u5199"}):I.report?.origin==="legacy-template"?(0,c.jsx)("small",{children:"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"}):I.report?.missingFields.length?(0,c.jsxs)("small",{children:["\u5F85\u8865\u5145 ",I.report.missingFields.length," \u9879"]}):null]}),(0,c.jsxs)("button",{className:"vf-text-button",onClick:()=>{T(I.id),s("chain"),b("graph")},children:["\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",(0,c.jsx)(Dl,{size:13})]}),(0,c.jsxs)("details",{children:[(0,c.jsx)("summary",{children:"\u8BC1\u636E\u7D22\u5F15"}),I.evidenceIds?.map(ve=>(0,c.jsx)("code",{children:ve},ve)),(0,c.jsx)("p",{className:"vf-muted",children:"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002"})]})]},I.id))]}),L==="activity"&&(0,c.jsxs)("div",{className:"vf-activity",children:[(0,c.jsxs)("div",{className:"vf-list-heading",children:[(0,c.jsx)("span",{children:"\u6700\u8FD1\u91CC\u7A0B\u7891"}),(0,c.jsx)("span",{children:"\u6700\u591A 40 \u6761"})]}),!f.milestones?.length&&(0,c.jsx)(qu,{title:"\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55",detail:"\u4EFB\u52A1\u91CC\u7A0B\u7891\u5C06\u6309\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u3002"}),[...f.milestones??[]].sort((I,ve)=>ve.seq-I.seq).map(I=>(0,c.jsxs)("div",{className:"vf-event",children:[(0,c.jsx)("span",{className:"vf-event-dot"}),(0,c.jsxs)("div",{children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("strong",{children:{finding_reported:"\u8BB0\u5F55\u6F0F\u6D1E\u53D1\u73B0",worker_started:"Worker \u5F00\u59CB\u63A2\u7D22",intent_done:"\u610F\u56FE\u6267\u884C\u5B8C\u6210",task_done:"\u4EFB\u52A1\u5B8C\u6210"}[I.name]??I.name}),(0,c.jsx)("time",{children:mr(I.at)})]}),(0,c.jsx)("p",{children:td(I.detail||I.data)||"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0"})]})]},I.seq))]}),(0,c.jsxs)("details",{className:"vf-agents",children:[(0,c.jsxs)("summary",{className:"vf-section-heading",children:[(0,c.jsxs)("span",{children:[(0,c.jsx)(ka,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",(0,c.jsx)("b",{children:f.activeAgents?.length??0})]}),(0,c.jsxs)("span",{className:"vf-muted",children:[f.environment&&f.environment.status!=="idle"?`Docker: ${f.environment.status==="ready"?f.environment.endpoints?.[0]??"\u5C31\u7EEA":gr[f.environment.status]??f.environment.status} \xB7 `:"","Workers"," ",f.activeAgents?.filter(I=>I.role==="worker").length??0," ","/ ",f.workerLimit===null?"\u221E":f.workerLimit??3]})]}),(0,c.jsxs)("div",{className:"vf-agent-items",children:[f.activeAgents?.map(I=>(0,c.jsxs)("button",{disabled:!I.intentId,title:I.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":I.role==="verifier"?f.findings.find(ve=>ve.id===I.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":I.intentId?f.intents.find(ve=>ve.id===I.intentId)?.summary??I.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{I.intentId&&(T(I.intentId),s("chain"))},children:[(0,c.jsx)("span",{className:`vf-agent-icon ${I.role}`,children:I.role==="planner"?(0,c.jsx)(al,{size:13}):I.role==="builder"?(0,c.jsx)(ka,{size:13}):I.role==="verifier"?(0,c.jsx)(el,{size:13}):(0,c.jsx)(zl,{size:13})}),(0,c.jsxs)("span",{children:[(0,c.jsx)("strong",{children:I.label||I.role}),(0,c.jsx)("small",{children:I.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":I.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":I.role==="verifier"?f.findings.find(ve=>ve.id===I.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":f.intents.find(ve=>ve.id===I.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE"})]}),(0,c.jsx)("span",{className:"vf-live-dot"})]},I.key)),!f.activeAgents?.length&&(0,c.jsx)("p",{className:"vf-muted",children:"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent"})]})]})]}):(0,c.jsx)(qu,{title:n?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:n?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})]}),_&&(0,c.jsx)(lh,{source:e,taskId:u,finding:_,onClose:()=>se(null)},`${u}:${_.id}`),(0,c.jsxs)("footer",{className:"vf-footer",children:[(0,c.jsxs)("span",{children:[(0,c.jsx)("span",{className:`vf-live-dot ${n?"offline":""}`}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":n?"\u540C\u6B65\u4E2D\u65AD":`\u6700\u540E\u540C\u6B65 ${mr(v)}`]}),(0,c.jsxs)("span",{children:[f?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",(0,c.jsx)($t,{size:11})]})]})]}):null}async function ud(e,a){let t=await fetch(e,{signal:a,cache:"no-store"}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l}var oh={kind:"live",async models(e){return ud("/vulfinder/api/models",e)},async configureRoleModels(e,a){let t=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},roleModels:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.defaultRoleModels!="object"||typeof l.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configureWorkers(e,a){let t=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},workerLimit:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!Object.hasOwn(l,"defaultWorkerLimit")||l.defaultWorkerLimit!==a||l.workerLimit!==a)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async cancel(e){let a=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async report(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),u=await fetch(`/vulfinder/api/report?${l}`,{signal:t,cache:"no-store"});if(!u.ok){let o=await u.json();throw new Error(o.error||`HTTP ${u.status}`)}return u.text()},async tasks(e){return(await ud("/vulfinder/api/tasks",e)).tasks??[]},state(e,a){return ud(`/vulfinder/api/state?taskId=${encodeURIComponent(e)}`,a)},settings(e){return ud("/vulfinder/api/settings",e)},async saveSettings(e){let a=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t}};var fh=`.vf-console {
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
.vf-console .vf-task-option + .vf-task-option { margin-top: 2px; }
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
`;var nh=`/* Compact sidebar: the canvas consumes the remaining space. */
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
.vf-console button.vf-terminate-button {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding: 0 8px;
  border: 1px solid color-mix(in srgb, var(--vf-red) 25%, var(--vf-line));
  border-radius: 6px;
  color: var(--vf-red);
  font-size: 11px;
}
.vf-console button.vf-terminate-button:hover:enabled { background: color-mix(in srgb, var(--vf-red) 8%, var(--vf-panel)); }
.vf-console .vf-termination-feedback { padding: 0 10px 6px; color: var(--vf-muted); font-size: 10px; }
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
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 3px;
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
  gap: 5px;
  min-height: 29px;
  padding: 0 3px;
  border-radius: 5px;
  color: var(--vf-muted);
  font-size: 12px;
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
.vf-settings-form { display: grid; gap: 10px; min-width: 0; }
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
.vf-report-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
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
.vf-console .vf-report-content p { margin: 6px 0; color: var(--vf-muted); }
.vf-console .vf-report-content pre { white-space: pre-wrap; overflow-wrap: anywhere; margin: 5px 0 12px; padding: 8px; border-radius: 4px; background: var(--vf-raised); font-size: 11px; }
.vf-report-content blockquote { margin: 12px 0; padding: 6px 10px; border-left: 2px solid var(--vf-accent); color: var(--vf-muted); }
.vf-report-content ul { padding-left: 18px; margin: 6px 0; }
.vf-console .vf-report-entry { margin-right: 10px; }
.vf-report-entry small { color: var(--vf-muted); font-size: 10px; }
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
`;var vr=Y(we(),1),sh=document.createElement("style");sh.textContent=fh+nh;document.head.append(sh);document.body.style.margin="0";document.body.style.background="#101713";(0,ih.createRoot)(document.getElementById("root")).render((0,vr.jsx)(dh.default.StrictMode,{children:(0,vr.jsx)(uh,{source:oh,visible:!0})}));})();
