"use strict";(()=>{var D1=Object.create;var Xp=Object.defineProperty;var N1=Object.getOwnPropertyDescriptor;var R1=Object.getOwnPropertyNames;var z1=Object.getPrototypeOf,E1=Object.prototype.hasOwnProperty;var Rt=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var O1=(e,a,t,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let o of R1(a))!E1.call(e,o)&&o!==t&&Xp(e,o,{get:()=>a[o],enumerable:!(l=N1(a,o))||l.enumerable});return e};var V=(e,a,t)=>(t=e!=null?D1(z1(e)):{},O1(a||!e||!e.__esModule?Xp(t,"default",{value:e,enumerable:!0}):t,e));var om=Rt(J=>{"use strict";var hf=Symbol.for("react.transitional.element"),B1=Symbol.for("react.portal"),H1=Symbol.for("react.fragment"),U1=Symbol.for("react.strict_mode"),q1=Symbol.for("react.profiler"),_1=Symbol.for("react.consumer"),P1=Symbol.for("react.context"),F1=Symbol.for("react.forward_ref"),V1=Symbol.for("react.suspense"),G1=Symbol.for("react.memo"),Kp=Symbol.for("react.lazy"),X1=Symbol.for("react.activity"),j1=Symbol.for("react.view_transition"),jp=Symbol.iterator;function Y1(e){return e===null||typeof e!="object"?null:(e=jp&&e[jp]||e["@@iterator"],typeof e=="function"?e:null)}var Jp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wp=Object.assign,$p={};function cn(e,a,t){this.props=e,this.context=a,this.refs=$p,this.updater=t||Jp}cn.prototype.isReactComponent={};cn.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};cn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function em(){}em.prototype=cn.prototype;function xf(e,a,t){this.props=e,this.context=a,this.refs=$p,this.updater=t||Jp}var bf=xf.prototype=new em;bf.constructor=xf;Wp(bf,cn.prototype);bf.isPureReactComponent=!0;var Yp=Array.isArray;function gf(){}var Ne={H:null,A:null,T:null,S:null},am=Object.prototype.hasOwnProperty;function yf(e,a,t){var l=t.ref;return{$$typeof:hf,type:e,key:a,ref:l!==void 0?l:null,props:t}}function Z1(e,a){return yf(e.type,a,e.props)}function Lf(e){return typeof e=="object"&&e!==null&&e.$$typeof===hf}function Q1(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Zp=/\/+/g;function vf(e,a){return typeof e=="object"&&e!==null&&e.key!=null?Q1(""+e.key):a.toString(36)}function K1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(gf,gf):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function dn(e,a,t,l,o){var n=typeof e;(n==="undefined"||n==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(n){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case hf:case B1:r=!0;break;case Kp:return r=e._init,dn(r(e._payload),a,t,l,o)}}if(r)return o=o(e),r=l===""?"."+vf(e,0):l,Yp(o)?(t="",r!=null&&(t=r.replace(Zp,"$&/")+"/"),dn(o,a,t,"",function(m){return m})):o!=null&&(Lf(o)&&(o=Z1(o,t+(o.key==null||e&&e.key===o.key?"":(""+o.key).replace(Zp,"$&/")+"/")+r)),a.push(o)),1;r=0;var s=l===""?".":l+":";if(Yp(e))for(var i=0;i<e.length;i++)l=e[i],n=s+vf(l,i),r+=dn(l,a,t,n,o);else if(i=Y1(e),typeof i=="function")for(e=i.call(e),i=0;!(l=e.next()).done;)l=l.value,n=s+vf(l,i++),r+=dn(l,a,t,n,o);else if(n==="object"){if(typeof e.then=="function")return dn(K1(e),a,t,l,o);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return r}function ni(e,a,t){if(e==null)return e;var l=[],o=0;return dn(e,l,"","",function(n){return a.call(t,n,o++)}),l}function J1(e){if(e._status===-1){var a=e._result,t=a();t.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,t.status===void 0&&(t.status="fulfilled",t.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,t.status===void 0&&(t.status="rejected",t.reason=l))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Qp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function tm(e){var a=Ne.T,t={};t.types=a!==null?a.types:null,Ne.T=t;try{var l=e(),o=Ne.S;o!==null&&o(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(gf,Qp)}catch(n){Qp(n)}finally{a!==null&&t.types!==null&&(a.types=t.types),Ne.T=a}}function lm(e){var a=Ne.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else tm(lm.bind(null,e))}var W1={map:ni,forEach:function(e,a,t){ni(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return ni(e,function(){a++}),a},toArray:function(e){return ni(e,function(a){return a})||[]},only:function(e){if(!Lf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Activity=X1;J.Children=W1;J.Component=cn;J.Fragment=H1;J.Profiler=q1;J.PureComponent=xf;J.StrictMode=U1;J.Suspense=V1;J.ViewTransition=j1;J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ne;J.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ne.H.useMemoCache(e)}};J.addTransitionType=lm;J.cache=function(e){return function(){return e.apply(null,arguments)}};J.cacheSignal=function(){return null};J.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=Wp({},e.props),o=e.key;if(a!=null)for(n in a.key!==void 0&&(o=""+a.key),a)!am.call(a,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&a.ref===void 0||(l[n]=a[n]);var n=arguments.length-2;if(n===1)l.children=t;else if(1<n){for(var r=Array(n),s=0;s<n;s++)r[s]=arguments[s+2];l.children=r}return yf(e.type,o,l)};J.createContext=function(e){return e={$$typeof:P1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:_1,_context:e},e};J.createElement=function(e,a,t){var l,o={},n=null;if(a!=null)for(l in a.key!==void 0&&(n=""+a.key),a)am.call(a,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(o[l]=a[l]);var r=arguments.length-2;if(r===1)o.children=t;else if(1<r){for(var s=Array(r),i=0;i<r;i++)s[i]=arguments[i+2];o.children=s}if(e&&e.defaultProps)for(l in r=e.defaultProps,r)o[l]===void 0&&(o[l]=r[l]);return yf(e,n,o)};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:F1,render:e}};J.isValidElement=Lf;J.lazy=function(e){return{$$typeof:Kp,_payload:{_status:-1,_result:e},_init:J1}};J.memo=function(e,a){return{$$typeof:G1,type:e,compare:a===void 0?null:a}};J.startTransition=tm;J.unstable_useCacheRefresh=function(){return Ne.H.useCacheRefresh()};J.use=function(e){return Ne.H.use(e)};J.useActionState=function(e,a,t){return Ne.H.useActionState(e,a,t)};J.useCallback=function(e,a){return Ne.H.useCallback(e,a)};J.useContext=function(e){return Ne.H.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e,a){return Ne.H.useDeferredValue(e,a)};J.useEffect=function(e,a){return Ne.H.useEffect(e,a)};J.useEffectEvent=function(e){return Ne.H.useEffectEvent(e)};J.useId=function(){return Ne.H.useId()};J.useImperativeHandle=function(e,a,t){return Ne.H.useImperativeHandle(e,a,t)};J.useInsertionEffect=function(e,a){return Ne.H.useInsertionEffect(e,a)};J.useLayoutEffect=function(e,a){return Ne.H.useLayoutEffect(e,a)};J.useMemo=function(e,a){return Ne.H.useMemo(e,a)};J.useOptimistic=function(e,a){return Ne.H.useOptimistic(e,a)};J.useReducer=function(e,a,t){return Ne.H.useReducer(e,a,t)};J.useRef=function(e){return Ne.H.useRef(e)};J.useState=function(e){return Ne.H.useState(e)};J.useSyncExternalStore=function(e,a,t){return Ne.H.useSyncExternalStore(e,a,t)};J.useTransition=function(){return Ne.H.useTransition()};J.version="19.3.1"});var He=Rt((NS,nm)=>{"use strict";nm.exports=om()});var vm=Rt(Ue=>{"use strict";function If(e,a){var t=e.length;e.push(a);e:for(;0<t;){var l=t-1>>>1,o=e[l];if(0<ri(o,a))e[l]=a,e[t]=o,t=l;else break e}}function zt(e){return e.length===0?null:e[0]}function ii(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var l=0,o=e.length,n=o>>>1;l<n;){var r=2*(l+1)-1,s=e[r],i=r+1,m=e[i];if(0>ri(s,t))i<o&&0>ri(m,s)?(e[l]=m,e[i]=t,l=i):(e[l]=s,e[r]=t,l=r);else if(i<o&&0>ri(m,t))e[l]=m,e[i]=t,l=i;else break e}}return a}function ri(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}Ue.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(rm=performance,Ue.unstable_now=function(){return rm.now()}):(Sf=Date,sm=Sf.now(),Ue.unstable_now=function(){return Sf.now()-sm});var rm,Sf,sm,tl=[],Al=[],$1=1,et=null,La=3,kf=!1,Sr=!1,Cr=!1,Tf=!1,fm=typeof setTimeout=="function"?setTimeout:null,dm=typeof clearTimeout=="function"?clearTimeout:null,im=typeof setImmediate<"u"?setImmediate:null;function si(e){for(var a=zt(Al);a!==null;){if(a.callback===null)ii(Al);else if(a.startTime<=e)ii(Al),a.sortIndex=a.expirationTime,If(tl,a);else break;a=zt(Al)}}function Af(e){if(Cr=!1,si(e),!Sr)if(zt(tl)!==null)Sr=!0,mn||(mn=!0,pn());else{var a=zt(Al);a!==null&&Mf(Af,a.startTime-e)}}var mn=!1,wr=-1,cm=5,pm=-1;function mm(){return Tf?!0:!(Ue.unstable_now()-pm<cm)}function Cf(){if(Tf=!1,mn){var e=Ue.unstable_now();pm=e;var a=!0;try{e:{Sr=!1,Cr&&(Cr=!1,dm(wr),wr=-1),kf=!0;var t=La;try{a:{for(si(e),et=zt(tl);et!==null&&!(et.expirationTime>e&&mm());){var l=et.callback;if(typeof l=="function"){et.callback=null,La=et.priorityLevel;var o=l(et.expirationTime<=e);if(e=Ue.unstable_now(),typeof o=="function"){et.callback=o,si(e),a=!0;break a}et===zt(tl)&&ii(tl),si(e)}else ii(tl);et=zt(tl)}if(et!==null)a=!0;else{var n=zt(Al);n!==null&&Mf(Af,n.startTime-e),a=!1}}break e}finally{et=null,La=t,kf=!1}a=void 0}}finally{a?pn():mn=!1}}}var pn;typeof im=="function"?pn=function(){im(Cf)}:typeof MessageChannel<"u"?(wf=new MessageChannel,um=wf.port2,wf.port1.onmessage=Cf,pn=function(){um.postMessage(null)}):pn=function(){fm(Cf,0)};var wf,um;function Mf(e,a){wr=fm(function(){e(Ue.unstable_now())},a)}Ue.unstable_IdlePriority=5;Ue.unstable_ImmediatePriority=1;Ue.unstable_LowPriority=4;Ue.unstable_NormalPriority=3;Ue.unstable_Profiling=null;Ue.unstable_UserBlockingPriority=2;Ue.unstable_cancelCallback=function(e){e.callback=null};Ue.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):cm=0<e?Math.floor(1e3/e):5};Ue.unstable_getCurrentPriorityLevel=function(){return La};Ue.unstable_next=function(e){switch(La){case 1:case 2:case 3:var a=3;break;default:a=La}var t=La;La=a;try{return e()}finally{La=t}};Ue.unstable_requestPaint=function(){Tf=!0};Ue.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=La;La=e;try{return a()}finally{La=t}};Ue.unstable_scheduleCallback=function(e,a,t){var l=Ue.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,e={id:$1++,callback:a,priorityLevel:e,startTime:t,expirationTime:o,sortIndex:-1},t>l?(e.sortIndex=t,If(Al,e),zt(tl)===null&&e===zt(Al)&&(Cr?(dm(wr),wr=-1):Cr=!0,Mf(Af,t-l))):(e.sortIndex=o,If(tl,e),Sr||kf||(Sr=!0,mn||(mn=!0,pn()))),e};Ue.unstable_shouldYield=mm;Ue.unstable_wrapCallback=function(e){var a=La;return function(){var t=La;La=a;try{return e.apply(this,arguments)}finally{La=t}}}});var hm=Rt((zS,gm)=>{"use strict";gm.exports=vm()});var ym=Rt(Sa=>{"use strict";var eb=He();function bm(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ml(){}var Ia={d:{f:Ml,r:function(){throw Error(bm(522))},D:Ml,C:Ml,L:Ml,m:Ml,X:Ml,S:Ml,M:Ml},p:0,findDOMNode:null},ab=Symbol.for("react.portal"),tb=Symbol.for("react.recoverable"),xm=Symbol.for("react.optimistic_key");function lb(e,a,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ab,key:l==null?null:l===xm?xm:""+l,children:e,containerInfo:a,implementation:t}}var Ir=eb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ui(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}Sa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ia;Sa.browser=function(e){return{$$typeof:tb,_reason:e}};Sa.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(bm(299));return lb(e,a,null,t)};Sa.flushSync=function(e){var a=Ir.T,t=Ia.p;try{if(Ir.T=null,Ia.p=2,e)return e()}finally{Ir.T=a,Ia.p=t,Ia.d.f()}};Sa.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Ia.d.C(e,a))};Sa.prefetchDNS=function(e){typeof e=="string"&&Ia.d.D(e)};Sa.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,l=ui(t,a.crossOrigin),o=typeof a.integrity=="string"?a.integrity:void 0,n=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Ia.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:l,integrity:o,fetchPriority:n}):t==="script"&&Ia.d.X(e,{crossOrigin:l,integrity:o,fetchPriority:n,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};Sa.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=ui(a.as,a.crossOrigin);Ia.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Ia.d.M(e)};Sa.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,l=ui(t,a.crossOrigin);Ia.d.L(e,t,{crossOrigin:l,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};Sa.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=ui(a.as,a.crossOrigin);Ia.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Ia.d.m(e)};Sa.requestFormReset=function(e){Ia.d.r(e)};Sa.unstable_batchedUpdates=function(e,a){return e(a)};Sa.useFormState=function(e,a,t){return Ir.H.useFormState(e,a,t)};Sa.useFormStatus=function(){return Ir.H.useHostTransitionStatus()};Sa.version="19.3.1"});var Cm=Rt((OS,Sm)=>{"use strict";function Lm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Lm)}catch(e){console.error(e)}}Lm(),Sm.exports=ym()});var u0=Rt(Gu=>{"use strict";var oa=hm(),ig=He(),ob=Cm();function M(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ug(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function cs(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function fg(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function dg(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function wm(e){if(cs(e)!==e)throw Error(M(188))}function nb(e){var a=e.alternate;if(!a){if(a=cs(e),a===null)throw Error(M(188));return a!==e?null:e}for(var t=e,l=a;;){var o=t.return;if(o===null)break;var n=o.alternate;if(n===null){if(l=o.return,l!==null){t=l;continue}break}if(o.child===n.child){for(n=o.child;n;){if(n===t)return wm(o),e;if(n===l)return wm(o),a;n=n.sibling}throw Error(M(188))}if(t.return!==l.return)t=o,l=n;else{for(var r=!1,s=o.child;s;){if(s===t){r=!0,t=o,l=n;break}if(s===l){r=!0,l=o,t=n;break}s=s.sibling}if(!r){for(s=n.child;s;){if(s===t){r=!0,t=n,l=o;break}if(s===l){r=!0,l=n,t=o;break}s=s.sibling}if(!r)throw Error(M(189))}}if(t.alternate!==l)throw Error(M(190))}if(t.tag!==3)throw Error(M(188));return t.stateNode.current===t?e:a}function cg(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=cg(e),a!==null)return a;e=e.sibling}return null}function Ba(e,a,t,l,o,n){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,o,n)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&Ba(e.child,a,t,l,o,n))return!0;e=e.sibling}return!1}function Oo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Im(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function pg(e){var a=[null,null],t=Oo(e);return t===null||mg(a,e,t.child,{foundSelf:!1}),a}function mg(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&mg(e,a,t.child,l))return!0;t=t.sibling}return!1}function la(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(M(559))}}var Ln=null,sd=null;function rb(e,a,t){return e===t?!0:e===a?(Ln=e,!0):!1}function sb(e,a,t){return e===t?(sd=e,!1):e===a?(sd!==null&&(Ln=e),!0):!1}function km(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function id(e,a,t){for(var l=0,o=e;o;o=t(o))l++;o=0;for(var n=a;n;n=t(n))o++;for(;0<l-o;)e=t(e),l--;for(;0<o-l;)a=t(a),o--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var Me=Object.assign,ib=Symbol.for("react.element"),fi=Symbol.for("react.transitional.element"),Rr=Symbol.for("react.portal"),Sn=Symbol.for("react.fragment"),vg=Symbol.for("react.strict_mode"),ud=Symbol.for("react.profiler"),gg=Symbol.for("react.consumer"),qt=Symbol.for("react.context"),xc=Symbol.for("react.forward_ref"),fd=Symbol.for("react.suspense"),dd=Symbol.for("react.suspense_list"),bc=Symbol.for("react.memo"),zl=Symbol.for("react.lazy");Symbol.for("react.scope");var cd=Symbol.for("react.activity"),ub=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var fb=Symbol.for("react.memo_cache_sentinel"),pd=Symbol.for("react.view_transition"),db=Symbol.for("react.recoverable"),Tm=Symbol.iterator;function kr(e){return e===null||typeof e!="object"?null:(e=Tm&&e[Tm]||e["@@iterator"],typeof e=="function"?e:null)}var cb=Symbol.for("react.client.reference");function md(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===cb?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Sn:return"Fragment";case ud:return"Profiler";case vg:return"StrictMode";case fd:return"Suspense";case dd:return"SuspenseList";case cd:return"Activity";case pd:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Rr:return"Portal";case qt:return e.displayName||"Context";case gg:return(e._context.displayName||"Context")+".Consumer";case xc:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case bc:return a=e.displayName||null,a!==null?a:md(e.type)||"Memo";case zl:a=e._payload,e=e._init;try{return md(e(a))}catch{}}return null}var zr=Array.isArray,K=ig.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe=ob.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,So={pending:!1,data:null,method:null,action:null},vd=[],Cn=-1;function jt(e){return{current:e}}function va(e){0>Cn||(e.current=vd[Cn],vd[Cn]=null,Cn--)}function Ee(e,a){Cn++,vd[Cn]=e.current,e.current=a}var Vt=jt(null),Kr=jt(null),Fl=jt(null),Ki=jt(null);function Ji(e,a){switch(Ee(Fl,a),Ee(Kr,e),Ee(Vt,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Pv(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Pv(a),e=Ux(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}va(Vt),Ee(Vt,e)}function Vn(){va(Vt),va(Kr),va(Fl)}function gd(e){var a=e.memoizedState;a!==null&&($n._currentValue=a.memoizedState,Ee(Ki,e)),a=Vt.current;var t=Ux(a,e.type);a!==t&&(Ee(Kr,e),Ee(Vt,t))}function Wi(e){Kr.current===e&&(va(Vt),va(Kr)),Ki.current===e&&(va(Ki),$n._currentValue=So)}var Df,Am;function Nl(e){if(Df===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Df=a&&a[1]||"",Am=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Df+e+Am}var Nf=!1;function Rf(e,a){if(!e||Nf)return"";Nf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var x=function(){throw Error()};if(Object.defineProperty(x.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(x,[])}catch(L){var g=L}Reflect.construct(e,[],x)}else{try{x.call()}catch(L){g=L}x=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),x=!0,new e}finally{x&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(L){g=L}(x=e())&&typeof x.catch=="function"&&x.catch(function(){})}}catch(L){if(L&&g&&typeof L.stack=="string")return[L.stack,g.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=l.DetermineComponentFrameRoot(),r=n[0],s=n[1];if(r&&s){var i=r.split(`
`),m=s.split(`
`);for(o=l=0;l<i.length&&!i[l].includes("DetermineComponentFrameRoot");)l++;for(;o<m.length&&!m[o].includes("DetermineComponentFrameRoot");)o++;if(l===i.length||o===m.length)for(l=i.length-1,o=m.length-1;1<=l&&0<=o&&i[l]!==m[o];)o--;for(;1<=l&&0<=o;l--,o--)if(i[l]!==m[o]){if(l!==1||o!==1)do if(l--,o--,0>o||i[l]!==m[o]){var h=`
`+i[l].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=l&&0<=o);break}}}finally{Nf=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Nl(t):""}function pb(e,a){switch(e.tag){case 26:case 27:case 5:return Nl(e.type);case 16:return Nl("Lazy");case 13:return e.child!==a&&a!==null?Nl("Suspense Fallback"):Nl("Suspense");case 19:return Nl("SuspenseList");case 0:case 15:return Rf(e.type,!1);case 11:return Rf(e.type.render,!1);case 1:return Rf(e.type,!0);case 31:return Nl("Activity");case 30:return Nl("ViewTransition");default:return""}}function Mm(e){try{var a="",t=null;do a+=pb(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var hd=Object.prototype.hasOwnProperty,yc=oa.unstable_scheduleCallback,zf=oa.unstable_cancelCallback,mb=oa.unstable_shouldYield,vb=oa.unstable_requestPaint,Xa=oa.unstable_now,gb=oa.unstable_getCurrentPriorityLevel,hg=oa.unstable_ImmediatePriority,xg=oa.unstable_UserBlockingPriority,$i=oa.unstable_NormalPriority,hb=oa.unstable_LowPriority,bg=oa.unstable_IdlePriority,xb=oa.log,bb=oa.unstable_setDisableYieldValue,ps=null,ja=null;function Bl(e){if(typeof xb=="function"&&bb(e),ja&&typeof ja.setStrictMode=="function")try{ja.setStrictMode(ps,e)}catch{}}var Ya=Math.clz32?Math.clz32:Sb,yb=Math.log,Lb=Math.LN2;function Sb(e){return e>>>=0,e===0?32:31-(yb(e)/Lb|0)|0}var di=256,ci=262144,pi=4194304;function ho(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Iu(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var o=0,n=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var s=l&134217727;return s!==0?(l=s&~n,l!==0?o=ho(l):(r&=s,r!==0?o=ho(r):t||(t=s&~e,t!==0&&(o=ho(t))))):(s=l&~n,s!==0?o=ho(s):r!==0?o=ho(r):t||(t=l&~e,t!==0&&(o=ho(t)))),o===0?0:a!==0&&a!==o&&(a&n)===0&&(n=o&-o,t=a&-a,n>=t||n===32&&(t&4194048)!==0)?a:o}function ms(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function yg(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-Ya(t),o=1<<l;a|=e[l],t&=~o}return a}function Cb(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Lg(){var e=pi;return pi<<=1,(pi&62914560)===0&&(pi=4194304),e}function Ef(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function vs(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wb(e,a,t,l,o,n){var r=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var s=e.entanglements,i=e.expirationTimes,m=e.hiddenUpdates;for(t=r&~t;0<t;){var h=31-Ya(t),x=1<<h;s[h]=0,i[h]=-1;var g=m[h];if(g!==null)for(m[h]=null,h=0;h<g.length;h++){var d=g[h];d!==null&&(d.lane&=-536870913)}t&=~x}l!==0&&Sg(e,l,0),n!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=n&~(r&~a))}function Sg(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-Ya(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function Cg(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-Ya(t),o=1<<l;o&a|e[l]&a&&(e[l]|=a),t&=~o}}function wg(e,a){var t=a&-a;return t=(t&42)!==0?1:Lc(t),(t&(e.suspendedLanes|a))!==0?0:t}function Lc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Sc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ig(){var e=xe.p;return e!==0?e:(e=window.event,e===void 0?32:r0(e.type))}function Dm(e,a){var t=xe.p;try{return xe.p=e,a()}finally{xe.p=t}}var vl=Math.random().toString(36).slice(2),pa="__reactFiber$"+vl,Ha="__reactProps$"+vl,tr="__reactContainer$"+vl,Nm="__reactEvents$"+vl,Ib="__reactListeners$"+vl,kb="__reactHandles$"+vl,Rm="__reactResources$"+vl,gs="__reactMarker$"+vl,eu="__reactLoad$"+vl;function ku(e){delete e[pa],delete e[Ha],delete e[Ib],delete e[kb]}function yo(e){var a;if(a=e[pa])return a;for(var t=e.parentNode;t;){if(a=t[tr]||t[pa]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Qv(e);e!==null;){if(t=e[pa])return t;e=Qv(e)}return a}e=t,t=e.parentNode}return null}function lr(e){if(e=e[pa]||e[tr]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Er(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(M(33))}function zn(e){var a=e[Rm];return a||(a=e[Rm]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function ua(e){e[gs]=!0}function kg(e){e[eu]=void 0}var Tg=new Set,Ag={};function Bo(e,a){Gn(e,a),Gn(e+"Capture",a)}function Gn(e,a){for(Ag[e]=a,e=0;e<a.length;e++)Tg.add(a[e])}var Tb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zm={},Em={};function Ab(e){return hd.call(Em,e)?!0:hd.call(zm,e)?!1:Tb.test(e)?Em[e]=!0:(zm[e]=!0,!1)}var pe=!1;function Om(){var e=pe;return pe=!1,e}function Ni(e,a,t){if(Ab(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function mi(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function ll(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function Pa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Mg(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Mb(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var o=l.get,n=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return o.call(this)},set:function(r){t=""+r,n.call(this,r)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(r){t=""+r},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function xd(e){if(!e._valueTracker){var a=Mg(e)?"checked":"value";e._valueTracker=Mb(e,a,""+e[a])}}function Dg(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=Mg(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var Db=/[\n"\\]/g;function nt(e){return e.replace(Db,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function bd(e,a,t,l,o,n,r,s){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),a!=null?r==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Pa(a)):e.value!==""+Pa(a)&&(e.value=""+Pa(a)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),a!=null?r==="number"&&e.value==a?Of(e,Pa(e.value)):Of(e,Pa(a)):t!=null?Of(e,Pa(t)):l!=null&&e.removeAttribute("value"),o==null&&n!=null&&(e.defaultChecked=!!n),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+Pa(s):e.removeAttribute("name")}function Ng(e,a,t,l,o,n,r,s){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.type=n),a!=null||t!=null){if(!(n!=="submit"&&n!=="reset"||a!=null)){xd(e);return}t=t!=null?""+Pa(t):"",a=a!=null?""+Pa(a):t,s||a===e.value||(e.value=a),e.defaultValue=a}l=l??o,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=s?e.checked:!!l,e.defaultChecked=!!l,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),xd(e)}function Of(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function En(e,a,t,l){if(e=e.options,a){a={};for(var o=0;o<t.length;o++)a["$"+t[o]]=!0;for(t=0;t<e.length;t++)o=a.hasOwnProperty("$"+e[t].value),e[t].selected!==o&&(e[t].selected=o),o&&l&&(e[t].defaultSelected=!0)}else{for(t=""+Pa(t),a=null,o=0;o<e.length;o++){if(e[o].value===t){e[o].selected=!0,l&&(e[o].defaultSelected=!0);return}a!==null||e[o].disabled||(a=e[o])}a!==null&&(a.selected=!0)}}function Rg(e,a,t){if(a!=null&&(a=""+Pa(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+Pa(t):""}function zg(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(M(92));if(zr(l)){if(1<l.length)throw Error(M(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=Pa(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),xd(e)}function Xn(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var Nb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bm(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||Nb.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Eg(e,a,t){if(a!=null&&typeof a!="object")throw Error(M(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",pe=!0);for(var o in a)l=a[o],a.hasOwnProperty(o)&&t[o]!==l&&(Bm(e,o,l),pe=!0)}else for(var n in a)a.hasOwnProperty(n)&&Bm(e,n,a[n])}function Cc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ri(e){return zb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function _t(){}var yd=null;function wc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wn=null,On=null;function Hm(e){var a=lr(e);if(a&&(e=a.stateNode)){var t=e[Ha]||null;e:switch(e=a.stateNode,a.type){case"input":if(bd(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+nt(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var o=l[Ha]||null;if(!o)throw Error(M(90));bd(l,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&Dg(l)}break e;case"textarea":Rg(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&En(e,!!t.multiple,a,!1)}}}var Bf=!1;function Og(e,a,t){if(Bf)return e(a,t);Bf=!0;try{var l=e(a);return l}finally{if(Bf=!1,(wn!==null||On!==null)&&(_u(),wn&&(a=wn,e=On,On=wn=null,Hm(a),e)))for(a=0;a<e.length;a++)Hm(e[a])}}function Jr(e,a){var t=e.stateNode;if(t===null)return null;var l=t[Ha]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(M(231,a,typeof t));return t}var ul=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ld=!1;if(ul)try{vn={},Object.defineProperty(vn,"passive",{get:function(){Ld=!0}}),window.addEventListener("test",vn,vn),window.removeEventListener("test",vn,vn)}catch{Ld=!1}var vn,Hl=null,Ic=null,zi=null;function Bg(){if(zi)return zi;var e,a=Ic,t=a.length,l,o="value"in Hl?Hl.value:Hl.textContent,n=o.length;for(e=0;e<t&&a[e]===o[e];e++);var r=t-e;for(l=1;l<=r&&a[t-l]===o[n-l];l++);return zi=o.slice(e,1<l?1-l:void 0)}function Ei(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function vi(){return!0}function Um(){return!1}function Ma(e){function a(t,l,o,n,r){this._reactName=t,this._targetInst=o,this.type=l,this.nativeEvent=n,this.target=r,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(n):n[s]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?vi:Um,this.isPropagationStopped=Um,this}return Me(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=vi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=vi)},persist:function(){},isPersistent:vi}),a}var lo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tu=Ma(lo),hs=Me({},lo,{view:0,detail:0}),Eb=Ma(hs),Hf,Uf,Tr,Au=Me({},hs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tr&&(Tr&&e.type==="mousemove"?(Hf=e.screenX-Tr.screenX,Uf=e.screenY-Tr.screenY):Uf=Hf=0,Tr=e),Hf)},movementY:function(e){return"movementY"in e?e.movementY:Uf}}),qm=Ma(Au),Ob=Me({},Au,{dataTransfer:0}),Bb=Ma(Ob),Hb=Me({},hs,{relatedTarget:0}),qf=Ma(Hb),Ub=Me({},lo,{animationName:0,elapsedTime:0,pseudoElement:0}),qb=Ma(Ub),_b=Me({},lo,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Pb=Ma(_b),Fb=Me({},lo,{data:0}),_m=Ma(Fb),Vb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jb(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Xb[e])?!!a[e]:!1}function kc(){return jb}var Yb=Me({},hs,{key:function(e){if(e.key){var a=Vb[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Ei(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kc,charCode:function(e){return e.type==="keypress"?Ei(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ei(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Zb=Ma(Yb),Qb=Me({},Au,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pm=Ma(Qb),Kb=Me({},lo,{submitter:0}),Jb=Ma(Kb),Wb=Me({},hs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kc}),$b=Ma(Wb),ey=Me({},lo,{propertyName:0,elapsedTime:0,pseudoElement:0}),ay=Ma(ey),ty=Me({},Au,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ly=Ma(ty),oy=Me({},lo,{newState:0,oldState:0,source:0}),ny=Ma(oy),ry=[9,13,27,32],Tc=ul&&"CompositionEvent"in window,Hr=null;ul&&"documentMode"in document&&(Hr=document.documentMode);var sy=ul&&"TextEvent"in window&&!Hr,Hg=ul&&(!Tc||Hr&&8<Hr&&11>=Hr),Fm=" ",Vm=!1;function Ug(e,a){switch(e){case"keyup":return ry.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var In=!1;function iy(e,a){switch(e){case"compositionend":return qg(a);case"keypress":return a.which!==32?null:(Vm=!0,Fm);case"textInput":return e=a.data,e===Fm&&Vm?null:e;default:return null}}function uy(e,a){if(In)return e==="compositionend"||!Tc&&Ug(e,a)?(e=Bg(),zi=Ic=Hl=null,In=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return Hg&&a.locale!=="ko"?null:a.data;default:return null}}var fy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gm(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!fy[e.type]:a==="textarea"}function _g(e,a,t,l){wn?On?On.push(l):On=[l]:wn=l,a=Su(a,"onChange"),0<a.length&&(t=new Tu("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var Ur=null,Wr=null;function dy(e){Ox(e,0)}function Mu(e){var a=Er(e);if(Dg(a))return e}function Xm(e,a){if(e==="change")return a}var Pg=!1;ul&&(ul?(hi="oninput"in document,hi||(_f=document.createElement("div"),_f.setAttribute("oninput","return;"),hi=typeof _f.oninput=="function"),gi=hi):gi=!1,Pg=gi&&(!document.documentMode||9<document.documentMode));var gi,hi,_f;function jm(){Ur&&(Ur.detachEvent("onpropertychange",Fg),Wr=Ur=null)}function Fg(e){if(e.propertyName==="value"&&Mu(Wr)){var a=[];_g(a,Wr,e,wc(e)),Og(dy,a)}}function cy(e,a,t){e==="focusin"?(jm(),Ur=a,Wr=t,Ur.attachEvent("onpropertychange",Fg)):e==="focusout"&&jm()}function py(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Mu(Wr)}function my(e,a){if(e==="click")return Mu(a)}function vy(e,a){if(e==="input"||e==="change")return Mu(a)}function gy(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Qa=typeof Object.is=="function"?Object.is:gy;function $r(e,a){if(Qa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var o=t[l];if(!hd.call(a,o)||!Qa(e[o],a[o]))return!1}return!0}function Sd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ym(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zm(e,a){var t=Ym(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ym(t)}}function Vg(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Vg(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Gg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Sd(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Sd(e.document)}return a}function Ac(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var hy=ul&&"documentMode"in document&&11>=document.documentMode,kn=null,Cd=null,qr=null,wd=!1;function Qm(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;wd||kn==null||kn!==Sd(l)||(l=kn,"selectionStart"in l&&Ac(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),qr&&$r(qr,l)||(qr=l,l=Su(Cd,"onSelect"),0<l.length&&(a=new Tu("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=kn)))}function vo(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var Tn={animationend:vo("Animation","AnimationEnd"),animationiteration:vo("Animation","AnimationIteration"),animationstart:vo("Animation","AnimationStart"),transitionrun:vo("Transition","TransitionRun"),transitionstart:vo("Transition","TransitionStart"),transitioncancel:vo("Transition","TransitionCancel"),transitionend:vo("Transition","TransitionEnd")},Pf={},Xg={};ul&&(Xg=document.createElement("div").style,"AnimationEvent"in window||(delete Tn.animationend.animation,delete Tn.animationiteration.animation,delete Tn.animationstart.animation),"TransitionEvent"in window||delete Tn.transitionend.transition);function Ho(e){if(Pf[e])return Pf[e];if(!Tn[e])return e;var a=Tn[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Xg)return Pf[e]=a[t];return e}var jg=Ho("animationend"),Yg=Ho("animationiteration"),Zg=Ho("animationstart"),xy=Ho("transitionrun"),by=Ho("transitionstart"),yy=Ho("transitioncancel"),Qg=Ho("transitionend"),Kg=new Map,Id="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Id.push("scrollEnd");function yt(e,a){Kg.set(e,a),Bo(a,[e])}var Ly=0;function fl(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=bt.identifierPrefix;var t=Ly++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Km(e){if(e==null||typeof e=="string")return e;var a=null,t=Fn;if(t!==null)for(var l=0;l<t.length;l++){var o=e[t[l]];if(o!=null){if(o==="none")return"none";a=a==null?o:a+(" "+o)}}return a??e.default}function gl(e,a){return e=Km(e),a=Km(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var au=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},tt=[],An=0,Mc=0;function Du(){for(var e=An,a=Mc=An=0;a<e;){var t=tt[a];tt[a++]=null;var l=tt[a];tt[a++]=null;var o=tt[a];tt[a++]=null;var n=tt[a];if(tt[a++]=null,l!==null&&o!==null){var r=l.pending;r===null?o.next=o:(o.next=r.next,r.next=o),l.pending=o}n!==0&&Jg(t,o,n)}}function Nu(e,a,t,l){tt[An++]=e,tt[An++]=a,tt[An++]=t,tt[An++]=l,Mc|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Dc(e,a,t,l){return Nu(e,a,t,l),tu(e)}function Uo(e,a){return Nu(e,null,null,a),tu(e)}function Jg(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var o=!1,n=e.return;n!==null;)n.childLanes|=t,l=n.alternate,l!==null&&(l.childLanes|=t),n.tag===22&&(e=n.stateNode,e===null||e._visibility&1||(o=!0)),e=n,n=n.return;return e.tag===3?(n=e.stateNode,o&&a!==null&&(o=31-Ya(t),e=n.hiddenUpdates,l=e[o],l===null?e[o]=[a]:l.push(a),a.lane=t|536870912),n):null}function tu(e){if(50<Qr)throw Qr=0,Gi=null,Error(M(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Mn={};function Sy(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ea(e,a,t,l){return new Sy(e,a,t,l)}function Nc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sl(e,a){var t=e.alternate;return t===null?(t=Ea(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Wg(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Oi(e,a,t,l,o,n){var r=0;if(l=e,typeof l=="function")Nc(l)&&(r=1);else if(typeof l=="string")r=ZL(e,t,Vt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case cd:return e=Ea(31,t,a,o),e.elementType=cd,e.lanes=n,e;case Sn:return Co(t.children,o,n,a);case vg:r=8,o|=24;break;case ud:return e=Ea(12,t,a,o|2),e.elementType=ud,e.lanes=n,e;case fd:return e=Ea(13,t,a,o),e.elementType=fd,e.lanes=n,e;case dd:return e=Ea(19,t,a,o),e.elementType=dd,e.lanes=n,e;case ub:case pd:return e=o|32,e=Ea(30,t,a,e),e.elementType=pd,e.lanes=n,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case qt:r=10;break e;case gg:r=9;break e;case xc:r=11;break e;case bc:r=14;break e;case zl:r=16,l=null;break e}r=29,t=Error(M(130,e===null?"null":typeof e,"")),l=null}return a=Ea(r,t,a,o),a.elementType=e,a.type=l,a.lanes=n,a}function Co(e,a,t,l){return e=Ea(7,e,l,a),e.lanes=t,e}function Ff(e,a,t){return e=Ea(6,e,null,a),e.lanes=t,e}function $g(e){var a=Ea(18,null,null,0);return a.stateNode=e,a}function Vf(e,a,t){return a=Ea(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Jm=new WeakMap;function rt(e,a){if(typeof e=="object"&&e!==null){var t=Jm.get(e);return t!==void 0?t:(a={value:e,source:a,stack:Mm(a)},Jm.set(e,a),a)}return{value:e,source:a,stack:Mm(a)}}var Dn=[],Nn=0,lu=null,es=0,lt=[],ot=0,Wl=null,Pt=1,Ft="";function nl(e,a){Dn[Nn++]=es,Dn[Nn++]=lu,lu=e,es=a}function eh(e,a,t){lt[ot++]=Pt,lt[ot++]=Ft,lt[ot++]=Wl,Wl=e;var l=Pt;e=Ft;var o=32-Ya(l)-1;l&=~(1<<o),t+=1;var n=32-Ya(a)+o;if(30<n){var r=o-o%5;n=(l&(1<<r)-1).toString(32),l>>=r,o-=r,Pt=1<<32-Ya(a)+o|t<<o|l,Ft=n+e}else Pt=1<<n|t<<o|l,Ft=e}function Ru(e){e.return!==null&&(nl(e,1),eh(e,1,0))}function Rc(e){for(;e===lu;)lu=Dn[--Nn],Dn[Nn]=null,es=Dn[--Nn],Dn[Nn]=null;for(;e===Wl;)Wl=lt[--ot],lt[ot]=null,Ft=lt[--ot],lt[ot]=null,Pt=lt[--ot],lt[ot]=null}function ah(e,a){lt[ot++]=Pt,lt[ot++]=Ft,lt[ot++]=Wl,Pt=a.id,Ft=a.overflow,Wl=e}var fa=null,ze=null,oe=!1,Vl=null,st=!1,kd=Error(M(519));function $l(e){var a=Error(M(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw as(rt(a,e)),kd}function Wm(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[pa]=e,a[Ha]=l,t){case"dialog":ie("cancel",a),ie("close",a);break;case"iframe":case"object":case"embed":ie("load",a);break;case"video":case"audio":for(t=0;t<ns.length;t++)ie(ns[t],a);break;case"source":ie("error",a);break;case"img":case"image":case"link":ie("error",a),ie("load",a);break;case"details":ie("toggle",a);break;case"input":ie("invalid",a),Ng(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ie("invalid",a);break;case"textarea":ie("invalid",a),zg(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||Hx(a.textContent,t)?(l.popover!=null&&(ie("beforetoggle",a),ie("toggle",a)),l.onScroll!=null&&ie("scroll",a),l.onScrollEnd!=null&&ie("scrollend",a),l.onClick!=null&&(a.onclick=_t),a=!0):a=!1,a||$l(e,!0)}function ou(e){for(fa=e.return;fa;)switch(fa.tag){case 5:case 31:case 13:st=!1;return;case 27:case 3:st=!0;return;default:fa=fa.return}}function gn(e){if(e!==fa)return!1;if(!oe)return ou(e),oe=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||fc(e.type,e.memoizedProps)),t=!t),t&&ze&&$l(e),ou(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(M(317));ze=Zv(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(M(317));ze=Zv(e)}else a===27?(a=ze,oo(e.type)?(e=mc,mc=null,ze=e):ze=a):ze=fa?it(e.stateNode.nextSibling):null;return!0}function To(){ze=fa=null,oe=!1}function Gf(){var e=Vl;return e!==null&&(Ra===null?Ra=e:Ra.push.apply(Ra,e),Vl=null),e}function as(e){Vl===null?Vl=[e]:Vl.push(e)}var Td=jt(null),qo=null,rl=null;function Ul(e,a,t){Ee(Td,a._currentValue),a._currentValue=t}function il(e){e._currentValue=Td.current,va(Td)}function Bi(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function Ad(e,a,t,l){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var n=o.dependencies;if(n!==null){var r=o.child;n=n.firstContext;e:for(;n!==null;){var s=n;n=o;for(var i=0;i<a.length;i++)if(s.context===a[i]){n.lanes|=t,s=n.alternate,s!==null&&(s.lanes|=t),Bi(n.return,t,e),l||(r=null);break e}n=s.next}}else if(o.tag===18){if(r=o.return,r===null)throw Error(M(341));r.lanes|=t,n=r.alternate,n!==null&&(n.lanes|=t),Bi(r,t,e),r=null}else o.tag===13&&o.memoizedState!==null&&o.memoizedState.dehydrated===null?(o.lanes|=t,r=o.alternate,r!==null&&(r.lanes|=t),Bi(o.return,t,e),r=o.child,r=r!==null?r.sibling:null):r=o.child;if(r!==null)r.return=o;else for(r=o;r!==null;){if(r===e){r=null;break}if(o=r.sibling,o!==null){o.return=r.return,r=o;break}r=r.return}o=r}}function Ao(e,a,t,l){e=null;for(var o=a,n=!1;o!==null;){if(!n){if((o.flags&524288)!==0)n=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var r=o.alternate;if(r===null)throw Error(M(387));if(r=r.memoizedProps,r!==null){var s=o.type;Qa(o.pendingProps.value,r.value)||(e!==null?e.push(s):e=[s])}}else if(o===Ki.current){if(r=o.alternate,r===null)throw Error(M(387));r.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push($n):e=[$n])}o=o.return}return e!==null&&Ad(a,e,t,l),a.flags|=262144,e!==null}function nu(e){for(e=e.firstContext;e!==null;){if(!Qa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Mo(e){qo=e,rl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ma(e){return th(qo,e)}function xi(e,a){return qo===null&&Mo(e),th(e,a)}function th(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},rl===null){if(e===null)throw Error(M(308));rl=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else rl=rl.next=a;return t}var Cy=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},wy=oa.unstable_scheduleCallback,Iy=oa.unstable_NormalPriority,$e={$$typeof:qt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function zc(){return{controller:new Cy,data:new Map,refCount:0}}function xs(e){e.refCount--,e.refCount===0&&wy(Iy,function(){e.controller.abort()})}function $m(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var Or=null;function ky(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var _r=null,Md=0,Do=0,Bn=null;function Ty(e,a){if(_r===null){var t=_r=[];Md=0,Do=sp(),Bn={status:"pending",value:void 0,then:function(l){t.push(l)}}}return Md++,a.then(ev,ev),a}function ev(){if(--Md===0&&(Or=null,_r!==null)){Bn!==null&&(Bn.status="fulfilled");var e=_r;_r=null,Do=0,Bn=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Ay(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(o){t.push(o)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var o=0;o<t.length;o++)(0,t[o])(a)},function(o){for(l.status="rejected",l.reason=o,o=0;o<t.length;o++)(0,t[o])(void 0)}),l}var av=K.S;K.S=function(e,a){if(yx=Xa(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&Ty(e,a),Or!==null)for(var t=Kn;t!==null;)$m(t,Or),t=t.next;if(t=e.types,t!==null){for(var l=Kn;l!==null;)$m(l,t),l=l.next;if(Do!==0){l=Or,l===null&&(l=Or=[]);for(var o=0;o<t.length;o++){var n=t[o];l.indexOf(n)===-1&&l.push(n)}}}av!==null&&av(e,a)};var wo=jt(null);function Ec(){var e=wo.current;return e!==null?e:Ae.pooledCache}function Hi(e,a){a===null?Ee(wo,wo.current):Ee(wo,a.pool)}function lh(){var e=Ec();return e===null?null:{parent:$e._currentValue,pool:e}}var or=Error(M(460)),Oc=Error(M(474)),zu=Error(M(542)),ru={then:function(){}};function tv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function oh(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(_t,_t),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,ov(e),e===void 0&&!("reason"in a)?Error(M(600)):e;default:if(typeof a.status=="string")a.then(_t,_t);else{if(e=Ae,e!==null&&100<e.shellSuspendCounter)throw Error(M(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var o=a;o.status="fulfilled",o.value=l}},function(l){if(a.status==="pending"){var o=a;o.status="rejected",o.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,ov(e),e}throw Io=a,or}}function xo(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Io=t,or):t}}var Io=null;function lv(){if(Io===null)throw Error(M(459));var e=Io;return Io=null,e}function ov(e){if(e===or||e===zu)throw Error(M(483))}var Hn=null,ts=0;function bi(e){var a=ts;return ts+=1,Hn===null&&(Hn=[]),oh(Hn,e,a)}function Dl(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function yi(e,a){throw a.$$typeof===ib?Error(M(525)):(e=Object.prototype.toString.call(a),Error(M(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function nh(e){function a(c,f){if(e){var p=c.deletions;p===null?(c.deletions=[f],c.flags|=16):p.push(f)}}function t(c,f){if(!e)return null;for(;f!==null;)a(c,f),f=f.sibling;return null}function l(c){for(var f=new Map;c!==null;)c.key===null?f.set(c.index,c):f.set(c.key,c),c=c.sibling;return f}function o(c,f){return c=sl(c,f),c.index=0,c.sibling=null,c}function n(c,f,p){return c.index=p,e?(p=c.alternate,p!==null?(p=p.index,p<f?(c.flags|=2,f):p):(c.flags|=134217730,f)):(c.flags|=1048576,f)}function r(c){return e&&c.alternate===null&&(c.flags|=134217730),c}function s(c,f,p,y){return f===null||f.tag!==6?(f=Ff(p,c.mode,y),f.return=c,f):(f=o(f,p),f.return=c,f)}function i(c,f,p,y){var b=p.type;return b===Sn?(c=h(c,f,p.props.children,y,p.key),Dl(c,p),c):f!==null&&(f.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===zl&&xo(b)===f.type)?(f=o(f,p.props),Dl(f,p),f.return=c,f):(f=Oi(p.type,p.key,p.props,null,c.mode,y),Dl(f,p),f.return=c,f)}function m(c,f,p,y){return f===null||f.tag!==4||f.stateNode.containerInfo!==p.containerInfo||f.stateNode.implementation!==p.implementation?(f=Vf(p,c.mode,y),f.return=c,f):(f=o(f,p.children||[]),f.return=c,f)}function h(c,f,p,y,b){return f===null||f.tag!==7?(f=Co(p,c.mode,y,b),f.return=c,f):(f=o(f,p),f.return=c,f)}function x(c,f,p){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=Ff(""+f,c.mode,p),f.return=c,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case fi:return p=Oi(f.type,f.key,f.props,null,c.mode,p),Dl(p,f),p.return=c,p;case Rr:return f=Vf(f,c.mode,p),f.return=c,f;case zl:return f=xo(f),x(c,f,p)}if(zr(f)||kr(f))return f=Co(f,c.mode,p,null),f.return=c,f;if(typeof f.then=="function")return x(c,bi(f),p);if(f.$$typeof===qt)return x(c,xi(c,f),p);yi(c,f)}return null}function g(c,f,p,y){var b=f!==null?f.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return b!==null?null:s(c,f,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case fi:return p.key===b?i(c,f,p,y):null;case Rr:return p.key===b?m(c,f,p,y):null;case zl:return p=xo(p),g(c,f,p,y)}if(zr(p)||kr(p))return b!==null?null:h(c,f,p,y,null);if(typeof p.then=="function")return g(c,f,bi(p),y);if(p.$$typeof===qt)return g(c,f,xi(c,p),y);yi(c,p)}return null}function d(c,f,p,y,b){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(p)||null,s(f,c,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case fi:return c=c.get(y.key===null?p:y.key)||null,i(f,c,y,b);case Rr:return c=c.get(y.key===null?p:y.key)||null,m(f,c,y,b);case zl:return y=xo(y),d(c,f,p,y,b)}if(zr(y)||kr(y))return c=c.get(p)||null,h(f,c,y,b,null);if(typeof y.then=="function")return d(c,f,p,bi(y),b);if(y.$$typeof===qt)return d(c,f,p,xi(f,y),b);yi(f,y)}return null}function L(c,f,p,y){for(var b=null,k=null,I=f,A=f=0,E=null;I!==null&&A<p.length;A++){I.index>A?(E=I,I=null):E=I.sibling;var B=g(c,I,p[A],y);if(B===null){I===null&&(I=E);break}e&&I&&B.alternate===null&&a(c,I),f=n(B,f,A),k===null?b=B:k.sibling=B,k=B,I=E}if(A===p.length)return t(c,I),oe&&nl(c,A),b;if(I===null){for(;A<p.length;A++)I=x(c,p[A],y),I!==null&&(f=n(I,f,A),k===null?b=I:k.sibling=I,k=I);return oe&&nl(c,A),b}for(I=l(I);A<p.length;A++)E=d(I,c,A,p[A],y),E!==null&&(e&&(B=E.alternate,B!==null&&I.delete(B.key===null?A:B.key)),f=n(E,f,A),k===null?b=E:k.sibling=E,k=E);return e&&I.forEach(function(P){return a(c,P)}),oe&&nl(c,A),b}function v(c,f,p,y){if(p==null)throw Error(M(151));for(var b=null,k=null,I=f,A=f=0,E=null,B=p.next();I!==null&&!B.done;A++,B=p.next()){I.index>A?(E=I,I=null):E=I.sibling;var P=g(c,I,B.value,y);if(P===null){I===null&&(I=E);break}e&&I&&P.alternate===null&&a(c,I),f=n(P,f,A),k===null?b=P:k.sibling=P,k=P,I=E}if(B.done)return t(c,I),oe&&nl(c,A),b;if(I===null){for(;!B.done;A++,B=p.next())B=x(c,B.value,y),B!==null&&(f=n(B,f,A),k===null?b=B:k.sibling=B,k=B);return oe&&nl(c,A),b}for(I=l(I);!B.done;A++,B=p.next())B=d(I,c,A,B.value,y),B!==null&&(e&&(E=B.alternate,E!==null&&I.delete(E.key===null?A:E.key)),f=n(B,f,A),k===null?b=B:k.sibling=B,k=B);return e&&I.forEach(function(z){return a(c,z)}),oe&&nl(c,A),b}function S(c,f,p,y){if(typeof p=="object"&&p!==null&&p.type===Sn&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case fi:e:{for(var b=p.key;f!==null;){if(f.key===b){if(b=p.type,b===Sn){if(f.tag===7){t(c,f.sibling),y=o(f,p.props.children),Dl(y,p),y.return=c,c=y;break e}}else if(f.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===zl&&xo(b)===f.type){t(c,f.sibling),y=o(f,p.props),Dl(y,p),y.return=c,c=y;break e}t(c,f);break}else a(c,f);f=f.sibling}p.type===Sn?(y=Co(p.props.children,c.mode,y,p.key),Dl(y,p),y.return=c,c=y):(y=Oi(p.type,p.key,p.props,null,c.mode,y),Dl(y,p),y.return=c,c=y)}return r(c);case Rr:e:{for(b=p.key;f!==null;){if(f.key===b)if(f.tag===4&&f.stateNode.containerInfo===p.containerInfo&&f.stateNode.implementation===p.implementation){t(c,f.sibling),y=o(f,p.children||[]),y.return=c,c=y;break e}else{t(c,f);break}else a(c,f);f=f.sibling}y=Vf(p,c.mode,y),y.return=c,c=y}return r(c);case zl:return p=xo(p),S(c,f,p,y)}if(zr(p))return L(c,f,p,y);if(kr(p)){if(b=kr(p),typeof b!="function")throw Error(M(150));return p=b.call(p),v(c,f,p,y)}if(typeof p.then=="function")return S(c,f,bi(p),y);if(p.$$typeof===qt)return S(c,f,xi(c,p),y);yi(c,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,f!==null&&f.tag===6?(t(c,f.sibling),y=o(f,p),y.return=c,c=y):(t(c,f),y=Ff(p,c.mode,y),y.return=c,c=y),r(c)):t(c,f)}return function(c,f,p,y){try{ts=0;var b=S(c,f,p,y);return Hn=null,b}catch(I){if(I===or||I===zu)throw I;var k=Ea(29,I,null,c.mode);return k.lanes=y,k.return=c,k}finally{}}}var No=nh(!0),rh=nh(!1),El=!1;function Bc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Dd(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Gl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Xl(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(he&2)!==0){var o=l.pending;return o===null?a.next=a:(a.next=o.next,o.next=a),l.pending=a,a=tu(e),Jg(e,null,t),a}return Nu(e,l,a,t),tu(e)}function Pr(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,Cg(e,t)}}function Xf(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var o=null,n=null;if(t=t.firstBaseUpdate,t!==null){do{var r={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};n===null?o=n=r:n=n.next=r,t=t.next}while(t!==null);n===null?o=n=a:n=n.next=a}else o=n=a;t={baseState:l.baseState,firstBaseUpdate:o,lastBaseUpdate:n,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Nd=!1;function Fr(){if(Nd){var e=Bn;if(e!==null)throw e}}function Vr(e,a,t,l){Nd=!1;var o=e.updateQueue;El=!1;var n=o.firstBaseUpdate,r=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var i=s,m=i.next;i.next=null,r===null?n=m:r.next=m,r=i;var h=e.alternate;h!==null&&(h=h.updateQueue,s=h.lastBaseUpdate,s!==r&&(s===null?h.firstBaseUpdate=m:s.next=m,h.lastBaseUpdate=i))}if(n!==null){var x=o.baseState;r=0,h=m=i=null,s=n;do{var g=s.lane&-536870913,d=g!==s.lane;if(d?(fe&g)===g:(l&g)===g){g!==0&&g===Do&&(Nd=!0),h!==null&&(h=h.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var L=e,v=s;g=a;var S=t;switch(v.tag){case 1:if(L=v.payload,typeof L=="function"){x=L.call(S,x,g);break e}x=L;break e;case 3:L.flags=L.flags&-65537|128;case 0:if(L=v.payload,g=typeof L=="function"?L.call(S,x,g):L,g==null)break e;x=Me({},x,g);break e;case 2:El=!0}}g=s.callback,g!==null&&(e.flags|=64,d&&(e.flags|=8192),d=o.callbacks,d===null?o.callbacks=[g]:d.push(g))}else d={lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},h===null?(m=h=d,i=x):h=h.next=d,r|=g;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;d=s,s=d.next,d.next=null,o.lastBaseUpdate=d,o.shared.pending=null}}while(!0);h===null&&(i=x),o.baseState=i,o.firstBaseUpdate=m,o.lastBaseUpdate=h,n===null&&(o.shared.lanes=0),to|=r,e.lanes=r,e.memoizedState=x}}function sh(e,a){if(typeof e!="function")throw Error(M(191,e));e.call(a)}function ih(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)sh(t[e],a)}var eo=jt(null),su=jt(0);function nv(e,a){e=ml,Ee(su,e),Ee(eo,a),ml=e|a.baseLanes}function Rd(){Ee(su,ml),Ee(eo,eo.current)}function Hc(){ml=su.current,va(eo),va(su)}var xa=jt(null),Ca=null;function jl(e){var a=e.alternate;Ee(ga,ga.current&1),Ee(xa,e),Ca===null&&(a===null||eo.current!==null||a.memoizedState!==null)&&(Ca=e)}function zd(e){Ee(ga,ga.current),Ee(xa,e),Ca===null&&(Ca=e)}function uh(e){e.tag===22?(Ee(ga,ga.current),Ee(xa,e),Ca===null&&(Ca=e)):Yl()}function Yl(){Ee(ga,ga.current),Ee(xa,xa.current)}function Fa(e){va(xa),Ca===e&&(Ca=null),va(ga)}var ga=jt(0);function ls(e,a){Ee(xa,xa.current),Ee(ga,a)}function Uc(e){va(ga),va(xa),Ca===e&&(Ca=null)}function iu(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||pc(t)||dp(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var dl=0,ee=null,Ie=null,We=null,uu=!1,Un=!1,Ro=!1,fu=0,os=0,qn=null,My=0;function Ge(){throw Error(M(321))}function qc(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!Qa(e[t],a[t]))return!1;return!0}function _c(e,a,t,l,o,n){return dl=n,ee=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,K.H=e===null||e.memoizedState===null?_h:Ph,Ro=!1,n=t(l,o),Ro=!1,Un&&(n=dh(a,t,l,o)),fh(e),n}function fh(e){K.H=du;var a=Ie!==null&&Ie.next!==null;if(dl=0,We=Ie=ee=null,uu=!1,os=0,qn=null,a)throw Error(M(300));e===null||ea||(e=e.dependencies,e!==null&&nu(e)&&(ea=!0))}function dh(e,a,t,l){ee=e;var o=0;do{if(Un&&(qn=null),os=0,Un=!1,25<=o)throw Error(M(301));if(o+=1,We=Ie=null,e.updateQueue!=null){var n=e.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}K.H=Hy,n=a(t,l)}while(Un);return n}function Dy(){var e=K.H,a=e.useState()[0];return a=typeof a.then=="function"?bs(a):a,e=e.useState()[0],(Ie!==null?Ie.memoizedState:null)!==e&&(ee.flags|=1024),a}function Pc(){var e=fu!==0;return fu=0,e}function Fc(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Vc(e){if(uu){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}uu=!1}dl=0,We=Ie=ee=null,Un=!1,os=fu=0,qn=null}function Aa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?ee.memoizedState=We=e:We=We.next=e,We}function Ze(){if(Ie===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var a=We===null?ee.memoizedState:We.next;if(a!==null)We=a,Ie=e;else{if(e===null)throw ee.alternate===null?Error(M(467)):Error(M(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},We===null?ee.memoizedState=We=e:We=We.next=e}return We}function Eu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bs(e){var a=os;return os+=1,qn===null&&(qn=[]),e=oh(qn,e,a),a=ee,(We===null?a.memoizedState:We.next)===null&&(a=a.alternate,K.H=a===null||a.memoizedState===null?_h:Ph),e}function Ou(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return bs(e);if(e.$$typeof===db)return;if(e.$$typeof===qt)return ma(e)}throw Error(M(438,String(e)))}function Gc(e){var a=null,t=ee.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=ee.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(o){return o.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=Eu(),ee.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=fb;return a.index++,t}function cl(e,a){return typeof a=="function"?a(e):a}function Ui(e){var a=Ze();return Xc(a,Ie,e)}function Xc(e,a,t){var l=e.queue;if(l===null)throw Error(M(311));l.lastRenderedReducer=t;var o=e.baseQueue,n=l.pending;if(n!==null){if(o!==null){var r=o.next;o.next=n.next,n.next=r}a.baseQueue=o=n,l.pending=null}if(n=e.baseState,o===null)e.memoizedState=n;else{a=o.next;var s=r=null,i=null,m=a,h=!1;do{var x=m.lane&-536870913;if(x!==m.lane?(fe&x)===x:(dl&x)===x){var g=m.revertLane;if(g===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),x===Do&&(h=!0);else if((dl&g)===g){m=m.next,g===Do&&(h=!0);continue}else x={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},i===null?(s=i=x,r=n):i=i.next=x,ee.lanes|=g,to|=g;x=m.action,Ro&&t(n,x),n=m.hasEagerState?m.eagerState:t(n,x)}else g={lane:x,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},i===null?(s=i=g,r=n):i=i.next=g,ee.lanes|=x,to|=x;m=m.next}while(m!==null&&m!==a);if(i===null?r=n:i.next=s,!Qa(n,e.memoizedState)&&(ea=!0,h&&(t=Bn,t!==null)))throw t;e.memoizedState=n,e.baseState=r,e.baseQueue=i,l.lastRenderedState=n}return o===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function jf(e){var a=Ze(),t=a.queue;if(t===null)throw Error(M(311));t.lastRenderedReducer=e;var l=t.dispatch,o=t.pending,n=a.memoizedState;if(o!==null){t.pending=null;var r=o=o.next;do n=e(n,r.action),r=r.next;while(r!==o);Qa(n,a.memoizedState)||(ea=!0),a.memoizedState=n,a.baseQueue===null&&(a.baseState=n),t.lastRenderedState=n}return[n,l]}function ch(e,a,t){var l=ee,o=Ze(),n=oe;if(n){if(t===void 0)throw Error(M(407));t=t()}else t=a();var r=!Qa((Ie||o).memoizedState,t);if(r&&(o.memoizedState=t,ea=!0),o=o.queue,jc(vh.bind(null,l,o,e),[e]),e=o.getSnapshot!==a||r||We!==null&&(We.memoizedState.tag&1)!==0,jn(e?9:8,{destroy:void 0},mh.bind(null,l,o,t,a),null),e){if(l.flags|=2048,Ae===null)throw Error(M(349));n||(dl&127)!==0||ph(l,a,t)}return t}function ph(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=ee.updateQueue,a===null?(a=Eu(),ee.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function mh(e,a,t,l){a.value=t,a.getSnapshot=l,gh(a)&&hh(e)}function vh(e,a,t){return t(function(){gh(a)&&hh(e)})}function gh(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!Qa(e,t)}catch{return!0}}function hh(e){var a=Uo(e,2);a!==null&&Oa(a,e,2)}function Ed(e){var a=Aa();if(typeof e=="function"){var t=e;if(e=t(),Ro){Bl(!0);try{t()}finally{Bl(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cl,lastRenderedState:e},a}function xh(e,a,t,l){return e.baseState=t,Xc(e,Ie,typeof l=="function"?l:cl)}function Ny(e,a,t,l,o){if(Hu(e))throw Error(M(485));if(e=a.action,e!==null){var n={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){n.listeners.push(r)}};K.T!==null?t(!0):n.isTransition=!1,l(n),t=a.pending,t===null?(n.next=a.pending=n,bh(a,n)):(n.next=t.next,a.pending=t.next=n)}}function bh(e,a){var t=a.action,l=a.payload,o=e.state;if(a.isTransition){var n=K.T,r={};r.types=n!==null?n.types:null,K.T=r;try{var s=t(o,l),i=K.S;i!==null&&i(r,s),rv(e,a,s)}catch(m){Od(e,a,m)}finally{n!==null&&r.types!==null&&(n.types=r.types),K.T=n}}else try{n=t(o,l),rv(e,a,n)}catch(m){Od(e,a,m)}}function rv(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){sv(e,a,l)},function(l){return Od(e,a,l)}):sv(e,a,t)}function sv(e,a,t){a.status="fulfilled",a.value=t,yh(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,bh(e,t)))}function Od(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,yh(a),a=a.next;while(a!==l)}e.action=null}function yh(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Lh(e,a){return a}function iv(e,a){if(oe){var t=Ae.formState;if(t!==null){e:{var l=ee;if(oe){if(ze){a:{for(var o=ze,n=st;o.nodeType!==8;){if(!n){o=null;break a}if(o=it(o.nextSibling),o===null){o=null;break a}}n=o.data,o=n==="F!"||n==="F"?o:null}if(o){ze=it(o.nextSibling),l=o.data==="F!";break e}}$l(l)}l=!1}l&&(a=t[0])}}return t=Aa(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Lh,lastRenderedState:a},t.queue=l,t=Hh.bind(null,ee,l),l.dispatch=t,l=Ed(!1),n=Kc.bind(null,ee,!1,l.queue),l=Aa(),o={state:a,dispatch:null,action:e,pending:null},l.queue=o,t=Ny.bind(null,ee,o,n,t),o.dispatch=t,l.memoizedState=e,[a,t,!1]}function uv(e){var a=Ze();return Sh(a,Ie,e)}function Sh(e,a,t){if(a=Xc(e,a,Lh)[0],e=Ui(cl)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=bs(a)}catch(r){throw r===or?zu:r}else l=a;a=Ze();var o=a.queue,n=o.dispatch;return t!==a.memoizedState&&(ee.flags|=2048,jn(9,{destroy:void 0},Ry.bind(null,o,t),null)),[l,n,e]}function Ry(e,a){e.action=a}function fv(e){var a=Ze(),t=Ie;if(t!==null)return Sh(a,t,e);Ze(),a=a.memoizedState,t=Ze();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function jn(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=ee.updateQueue,a===null&&(a=Eu(),ee.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function Ch(){return Ze().memoizedState}function qi(e,a,t,l){var o=Aa();ee.flags|=e,o.memoizedState=jn(1|a,{destroy:void 0},t,l===void 0?null:l)}function Bu(e,a,t,l){var o=Ze();l=l===void 0?null:l;var n=o.memoizedState.inst;Ie!==null&&l!==null&&qc(l,Ie.memoizedState.deps)?o.memoizedState=jn(a,n,t,l):(ee.flags|=e,o.memoizedState=jn(1|a,n,t,l))}function dv(e,a){qi(8390656,8,e,a)}function jc(e,a){Bu(2048,8,e,a)}function zy(e){ee.flags|=4;var a=ee.updateQueue;if(a===null)a=Eu(),ee.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function wh(e){var a=Ze().memoizedState;return zy({ref:a,nextImpl:e}),function(){if((he&2)!==0)throw Error(M(440));return a.impl.apply(void 0,arguments)}}function Ih(e,a){return Bu(4,2,e,a)}function kh(e,a){return Bu(4,4,e,a)}function Th(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Ah(e,a,t){t=t!=null?t.concat([e]):null,Bu(4,4,Th.bind(null,a,e),t)}function Yc(){}function Mh(e,a){var t=Ze();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&qc(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function Dh(e,a){var t=Ze();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&qc(a,l[1]))return l[0];if(l=e(),Ro){Bl(!0);try{e()}finally{Bl(!1)}}return t.memoizedState=[l,a],l}function Zc(e,a,t){return t===void 0||(dl&1073741824)!==0&&(fe&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=Sx(),ee.lanes|=e,to|=e,t)}function Nh(e,a,t,l){return Qa(t,a)?t:eo.current!==null?(e=Zc(e,t,l),Qa(e,a)||(ea=!0),e):(dl&106)===0||(dl&1073741824)!==0&&(fe&261930)===0?(ea=!0,e.memoizedState=t):(e=Sx(),ee.lanes|=e,to|=e,a)}function Rh(e,a,t,l,o){var n=xe.p;xe.p=n!==0&&8>n?n:8;var r=K.T,s={};s.types=r!==null?r.types:null,K.T=s,Kc(e,!1,a,t);try{var i=o(),m=K.S;if(m!==null&&m(s,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var h=Ay(i,l);Gr(e,a,h,Za(e))}else Gr(e,a,l,Za(e))}catch(x){Gr(e,a,{then:function(){},status:"rejected",reason:x},Za())}finally{xe.p=n,r!==null&&s.types!==null&&(r.types=s.types),K.T=r}}function Ey(){}function Bd(e,a,t,l){if(e.tag!==5)throw Error(M(476));var o=zh(e).queue;Rh(e,o,a,So,t===null?Ey:function(){return Eh(e),t(l)})}function zh(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:So,baseState:So,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cl,lastRenderedState:So},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cl,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Eh(e){var a=zh(e);a.next===null&&(a=e.alternate.memoizedState),Gr(e,a.next.queue,{},Za())}function Qc(){return ma($n)}function Oh(){return Ze().memoizedState}function Bh(){return Ze().memoizedState}function Oy(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=Za();e=Gl(t);var l=Xl(a,e,t);l!==null&&(Oa(l,a,t),Pr(l,a,t)),a={cache:zc()},e.payload=a;return}a=a.return}}function By(e,a,t){var l=Za();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Hu(e)?Uh(a,t):(t=Dc(e,a,t,l),t!==null&&(Oa(t,e,l),qh(t,a,l)))}function Hh(e,a,t){var l=Za();Gr(e,a,t,l)}function Gr(e,a,t,l){var o={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Hu(e))Uh(a,o);else{var n=e.alternate;if(e.lanes===0&&(n===null||n.lanes===0)&&(n=a.lastRenderedReducer,n!==null))try{var r=a.lastRenderedState,s=n(r,t);if(o.hasEagerState=!0,o.eagerState=s,Qa(s,r))return Nu(e,a,o,0),Ae===null&&Du(),!1}catch{}finally{}if(t=Dc(e,a,o,l),t!==null)return Oa(t,e,l),qh(t,a,l),!0}return!1}function Kc(e,a,t,l){if(l={lane:2,revertLane:sp(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Hu(e)){if(a)throw Error(M(479))}else a=Dc(e,t,l,2),a!==null&&Oa(a,e,2)}function Hu(e){var a=e.alternate;return e===ee||a!==null&&a===ee}function Uh(e,a){Un=uu=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function qh(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,Cg(e,t)}}var du={readContext:ma,use:Ou,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge,useEffectEvent:Ge},_h={readContext:ma,use:Ou,useCallback:function(e,a){return Aa().memoizedState=[e,a===void 0?null:a],e},useContext:ma,useEffect:dv,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,qi(4194308,4,Th.bind(null,a,e),t)},useLayoutEffect:function(e,a){return qi(4194308,4,e,a)},useInsertionEffect:function(e,a){qi(4,2,e,a)},useMemo:function(e,a){var t=Aa();a=a===void 0?null:a;var l=e();if(Ro){Bl(!0);try{e()}finally{Bl(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=Aa();if(t!==void 0){var o=t(a);if(Ro){Bl(!0);try{t(a)}finally{Bl(!1)}}}else o=a;return l.memoizedState=l.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},l.queue=e,e=e.dispatch=By.bind(null,ee,e),[l.memoizedState,e]},useRef:function(e){var a=Aa();return e={current:e},a.memoizedState=e},useState:function(e){e=Ed(e);var a=e.queue,t=Hh.bind(null,ee,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:Yc,useDeferredValue:function(e,a){var t=Aa();return Zc(t,e,a)},useTransition:function(){var e=Ed(!1);return e=Rh.bind(null,ee,e.queue,!0,!1),Aa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=ee,o=Aa();if(oe){if(t===void 0)throw Error(M(407));t=t()}else{if(t=a(),Ae===null)throw Error(M(349));(fe&127)!==0||ph(l,a,t)}o.memoizedState=t;var n={value:t,getSnapshot:a};return o.queue=n,dv(vh.bind(null,l,n,e),[e]),l.flags|=2048,jn(9,{destroy:void 0},mh.bind(null,l,n,t,a),null),t},useId:function(){var e=Aa(),a=Ae.identifierPrefix;if(oe){var t=Ft,l=Pt;t=(l&~(1<<32-Ya(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=fu++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=My++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Qc,useFormState:iv,useActionState:iv,useOptimistic:function(e){var a=Aa();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=Kc.bind(null,ee,!0,t),t.dispatch=a,[e,a]},useMemoCache:Gc,useCacheRefresh:function(){return Aa().memoizedState=Oy.bind(null,ee)},useEffectEvent:function(e){var a=Aa(),t={impl:e};return a.memoizedState=t,function(){if((he&2)!==0)throw Error(M(440));return t.impl.apply(void 0,arguments)}}},Ph={readContext:ma,use:Ou,useCallback:Mh,useContext:ma,useEffect:jc,useImperativeHandle:Ah,useInsertionEffect:Ih,useLayoutEffect:kh,useMemo:Dh,useReducer:Ui,useRef:Ch,useState:function(){return Ui(cl)},useDebugValue:Yc,useDeferredValue:function(e,a){var t=Ze();return Nh(t,Ie.memoizedState,e,a)},useTransition:function(){var e=Ui(cl)[0],a=Ze().memoizedState;return[typeof e=="boolean"?e:bs(e),a]},useSyncExternalStore:ch,useId:Oh,useHostTransitionStatus:Qc,useFormState:uv,useActionState:uv,useOptimistic:function(e,a){var t=Ze();return xh(t,Ie,e,a)},useMemoCache:Gc,useCacheRefresh:Bh,useEffectEvent:wh},Hy={readContext:ma,use:Ou,useCallback:Mh,useContext:ma,useEffect:jc,useImperativeHandle:Ah,useInsertionEffect:Ih,useLayoutEffect:kh,useMemo:Dh,useReducer:jf,useRef:Ch,useState:function(){return jf(cl)},useDebugValue:Yc,useDeferredValue:function(e,a){var t=Ze();return Ie===null?Zc(t,e,a):Nh(t,Ie.memoizedState,e,a)},useTransition:function(){var e=jf(cl)[0],a=Ze().memoizedState;return[typeof e=="boolean"?e:bs(e),a]},useSyncExternalStore:ch,useId:Oh,useHostTransitionStatus:Qc,useFormState:fv,useActionState:fv,useOptimistic:function(e,a){var t=Ze();return Ie!==null?xh(t,Ie,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Gc,useCacheRefresh:Bh,useEffectEvent:wh};function Yf(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:Me({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Hd={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=Za(),o=Gl(l);o.payload=a,t!=null&&(o.callback=t),a=Xl(e,o,l),a!==null&&(Oa(a,e,l),Pr(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=Za(),o=Gl(l);o.tag=1,o.payload=a,t!=null&&(o.callback=t),a=Xl(e,o,l),a!==null&&(Oa(a,e,l),Pr(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=Za(),l=Gl(t);l.tag=2,a!=null&&(l.callback=a),a=Xl(e,l,t),a!==null&&(Oa(a,e,t),Pr(a,e,t))}};function cv(e,a,t,l,o,n,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,n,r):a.prototype&&a.prototype.isPureReactComponent?!$r(t,l)||!$r(o,n):!0}function pv(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&Hd.enqueueReplaceState(a,a.state,null)}function zo(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=Me({},t));for(var o in e)t[o]===void 0&&(t[o]=e[o])}return t}function Fh(e){au(e)}function Vh(e){console.error(e)}function Gh(e){au(e)}function cu(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function mv(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Ud(e,a,t){return t=Gl(t),t.tag=3,t.payload={element:null},t.callback=function(){cu(e,a)},t}function Xh(e){return e=Gl(e),e.tag=3,e}function jh(e,a,t,l){var o=t.type.getDerivedStateFromError;if(typeof o=="function"){var n=l.value;e.payload=function(){return o(n)},e.callback=function(){mv(a,t,l)}}var r=t.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){mv(a,t,l),typeof o!="function"&&(Zl===null?Zl=new Set([this]):Zl.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function Uy(e,a,t,l,o){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&Ao(a,t,o,!0),t=xa.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Ca===null?yu():t.alternate===null&&Xe===0&&(Xe=3),t.flags&=-257,t.flags|=65536,t.lanes=o,l===ru?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),ed(e,l,o)),!1;case 22:return t.flags|=65536,l===ru?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),ed(e,l,o)),!1}throw Error(M(435,t.tag))}return ed(e,l,o),yu(),!1}if(oe)return a=xa.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=o,l!==kd&&(e=Error(M(422),{cause:l}),as(rt(e,t)))):(l!==kd&&(a=Error(M(423),{cause:l}),as(rt(a,t))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,l=rt(l,t),o=Ud(e.stateNode,l,o),Xf(e,o),Xe!==4&&(Xe=2)),!1;var n=Error(M(520),{cause:l});if(n=rt(n,t),Zr===null?Zr=[n]:Zr.push(n),Xe!==4&&(Xe=2),a===null)return!0;l=rt(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=o&-o,t.lanes|=e,e=Ud(t.stateNode,l,e),Xf(t,e),!1;case 1:if(a=t.type,n=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(Zl===null||!Zl.has(n))))return t.flags|=65536,o&=-o,t.lanes|=o,o=Xh(o),jh(o,e,t,l),Xf(t,o),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Jc=Error(M(461)),ea=!1;function ta(e,a,t,l){a.child=e===null?rh(a,null,t,l):No(a,e.child,t,l)}function vv(e,a,t,l,o){t=t.render;var n=a.ref;if("ref"in l){var r={};for(var s in l)s!=="ref"&&(r[s]=l[s])}else r=l;return Mo(a),l=_c(e,a,t,r,n,o),s=Pc(),e!==null&&!ea?(Fc(e,a,o),pl(e,a,o)):(oe&&s&&Ru(a),a.flags|=1,ta(e,a,l,o),a.child)}function gv(e,a,t,l,o){if(e===null){var n=t.type;return typeof n=="function"&&!Nc(n)&&n.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=n,Yh(e,a,n,l,o)):(e=Oi(t.type,null,l,a,a.mode,o),e.ref=a.ref,e.return=a,a.child=e)}if(n=e.child,!$c(e,o)){var r=n.memoizedProps;if(t=t.compare,t=t!==null?t:$r,t(r,l)&&e.ref===a.ref)return pl(e,a,o)}return a.flags|=1,e=sl(n,l),e.ref=a.ref,e.return=a,a.child=e}function Yh(e,a,t,l,o){if(e!==null){var n=e.memoizedProps;if($r(n,l)&&e.ref===a.ref)if(ea=!1,a.pendingProps=l=n,$c(e,o))(e.flags&131072)!==0&&(ea=!0);else return a.lanes=e.lanes,pl(e,a,o)}return qd(e,a,t,l,o)}function Zh(e,a,t,l){var o=l.children,n=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(n=n!==null?n.baseLanes|t:t,e!==null){for(l=a.child=e.child,o=0;l!==null;)o=o|l.lanes|l.childLanes,l=l.sibling;l=o&~n}else l=0,a.child=null;return hv(e,a,n,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Hi(a,n!==null?n.cachePool:null),n!==null?nv(a,n):Rd(),uh(a);else return l=a.lanes=536870912,hv(e,a,n!==null?n.baseLanes|t:t,t,l)}else n!==null?(Hi(a,n.cachePool),nv(a,n),Yl(),a.memoizedState=null):(e!==null&&Hi(a,null),Rd(),Yl());return ta(e,a,o,t),a.child}function Xr(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function hv(e,a,t,l,o){var n=Ec();return n=n===null?null:{parent:$e._currentValue,pool:n},a.memoizedState={baseLanes:t,cachePool:n},e!==null&&Hi(a,null),Rd(),uh(a),e!==null&&Ao(e,a,l,!0),a.childLanes=o,null}function _i(e,a){return a=Uu({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function xv(e,a,t){return No(a,e.child,null,t),e=_i(a,a.pendingProps),e.flags|=2,Fa(a),a.memoizedState=null,e}function qy(e,a,t){var l=a.pendingProps,o=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(oe){if(l.mode==="hidden")return e=_i(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xr(null,e);if(zd(a),(e=ze)?(e=Zx(e,st),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Wl!==null?{id:Pt,overflow:Ft}:null,retryLane:536870912,hydrationErrors:null},t=$g(e),t.return=a,a.child=t,fa=a,ze=null)):e=null,e===null)throw $l(a);return a.lanes=536870912,null}return _i(a,l)}var n=e.memoizedState;if(n!==null){var r=n.dehydrated;if(zd(a),o)if(a.flags&256)a.flags&=-257,a=xv(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(M(558));else if(ea||Ao(e,a,t,!1),o=(t&e.childLanes)!==0,ea||o){if(eo.current===null){if(l=Ae,l!==null&&(r=wg(l,t),r!==0&&r!==n.retryLane))throw n.retryLane=r,Uo(e,r),Oa(l,e,r),Jc;yu()}a=xv(e,a,t)}else e=n.treeContext,ze=it(r.nextSibling),fa=a,oe=!0,Vl=null,st=!1,e!==null&&ah(a,e),a=_i(a,l),a.flags|=134221824;return a}return e=sl(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function xn(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(M(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function qd(e,a,t,l,o){return Mo(a),t=_c(e,a,t,l,void 0,o),l=Pc(),e!==null&&!ea?(Fc(e,a,o),pl(e,a,o)):(oe&&l&&Ru(a),a.flags|=1,ta(e,a,t,o),a.child)}function bv(e,a,t,l,o,n){return Mo(a),a.updateQueue=null,t=dh(a,l,t,o),fh(e),l=Pc(),e!==null&&!ea?(Fc(e,a,n),pl(e,a,n)):(oe&&l&&Ru(a),a.flags|=1,ta(e,a,t,n),a.child)}function yv(e,a,t,l,o){if(Mo(a),a.stateNode===null){var n=Mn,r=t.contextType;typeof r=="object"&&r!==null&&(n=ma(r)),n=new t(l,n),a.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Hd,a.stateNode=n,n._reactInternals=a,n=a.stateNode,n.props=l,n.state=a.memoizedState,n.refs={},Bc(a),r=t.contextType,n.context=typeof r=="object"&&r!==null?ma(r):Mn,n.state=a.memoizedState,r=t.getDerivedStateFromProps,typeof r=="function"&&(Yf(a,t,r,l),n.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(r=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),r!==n.state&&Hd.enqueueReplaceState(n,n.state,null),Vr(a,l,n,o),Fr(),n.state=a.memoizedState),typeof n.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){n=a.stateNode;var s=a.memoizedProps,i=zo(t,s);n.props=i;var m=n.context,h=t.contextType;r=Mn,typeof h=="object"&&h!==null&&(r=ma(h));var x=t.getDerivedStateFromProps;h=typeof x=="function"||typeof n.getSnapshotBeforeUpdate=="function",s=a.pendingProps!==s,h||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(s||m!==r)&&pv(a,n,l,r),El=!1;var g=a.memoizedState;n.state=g,Vr(a,l,n,o),Fr(),m=a.memoizedState,s||g!==m||El?(typeof x=="function"&&(Yf(a,t,x,l),m=a.memoizedState),(i=El||cv(a,t,i,l,g,m,r))?(h||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(a.flags|=4194308)):(typeof n.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=m),n.props=l,n.state=m,n.context=r,l=i):(typeof n.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{n=a.stateNode,Dd(e,a),r=a.memoizedProps,h=zo(t,r),n.props=h,x=a.pendingProps,g=n.context,m=t.contextType,i=Mn,typeof m=="object"&&m!==null&&(i=ma(m)),s=t.getDerivedStateFromProps,(m=typeof s=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(r!==x||g!==i)&&pv(a,n,l,i),El=!1,g=a.memoizedState,n.state=g,Vr(a,l,n,o),Fr();var d=a.memoizedState;r!==x||g!==d||El||e!==null&&e.dependencies!==null&&nu(e.dependencies)?(typeof s=="function"&&(Yf(a,t,s,l),d=a.memoizedState),(h=El||cv(a,t,h,l,g,d,i)||e!==null&&e.dependencies!==null&&nu(e.dependencies))?(m||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(l,d,i),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(l,d,i)),typeof n.componentDidUpdate=="function"&&(a.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof n.componentDidUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(a.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=d),n.props=l,n.state=d,n.context=i,l=h):(typeof n.componentDidUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(a.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(a.flags|=1024),l=!1)}return n=l,xn(e,a),l=(a.flags&128)!==0,n||l?(n=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:n.render(),a.flags|=1,e!==null&&l?(a.child=No(a,e.child,null,o),a.child=No(a,null,t,o)):ta(e,a,t,o),a.memoizedState=n.state,e=a.child):e=pl(e,a,o),e}function Lv(e,a,t,l){return To(),a.flags|=256,ta(e,a,t,l),a.child}var _d={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Pd(e){return{baseLanes:e,cachePool:lh()}}function Fd(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Ga),e}function Qh(e,a,t){var l=a.pendingProps,o=!1,n=(a.flags&128)!==0,r;if((r=n)||(r=e!==null&&e.memoizedState===null?!1:(ga.current&2)!==0),r&&(o=!0,a.flags&=-129),r=(a.flags&32)!==0,a.flags&=-33,e===null){if(oe){if(o?jl(a):Yl(),(e=ze)?(e=Zx(e,st),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Wl!==null?{id:Pt,overflow:Ft}:null,retryLane:536870912,hydrationErrors:null},t=$g(e),t.return=a,a.child=t,fa=a,ze=null)):e=null,e===null)throw $l(a);return dp(e)?a.lanes=32:a.lanes=536870912,null}return n=l.children,l=l.fallback,o?(Yl(),o=a.mode,n=Uu({mode:"hidden",children:n},o),l=Co(l,o,t,null),n.return=a,l.return=a,n.sibling=l,a.child=n,l=a.child,l.memoizedState=Pd(t),l.childLanes=Fd(e,r,t),a.memoizedState=_d,Xr(null,l)):(jl(a),Wc(a,n))}var s=e.memoizedState;if(s!==null){var i=s.dehydrated;if(i!==null)return _y(e,a,n,r,l,i,s,t)}return o?(Yl(),o=l.fallback,n=a.mode,s=e.child,i=s.sibling,l=sl(s,{mode:"hidden",children:l.children}),l.subtreeFlags=s.subtreeFlags&1206910976,i!==null?o=sl(i,o):(o=Co(o,n,t,null),o.flags|=2),o.return=a,l.return=a,l.sibling=o,a.child=l,Xr(null,l),l=a.child,o=e.child.memoizedState,o===null?o=Pd(t):(n=o.cachePool,n!==null?(s=$e._currentValue,n=n.parent!==s?{parent:s,pool:s}:n):n=lh(),o={baseLanes:o.baseLanes|t,cachePool:n}),l.memoizedState=o,l.childLanes=Fd(e,r,t),a.memoizedState=_d,Xr(e.child,l)):(jl(a),t=e.child,e=t.sibling,t=sl(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(r=a.deletions,r===null?(a.deletions=[e],a.flags|=16):r.push(e)),a.child=t,a.memoizedState=null,t)}function Wc(e,a){return a=Uu({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Uu(e,a){return e=Ea(22,e,null,a),e.lanes=0,e}function Li(e,a,t){return No(a,e.child,null,t),e=Wc(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function _y(e,a,t,l,o,n,r,s){if(t)return a.flags&256?(jl(a),a.flags&=-257,Li(e,a,s)):a.memoizedState!==null?(Yl(),a.child=e.child,a.flags|=128,null):(Yl(),n=o.fallback,r=a.mode,o=Uu({mode:"visible",children:o.children},r),n=Co(n,r,s,null),n.flags|=2,o.return=a,n.return=a,o.sibling=n,a.child=o,No(a,e.child,null,s),o=a.child,o.memoizedState=Pd(s),o.childLanes=Fd(e,l,s),a.memoizedState=_d,Xr(null,o));if(jl(a),dp(n)){if(l=n.nextSibling&&n.nextSibling.dataset,l)var i=l.dgst;return l=i,l!==""&&(o=Error(M(419)),o.stack="",o.digest=l,as({value:o,source:null,stack:null})),Li(e,a,s)}if(ea||Ao(e,a,s,!1),l=(s&e.childLanes)!==0,ea||l){if(eo.current!==null)return Li(e,a,s);if(l=Ae,l!==null&&(o=wg(l,s),o!==0&&o!==r.retryLane))throw r.retryLane=o,Uo(e,o),Oa(l,e,o),Jc;return pc(n)||yu(),Li(e,a,s)}return pc(n)?(a.flags|=192,a.child=e.child,null):(e=r.treeContext,ze=it(n.nextSibling),fa=a,oe=!0,Vl=null,st=!1,e!==null&&ah(a,e),a=Wc(a,o.children),a.flags|=134221824,a)}function Sv(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),Bi(e.return,a,t)}function Cv(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&iu(t)===null&&(a=e),e=e.sibling}return a}function Si(e,a,t,l,o,n){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:o,treeForkCount:n}:(r.isBackwards=a,r.rendering=null,r.renderingStartTime=0,r.last=l,r.tail=t,r.tailMode=o,r.treeForkCount=n)}function Zf(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function Vd(e,a,t){var l=a.pendingProps,o=l.revealOrder,n=l.tail;l=l.children;var r=ga.current;if(a.flags&128)return ls(a,r),null;var s=(r&2)!==0;if(s?(r=r&1|2,a.flags|=128):r&=1,ls(a,r),o==="backwards"&&e!==null?(Zf(e),ta(e,a,l,t),Zf(e)):ta(e,a,l,t),l=oe?es:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sv(e,t,a);else if(e.tag===19)Sv(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"backwards":t=Cv(a.child),t===null?(o=a.child,a.child=null):(o=t.sibling,t.sibling=null,Zf(a)),Si(a,!0,o,null,n,l);break;case"unstable_legacy-backwards":for(t=null,o=a.child,a.child=null;o!==null;){if(e=o.alternate,e!==null&&iu(e)===null){a.child=o;break}e=o.sibling,o.sibling=t,t=o,o=e}Si(a,!0,t,null,n,l);break;case"together":Si(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=Cv(a.child),t===null?(o=a.child,a.child=null):(o=t.sibling,t.sibling=null),Si(a,!1,o,t,n,l)}return a.child}function wv(e,a,t){var l=a.pendingProps;return Ul(a,a.type,l.value),ta(e,a,l.children,t),a.child}function pl(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),to|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(Ao(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(M(153));if(a.child!==null){for(e=a.child,t=sl(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=sl(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function $c(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&nu(e)))}function Py(e,a,t){switch(a.tag){case 3:Ji(a,a.stateNode.containerInfo),Ul(a,$e,e.memoizedState.cache),To();break;case 27:case 5:gd(a);break;case 4:Ji(a,a.stateNode.containerInfo);break;case 10:Ul(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,zd(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return jl(a),a.flags|=128,null;l=Ao(e,a,t,!1);var o=a.child.childLanes;return l||(t&o)!==0?Qh(e,a,t):(jl(a),e=pl(e,a,t),e!==null?e.sibling:null)}jl(a);break;case 19:if(a.flags&128)return Vd(e,a,t);if(o=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(Ao(e,a,t,!1),l=(t&a.childLanes)!==0),o){if(l)return Vd(e,a,t);a.flags|=128}if(o=a.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ls(a,ga.current),l)break;return null;case 22:return a.lanes=0,Zh(e,a,t,a.pendingProps);case 24:Ul(a,$e,e.memoizedState.cache)}return pl(e,a,t)}function Kh(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)ea=!0;else{if(!$c(e,t)&&(a.flags&128)===0)return ea=!1,Py(e,a,t);ea=(e.flags&131072)!==0}else ea=!1,oe&&(a.flags&1048576)!==0&&eh(a,es,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=xo(a.elementType),a.type=e,typeof e=="function")Nc(e)?(l=zo(e,l),a.tag=1,a=yv(null,a,e,l,t)):(a.tag=0,a=qd(null,a,e,l,t));else{if(e!=null){var o=e.$$typeof;if(o===xc){a.tag=11,a=vv(null,a,e,l,t);break e}else if(o===bc){a.tag=14,a=gv(null,a,e,l,t);break e}else if(o===qt){a.tag=10,a.type=e,a=wv(null,a,t);break e}}throw a=md(e)||e,Error(M(306,a,""))}}return a;case 0:return qd(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,o=zo(l,a.pendingProps),yv(e,a,l,o,t);case 3:e:{if(Ji(a,a.stateNode.containerInfo),e===null)throw Error(M(387));l=a.pendingProps;var n=a.memoizedState;o=n.element,Dd(e,a),Vr(a,l,null,t);var r=a.memoizedState;if(l=r.cache,Ul(a,$e,l),l!==n.cache&&Ad(a,[$e],t,!0),Fr(),l=r.element,n.isDehydrated)if(n={element:l,isDehydrated:!1,cache:r.cache},a.updateQueue.baseState=n,a.memoizedState=n,a.flags&256){a=Lv(e,a,l,t);break e}else if(l!==o){o=rt(Error(M(424)),a),as(o),a=Lv(e,a,l,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ze=it(e.firstChild),fa=a,oe=!0,Vl=null,st=!0,t=rh(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(To(),l===o){a=pl(e,a,t);break e}ta(e,a,l,t)}a=a.child}return a;case 26:return xn(e,a),e===null?(t=Jv(a.type,null,a.pendingProps,null))?a.memoizedState=t:oe||(a.stateNode=qx(a.type,a.pendingProps,Fl.current,a)):a.memoizedState=Jv(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return gd(a),e===null&&oe&&(l=a.stateNode=Qx(a.type,a.pendingProps,Fl.current),fa=a,st=!0,o=ze,oo(a.type)?(mc=o,ze=it(l.firstChild)):ze=o),ta(e,a,a.pendingProps.children,t),xn(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&oe&&((o=l=ze)&&(l=zL(l,a.type,a.pendingProps,st),l!==null?(a.stateNode=l,fa=a,ze=it(l.firstChild),st=!1,o=!0):o=!1),o||$l(a)),gd(a),o=a.type,n=a.pendingProps,r=e!==null?e.memoizedProps:null,l=n.children,fc(o,n)?l=null:r!==null&&fc(o,r)&&(a.flags|=32),a.memoizedState!==null&&(o=_c(e,a,Dy,null,null,t),$n._currentValue=o),xn(e,a),ta(e,a,l,t),a.child;case 6:return e===null&&oe&&((e=t=ze)&&(t=EL(t,a.pendingProps,st),t!==null?(a.stateNode=t,fa=a,ze=null,e=!0):e=!1),e||$l(a)),null;case 13:return Qh(e,a,t);case 4:return Ji(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=No(a,null,l,t):ta(e,a,l,t),a.child;case 11:return vv(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,xn(e,a),ta(e,a,l,t),a.child;case 8:return ta(e,a,a.pendingProps.children,t),a.child;case 12:return ta(e,a,a.pendingProps.children,t),a.child;case 10:return wv(e,a,t);case 9:return o=a.type._context,l=a.pendingProps.children,Mo(a),o=ma(o),l=l(o),a.flags|=1,ta(e,a,l,t),a.child;case 14:return gv(e,a,a.type,a.pendingProps,t);case 15:return Yh(e,a,a.type,a.pendingProps,t);case 19:return Vd(e,a,t);case 31:return qy(e,a,t);case 22:return Zh(e,a,t,a.pendingProps);case 24:return Mo(a),l=ma($e),e===null?(o=Ec(),o===null&&(o=Ae,n=zc(),o.pooledCache=n,n.refCount++,n!==null&&(o.pooledCacheLanes|=t),o=n),a.memoizedState={parent:l,cache:o},Bc(a),Ul(a,$e,o)):((e.lanes&t)!==0&&(Dd(e,a),Vr(a,null,null,t),Fr()),o=e.memoizedState,n=a.memoizedState,o.parent!==l?(o={parent:l,cache:l},a.memoizedState=o,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=o),Ul(a,$e,l)):(l=n.cache,Ul(a,$e,l),l!==o.cache&&Ad(a,[$e],t,!0))),ta(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:oe&&Ru(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:xn(e,a),ta(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(M(156,a.tag))}function ol(e){e.flags|=4}function Qf(e,a,t,l,o){var n;if((n=(e.mode&32)!==0)&&(n=t===null?eg(a,l):eg(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),n){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(Ix())e.flags|=8192;else throw Io=ru,Oc}else e.flags&=-16777217}function Iv(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!$x(a))if(Ix())e.flags|=8192;else throw Io=ru,Oc}function Ci(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Lg():536870912,e.lanes|=a,Yn|=a)}function Ar(e,a){if(!oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function Re(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var o=e.child;o!==null;)t|=o.lanes|o.childLanes,l|=o.subtreeFlags&1206910976,l|=o.flags&1206910976,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)t|=o.lanes|o.childLanes,l|=o.subtreeFlags,l|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function Fy(e,a,t){var l=a.pendingProps;switch(Rc(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(a),null;case 1:return Re(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),il($e),Vn(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(gn(a)?ol(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Gf())),Re(a),null;case 26:var o=a.type,n=a.memoizedState;return e===null?(ol(a),n!==null?(Re(a),Iv(a,n)):(Re(a),Qf(a,o,null,l,t))):n?n!==e.memoizedState?(ol(a),Re(a),Iv(a,n)):(Re(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&ol(a),Re(a),Qf(a,o,e,l,t)),null;case 27:if(Wi(a),t=Fl.current,o=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&ol(a);else{if(!l){if(a.stateNode===null)throw Error(M(166));return Re(a),a.subtreeFlags&=-33554433,null}e=Vt.current,gn(a)?Wm(a,e):(e=Qx(o,l,t),a.stateNode=e,ol(a))}return Re(a),a.subtreeFlags&=-33554433,null;case 5:if(Wi(a),o=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&ol(a);else{if(!l){if(a.stateNode===null)throw Error(M(166));return Re(a),a.subtreeFlags&=-33554433,null}if(n=Vt.current,gn(a))Wm(a,n);else{var r=ss(Fl.current);switch(n){case 1:n=r.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:n=r.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":n=r.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":n=r.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":n=r.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof l.is=="string"?r.createElement("select",{is:l.is}):r.createElement("select"),l.multiple?n.multiple=!0:l.size&&(n.size=l.size);break;default:n=typeof l.is=="string"?r.createElement(o,{is:l.is}):r.createElement(o)}}n[pa]=a,n[Ha]=l;e:for(r=a.child;r!==null;){if(r.tag===5||r.tag===6)n.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===a)break e;for(;r.sibling===null;){if(r.return===null||r.return===a)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}a.stateNode=n;e:switch(ha(n,o,l),o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&ol(a)}}return Re(a),a.subtreeFlags&=-33554433,Qf(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&ol(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(M(166));if(e=Fl.current,gn(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,o=fa,o!==null)switch(o.tag){case 27:case 5:l=o.memoizedProps}e[pa]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||Hx(e.nodeValue,t)),e||$l(a,!0)}else e=ss(e).createTextNode(l),e[pa]=a,a.stateNode=e}return Re(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=gn(a),t!==null){if(e===null){if(!l)throw Error(M(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(M(557));e[pa]=a}else To(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Re(a),e=!1}else t=Gf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(Fa(a),a):(Fa(a),null);if((a.flags&128)!==0)throw Error(M(558))}return Re(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=gn(a),l!==null&&l.dehydrated!==null){if(e===null){if(!o)throw Error(M(318));if(o=a.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(M(317));o[pa]=a}else To(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Re(a),o=!1}else o=Gf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return a.flags&256?(Fa(a),a):(Fa(a),null)}return Fa(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,o=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(o=l.alternate.memoizedState.cachePool.pool),n=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(n=l.memoizedState.cachePool.pool),n!==o&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),Ci(a,a.updateQueue),Re(a),null);case 4:return Vn(),e===null&&ip(a.stateNode.containerInfo),a.flags|=67108864,Re(a),null;case 10:return il(a.type),Re(a),null;case 19:if(Uc(a),l=a.memoizedState,l===null)return Re(a),null;if(o=(a.flags&128)!==0,n=l.rendering,n===null)if(o)Ar(l,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(n=iu(e),n!==null){for(a.flags|=128,Ar(l,!1),e=n.updateQueue,a.updateQueue=e,Ci(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Wg(t,e),t=t.sibling;return ls(a,ga.current&1|2),oe&&nl(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&Xa()>xu&&(a.flags|=128,o=!0,Ar(l,!1),a.lanes=4194304)}else{if(!o)if(e=iu(n),e!==null){if(a.flags|=128,o=!0,e=e.updateQueue,a.updateQueue=e,Ci(a,e),Ar(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!n.alternate&&!oe)return Re(a),null}else 2*Xa()-l.renderingStartTime>xu&&t!==536870912&&(a.flags|=128,o=!0,Ar(l,!1),a.lanes=4194304);l.isBackwards?(n.sibling=a.child,a.child=n):(e=l.last,e!==null?e.sibling=n:a.child=n,l.last=n)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Xa(),e.sibling=null,n=ga.current,n=o?n&1|2:n&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||oe?ls(a,n):(t=n,Ee(xa,a),Ee(ga,t),Ca===null&&(Ca=a)),oe&&nl(a,l.treeForkCount),e}return Re(a),null;case 22:case 23:return Fa(a),Hc(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(Re(a),a.subtreeFlags&6&&(a.flags|=8192)):Re(a),t=a.updateQueue,t!==null&&Ci(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&va(wo),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),il($e),Re(a),null;case 25:return null;case 30:return a.flags|=33554432,Re(a),null}throw Error(M(156,a.tag))}function Vy(e,a){switch(Rc(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return il($e),Vn(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Wi(a),null;case 31:if(a.memoizedState!==null){if(Fa(a),a.alternate===null)throw Error(M(340));To()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Fa(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(M(340));To()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Uc(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Vn(),null;case 10:return il(a.type),null;case 22:case 23:return Fa(a),Hc(),e!==null&&va(wo),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return il($e),null;case 25:return null;default:return null}}function Jh(e,a){switch(Rc(a),a.tag){case 3:il($e),Vn();break;case 26:case 27:case 5:Wi(a);break;case 4:Vn();break;case 31:a.memoizedState!==null&&Fa(a);break;case 13:Fa(a);break;case 19:Uc(a);break;case 10:il(a.type);break;case 22:case 23:Fa(a),Hc(),e!==null&&va(wo);break;case 24:il($e)}}function ys(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var o=l.next;t=o;do{if((t.tag&e)===e){l=void 0;var n=t.create,r=t.inst;l=n(),r.destroy=l}t=t.next}while(t!==o)}}catch(s){Ce(a,a.return,s)}}function ao(e,a,t){try{var l=a.updateQueue,o=l!==null?l.lastEffect:null;if(o!==null){var n=o.next;l=n;do{if((l.tag&e)===e){var r=l.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,o=a;var i=t,m=s;try{m()}catch(h){Ce(o,i,h)}}}l=l.next}while(l!==n)}}catch(h){Ce(a,a.return,h)}}function Wh(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{ih(a,t)}catch(l){Ce(e,e.return,l)}}}function $h(e,a,t){t.props=zo(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){Ce(e,a,l)}}function Ht(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var o=e.stateNode,n=fl(e.memoizedProps,o);(o.ref===null||o.ref.name!==n)&&(o.ref=Vx(n)),l=o.ref;break;case 7:if(e.stateNode===null){var r=new Ka(e);Ba(e.child,!1,NL,r,void 0,void 0),e.stateNode=r}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(s){Ce(e,a,s)}}function ca(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(o){Ce(e,a,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(o){Ce(e,a,o)}else t.current=null}function pu(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Yx(e.stateNode,a[t])}function kv(e){for(var a=e.return;a!==null&&(ap(a)&&Yx(e.stateNode,a.stateNode),!ep(a));)a=a.return}function jr(e){for(var a=e.return;a!==null&&(ap(a)&&RL(e.stateNode,a.stateNode),!ep(a));)a=a.return}function ep(e){return e.tag===5||e.tag===3||e.tag===27}function ap(e){return e&&e.tag===7&&e.stateNode!==null}function Gd(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(o){Ce(e,e.return,o)}}function Kf(e,a,t){try{var l=e.stateNode;pL(l,e.type,t,a),l[Ha]=a}catch(o){Ce(e,e.return,o)}}function ex(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&oo(e.type)||e.tag===4}function Jf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ex(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&oo(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xd(e,a,t,l){var o=e.tag;if(o===5||o===6)o=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(o,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(o),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=_t)),pu(e,l),pe=!0;else if(o!==4&&(o===27&&(pu(e,l),l=null,oo(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(Xd(e,a,t,l),e=e.sibling;e!==null;)Xd(e,a,t,l),e=e.sibling}function mu(e,a,t,l){var o=e.tag;if(o===5||o===6)o=e.stateNode,a?t.insertBefore(o,a):t.appendChild(o),pu(e,l),pe=!0;else if(o!==4&&(o===27&&(pu(e,l),l=null,oo(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(mu(e,a,t,l),e=e.sibling;e!==null;)mu(e,a,t,l),e=e.sibling}function ax(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,o=a.attributes;o.length;)a.removeAttributeNode(o[0]);ha(a,l,t),a[pa]=e,a[Ha]=t}catch(n){Ce(e,e.return,n)}}var vu=!1,Va=null;function Tv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(vu=!0)}var Ut=null;function Av(){var e=Ut;return Ut=null,e}var za=0;function nr(e,a,t,l,o){return za=0,tx(e.child,a,t,l,o)}function tx(e,a,t,l,o){for(var n=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(l!==null){var s=dc(r);l.push(s),s.view&&(n=!0)}else n||dc(r).view&&(n=!0);vu=!0,_x(r,za===0?a:a+"_"+za,t),za++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o||tx(e.child,a,t,l,o)&&(n=!0));e=e.sibling}return n}function Xt(e,a){for(;e!==null;)e.tag===5?Px(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Xt(e.child,a)),e=e.sibling}function Pi(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Pi(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(M(544));var t=a.name;a=gl(a.default,a.share),a!=="none"&&(nr(e,t,a,null,!1)||Xt(e.child,!1))}e=e.sibling}}function jd(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,o=fl(l,t),n=gl(l.default,t.paired?l.share:l.enter);n!=="none"?nr(e,o,n,null,!1)?(Pi(e),t.paired||a||Zn(e,l.onEnter)):Xt(e.child,!1):Pi(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jd(e,a),e=e.sibling;else Pi(e)}function Yd(e){if(Va!==null&&Va.size!==0){var a=Va;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var o=a.get(l);if(o!==void 0){var n=gl(t.default,t.share);if(n!=="none"&&(nr(e,l,n,null,!1)?(n=e.stateNode,o.paired=n,n.paired=o,Zn(e,t.onShare)):Xt(e.child,!1)),a.delete(l),a.size===0)break}}}Yd(e)}e=e.sibling}}}function Zd(e){if(e.tag===30){var a=e.memoizedProps,t=fl(a,e.stateNode),l=Va!==null?Va.get(t):void 0,o=gl(a.default,l!==void 0?a.share:a.exit);o!=="none"&&(nr(e,t,o,null,!1)?l!==void 0?(o=e.stateNode,l.paired=o,o.paired=l,Va.delete(t),Zn(e,a.onShare)):Zn(e,a.onExit):Xt(e.child,!1)),Va!==null&&Yd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zd(e),e=e.sibling;else Va!==null&&Yd(e)}function lx(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=fl(a,e.stateNode);a=gl(a.default,a.update),e.flags&=-5,a!=="none"&&nr(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&lx(e);e=e.sibling}}function Qd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Xt(e.child,!1))}Qd(e)}e=e.sibling}}function Fi(e){if(e.tag===30)e.stateNode.paired=null,Xt(e.child,!1),Qd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fi(e),e=e.sibling;else Qd(e)}function ox(e){for(e=e.child;e!==null;)e.tag===30?Xt(e.child,!1):(e.subtreeFlags&33554432)!==0&&ox(e),e=e.sibling}function tp(e,a,t,l,o,n,r){for(var s=!1;a!==null;){if(a.tag===5){var i=a.stateNode;if(n!==null&&za<n.length){var m=n[za],h=dc(i);(m.view||h.view)&&(s=!0);var x;if(x=(e.flags&4)===0)if(h.clip)x=!0;else{x=m.rect;var g=h.rect;x=x.y!==g.y||x.x!==g.x||x.height!==g.height||x.width!==g.width}x&&(e.flags|=4),h.abs?h=!m.abs:(m=m.rect,h=h.rect,h=m.height!==h.height||m.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&_x(i,za===0?t:t+"_"+za,o),s&&(e.flags&4)!==0||(Ut===null&&(Ut=[]),Ut.push(i,za===0?l:l+"_"+za,a.memoizedProps)),za++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&r?e.flags|=a.flags&32:tp(e,a.child,t,l,o,n,r)&&(s=!0));a=a.sibling}return s}function nx(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,o=fl(t,l),n=gl(t.default,t.update);if(a){l=l.clones;var r=l===null?null:l.map(bL)}else r=e.memoizedState,e.memoizedState=null;l=e;var s=e.child;za=0,o=tp(l,s,o,o,n,r,!1),(e.flags&4)!==0&&o&&(a||Zn(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&nx(e,a);e=e.sibling}}var sa=!1,be=!1,Et=!1,Wf=!1,Mv=typeof WeakSet=="function"?WeakSet:Set,ia=null,Ot=!1,Br=!1,gu=!1,Kd=!1;function Gy(e,a,t){if(e=e.containerInfo,ic=er,e=Gg(e),Ac(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var o=l.getSelection&&l.getSelection();if(o&&o.rangeCount!==0){l=o.anchorNode;var n=o.anchorOffset,r=o.focusNode;o=o.focusOffset;try{l.nodeType,r.nodeType}catch{l=null;break e}var s=0,i=-1,m=-1,h=0,x=0,g=e,d=null;a:for(;;){for(var L;g!==l||n!==0&&g.nodeType!==3||(i=s+n),g!==r||o!==0&&g.nodeType!==3||(m=s+o),g.nodeType===3&&(s+=g.nodeValue.length),(L=g.firstChild)!==null;)d=g,g=L;for(;;){if(g===e)break a;if(d===l&&++h===n&&(i=s),d===r&&++x===o&&(m=s),(L=g.nextSibling)!==null)break;g=d,d=g.parentNode}g=L}l=i===-1||m===-1?null:{start:i,end:m}}else l=null}l=l||{start:0,end:0}}else l=null;for(uc={focusedElem:e,selectionRange:l},er=!1,t=(t&335544064)===t,ia=a,a=t?9270:1024;ia!==null;){if(e=ia,t&&(l=e.deletions,l!==null))for(n=0;n<l.length;n++)t&&Zd(l[n]);if(e.alternate===null&&(e.flags&2)!==0)t&&Tv(e),wi(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&Zd(l),wi(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Tv(e),wi(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,ia=l):(t&&lx(e),wi(t))}}Va=null}function wi(e){for(;ia!==null;){var a=ia,t=e,l=a.alternate,o=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((o&1024)!==0&&l!==null){t=void 0,o=l.memoizedProps,l=l.memoizedState;var n=a.stateNode;try{var r=zo(a.type,o);t=n.getSnapshotBeforeUpdate(r,l),n.__reactInternalSnapshotBeforeUpdate=t}catch(s){Ce(a,a.return,s)}}break;case 3:if((o&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)cc(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":cc(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=fl(l.memoizedProps,l.stateNode),o=a.memoizedProps,o=gl(o.default,o.update),o!=="none"&&nr(l,t,o,l.memoizedState=[],!0));break;default:if((o&1024)!==0)throw Error(M(163))}if(l=a.sibling,l!==null){l.return=a.return,ia=l;break}ia=a.return}}function rx(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Bt(e,t),l&4&&ys(5,t);break;case 1:if(Bt(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(r){Ce(t,t.return,r)}else{var o=zo(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(o,a,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ce(t,t.return,r)}}l&64&&Wh(t),l&512&&Ht(t,t.return);break;case 3:if(Bt(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{ih(e,a)}catch(r){Ce(t,t.return,r)}}break;case 27:a===null&&l&4&&ax(t);case 26:case 5:Bt(e,t),a===null&&l&4&&Gd(t),l&512&&Ht(t,t.return);break;case 12:Bt(e,t);break;case 31:Bt(e,t),l&4&&fx(e,t);break;case 13:Bt(e,t),l&4&&dx(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=tL.bind(null,t),OL(e,t))));break;case 22:if(l=t.memoizedState!==null||sa,!l){var n=a!==null&&a.memoizedState!==null||be;a=sa,o=be,sa=l,(be=n)&&!o?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),gt(e,t,l)):Bt(e,t),sa=a,be=o}break;case 30:Bt(e,t),l&512&&Ht(t,t.return);break;case 7:l&512&&Ht(t,t.return);default:Bt(e,t)}}function Jd(e,a){for(e=e.child;e!==null;)sx(e,a),e=e.sibling}function sx(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var o=e.stateNode,n=e.memoizedProps.style,r=n!=null&&n.hasOwnProperty("display")?n.display:null;o.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(i){Ce(e,e.return,i)}Wd(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,pe=!0}catch(i){Ce(e,e.return,i)}break;case 18:try{var s=e.stateNode;a?Xv(s,!0):Xv(e.stateNode,!1)}catch(i){Ce(e,e.return,i)}break;case 22:case 23:e.memoizedState===null&&Jd(e,a);break;default:Jd(e,a)}}function Wd(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:sx(t,l);break e;case 22:t.memoizedState===null&&Wd(t,l);break e;default:Wd(t,l)}}e=e.sibling}}function ix(e){var a=e.alternate;a!==null&&(e.alternate=null,ix(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&ku(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var qe=null,Na=!1;function vt(e,a,t){for(t=t.child;t!==null;)ux(e,a,t),t=t.sibling}function ux(e,a,t){if(ja&&typeof ja.onCommitFiberUnmount=="function")try{ja.onCommitFiberUnmount(ps,t)}catch{}switch(t.tag){case 26:be||ca(t,a),vt(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!be&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:be||ca(t,a),jr(t);var l=qe,o=Na;oo(t.type)&&(qe=t.stateNode,Na=!1),vt(e,a,t),Kx(t.stateNode,t.type,t.memoizedProps),qe=l,Na=o;break;case 5:be||ca(t,a),jr(t);case 6:if(t.tag===6&&jr(t),l=qe,o=Na,qe=null,vt(e,a,t),qe=l,Na=o,qe!==null)if(Na)try{(qe.nodeType===9?qe.body:qe.nodeName==="HTML"?qe.ownerDocument.body:qe).removeChild(t.stateNode),pe=!0}catch(n){Ce(t,a,n)}else try{qe.removeChild(t.stateNode),pe=!0}catch(n){Ce(t,a,n)}break;case 18:qe!==null&&(Na?(e=qe,Gv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),ar(e)):Gv(qe,t.stateNode));break;case 4:l=qe,o=Na,qe=t.stateNode.containerInfo,Na=!0,vt(e,a,t),qe=l,Na=o;break;case 0:case 11:case 14:case 15:ao(2,t,a),be||ao(4,t,a),vt(e,a,t);break;case 1:be||(ca(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&$h(t,a,l)),vt(e,a,t);break;case 21:vt(e,a,t);break;case 22:be=(l=be)||t.memoizedState!==null,vt(e,a,t),be=l;break;case 30:ca(t,a),vt(e,a,t);break;case 7:be||ca(t,a),vt(e,a,t);break;default:vt(e,a,t)}}function fx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ar(e)}catch(t){Ce(a,a.return,t)}}}function dx(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ar(e)}catch(t){Ce(a,a.return,t)}}function Xy(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Mv),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Mv),a;default:throw Error(M(435,e.tag))}}function Ii(e,a){var t=Xy(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var o=lL.bind(null,e,l);l.then(o,o)}})}function ka(e,a,t){var l=a.deletions;if(l!==null)for(var o=0;o<l.length;o++){var n=l[o],r=e,s=a,i=s;e:for(;i!==null;){switch(i.tag){case 27:if(oo(i.type)){qe=i.stateNode,Na=!1;break e}break;case 5:qe=i.stateNode,Na=!1;break e;case 3:case 4:qe=i.stateNode.containerInfo,Na=!0;break e}i=i.return}if(qe===null)throw Error(M(160));ux(r,s,n),qe=null,Na=!1,r=n.alternate,r!==null&&(r.return=null),n.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)cx(a,e,t),a=a.sibling}var ht=null;function cx(e,a,t){var l=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(o&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var n=0;n<l.length;n++){var r=l[n];r.ref.impl=r.nextImpl}ka(a,e,t),Ta(e),o&4&&(ao(3,e,e.return),ys(3,e),ao(5,e,e.return));break;case 1:ka(a,e,t),Ta(e),o&512&&(be||l===null||ca(l,l.return)),o&64&&sa&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(n=ht,ka(a,e,t),Ta(e),o&512&&(be||l===null||ca(l,l.return)),o&4)if(o=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(sa)e.stateNode=qx(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,o=n.ownerDocument||n;a:switch(a){case"title":l=o.getElementsByTagName("title")[0],(!l||l[gs]||l[pa]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(a),o.head.insertBefore(l,o.querySelector("head > title"))),ha(l,a,t),l[pa]=e,ua(l),a=l;break e;case"link":if(n=$v("link","href",o).get(a+(t.href||""))){for(r=0;r<n.length;r++)if(l=n[r],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){n.splice(r,1);break a}}l=o.createElement(a),ha(l,a,t),o.head.appendChild(l);break;case"meta":if(n=$v("meta","content",o).get(a+(t.content||""))){for(r=0;r<n.length;r++)if(l=n[r],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){n.splice(r,1);break a}}l=o.createElement(a),ha(l,a,t),o.head.appendChild(l);break;default:throw Error(M(468,a))}l[pa]=e,ua(l),a=l}e.stateNode=a}else sa||vc(n,e.type,e.stateNode);else e.stateNode=Wv(n,t,e.memoizedProps);else o!==t?(o===null?(a=l.stateNode,a===null||be||a.parentNode.removeChild(a)):o.count--,t===null?sa||vc(n,e.type,e.stateNode):Wv(n,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Kf(e,e.memoizedProps,l.memoizedProps);break;case 27:ka(a,e,t),Ta(e),o&512&&(be||l===null||ca(l,l.return)),l!==null&&o&4&&Kf(e,e.memoizedProps,l.memoizedProps);break;case 5:if(n=Et,Et=!1,ka(a,e,t),Et=n,Ta(e),o&512&&(be||l===null||ca(l,l.return)),e.flags&32){a=e.stateNode;try{Xn(a,""),pe=!0}catch(h){Ce(e,e.return,h)}}o&4&&e.stateNode!=null&&(a=e.memoizedProps,Kf(e,a,l!==null?l.memoizedProps:a)),o&1024&&(Wf=!0);break;case 6:if(ka(a,e,t),Ta(e),o&4){if(e.stateNode===null)throw Error(M(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,pe=!0}catch(h){Ce(e,e.return,h)}}break;case 3:if(pe=!1,ji=null,n=ht,ht=is(a.containerInfo),ka(a,e,t),ht=n,Ta(e),o&4&&l!==null&&l.memoizedState.isDehydrated)try{ar(a.containerInfo)}catch(h){Ce(e,e.return,h)}Wf&&(Wf=!1,px(e)),pe=!1;break;case 4:o=Et,Et=sa,l=Om(),n=ht,ht=is(e.stateNode.containerInfo),ka(a,e,t),Ta(e),ht=n,pe&&Br&&(gu=!0),pe=l,Et=o;break;case 12:ka(a,e,t),Ta(e);break;case 31:ka(a,e,t),Ta(e),o&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ii(e,a)));break;case 13:ka(a,e,t),Ta(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(qu=Xa()),o&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ii(e,a)));break;case 22:n=e.memoizedState!==null,r=l!==null&&l.memoizedState!==null;var s=sa,i=be,m=Et;sa=s||n,Et=m||n,be=i||r,ka(a,e,t),be=i,Et=m,sa=s,Ta(e),o&8192&&(a=e.stateNode,a._visibility=n?a._visibility&-2:a._visibility|1,!n||l===null||r||sa||be||(a=r||be,t=sa,l=be,sa=n||sa,be=a,Rl(e,2),sa=t,be=l),!n&&Et||Jd(e,n)),o&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,Ii(e,t))));break;case 19:ka(a,e,t),Ta(e),o&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Ii(e,a)));break;case 30:o&512&&(be||l===null||ca(l,l.return)),o=Om(),n=Br,r=(t&335544064)===t,s=e.memoizedProps,Br=r&&gl(s.default,s.update)!=="none",ka(a,e,t),Ta(e),r&&l!==null&&pe&&(e.flags|=4),Br=n,pe=o;break;case 21:break;case 7:o&512&&(be||l===null||ca(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ka(a,e,t),Ta(e)}}function Ta(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(ex(l)){t=l;break}l=l.return}l=null;for(var o=e.return;o!==null;){if(ap(o)){var n=o.stateNode;l===null?l=[n]:l.push(n)}if(ep(o))break;o=o.return}var r=l;if(t==null)throw Error(M(160));switch(t.tag){case 27:var s=t.stateNode,i=Jf(e);mu(e,i,s,r);break;case 5:var m=t.stateNode;t.flags&32&&(Xn(m,""),t.flags&=-33);var h=Jf(e);mu(e,h,m,r);break;case 3:case 4:var x=t.stateNode.containerInfo,g=Jf(e);Xd(e,g,x,r);break;default:throw Error(M(161))}}catch(d){Ce(e,e.return,d)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function px(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;px(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,er=!0,a.reset(),er=!1),e=e.sibling}}function hn(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)mx(a,e),a=a.sibling;else nx(a,!1)}function mx(e,a){var t=e.alternate;if(t===null)jd(e,!1);else switch(e.tag){case 3:if(Kd=Ot=!1,Av(),hn(a,e),!Ot&&!gu){if(e=Ut,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var o=e[l+1];Px(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+o+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Kd=!0}Ut=null;break;case 5:hn(a,e);break;case 4:l=Ot,Ot=!1,hn(a,e),Ot&&(gu=!0),Ot=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?jd(e,!1):hn(a,e));break;case 30:l=Ot,o=Av(),Ot=!1,hn(a,e),Ot&&(e.flags|=4);var n=e.memoizedProps,r=e.stateNode;a=fl(n,r),r=fl(t.memoizedProps,r);var s=gl(n.default,n.update);s==="none"?a=!1:(n=t.memoizedState,t.memoizedState=null,t=e.child,za=0,a=tp(e,t,a,r,s,n,!0),za!==(n===null?0:n.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Zn(e,e.memoizedProps.onUpdate),Ut=o):o!==null&&(o.push.apply(o,Ut),Ut=o),Ot=(e.flags&32)!==0?!0:l;break;default:hn(a,e)}}function Bt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)rx(e,a.alternate,a),a=a.sibling}function Rl(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:ao(4,t,t.return),Rl(t,l);break;case 1:ca(t,t.return);var o=t.stateNode;typeof o.componentWillUnmount=="function"&&$h(t,t.return,o),Rl(t,l);break;case 27:(l&2)!==0&&Kx(t.stateNode,t.type,t.memoizedProps);case 5:ca(t,t.return),t.tag!==5&&t.tag!==27||jr(t),Rl(t,l);break;case 6:jr(t);break;case 26:ca(t,t.return),o=t.stateNode,t.memoizedState!==null||o===null||be||o.parentNode.removeChild(o),Rl(t,l);break;case 22:t.memoizedState===null&&Rl(t,l);break;case 30:ca(t,t.return),Rl(t,l);break;case 7:ca(t,t.return);default:Rl(t,l)}e=e.sibling}}function gt(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,o=e,n=a,r=n.flags,s=(t&1)!==0;switch(n.tag){case 0:case 11:case 15:gt(o,n,t),ys(4,n);break;case 1:if(gt(o,n,t),l=n,o=l.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(h){Ce(l,l.return,h)}if(l=n,o=l.updateQueue,o!==null){var i=l.stateNode;try{var m=o.shared.hiddenCallbacks;if(m!==null)for(o.shared.hiddenCallbacks=null,o=0;o<m.length;o++)sh(m[o],i)}catch(h){Ce(l,l.return,h)}}s&&r&64&&Wh(n),Ht(n,n.return);break;case 27:(t&2)!==0&&ax(n);case 5:n.tag!==5&&n.tag!==27||kv(n),gt(o,n,t),s&&l===null&&r&4&&Gd(n),Ht(n,n.return);break;case 6:kv(n);break;case 26:i=n.stateNode,n.memoizedState!==null||i===null||sa||vc(is(i.ownerDocument),n.type,i),gt(o,n,t),s&&l===null&&r&4&&Gd(n),Ht(n,n.return);break;case 12:gt(o,n,t);break;case 31:gt(o,n,t),s&&r&4&&fx(o,n);break;case 13:gt(o,n,t),s&&r&4&&dx(o,n);break;case 22:n.memoizedState===null&&gt(o,n,t),Ht(n,n.return);break;case 30:gt(o,n,t),Ht(n,n.return);break;case 7:Ht(n,n.return);default:gt(o,n,t)}a=a.sibling}}function lp(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&xs(t))}function op(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&xs(e))}function at(e,a,t,l){var o=(t&335544064)===t;if(a.subtreeFlags&(o?10262:10256))for(a=a.child;a!==null;)vx(e,a,t,l),a=a.sibling;else o&&ox(a)}function vx(e,a,t,l){var o=(t&335544064)===t;o&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Fi(a);var n=a.flags;switch(a.tag){case 0:case 11:case 15:at(e,a,t,l),n&2048&&ys(9,a);break;case 1:at(e,a,t,l);break;case 3:at(e,a,t,l),o&&Kd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),n&2048&&(n=null,a.alternate!==null&&(n=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==n&&(a.refCount++,n!=null&&xs(n)));break;case 12:if(n&2048){at(e,a,t,l),n=a.stateNode;try{var r=a.memoizedProps,s=r.id,i=r.onPostCommit;typeof i=="function"&&i(s,a.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(m){Ce(a,a.return,m)}}else at(e,a,t,l);break;case 31:at(e,a,t,l);break;case 13:at(e,a,t,l);break;case 23:break;case 22:r=a.stateNode,s=a.alternate,a.memoizedState!==null?(o&&s!==null&&s.memoizedState===null&&Fi(s),r._visibility&2?at(e,a,t,l):Yr(e,a)):(o&&s!==null&&s.memoizedState!==null&&Fi(a),r._visibility&2?at(e,a,t,l):(r._visibility|=2,bn(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),n&2048&&lp(s,a);break;case 24:at(e,a,t,l),n&2048&&op(a.alternate,a);break;case 30:o&&(n=a.alternate,n!==null&&(Xt(n.child,!0),Xt(a.child,!0))),at(e,a,t,l);break;default:at(e,a,t,l)}}function bn(e,a,t,l,o){for(o=o&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var n=e,r=a,s=t,i=l,m=r.flags;switch(r.tag){case 0:case 11:case 15:bn(n,r,s,i,o),ys(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?bn(n,r,s,i,o):Yr(n,r):(h._visibility|=2,bn(n,r,s,i,o)),o&&m&2048&&lp(r.alternate,r);break;case 24:bn(n,r,s,i,o),o&&m&2048&&op(r.alternate,r);break;default:bn(n,r,s,i,o)}a=a.sibling}}function Yr(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,o=l.flags;switch(l.tag){case 22:Yr(t,l),o&2048&&lp(l.alternate,l);break;case 24:Yr(t,l),o&2048&&op(l.alternate,l);break;default:Yr(t,l)}a=a.sibling}}var bo=8192;function go(e,a,t){if(e.subtreeFlags&bo)for(e=e.child;e!==null;)gx(e,a,t),e=e.sibling}function gx(e,a,t){switch(e.tag){case 26:go(e,a,t),e.flags&bo&&(e.memoizedState!==null?QL(t,ht,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&ag(t,e)));break;case 5:go(e,a,t),e.flags&bo&&(e=e.stateNode,(a&335544128)===a&&ag(t,e));break;case 3:case 4:var l=ht;ht=is(e.stateNode.containerInfo),go(e,a,t),ht=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=bo,bo=16777216,go(e,a,t),bo=l):go(e,a,t));break;case 30:if((e.flags&bo)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var o=e.stateNode;o.paired=null,Va===null&&(Va=new Map),Va.set(l,o)}go(e,a,t);break;default:go(e,a,t)}}function hx(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Mr(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];ia=l,bx(l,e)}hx(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xx(e),e=e.sibling}function xx(e){switch(e.tag){case 0:case 11:case 15:Mr(e),e.flags&2048&&ao(9,e,e.return);break;case 3:Mr(e);break;case 12:Mr(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Vi(e)):Mr(e);break;default:Mr(e)}}function Vi(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];ia=l,bx(l,e)}hx(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:ao(8,a,a.return),Vi(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,Vi(a));break;default:Vi(a)}e=e.sibling}}function bx(e,a){for(;ia!==null;){var t=ia;switch(t.tag){case 0:case 11:case 15:ao(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:xs(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,ia=l;else e:for(t=e;ia!==null;){l=ia;var o=l.sibling,n=l.return;if(ix(l),l===t){ia=null;break e}if(o!==null){o.return=n,ia=o;break e}ia=n}}}var jy={getCacheForType:function(e){var a=ma($e),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return ma($e).controller.signal}},Yy=typeof WeakMap=="function"?WeakMap:Map,he=0,Ae=null,ue=null,fe=0,Le=0,_a=null,ql=!1,rr=!1,np=!1,ml=0,Xe=0,to=0,ko=0,hu=0,Ga=0,Yn=0,Zr=null,Ra=null,$d=!1,qu=0,yx=0,xu=1/0,bu=null,Zl=null,Ve=0,bt=null,Eo=null,Gt=0,ec=0,ac=null,Lx=null,_n=null,Pn=null,Fn=null,Qr=0,Gi=null;function Za(){return(he&2)!==0&&fe!==0?fe&-fe:K.T!==null?sp():Ig()}function Sx(){if(Ga===0)if((fe&536870912)===0||oe){var e=ci;ci<<=1,(ci&3932160)===0&&(ci=262144),Ga=e}else Ga=536870912;return e=xa.current,e!==null&&(e.flags|=32),Ga}function Zn(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=Vx(fl(e.memoizedProps,t))),Pn===null&&(Pn=[]),Pn.push(a.bind(null,l))}}function Oa(e,a,t){(e===Ae&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(Qn(e,0),_l(e,fe,Ga,!1)),vs(e,t),((he&2)===0||e!==Ae)&&(e===Ae&&((he&2)===0&&(ko|=t),Xe===4&&_l(e,fe,Ga,!1)),Yt(e))}function Cx(e,a,t){if((he&6)!==0)throw Error(M(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||ms(e,a),o=l?Ky(e,a):$f(e,a,!0),n=l;do{if(o===0){rr&&!l&&_l(e,a,0,!1);break}else{if(t=e.current.alternate,n&&!Zy(t)){o=$f(e,a,!1),n=!1;continue}if(o===2){if(n=a,e.errorRecoveryDisabledLanes&n)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){a=r;e:{var s=e;o=Zr;var i=s.current.memoizedState.isDehydrated;if(i&&(Qn(s,r).flags|=256),r=$f(s,r,!1),r!==2&&r!==6){if(np&&!i){s.errorRecoveryDisabledLanes|=n,ko|=n,o=4;break e}n=Ra,Ra=o,n!==null&&(Ra===null?Ra=n:Ra.push.apply(Ra,n))}o=r}if(n=!1,o!==2)continue}}if(o===1){Qn(e,0),_l(e,a,0,!0);break}e:{switch(l=e,n=o,n){case 0:case 1:throw Error(M(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:_l(l,a,Ga,!ql);break e;case 2:Ra=null;break;case 3:case 5:break;default:throw Error(M(329))}if((a&62914560)===a&&(o=qu+300-Xa(),10<o)){if(_l(l,a,Ga,!ql),Iu(l,0,!0)!==0)break e;Gt=a,l.timeoutHandle=up(Dv.bind(null,l,t,Ra,bu,$d,a,Ga,ko,Yn,ql,n,"Throttled",-0,0),o);break e}Dv(l,t,Ra,bu,$d,a,Ga,ko,Yn,ql,n,null,-0,0)}}break}while(!0);Yt(e)}function Dv(e,a,t,l,o,n,r,s,i,m,h,x,g,d){e.timeoutHandle=-1;var L=a.subtreeFlags,v=(n&335544064)===n;if(x=null,(v||L&8192||(L&16785408)===16785408)&&(x={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:_t},Va=null,gx(a,n,x),v&&(L=x,v=e.containerInfo,v=(v.nodeType===9?v:v.ownerDocument).__reactViewTransition,v!=null&&(L.count++,L.waitingForViewTransition=!0,L=us.bind(L),v.finished.then(L,L))),L=(n&62914560)===n?qu-Xa():(n&4194048)===n?yx-Xa():0,L=KL(x,L),L!==null)){Gt=n,e.cancelPendingCommit=L(Rv.bind(null,e,a,n,t,l,o,r,s,i,m,h,x,null,g,d)),_l(e,n,r,!m);return}Rv(e,a,n,t,l,o,r,s,i,m,h,x)}function Zy(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var o=t[l],n=o.getSnapshot;o=o.value;try{if(!Qa(n(),o))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function _l(e,a,t,l){a=yg(e,a),a&=~hu,a&=~ko,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var o=a;0<o;){var n=31-Ya(o),r=1<<n;l[n]=-1,o&=~r}t!==0&&Sg(e,t,a)}function _u(){return(he&6)===0?(Ls(0,!1),!1):!0}function rp(){if(ue!==null){if(Le===0)var e=ue.return;else e=ue,rl=qo=null,Vc(e),Hn=null,ts=0,e=ue;for(;e!==null;)Jh(e.alternate,e),e=e.return;ue=null}}function Qn(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,gL(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Gt=0,rp(),Ae=e,ue=t=sl(e.current,null),fe=a,Le=0,_a=null,ql=!1,rr=ms(e,a),np=!1,Yn=Ga=hu=ko=to=Xe=0,Ra=Zr=null,$d=!1,ml=yg(e,a),Du(),t}function wx(e,a){ee=null,K.H=du,a===or||a===zu?(a=lv(),Le=3):a===Oc?(a=lv(),Le=4):Le=a===Jc?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,_a=a,ue===null&&(Xe=1,cu(e,rt(a,e.current)))}function Ix(){var e=xa.current;return e===null?!0:(fe&4194048)===fe?Ca===null:(fe&62914560)===fe||(fe&536870912)!==0?e===Ca:!1}function kx(){var e=K.H;return K.H=du,e===null?du:e}function Tx(){var e=K.A;return K.A=jy,e}function yu(){Xe=4,ql||(fe&4194048)!==fe&&xa.current!==null||(rr=!0),(to&134217727)===0&&(ko&134217727)===0||Ae===null||_l(Ae,fe,Ga,!1)}function $f(e,a,t){var l=he;he|=2;var o=kx(),n=Tx();(Ae!==e||fe!==a)&&(bu=null,Qn(e,a)),a=!1;var r=Xe;e:do try{if(Le!==0&&ue!==null){var s=ue,i=_a;switch(Le){case 8:rp(),r=6;break e;case 3:case 2:case 9:case 6:xa.current===null&&(a=!0);var m=Le;if(Le=0,_a=null,Rn(e,s,i,m),t&&rr){r=0;break e}break;default:m=Le,Le=0,_a=null,Rn(e,s,i,m)}}Qy(),r=Xe;break}catch(h){wx(e,h)}while(!0);return a&&e.shellSuspendCounter++,rl=qo=null,he=l,K.H=o,K.A=n,ue===null&&(Ae=null,fe=0,Du()),r}function Qy(){for(;ue!==null;)Ax(ue)}function Ky(e,a){var t=he;he|=2;var l=kx(),o=Tx();Ae!==e||fe!==a?(bu=null,xu=Xa()+500,Qn(e,a)):rr=ms(e,a);e:do try{if(Le!==0&&ue!==null){a=ue;var n=_a;a:switch(Le){case 1:Le=0,_a=null,Rn(e,a,n,1);break;case 2:case 9:if(tv(n)){Le=0,_a=null,Nv(a);break}a=function(){Le!==2&&Le!==9||Ae!==e||(Le=7),Yt(e)},n.then(a,a);break e;case 3:Le=7;break e;case 4:Le=5;break e;case 7:tv(n)?(Le=0,_a=null,Nv(a)):(Le=0,_a=null,Rn(e,a,n,7));break;case 5:var r=null;switch(ue.tag){case 26:r=ue.memoizedState;case 5:case 27:var s=ue;if(r?$x(r):s.stateNode.complete){Le=0,_a=null;var i=s.sibling;if(i!==null)ue=i;else{var m=s.return;m!==null?(ue=m,Pu(m)):ue=null}break a}}Le=0,_a=null,Rn(e,a,n,5);break;case 6:Le=0,_a=null,Rn(e,a,n,6);break;case 8:rp(),Xe=6;break e;default:throw Error(M(462))}}Jy();break}catch(h){wx(e,h)}while(!0);return rl=qo=null,K.H=l,K.A=o,he=t,ue!==null?0:(Ae=null,fe=0,Du(),Xe)}function Jy(){for(;ue!==null&&!mb();)Ax(ue)}function Ax(e){var a=Kh(e.alternate,e,ml);e.memoizedProps=e.pendingProps,a===null?Pu(e):ue=a}function Nv(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=bv(t,a,a.pendingProps,a.type,void 0,fe);break;case 11:a=bv(t,a,a.pendingProps,a.type.render,a.ref,fe);break;case 5:Vc(a);var l=a;l===fa&&(oe?(ou(l),l.tag===5&&l.stateNode!=null&&(ze=l.stateNode)):(ou(l),oe=!0));default:Jh(t,a),a=ue=Wg(a,ml),a=Kh(t,a,ml)}e.memoizedProps=e.pendingProps,a===null?Pu(e):ue=a}function Rn(e,a,t,l){rl=qo=null,Vc(a),Hn=null,ts=0;var o=a.return;try{if(Uy(e,o,a,t,fe)){Xe=1,cu(e,rt(t,e.current)),ue=null;return}}catch(n){if(o!==null)throw ue=o,n;Xe=1,cu(e,rt(t,e.current)),ue=null;return}a.flags&32768?(oe||l===1?e=!0:rr||(fe&536870912)!==0?e=!1:(ql=e=!0,(l===2||l===9||l===3||l===6)&&(l=xa.current,l!==null&&l.tag===13&&(l.flags|=16384))),Mx(a,e)):Pu(a)}function Pu(e){var a=e;do{if((a.flags&32768)!==0){Mx(a,ql);return}e=a.return;var t=Fy(a.alternate,a,ml);if(t!==null){ue=t;return}if(a=a.sibling,a!==null){ue=a;return}ue=a=e}while(a!==null);Xe===0&&(Xe=5)}function Mx(e,a){do{var t=Vy(e.alternate,e);if(t!==null){t.flags&=32767,ue=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){ue=e;return}ue=e=t}while(e!==null);Xe=6,ue=null}function Rv(e,a,t,l,o,n,r,s,i,m,h,x){e.cancelPendingCommit=null;do Fu();while(Ve!==0);if((he&6)!==0)throw Error(M(327));if(a!==null){if(a===e.current)throw Error(M(177));e===Ae&&(ue=Ae=null,fe=0),Eo=a,bt=e,Gt=t,ac=o,Lx=l,Wy(e,a,t,r,s,i,x)}}function Wy(e,a,t,l,o,n,r){var s=a.lanes|a.childLanes;if(ec=s,s|=Mc,wb(e,t,s,l,o,n),Pn=null,(t&335544064)===t?(Fn=ky(e),l=10262):(Fn=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,oL($i,function(){return nc(),null})):(e.callbackNode=null,e.callbackPriority=0),vu=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=K.T,K.T=null,o=xe.p,xe.p=2,n=he,he|=4;try{Gy(e,a,t)}finally{he=n,xe.p=o,K.T=l}}Ve=1,vu?_n=SL(r,e.containerInfo,Fn,tc,lc,eL,oc,nc,$y,null,null):(tc(),lc(),oc())}function $y(e){if(Ve!==0){var a=bt.onRecoverableError;a(e,{componentStack:null})}}function eL(){Ve===3&&(Ve=0,mx(Eo,bt),Ve=4)}function tc(){if(Ve===1){Ve=0;var e=bt,a=Eo,t=Gt,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=K.T,K.T=null;var o=xe.p;xe.p=2;var n=he;he|=4;try{Br=gu=!1,cx(a,e,t),t=uc;var r=Gg(e.containerInfo),s=t.focusedElem,i=t.selectionRange;if(r!==s&&s&&s.ownerDocument&&Vg(s.ownerDocument.documentElement,s)){if(i!==null&&Ac(s)){var m=i.start,h=i.end;if(h===void 0&&(h=m),"selectionStart"in s)s.selectionStart=m,s.selectionEnd=Math.min(h,s.value.length);else{var x=s.ownerDocument||document,g=x&&x.defaultView||window;if(g.getSelection){var d=g.getSelection(),L=s.textContent.length,v=Math.min(i.start,L),S=i.end===void 0?v:Math.min(i.end,L);!d.extend&&v>S&&(r=S,S=v,v=r);var c=Zm(s,v),f=Zm(s,S);if(c&&f&&(d.rangeCount!==1||d.anchorNode!==c.node||d.anchorOffset!==c.offset||d.focusNode!==f.node||d.focusOffset!==f.offset)){var p=x.createRange();p.setStart(c.node,c.offset),d.removeAllRanges(),v>S?(d.addRange(p),d.extend(f.node,f.offset)):(p.setEnd(f.node,f.offset),d.addRange(p))}}}}for(x=[],d=s;d=d.parentNode;)d.nodeType===1&&x.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<x.length;s++){var y=x[s];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}er=!!ic,uc=ic=null}finally{he=n,xe.p=o,K.T=l}}e.current=a,Ve=2}}function lc(){if(Ve===2){Ve=0;var e=bt,a=Eo,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=K.T,K.T=null;var l=xe.p;xe.p=2;var o=he;he|=4;try{rx(e,a.alternate,a)}finally{he=o,xe.p=l,K.T=t}}Ve=3}}function oc(){if(Ve===4||Ve===3){Ve=0;var e=_n;_n=null,vb();var a=bt,t=Eo,l=Gt,o=Lx,n=(l&335544064)===l?10262:10256;if((t.subtreeFlags&n)!==0||(t.flags&n)!==0?Ve=5:(Ve=0,Eo=bt=null,Dx(a,a.pendingLanes)),n=a.pendingLanes,n===0&&(Zl=null),Sc(l),t=t.stateNode,ja&&typeof ja.onCommitFiberRoot=="function")try{ja.onCommitFiberRoot(ps,t,void 0,(t.current.flags&128)===128)}catch{}if(o!==null){t=K.T,n=xe.p,xe.p=2,K.T=null;try{for(var r=a.onRecoverableError,s=0;s<o.length;s++){var i=o[s];r(i.value,{componentStack:i.stack})}}finally{K.T=t,xe.p=n}}if(o=Pn,r=Fn,Fn=null,o!==null&&(Pn=null,r===null&&(r=[]),e!==null))for(i=0;i<o.length;i++)t=(0,o[i])(r),t!==void 0&&e.finished.finally(t);(Gt&3)!==0&&Fu(),Yt(a),n=a.pendingLanes,(l&261930)!==0&&(n&42)!==0?a===Gi?Qr++:(Qr=0,Gi=a):(Qr=0,Gi=null),Ls(0,!1)}}function Dx(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,xs(a)))}function Fu(){return _n!==null&&(_n.skipTransition(),_n=null),tc(),lc(),oc(),nc()}function nc(){if(Ve!==5)return!1;var e=bt,a=ec;ec=0;var t=Sc(Gt),l=K.T,o=xe.p;try{xe.p=32>t?32:t,K.T=null,t=ac,ac=null;var n=bt,r=Gt;if(Ve=0,Eo=bt=null,Gt=0,(he&6)!==0)throw Error(M(331));var s=he;if(he|=4,xx(n.current),vx(n,n.current,r,t),he=s,Ls(0,!1),ja&&typeof ja.onPostCommitFiberRoot=="function")try{ja.onPostCommitFiberRoot(ps,n)}catch{}return!0}finally{xe.p=o,K.T=l,Dx(e,a)}}function zv(e,a,t){a=rt(t,a),a=Ud(e.stateNode,a,2),e=Xl(e,a,2),e!==null&&(vs(e,2),Yt(e))}function Ce(e,a,t){if(e.tag===3)zv(e,e,t);else for(;a!==null;){if(a.tag===3){zv(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Zl===null||!Zl.has(l))){e=rt(t,e),t=Xh(2),l=Xl(a,t,2),l!==null&&(jh(t,l,a,e),vs(l,2),Yt(l));break}}a=a.return}}function ed(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new Yy;var o=new Set;l.set(a,o)}else o=l.get(a),o===void 0&&(o=new Set,l.set(a,o));o.has(t)||(np=!0,o.add(t),e=aL.bind(null,e,a,t),a.then(e,e))}function aL(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Ae===e&&(fe&t)===t&&((Xe===4||Xe===3&&(fe&62914560)===fe&&300>Xa()-qu)&&(he&2)===0?Qn(e,0):hu|=t,Yn===fe&&(Yn=0)),Yt(e)}function Nx(e,a){a===0&&(a=Lg()),e=Uo(e,a),e!==null&&(vs(e,a),Yt(e))}function tL(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),Nx(e,t)}function lL(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,o=e.memoizedState;o!==null&&(t=o.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(M(314))}l!==null&&l.delete(a),Nx(e,t)}function oL(e,a){return yc(e,a)}var Kn=null,yn=null,rc=!1,Lu=!1,ad=!1,Pl=0;function Yt(e){e!==yn&&e.next===null&&(yn===null?Kn=yn=e:yn=yn.next=e),Lu=!0,rc||(rc=!0,rL())}function Ls(e,a){if(!ad&&Lu){ad=!0;do for(var t=!1,l=Kn;l!==null;){if(!a)if(e!==0){var o=l.pendingLanes;if(o===0)var n=0;else{var r=l.suspendedLanes,s=l.pingedLanes;n=(1<<31-Ya(42|e)+1)-1,n&=o&~(r&~s),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(t=!0,Ev(l,n))}else n=fe,n=Iu(l,l===Ae?n:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(n&3)===0||ms(l,n)||(t=!0,Ev(l,n));l=l.next}while(t);ad=!1}}function nL(){Rx()}function Rx(){Lu=rc=!1;var e=0;Pl!==0&&vL()&&(e=Pl);for(var a=Xa(),t=null,l=Kn;l!==null;){var o=l.next,n=zx(l,a);n===0?(l.next=null,t===null?Kn=o:t.next=o,o===null&&(yn=t)):(t=l,(e!==0||(n&3)!==0)&&(Lu=!0)),l=o}Ve!==0&&Ve!==5||Ls(e,!1),Pl!==0&&(Pl=0)}function zx(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,o=e.expirationTimes,n=e.pendingLanes&-62914561;0<n;){var r=31-Ya(n),s=1<<r,i=o[r];i===-1?((s&t)===0||(s&l)!==0)&&(o[r]=Cb(s,a)):i<=a&&(e.expiredLanes|=s),n&=~s}if(a=Ae,t=fe,t=Iu(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&zf(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||ms(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&zf(l),Sc(t)){case 2:case 8:t=xg;break;case 32:t=$i;break;case 268435456:t=bg;break;default:t=$i}return l=Ex.bind(null,e),t=yc(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&zf(l),e.callbackPriority=2,e.callbackNode=null,2}function Ex(e,a){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Fu()&&e.callbackNode!==t)return null;var l=fe;return l=Iu(e,e===Ae?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Cx(e,l,a),zx(e,Xa()),e.callbackNode!=null&&e.callbackNode===t?Ex.bind(null,e):null)}function Ev(e,a){if(Fu())return null;Cx(e,a,!0)}function rL(){hL(function(){(he&6)!==0?yc(hg,nL):Rx()})}function sp(){if(Pl===0){var e=Do;e===0&&(e=di,di<<=1,(di&261888)===0&&(di=256)),Pl=e}return Pl}function Ov(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ri(e)}function sL(e,a,t,l,o){if(a==="submit"&&t&&t.stateNode===o){var n=Ov((o[Ha]||null).action),r=l.submitter;r&&(a=(a=r[Ha]||null)?Ov(a.formAction):r.getAttribute("formAction"),a!==null&&(n=a,r=null));var s=new Tu("action","action",null,l,o);e.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Pl!==0){var i=new FormData(o,r);Bd(t,{pending:!0,data:i,method:o.method,action:n},null,i)}}else typeof n=="function"&&(s.preventDefault(),i=new FormData(o,r),Bd(t,{pending:!0,data:i,method:o.method,action:n},n,i))},currentTarget:o}]})}}for(ki=0;ki<Id.length;ki++)Ti=Id[ki],Bv=Ti.toLowerCase(),Hv=Ti[0].toUpperCase()+Ti.slice(1),yt(Bv,"on"+Hv);var Ti,Bv,Hv,ki;yt(jg,"onAnimationEnd");yt(Yg,"onAnimationIteration");yt(Zg,"onAnimationStart");yt("dblclick","onDoubleClick");yt("focusin","onFocus");yt("focusout","onBlur");yt(xy,"onTransitionRun");yt(by,"onTransitionStart");yt(yy,"onTransitionCancel");yt(Qg,"onTransitionEnd");Gn("onMouseEnter",["mouseout","mouseover"]);Gn("onMouseLeave",["mouseout","mouseover"]);Gn("onPointerEnter",["pointerout","pointerover"]);Gn("onPointerLeave",["pointerout","pointerover"]);Bo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Bo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Bo("onBeforeInput",["compositionend","keypress","textInput","paste"]);Bo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Bo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Bo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ns="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iL=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ns));function Ox(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],o=l.event;l=l.listeners;e:{var n=void 0;if(a)for(var r=l.length-1;0<=r;r--){var s=l[r],i=s.instance,m=s.currentTarget;if(s=s.listener,i!==n&&o.isPropagationStopped())break e;n=s,o.currentTarget=m;try{n(o)}catch(h){au(h)}o.currentTarget=null,n=i}else for(r=0;r<l.length;r++){if(s=l[r],i=s.instance,m=s.currentTarget,s=s.listener,i!==n&&o.isPropagationStopped())break e;n=s,o.currentTarget=m;try{n(o)}catch(h){au(h)}o.currentTarget=null,n=i}}}}function ie(e,a){var t=a[Nm];t===void 0&&(t=a[Nm]=new Set);var l=e+"__bubble";t.has(l)||(Bx(a,e,2,!1),t.add(l))}function td(e,a,t){var l=0;a&&(l|=4),Bx(t,e,l,a)}var Ai="_reactListening"+Math.random().toString(36).slice(2);function ip(e){if(!e[Ai]){e[Ai]=!0,Tg.forEach(function(t){t!=="selectionchange"&&(iL.has(t)||td(t,!1,e),td(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Ai]||(a[Ai]=!0,td("selectionchange",!1,a))}}function Bx(e,a,t,l){switch(r0(a)){case 2:var o=eS;break;case 8:o=aS;break;default:o=vp}t=o.bind(null,a,t,e),o=void 0,!Ld||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(o=!0),l?o!==void 0?e.addEventListener(a,t,{capture:!0,passive:o}):e.addEventListener(a,t,!0):o!==void 0?e.addEventListener(a,t,{passive:o}):e.addEventListener(a,t,!1)}function ld(e,a,t,l,o){var n=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var r=l.tag;if(r===3||r===4){var s=l.stateNode.containerInfo;if(s===o)break;if(r===4)for(r=l.return;r!==null;){var i=r.tag;if((i===3||i===4)&&r.stateNode.containerInfo===o)return;r=r.return}for(;s!==null;){if(r=yo(s),r===null)return;if(i=r.tag,i===5||i===6||i===26||i===27){l=n=r;continue e}s=s.parentNode}}l=l.return}Og(function(){var m=n,h=wc(t),x=[];e:{var g=Kg.get(e);if(g!==void 0){var d=Tu,L=e;switch(e){case"keypress":if(Ei(t)===0)break e;case"keydown":case"keyup":d=Zb;break;case"focusin":L="focus",d=qf;break;case"focusout":L="blur",d=qf;break;case"beforeblur":case"afterblur":d=qf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=Bb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=$b;break;case jg:case Yg:case Zg:d=qb;break;case Qg:d=ay;break;case"scroll":case"scrollend":d=Eb;break;case"wheel":d=ly;break;case"copy":case"cut":case"paste":d=Pb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Pm;break;case"submit":d=Jb;break;case"toggle":case"beforetoggle":d=ny}var v=(a&4)!==0,S=!v&&(e==="scroll"||e==="scrollend"),c=v?g!==null?g+"Capture":null:g;v=[];for(var f=m,p;f!==null;){var y=f;if(p=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||p===null||c===null||(y=Jr(f,c),y!=null&&v.push(rs(f,y,p))),S)break;f=f.return}0<v.length&&(g=new d(g,L,null,t,h),x.push({event:g,listeners:v}))}}if((a&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",d&&t!==yd&&(L=t.relatedTarget||t.fromElement)&&(yo(L)||L[tr]))break e;(g||d)&&(L=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,g?(d=t.relatedTarget||t.toElement,g=m,d=d?yo(d):null,d!==null&&(S=cs(d),v=d.tag,d!==S||v!==5&&v!==27&&v!==6)&&(d=null)):(g=null,d=m),g!==d&&(v=qm,y="onMouseLeave",c="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(v=Pm,y="onPointerLeave",c="onPointerEnter",f="pointer"),S=g==null?L:Er(g),p=d==null?L:Er(d),L=new v(y,f+"leave",g,t,h),L.target=S,L.relatedTarget=p,y=null,yo(h)===m&&(v=new v(c,f+"enter",d,t,h),v.target=p,v.relatedTarget=S,y=v),S=y,v=g&&d?id(g,d,uL):null,g!==null&&Uv(x,L,g,v,!1),d!==null&&S!==null&&Uv(x,S,d,v,!0)))}e:{if(g=m?Er(m):window,d=g.nodeName&&g.nodeName.toLowerCase(),d==="select"||d==="input"&&g.type==="file")var b=Xm;else if(Gm(g))if(Pg)b=vy;else{b=py;var k=cy}else d=g.nodeName,!d||d.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?m&&Cc(m.elementType)&&(b=Xm):b=my;if(b&&(b=b(e,m))){_g(x,b,t,h);break e}k&&k(e,g,m)}switch(k=m?Er(m):window,e){case"focusin":(Gm(k)||k.contentEditable==="true")&&(kn=k,Cd=m,qr=null);break;case"focusout":qr=Cd=kn=null;break;case"mousedown":wd=!0;break;case"contextmenu":case"mouseup":case"dragend":wd=!1,Qm(x,t,h);break;case"selectionchange":if(hy)break;case"keydown":case"keyup":Qm(x,t,h)}var I;if(Tc)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else In?Ug(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(Hg&&t.locale!=="ko"&&(In||A!=="onCompositionStart"?A==="onCompositionEnd"&&In&&(I=Bg()):(Hl=h,Ic="value"in Hl?Hl.value:Hl.textContent,In=!0)),k=Su(m,A),0<k.length&&(A=new _m(A,e,null,t,h),x.push({event:A,listeners:k}),I?A.data=I:(I=qg(t),I!==null&&(A.data=I)))),(I=sy?iy(e,t):uy(e,t))&&(A=Su(m,"onBeforeInput"),0<A.length&&(k=new _m("onBeforeInput","beforeinput",null,t,h),x.push({event:k,listeners:A}),k.data=I)),sL(x,e,m,t,h)}Ox(x,a)})}function rs(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Su(e,a){for(var t=a+"Capture",l=[];e!==null;){var o=e,n=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||n===null||(o=Jr(e,t),o!=null&&l.unshift(rs(e,o,n)),o=Jr(e,a),o!=null&&l.push(rs(e,o,n))),e.tag===3)return l;e=e.return}return[]}function uL(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Uv(e,a,t,l,o){for(var n=a._reactName,r=[];t!==null&&t!==l;){var s=t,i=s.alternate,m=s.stateNode;if(s=s.tag,i!==null&&i===l)break;s!==5&&s!==26&&s!==27||m===null||(i=m,o?(m=Jr(t,n),m!=null&&r.unshift(rs(t,m,i))):o||(m=Jr(t,n),m!=null&&r.push(rs(t,m,i)))),t=t.return}r.length!==0&&e.push({event:a,listeners:r})}var fL=/\r\n?/g,dL=/\u0000|\uFFFD/g;function qv(e){return(typeof e=="string"?e:""+e).replace(fL,`
`).replace(dL,"")}function Hx(e,a){return a=qv(a),qv(e)===a}function Se(e,a,t,l,o,n){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||Xn(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&Xn(e,""+l);else return;break;case"className":mi(e,"class",l);break;case"tabIndex":mi(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":mi(e,t,l);break;case"style":Eg(e,l,n);return;case"data":if(a!=="object"){mi(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=Ri(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(t==="formAction"?(a!=="input"&&Se(e,a,"name",o.name,o,null),Se(e,a,"formEncType",o.formEncType,o,null),Se(e,a,"formMethod",o.formMethod,o,null),Se(e,a,"formTarget",o.formTarget,o,null)):(Se(e,a,"encType",o.encType,o,null),Se(e,a,"method",o.method,o,null),Se(e,a,"target",o.target,o,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=Ri(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=_t);return;case"onScroll":l!=null&&ie("scroll",e);return;case"onScrollEnd":l!=null&&ie("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(M(61));if(t=l.__html,t!=null){if(o.children!=null)throw Error(M(60));n?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=Ri(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Ni(e,"popover",l);break;case"xlinkActuate":ll(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ll(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ll(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ll(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ll(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ll(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ll(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ll(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ll(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ni(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Rb.get(t)||t,Ni(e,t,l);else return}pe=!0}function sc(e,a,t,l,o,n){switch(t){case"style":Eg(e,l,n);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(M(61));if(t=l.__html,t!=null){if(o.children!=null)throw Error(M(60));n?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")Xn(e,l);else if(typeof l=="number"||typeof l=="bigint")Xn(e,""+l);else return;break;case"onScroll":l!=null&&ie("scroll",e);return;case"onScrollEnd":l!=null&&ie("scrollend",e);return;case"onClick":l!=null&&(e.onclick=_t);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ag.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(o=t.endsWith("Capture"),n=t.slice(2,o?t.length-7:void 0),a=e[Ha]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(n,a,o),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(n,l,o);break e}pe=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):Ni(e,t,l)}return}pe=!0}function ha(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var l=!1,o=!1,n;for(n in t)if(t.hasOwnProperty(n)){var r=t[n];if(r!=null)switch(n){case"src":l=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(M(137,a));default:Se(e,a,n,r,t,null)}}o&&Se(e,a,"srcSet",t.srcSet,t,null),l&&Se(e,a,"src",t.src,t,null);return;case"input":ie("invalid",e);var s=n=r=o=null,i=null,m=null;for(l in t)if(t.hasOwnProperty(l)){var h=t[l];if(h!=null)switch(l){case"name":o=h;break;case"type":r=h;break;case"checked":i=h;break;case"defaultChecked":m=h;break;case"value":n=h;break;case"defaultValue":s=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(M(137,a));break;default:Se(e,a,l,h,t,null)}}Ng(e,n,s,i,m,r,o,!1);return;case"select":ie("invalid",e),l=r=n=null;for(o in t)if(t.hasOwnProperty(o)&&(s=t[o],s!=null))switch(o){case"value":n=s;break;case"defaultValue":r=s;break;case"multiple":l=s;default:Se(e,a,o,s,t,null)}a=n,t=r,e.multiple=!!l,a!=null?En(e,!!l,a,!1):t!=null&&En(e,!!l,t,!0);return;case"textarea":ie("invalid",e),n=o=l=null;for(r in t)if(t.hasOwnProperty(r)&&(s=t[r],s!=null))switch(r){case"value":l=s;break;case"defaultValue":o=s;break;case"children":n=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(M(91));break;default:Se(e,a,r,s,t,null)}zg(e,l,o,n);return;case"option":for(i in t)if(t.hasOwnProperty(i)&&(l=t[i],l!=null))switch(i){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Se(e,a,i,l,t,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(l=0;l<ns.length;l++)ie(ns[l],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in t)if(t.hasOwnProperty(m)&&(l=t[m],l!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(M(137,a));default:Se(e,a,m,l,t,null)}return;default:if(Cc(a)){for(h in t)t.hasOwnProperty(h)&&(l=t[h],l!==void 0&&sc(e,a,h,l,t,void 0));return}}for(s in t)t.hasOwnProperty(s)&&(l=t[s],l!=null&&Se(e,a,s,l,t,null))}var cL={};function pL(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,n=null,r=null,s=null,i=null,m=null,h=null;for(d in t){var x=t[d];if(t.hasOwnProperty(d)&&x!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":i=x;default:l.hasOwnProperty(d)||Se(e,a,d,null,l,x)}}for(var g in l){var d=l[g];if(x=t[g],l.hasOwnProperty(g)&&(d!=null||x!=null))switch(g){case"type":d!==x&&(pe=!0),n=d;break;case"name":d!==x&&(pe=!0),o=d;break;case"checked":d!==x&&(pe=!0),m=d;break;case"defaultChecked":d!==x&&(pe=!0),h=d;break;case"value":d!==x&&(pe=!0),r=d;break;case"defaultValue":d!==x&&(pe=!0),s=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(M(137,a));break;default:d!==x&&Se(e,a,g,d,l,x)}}bd(e,r,s,i,m,h,n,o);return;case"select":d=r=s=g=null;for(n in t)if(i=t[n],t.hasOwnProperty(n)&&i!=null)switch(n){case"value":break;case"multiple":d=i;default:l.hasOwnProperty(n)||Se(e,a,n,null,l,i)}for(o in l)if(n=l[o],i=t[o],l.hasOwnProperty(o)&&(n!=null||i!=null))switch(o){case"value":n!==i&&(pe=!0),g=n;break;case"defaultValue":n!==i&&(pe=!0),s=n;break;case"multiple":n!==i&&(pe=!0),r=n;default:n!==i&&Se(e,a,o,n,l,i)}a=s,t=r,l=d,g!=null?En(e,!!t,g,!1):!!l!=!!t&&(a!=null?En(e,!!t,a,!0):En(e,!!t,t?[]:"",!1));return;case"textarea":d=g=null;for(s in t)if(o=t[s],t.hasOwnProperty(s)&&o!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:Se(e,a,s,null,l,o)}for(r in l)if(o=l[r],n=t[r],l.hasOwnProperty(r)&&(o!=null||n!=null))switch(r){case"value":o!==n&&(pe=!0),g=o;break;case"defaultValue":o!==n&&(pe=!0),d=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(M(91));break;default:o!==n&&Se(e,a,r,o,l,n)}Rg(e,g,d);return;case"option":for(var L in t)if(g=t[L],t.hasOwnProperty(L)&&g!=null&&!l.hasOwnProperty(L))switch(L){case"selected":e.selected=!1;break;default:Se(e,a,L,null,l,g)}for(i in l)if(g=l[i],d=t[i],l.hasOwnProperty(i)&&g!==d&&(g!=null||d!=null))switch(i){case"selected":g!==d&&(pe=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:Se(e,a,i,g,l,d)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var v in t)g=t[v],t.hasOwnProperty(v)&&g!=null&&!l.hasOwnProperty(v)&&Se(e,a,v,null,l,g);for(m in l)if(g=l[m],d=t[m],l.hasOwnProperty(m)&&g!==d&&(g!=null||d!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(M(137,a));break;default:Se(e,a,m,g,l,d)}return;default:if(Cc(a)){for(var S in t)g=t[S],t.hasOwnProperty(S)&&g!==void 0&&!l.hasOwnProperty(S)&&sc(e,a,S,void 0,l,g);for(h in l)g=l[h],d=t[h],!l.hasOwnProperty(h)||g===d||g===void 0&&d===void 0||sc(e,a,h,g,l,d);return}}for(var c in t)g=t[c],t.hasOwnProperty(c)&&g!=null&&!l.hasOwnProperty(c)&&Se(e,a,c,null,l,g);for(x in l)g=l[x],d=t[x],!l.hasOwnProperty(x)||g===d||g==null&&d==null||Se(e,a,x,g,l,d)}function _v(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mL(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var o=t[l],n=o.transferSize,r=o.initiatorType,s=o.duration;if(n&&s&&_v(r)){for(r=0,s=o.responseEnd,l+=1;l<t.length;l++){var i=t[l],m=i.startTime;if(m>s)break;var h=i.transferSize,x=i.initiatorType;h&&_v(x)&&(i=i.responseEnd,r+=h*(i<s?1:(s-m)/(i-m)))}if(--l,a+=8*(n+r)/(o.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ic=null,uc=null;function ss(e){return e.nodeType===9?e:e.ownerDocument}function Pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ux(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function qx(e,a,t,l){return t=ss(t).createElement(e),t[pa]=l,t[Ha]=a,ha(t,e,a),ua(t),t}function fc(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var od=null;function vL(){var e=window.event;return e&&e.type==="popstate"?e===od?!1:(od=e,!0):(od=null,!1)}var up=typeof setTimeout=="function"?setTimeout:void 0,gL=typeof clearTimeout=="function"?clearTimeout:void 0,Fv=typeof Promise=="function"?Promise:void 0,Vv=typeof requestAnimationFrame=="function"?requestAnimationFrame:up,hL=typeof queueMicrotask=="function"?queueMicrotask:typeof Fv<"u"?function(e){return Fv.resolve(null).then(e).catch(xL)}:up;function xL(e){setTimeout(function(){throw e})}function oo(e){return e==="head"}function Gv(e,a){var t=a,l=0;do{var o=t.nextSibling;if(e.removeChild(t),o&&o.nodeType===8)if(t=o.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(o),ar(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")rd(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,rd(t);for(var n=t.firstChild;n;){var r=n.nextSibling,s=n.nodeName;n[gs]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&n.rel.toLowerCase()==="stylesheet"||t.removeChild(n),n=r}}else t==="body"&&rd(e.ownerDocument.body);t=o}while(t);ar(a)}function Xv(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function _x(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var o=l=0;o<a.length;o++){var n=a[o];0<n.width&&0<n.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Px(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Fx(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function dc(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Fx(a,t,e)}function bL(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return Fx(a,t,e)}function yL(e){return e.documentElement.clientHeight}function LL(e){this.addEventListener("load",e),this.addEventListener("error",e)}function SL(e,a,t,l,o,n,r,s,i){var m=a.nodeType===9?a:a.ownerDocument;try{var h=m.startViewTransition({update:function(){var g=m.defaultView,d=g.navigation&&g.navigation.transition,L=m.fonts.status;l();var v=[];if(L==="loaded"&&(yL(m),m.fonts.status==="loading"&&v.push(m.fonts.ready)),L=v.length,e!==null)for(var S=e.suspenseyImages,c=0,f=0;f<S.length;f++){var p=S[f];if(!p.complete){var y=p.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<g.innerHeight&&y.left<g.innerWidth){if(c+=e0(p),c>Yi){v.length=L;break}p=new Promise(LL.bind(p)),v.push(p)}}}if(0<v.length)return g=Promise.race([Promise.all(v),new Promise(function(b){return setTimeout(b,500)})]).then(o,o),(d?Promise.allSettled([d.finished,g]):g).then(n,n);if(o(),d)return d.finished.then(n,n);n()},types:t});m.__reactViewTransition=h;var x=[];return h.ready.then(function(){for(var g=m.documentElement.getAnimations({subtree:!0}),d=0;d<g.length;d++){var L=g[d],v=L.effect,S=v.pseudoElement;if(S!=null&&S.startsWith("::view-transition")){x.push(L),L=v.getKeyframes();for(var c=S=void 0,f=!0,p=0;p<L.length;p++){var y=L[p],b=y.width;if(S===void 0)S=b;else if(S!==b){f=!1;break}if(b=y.height,c===void 0)c=b;else if(c!==b){f=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}f&&S!==void 0&&c!==void 0&&(v.setKeyframes(L),f=getComputedStyle(v.target,v.pseudoElement),f.width!==S||f.height!==c)&&(f=L[0],f.width=S,f.height=c,f=L[L.length-1],f.width=S,f.height=c,v.setKeyframes(L))}}r()},function(g){m.__reactViewTransition===h&&(m.__reactViewTransition=null);try{if(typeof g=="object"&&g!==null)switch(g.name){case"InvalidStateError":(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null)}g!==null&&i(g)}finally{l(),o(),r()}}),h.finished.finally(function(){for(var g=0;g<x.length;g++)x[g].cancel();m.__reactViewTransition===h&&(m.__reactViewTransition=null),s()}),h}catch{return l(),o(),r(),null}}function Lo(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}Lo.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:Me({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};Lo.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],o=0;o<t.length;o++){var n=t[o].effect;n!==null&&n.target===e&&n.pseudoElement===a&&l.push(t[o])}return l};Lo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vx(e){return{name:e,group:new Lo("group",e),imagePair:new Lo("image-pair",e),old:new Lo("old",e),new:new Lo("new",e)}}function Ka(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ka.prototype.addEventListener=function(e,a,t){var l=null,o=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(Gx(n,e,a,t)===-1){var r=this,s=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(s=function(i){r.removeEventListener(e,a,t),typeof a=="function"?a.call(this,i):a.handleEvent(i)}),l!==null&&(o=r.removeEventListener.bind(r,e,a,t),l.addEventListener("abort",o,{once:!0}),o=l.removeEventListener.bind(l,"abort",o)),l=Jn(t),n.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:s,cleanup:o}),Ba(this._fragmentFiber.child,!1,CL,e,s,l)}this._eventListeners=n}};function CL(e,a,t,l){return la(e).addEventListener(a,t,l),!1}Ka.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=Gx(l,e,a,t),a!==-1)){var o=l[a];t=o.attachedListener;var n=o.cleanup;o=Jn(o.optionsOrUseCapture),Ba(this._fragmentFiber.child,!1,wL,e,t,o),l.splice(a,1),n!==null&&n()}};function wL(e,a,t,l){return la(e).removeEventListener(a,t,l),!1}function Jn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gx(e,a,t,l){if(e.length===0)return-1;l=jv(l);for(var o=0;o<e.length;o++){var n=e[o];if(n.type===a&&n.listener===t&&jv(n.optionsOrUseCapture)===l)return o}return-1}Ka.prototype.dispatchEvent=function(e){var a=Oo(this._fragmentFiber);if(a===null)return!0;a=la(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var o=0;o<t.length;o++){var n=t[o];l.addEventListener(n.type,n.attachedListener,Jn(n.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(o=0;o<t.length;o++)n=t[o],l.removeEventListener(n.type,n.attachedListener,Jn(n.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)};Ka.prototype.focus=function(e){Ba(this._fragmentFiber.child,!0,Xx,e,void 0,void 0)};function Xx(e,a){return e.tag===6?!1:(e=la(e),BL(e,a))}Ka.prototype.focusLast=function(e){var a=[];Ba(this._fragmentFiber.child,!0,fp,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Xx(a[t],e);t--);};function fp(e,a){return a.push(e),!1}Ka.prototype.blur=function(){var e=Oo(this._fragmentFiber);e!==null&&(e=la(e),e=ss(e).activeElement,e!==null&&Ba(this._fragmentFiber.child,!1,IL,e,void 0,void 0))};function IL(e,a){return e.tag===6?!1:(e=la(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Ka.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Ba(this._fragmentFiber.child,!1,kL,e,void 0,void 0)};function kL(e,a){return e.tag===6||(e=la(e),a.observe(e)),!1}Ka.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),Ba(this._fragmentFiber.child,!1,TL,e,void 0,void 0);for(var t=a=0;t<xt.length;t++){var l=xt[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):xt[a++]=l}xt.length=a}};function TL(e,a){return e.tag===6||(e=la(e),a.unobserve(e)),!1}var xt=[],nd=!1;function AL(e,a,t){xt.push({fragmentInstance:e,observer:a,instance:t}),nd||(nd=!0,HL(function(){nd=!1;var l=xt;xt=[];for(var o=0;o<l.length;o++){var n=l[o];n.observer.unobserve(n.instance)}}))}Ka.prototype.getClientRects=function(){var e=[];return Ba(this._fragmentFiber.child,!1,ML,e,void 0,void 0),e};function ML(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=la(e),a.push.apply(a,e.getClientRects());return!1}Ka.prototype.getRootNode=function(e){var a=Oo(this._fragmentFiber);return a===null?this:la(a).getRootNode(e)};Ka.prototype.compareDocumentPosition=function(e){var a=Oo(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Ba(this._fragmentFiber.child,!1,fp,t,void 0,void 0);var l=la(a);if(t.length===0){if(t=l,Im(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var o=l=t.compareDocumentPosition(e);return t===e?o=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=pg(a)[1],t===null?o=Node.DOCUMENT_POSITION_PRECEDING:(e=la(t).compareDocumentPosition(e),o=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),o|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=la(t[0]),o=la(t[t.length-1]);var n=Im(this._fragmentFiber)?a.parentElement:l;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=n.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=a.compareDocumentPosition(e),s=o.compareDocumentPosition(e),i=r&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=l&&n&&r&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||n&&o===e||i||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!n&&o===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||DL(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function DL(e,a,t,l,o){var n=yo(o);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!n)e:{for(;n!==null;){if(n.tag===7&&(n===a||n.alternate===a)){t=!0;break e}n=n.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=o.ownerDocument,o===n||o===n.documentElement||o===n.body;e:{for(n=a,a=Oo(a);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==a&&n.alternate!==a)){n=!0;break e}n=n.return}n=!1}return n}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!n)&&!(a=n===t)&&(a=id(t,n,km),a===null?a=!1:(Ba(a,!0,rb,n,t),n=Ln,Ln=null,a=n!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!n)&&!(a=n===l)&&(a=id(l,n,km),a===null?a=!1:(Ba(a,!0,sb,n,l),n=Ln,sd=Ln=null,a=n!==null)),a):!1}function Yv(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ka.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(M(566));var a=[];Ba(this._fragmentFiber.child,!1,fp,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=pg(this._fragmentFiber);if(l=t?l[1]||l[0]||Oo(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=la(l),Yv(e,t);return}if(l=la(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var o=a[l];o.tag===6?(o=la(o),Yv(o,t)):la(o).scrollIntoView(e),l+=t?-1:1}};function NL(e,a){return e=la(e),jx(e,a),!1}function jx(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Yx(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var o=t[l];e.addEventListener(o.type,o.attachedListener,Jn(o.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(n){for(var r=0,s=0;s<xt.length;s++){var i=xt[s];(i.fragmentInstance!==a||i.observer!==n||i.instance!==e)&&(xt[r++]=i)}xt.length=r,n.observe(e)}),jx(e,a))}function RL(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var o=t[l];e.removeEventListener(o.type,o.attachedListener,Jn(o.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(n){typeof n.rootMargin=="string"?AL(a,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function cc(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":cc(t),ku(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function zL(e,a,t,l){for(;e.nodeType===1;){var o=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[gs])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(n=e.getAttribute("rel"),n==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(n!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(n=e.getAttribute("src"),(n!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&n&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var n=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===n)return e}else return e;if(e=it(e.nextSibling),e===null)break}return null}function EL(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=it(e.nextSibling),e===null))return null;return e}function Zx(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=it(e.nextSibling),e===null))return null;return e}function pc(e){return e.data==="$?"||e.data==="$~"}function dp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function OL(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function it(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var mc=null;function Zv(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return it(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Qv(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function BL(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function HL(e){Vv(function(){Vv(function(a){return e(a)})})}function Qx(e,a,t){switch(a=ss(t),e){case"html":if(e=a.documentElement,!e)throw Error(M(452));return e;case"head":if(e=a.head,!e)throw Error(M(453));return e;case"body":if(e=a.body,!e)throw Error(M(454));return e;default:throw Error(M(451))}}function Kx(e,a,t){for(var l in t){var o=t[l];t.hasOwnProperty(l)&&o!=null&&Se(e,a,l,null,cL,o)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===_t&&(e.onclick=null),ku(e)}function rd(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);ku(e)}var ut=new Map,Kv=new Set;function is(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var hl=xe.d;xe.d={f:UL,r:qL,D:_L,C:PL,L:FL,m:VL,X:XL,S:GL,M:jL};function UL(){var e=hl.f(),a=_u();return e||a}function qL(e){var a=lr(e);a!==null&&a.tag===5&&a.type==="form"?Eh(a):hl.r(e)}var sr=typeof document>"u"?null:document;function Jx(e,a,t){var l=sr;if(l&&typeof a=="string"&&a){var o=nt(a);o='link[rel="'+e+'"][href="'+o+'"]',typeof t=="string"&&(o+='[crossorigin="'+t+'"]'),Kv.has(o)||(Kv.add(o),e={rel:e,crossOrigin:t,href:a},l.querySelector(o)===null&&(a=l.createElement("link"),ha(a,"link",e),ua(a),l.head.appendChild(a)))}}function _L(e){hl.D(e),Jx("dns-prefetch",e,null)}function PL(e,a){hl.C(e,a),Jx("preconnect",e,a)}function FL(e,a,t){hl.L(e,a,t);var l=sr;if(l&&e&&a){var o='link[rel="preload"][as="'+nt(a)+'"]';a==="image"&&t&&t.imageSrcSet?(o+='[imagesrcset="'+nt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(o+='[imagesizes="'+nt(t.imageSizes)+'"]')):o+='[href="'+nt(e)+'"]';var n=o;switch(a){case"style":n=Wn(e);break;case"script":n=ir(e)}if(!(ut.has(n)||(e=Me({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),ut.set(n,e),l.querySelector(o)!==null||a==="style"&&l.querySelector(Ss(n))||a==="script"&&l.querySelector(Cs(n))))){var r=l.createElement("link");ha(r,"link",e),a==="style"&&(r[eu]=!0,r.onload=r.onerror=function(){kg(r)}),ua(r),l.head.appendChild(r)}}}function VL(e,a){hl.m(e,a);var t=sr;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",o='link[rel="modulepreload"][as="'+nt(l)+'"][href="'+nt(e)+'"]',n=o;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=ir(e)}if(!ut.has(n)&&(e=Me({rel:"modulepreload",href:e},a),ut.set(n,e),t.querySelector(o)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Cs(n)))return}l=t.createElement("link"),ha(l,"link",e),ua(l),t.head.appendChild(l)}}}function GL(e,a,t){hl.S(e,a,t);var l=sr;if(l&&e){var o=zn(l).hoistableStyles,n=Wn(e);a=a||"default";var r=o.get(n);if(!r){var s={loading:0,preload:null};if(r=l.querySelector(Ss(n)))s.loading=5;else{e=Me({rel:"stylesheet",href:e,"data-precedence":a},t),(t=ut.get(n))&&cp(e,t);var i=r=l.createElement("link");ua(i),ha(i,"link",e),i._p=new Promise(function(m,h){i.onload=m,i.onerror=h}),i.addEventListener("load",function(){s.loading|=1}),i.addEventListener("error",function(){s.loading|=2}),s.loading|=4,Xi(r,a,l)}r={type:"stylesheet",instance:r,count:1,state:s},o.set(n,r)}}}function XL(e,a){hl.X(e,a);var t=sr;if(t&&e){var l=zn(t).hoistableScripts,o=ir(e),n=l.get(o);n||(n=t.querySelector(Cs(o)),n||(e=Me({src:e,async:!0},a),(a=ut.get(o))&&pp(e,a),n=t.createElement("script"),ua(n),ha(n,"link",e),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},l.set(o,n))}}function jL(e,a){hl.M(e,a);var t=sr;if(t&&e){var l=zn(t).hoistableScripts,o=ir(e),n=l.get(o);n||(n=t.querySelector(Cs(o)),n||(e=Me({src:e,async:!0,type:"module"},a),(a=ut.get(o))&&pp(e,a),n=t.createElement("script"),ua(n),ha(n,"link",e),t.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},l.set(o,n))}}function Jv(e,a,t,l){var o=(o=Fl.current)?is(o):null;if(!o)throw Error(M(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Wn(t.href),a=zn(o).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Wn(t.href);var n=zn(o).hoistableStyles,r=n.get(e);if(r||(o=o.ownerDocument||o,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(e,r),(n=o.querySelector(Ss(e)))?n._p||(r.instance=n,r.state.loading=5):(n=ut.get(e),n||(n={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},ut.set(e,n)),YL(o,e,n,r.state))),a&&l===null)throw Error(M(528,""));return r}if(a&&l!==null)throw Error(M(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=ir(t),a=zn(o).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(M(444,e))}}function Wn(e){return'href="'+nt(e)+'"'}function Ss(e){return'link[rel="stylesheet"]['+e+"]"}function Wx(e){return Me({},e,{"data-precedence":e.precedence,precedence:null})}function YL(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[eu]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[eu]=!0,a.onload=a.onerror=kg.bind(null,a),ha(a,"link",t),ua(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function ir(e){return'[src="'+nt(e)+'"]'}function Cs(e){return"script[async]"+e}function Wv(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+nt(t.href)+'"]');if(l)return a.instance=l,ua(l),l;var o=Me({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ua(l),ha(l,"style",o),Xi(l,t.precedence,e),a.instance=l;case"stylesheet":o=Wn(t.href);var n=e.querySelector(Ss(o));if(n)return a.state.loading|=4,a.instance=n,ua(n),n;l=Wx(t),(o=ut.get(o))&&cp(l,o),n=(e.ownerDocument||e).createElement("link"),ua(n);var r=n;return r._p=new Promise(function(s,i){r.onload=s,r.onerror=i}),ha(n,"link",l),a.state.loading|=4,Xi(n,t.precedence,e),a.instance=n;case"script":return n=ir(t.src),(o=e.querySelector(Cs(n)))?(a.instance=o,ua(o),o):(l=t,(o=ut.get(n))&&(l=Me({},t),pp(l,o)),e=e.ownerDocument||e,o=e.createElement("script"),ua(o),ha(o,"link",l),e.head.appendChild(o),a.instance=o);case"void":return null;default:throw Error(M(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Xi(l,t.precedence,e));return a.instance}function Xi(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=l.length?l[l.length-1]:null,n=o,r=0;r<l.length;r++){var s=l[r];if(s.dataset.precedence===a)n=s;else if(n!==o)break}n?n.parentNode.insertBefore(e,n.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function cp(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function pp(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var ji=null;function $v(e,a,t){if(ji===null){var l=new Map,o=ji=new Map;o.set(t,l)}else o=ji,l=o.get(t),l||(l=new Map,o.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),o=0;o<t.length;o++){var n=t[o];if(!(n[gs]||n[pa]||e==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var r=n.getAttribute(a)||"";r=e+r;var s=l.get(r);s?s.push(n):l.set(r,[n])}}return l}function vc(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function ZL(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function eg(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function $x(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function e0(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ag(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=e0(a),e.suspenseyImages.push(a)),e=JL.bind(e),a.decode().then(e,e))}function QL(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var o=Wn(l.href),n=a.querySelector(Ss(o));if(n){a=n._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=us.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=n,ua(n);return}n=a.ownerDocument||a,l=Wx(l),(o=ut.get(o))&&cp(l,o),n=n.createElement("link"),ua(n);var r=n;r._p=new Promise(function(s,i){r.onload=s,r.onerror=i}),ha(n,"link",l),t.instance=n}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=us.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Yi=0;function KL(e,a){return e.stylesheets&&e.count===0&&Zi(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&Zi(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4+a);0<e.imgBytes&&Yi===0&&(Yi=62500*mL());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zi(e,e.stylesheets),e.unsuspend)){var n=e.unsuspend;e.unsuspend=null,n()}},(e.imgBytes>Yi?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(o)}}:null}function a0(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Zi(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function us(){this.count--,a0(this)}function JL(){this.imgCount--,a0(this)}var Cu=null;function Zi(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Cu=new Map,a.forEach(WL,e),Cu=null,us.call(e))}function WL(e,a){if(!(a.state.loading&4)){var t=Cu.get(e);if(t)var l=t.get(null);else{t=new Map,Cu.set(e,t);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<o.length;n++){var r=o[n];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(t.set(r.dataset.precedence,r),l=r)}l&&t.set(null,l)}o=a.instance,r=o.getAttribute("data-precedence"),n=t.get(r)||l,n===l&&t.set(null,o),t.set(r,o),this.count++,l=us.bind(this),o.addEventListener("load",l),o.addEventListener("error",l),n?n.parentNode.insertBefore(o,n.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),a.state.loading|=4}}var $n={$$typeof:qt,Provider:null,Consumer:null,_currentValue:So,_currentValue2:So,_threadCount:0};function $L(e,a,t,l,o,n,r,s,i){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ef(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ef(0),this.hiddenUpdates=Ef(null),this.identifierPrefix=l,this.onUncaughtError=o,this.onCaughtError=n,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.transitionTypes=null,this.incompleteTransitions=new Map}function t0(e,a,t,l,o,n,r,s,i,m,h,x){return e=new $L(e,a,t,r,i,m,h,x,s),a=1,n===!0&&(a|=24),n=Ea(3,null,null,a),e.current=n,n.stateNode=e,a=zc(),a.refCount++,e.pooledCache=a,a.refCount++,n.memoizedState={element:l,isDehydrated:t,cache:a},Bc(n),e}function l0(e){return e?(e=Mn,e):Mn}function o0(e,a,t,l,o,n){o=l0(o),l.context===null?l.context=o:l.pendingContext=o,l=Gl(a),l.payload={element:t},n=n===void 0?null:n,n!==null&&(l.callback=n),t=Xl(e,l,a),t!==null&&(Oa(t,e,a),Pr(t,e,a))}function tg(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function mp(e,a){tg(e,a),(e=e.alternate)&&tg(e,a)}function n0(e){if(e.tag===13||e.tag===31){var a=Uo(e,67108864);a!==null&&Oa(a,e,67108864),mp(e,67108864)}}function lg(e){if(e.tag===13||e.tag===31){var a=Za();a=Lc(a);var t=Uo(e,a);t!==null&&Oa(t,e,a),mp(e,a)}}var er=!0;function eS(e,a,t,l){var o=K.T;K.T=null;var n=xe.p;try{xe.p=2,vp(e,a,t,l)}finally{xe.p=n,K.T=o}}function aS(e,a,t,l){var o=K.T;K.T=null;var n=xe.p;try{xe.p=8,vp(e,a,t,l)}finally{xe.p=n,K.T=o}}function vp(e,a,t,l){if(er){var o=gc(l);if(o===null)ld(e,a,l,wu,t),og(e,l);else if(lS(o,e,a,t,l))l.stopPropagation();else if(og(e,l),a&4&&-1<tS.indexOf(e)){for(;o!==null;){var n=lr(o);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var r=ho(n.pendingLanes);if(r!==0){var s=n;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var i=1<<31-Ya(r);s.entanglements[1]|=i,r&=~i}Yt(n),(he&6)===0&&(xu=Xa()+500,Ls(0,!1))}}break;case 31:case 13:s=Uo(n,2),s!==null&&Oa(s,n,2),_u(),mp(n,2)}if(n=gc(l),n===null&&ld(e,a,l,wu,t),n===o)break;o=n}o!==null&&l.stopPropagation()}else ld(e,a,l,null,t)}}function gc(e){return e=wc(e),gp(e)}var wu=null;function gp(e){if(wu=null,e=yo(e),e!==null){var a=cs(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=fg(a),e!==null)return e;e=null}else if(t===31){if(e=dg(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return wu=e,null}function r0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gb()){case hg:return 2;case xg:return 8;case $i:case hb:return 32;case bg:return 268435456;default:return 32}default:return 32}}var hc=!1,Ql=null,Kl=null,Jl=null,fs=new Map,ds=new Map,Ol=[],tS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function og(e,a){switch(e){case"focusin":case"focusout":Ql=null;break;case"dragenter":case"dragleave":Kl=null;break;case"mouseover":case"mouseout":Jl=null;break;case"pointerover":case"pointerout":fs.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":ds.delete(a.pointerId)}}function Dr(e,a,t,l,o,n){return e===null||e.nativeEvent!==n?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:n,targetContainers:[o]},a!==null&&(a=lr(a),a!==null&&n0(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,o!==null&&a.indexOf(o)===-1&&a.push(o),e)}function lS(e,a,t,l,o){switch(a){case"focusin":return Ql=Dr(Ql,e,a,t,l,o),!0;case"dragenter":return Kl=Dr(Kl,e,a,t,l,o),!0;case"mouseover":return Jl=Dr(Jl,e,a,t,l,o),!0;case"pointerover":var n=o.pointerId;return fs.set(n,Dr(fs.get(n)||null,e,a,t,l,o)),!0;case"gotpointercapture":return n=o.pointerId,ds.set(n,Dr(ds.get(n)||null,e,a,t,l,o)),!0}return!1}function s0(e){var a=yo(e.target);if(a!==null){var t=cs(a);if(t!==null){if(a=t.tag,a===13){if(a=fg(t),a!==null){e.blockedOn=a,Dm(e.priority,function(){lg(t)});return}}else if(a===31){if(a=dg(t),a!==null){e.blockedOn=a,Dm(e.priority,function(){lg(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Qi(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=gc(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);yd=l,t.target.dispatchEvent(l),yd=null}else return a=lr(t),a!==null&&n0(a),e.blockedOn=t,!1;a.shift()}return!0}function ng(e,a,t){Qi(e)&&t.delete(a)}function oS(){hc=!1,Ql!==null&&Qi(Ql)&&(Ql=null),Kl!==null&&Qi(Kl)&&(Kl=null),Jl!==null&&Qi(Jl)&&(Jl=null),fs.forEach(ng),ds.forEach(ng)}function Mi(e,a){e.blockedOn===a&&(e.blockedOn=null,hc||(hc=!0,oa.unstable_scheduleCallback(oa.unstable_NormalPriority,oS)))}var Di=null;function rg(e){Di!==e&&(Di=e,oa.unstable_scheduleCallback(oa.unstable_NormalPriority,function(){Di===e&&(Di=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],o=e[a+2];if(typeof l!="function"){if(gp(l||t)===null)continue;break}var n=lr(t);n!==null&&(e.splice(a,3),a-=3,Bd(n,{pending:!0,data:o,method:t.method,action:l},l,o))}}))}function ar(e){function a(i){return Mi(i,e)}Ql!==null&&Mi(Ql,e),Kl!==null&&Mi(Kl,e),Jl!==null&&Mi(Jl,e),fs.forEach(a),ds.forEach(a);for(var t=0;t<Ol.length;t++){var l=Ol[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ol.length&&(t=Ol[0],t.blockedOn===null);)s0(t),t.blockedOn===null&&Ol.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var o=t[l],n=t[l+1],r=o[Ha]||null;if(typeof n=="function")r||rg(t);else if(r){var s=null;if(n&&n.hasAttribute("formAction")){if(o=n,r=n[Ha]||null)s=r.formAction;else if(gp(o)!==null)continue}else s=r.action;typeof s=="function"?t[l+1]=s:(t.splice(l,3),l-=3),rg(t)}}}function i0(){function e(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(r){return o=r})},focusReset:"manual",scroll:"manual"})}function a(){o!==null&&(o(),o=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),o!==null&&(o(),o=null)}}}function hp(e){this._internalRoot=e}Vu.prototype.render=hp.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(M(409));var t=a.current,l=Za();o0(t,l,e,a,null,null)};Vu.prototype.unmount=hp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;o0(e.current,2,null,e,null,null),_u(),a[tr]=null}};function Vu(e){this._internalRoot=e}Vu.prototype.unstable_scheduleHydration=function(e){if(e){var a=Ig();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Ol.length&&a!==0&&a<Ol[t].priority;t++);Ol.splice(t,0,e),t===0&&s0(e)}};var sg=ig.version;if(sg!=="19.3.1")throw Error(M(527,sg,"19.3.1"));xe.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(M(188)):(e=Object.keys(e).join(","),Error(M(268,e)));return e=nb(a),e=e!==null?cg(e):null,e=e===null?null:e.stateNode,e};var nS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:K,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Nr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Nr.isDisabled&&Nr.supportsFiber))try{ps=Nr.inject(nS),ja=Nr}catch{}var Nr;Gu.createRoot=function(e,a){if(!ug(e))throw Error(M(299));var t=!1,l="",o=Fh,n=Vh,r=Gh;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(o=a.onUncaughtError),a.onCaughtError!==void 0&&(n=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError)),a=t0(e,1,!1,null,null,t,l,null,o,n,r,i0),e[tr]=a.current,ip(e),new hp(a)};Gu.hydrateRoot=function(e,a,t){if(!ug(e))throw Error(M(299));var l=!1,o="",n=Fh,r=Vh,s=Gh,i=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.formState!==void 0&&(i=t.formState)),a=t0(e,1,!0,a,t??null,l,o,i,n,r,s,i0),a.context=l0(null),t=a.current,l=Za(),l=Lc(l),o=Gl(l),o.callback=null,Xl(t,o,l),t=l,a.current.lanes=t,vs(a,t),Yt(a),e[tr]=a.current,ip(e),new Vu(a)};Gu.version="19.3.1"});var c0=Rt((HS,d0)=>{"use strict";function f0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f0)}catch(e){console.error(e)}}f0(),d0.exports=u0()});var h0=Rt(Yu=>{"use strict";var rS=Symbol.for("react.transitional.element"),sS=Symbol.for("react.fragment");function g0(e,a,t){var l=null;if(t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),"key"in a){t={};for(var o in a)o!=="key"&&(t[o]=a[o])}else t=a;return a=t.ref,{$$typeof:rS,type:e,key:l,ref:a!==void 0?a:null,props:t}}Yu.Fragment=sS;Yu.jsx=g0;Yu.jsxs=g0});var te=Rt((uI,x0)=>{"use strict";x0.exports=h0()});var v1=V(He(),1),g1=V(c0(),1);var U=V(He(),1);var fo=V(He(),1);var ju=V(He());var p0=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Xu=(...e)=>e.filter((a,t,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===t).join(" ").trim();var ws=V(He());var m0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var v0=(0,ws.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:l,className:o="",children:n,iconNode:r,...s},i)=>(0,ws.createElement)("svg",{ref:i,...m0,width:a,height:a,stroke:e,strokeWidth:l?Number(t)*24/Number(a):t,className:Xu("lucide",o),...s},[...r.map(([m,h])=>(0,ws.createElement)(m,h)),...Array.isArray(n)?n:[n]]));var D=(e,a)=>{let t=(0,ju.forwardRef)(({className:l,...o},n)=>(0,ju.createElement)(v0,{ref:n,iconNode:a,className:Xu(`lucide-${p0(e)}`,l),...o}));return t.displayName=`${e}`,t};var Lt=D("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);var Is=D("ArrowDownUp",[["path",{d:"m3 16 4 4 4-4",key:"1co6wj"}],["path",{d:"M7 20V4",key:"1yoxec"}],["path",{d:"m21 8-4-4-4 4",key:"1c9v7m"}],["path",{d:"M17 4v16",key:"7dpous"}]]);var ks=D("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);var Zt=D("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var Ts=D("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var _o=D("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var xl=D("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Qt=D("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var ft=D("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var St=D("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);var Ct=D("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);var wt=D("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);var Po=D("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var As=D("CopyCheck",[["path",{d:"m12 15 2 2 4-4",key:"2c609p"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Ms=D("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var bl=D("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var Fo=D("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var Vo=D("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var Ds=D("FileArchive",[["path",{d:"M10 12v-1",key:"v7bkov"}],["path",{d:"M10 18v-2",key:"1cjy8d"}],["path",{d:"M10 7V6",key:"dljcrl"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01",key:"gkbcor"}],["circle",{cx:"10",cy:"20",r:"2",key:"1xzdoj"}]]);var no=D("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var Ns=D("FileWarning",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var Go=D("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var Xo=D("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var Rs=D("FolderSync",[["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5",key:"1dkoa9"}],["path",{d:"M12 10v4h4",key:"1czhmt"}],["path",{d:"m12 14 1.535-1.605a5 5 0 0 1 8 1.5",key:"lvuxfi"}],["path",{d:"M22 22v-4h-4",key:"1ewp4q"}],["path",{d:"m22 18-1.535 1.605a5 5 0 0 1-8-1.5",key:"14ync0"}]]);var zs=D("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);var Es=D("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);var Os=D("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);var dt=D("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var jo=D("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var ye=D("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var ro=D("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);var It=D("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);var Yo=D("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var so=D("MessageSquareText",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M13 8H7",key:"14i4kc"}],["path",{d:"M17 12H7",key:"16if0g"}]]);var Zo=D("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var Bs=D("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Qo=D("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var io=D("OctagonAlert",[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]]);var Hs=D("PanelTop",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}]]);var Us=D("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);var qs=D("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);var Ko=D("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var ct=D("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var Jo=D("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var _s=D("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);var Ps=D("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var Wo=D("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var Ua=D("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var $o=D("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var uo=D("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var Fs=D("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var Vs=D("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var Gs=D("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var yl=D("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var Kt=D("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);var Jt=D("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var en=D("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);var Xs=D("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);var Da=D("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var Ja=V(te(),1);function b0({task:e,demo:a,busy:t,error:l,onConfirm:o,onClose:n}){let r=(0,fo.useId)(),s=(0,fo.useId)(),i=(0,fo.useRef)(null),m=(0,fo.useRef)(null);return(0,fo.useEffect)(()=>{let h=document.activeElement;return m.current?.focus(),()=>{h?.isConnected&&h.focus()}},[]),(0,Ja.jsx)("div",{className:"vf-dialog-backdrop",onClick:h=>{h.target===h.currentTarget&&!t&&n()},children:(0,Ja.jsxs)("div",{ref:i,className:"vf-delete-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":r,"aria-describedby":s,"aria-busy":t,onKeyDown:h=>{if(h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),t||n()),h.key==="Tab"){let x=[...i.current?.querySelectorAll("button:not(:disabled)")??[]];if(!x.length){h.preventDefault();return}let g=x[0],d=x[x.length-1];h.shiftKey&&document.activeElement===g?(h.preventDefault(),d.focus()):!h.shiftKey&&document.activeElement===d&&(h.preventDefault(),g.focus())}},children:[(0,Ja.jsx)("h3",{id:r,children:"\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F"}),(0,Ja.jsx)("p",{className:"vf-delete-task-name",children:e.title||e.goal||"\u672A\u547D\u540D\u4EFB\u52A1"}),(0,Ja.jsx)("p",{id:s,children:a?"\u53EA\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u4E0D\u66F4\u6539\u78C1\u76D8\u6587\u4EF6\u3002":"\u5C06\u7EC8\u6B62\u8BE5\u4EFB\u52A1\u53CA\u5176\u5173\u8054\u4F1A\u8BDD\uFF0C\u5E76\u4ECE\u5217\u8868\u79FB\u9664\u3002\u6574\u4E2A\u4EFB\u52A1\u76EE\u5F55\u4F1A\u79FB\u5165\u539F\u5B58\u50A8\u4F4D\u7F6E\u7684 .trash\uFF0C\u6587\u4EF6\u4ECD\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\u3002\u5916\u90E8\u5DE5\u4F5C\u533A\u548C\u4F1A\u8BDD\u5386\u53F2\u4F1A\u4FDD\u7559\u3002"}),l&&(0,Ja.jsx)("p",{className:"vf-delete-error",role:"alert",children:l}),(0,Ja.jsxs)("div",{className:"vf-dialog-actions",children:[(0,Ja.jsx)("button",{ref:m,disabled:t,onClick:n,children:"\u53D6\u6D88"}),(0,Ja.jsxs)("button",{className:"vf-danger-button",disabled:t,onClick:o,children:[t?(0,Ja.jsx)(ye,{size:13,className:"vf-spin"}):(0,Ja.jsx)(yl,{size:13}),t?"\u6B63\u5728\u79FB\u5165\u2026":l?"\u91CD\u8BD5\u79FB\u5165":"\u79FB\u5165\u56DE\u6536\u7AD9"]})]})]})})}var Zu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAAAAAAAAQCEeRdzAAAQAElEQVR4nL16B1hUabomatvhdt47c2e6pyftPLfDju3tHm1H2zZhQBQkSVCyRMkigiAZlKQgOeeiyDlKlKAIIhkFFFCUpEhQUKDqvP9+p5S+s7d3d+7szN3zPP9zqk5VnfOF932/7zunpKT+k9u6deve4PdvrH9D6tChgxtdnN1d8vKqylNSyvtiYwsHKsqbaxMTkuy//PLzj3R1daX+5V9+vu7dd9+V+tWvfiW1Zs2a/+xl/mu2tWvXSoyXlt79h6DAyFwf30zOzimbGVllMkOrXGZgkcOOn0hixuZJLDGxZFT2oOxm/vvvvPNPb23c+G/r+I0/B21r+eO8Q//fnKILSYw3MTaUi4wqmtMyTCKj88WWZ8tg4VDGzOxKmYXDFZz1alqxda1bOqoVz5KTK6Y3bfr249VzrFv378auXfsqk6uBobX2v8x4Ovc6fm9ubrrrYmC+SEYxlNk757FLQcUsKqZsPi6+tD88PK/P01u4YGAaB32zbO60W/3SCZNElpOdF2VubqPj5xeaGRqSkHvhfKDfrp27NvLn++CDD6Q+/vijH6+zCs9/6LbmdY7/8IffvhEZmXvvsOJ5lpBYMujvH+iirqa6defO7evCQoM/uXdv1K2xofVhaXEdvM+ncpqGAmgZp3N+fins5o0+NvZgko2NTrI7vcOsuLBBFBUVey46SngjOSmvy9nZ23/Dhg2fvr7eun+oA6tRMTQ0PubmGs8qr9Rf3rTpm/Wrn2toaB1LjM+dqq9tZQ9HHrG2lh5kCEtgauKPfQphsLeP4LDycoVBvMJEyyLG2MqV0hYWEZbDbnffZS+eLbDernssP692RlNT5yh/TuLI+v+TPf/PDly6GGzd2tpZ/eGH70uOf/LJL6UcHZ3lGuu72Nz0LOMNY4zjmFiEZ7NzeDI2jYNy7igrbQMTccDyMhgT4+nkHPp7xrip8SmR6OVLMeNEYsawPDU2xepqOpisrPwe/vwE2/W0/n6Gr6rEL37xizc//fQTKXl5hR8iI5Iri4tq+3NyqidL8hs4Mp6MeQHRyyVMT8yRA8/wZGIep09dRllJE/r77mPi0ThGh8dxs/kuhgYmsDD/Ao/HZrG88AIrL16Qc2z5VksfS03Jqdi1c/dvVq/7D3FiNQtnzpzVbWnuYxOPHrOFuXnWVN/GhgfGMHZ/hlDyEo8ejKOnox9tLd1ovdGDxvpWdLb3obqqDbU1t9B8vRvdHXdwb3CEvtOPnvYRcMsrmH3yDDNTz1FTeR1CQRlrbuplQYHRke+//97f7wQv3fxeSUnl3641drOZx9MUcQras0UxVsTc/MwCGq/2oL2tB8UlzbgQUASz05lQ1orEUe1wHFEPwba9Htgh4w2F45Ewp88CQ0rR2NCBocFhys4wZWUIi5SRxfkFzD+d48RLL8TkIPP1CQp+ZcXfQWxSUAmh/P3DYsdGpyjT3PLSwiLGH8zg7u1HuN54CyXlN+EdWAcV/TTu8LEU7DociC17XLBXIRhKuqmQPx7NHTwaip2yPtgtFwQZtUQcVo+Fq1cubt28DSIz7g48xMuFl8SXFWBlmVtaWFipq7nF5OSUdvxlIP/W6EtS99lnn0pVXmnMqK1q4ckqYmIxEXEERYUNLDmzE9YutTiilcqpGaRxB1VCcEA5GMq6KVA3TOdU9AWc6gkh1I2yaGVCTiMKMvS5moGQnE3mFMi5vPxrGL57H203BglKzwhWSxJOPBgeZ0FB0RGvbXnzbzJ+Vf95HMbFCfKjIrKXhMl14omHz+hiIxAIaxGTfhfmjrWQ10zg1Awp+upRUNBMgJJOClT0BDiqz680PjOS90o6qRJHlHSSIaMSCnVyWM0gnZNWiORCw8sx0DuCzrYhLFEmHt1/KsrNqkdeXlnRF198/u4rNPwN1Xq11J8753Wxp3OILb9Y5GafvEBZYQsLCi1DfM4YzM5WUUTjoEaRPqwRA7nj8dwRrSSJQ8p6qfySOKFCexW9NChqJ0NBKxmqBhmcok4Sd0gtCnx2NAyF3F7FSC44rByDt0dQUtiBkcFpEoJucX5uLSsuunr397//7x+8duKvE3oVb998++2/VlfeEBEexSTh3MPhh/C5VMxSCqdhea4acsfiKaLpnIJWIscbaeZYhSOUgZPkmObJHBylCMtrJZCxybRSwC+5Y3HgYaVmmEnciMOR4/HkhIDTMCInlKKQmFiLG0238fD+lESheCjd7hlhTk5eAbxNf7XIvUbOG++887ZUfLzAa/DOfUmRejQyiUvBNUgm4538miVwUDUQ8hHkZNWi4RHcDYNTRTC2K8PF2LvwjxmAd2gPHSuGhnEWtM1zYeNWLzGauIEz3tdhYn+FyBwj4ctRckKVMilHmUxLqUdX+z0iNa9Mi2K+ThQW1Ay99/77/0uA/68OvP32Wzz23a81dLOFmfmVZGEz4nMn4RvRBX3rQli51PEKw8kdi5UYZ+vRQOQNh1dIN4KT7yOAHLgUfxfhaaNwC2wnp1vh6HuThxtlKZ7OQXLrWE3ZSCVYJfLBkIiAgm4aZ2CeSlBtRUNtPxXGeW747ihLF1Yuujo57f7oow+l/iqUVguXu8d5m8S4YhYbWyfyjehEWMpdgkYWHM43Q8ciDzw0DhFxNYwzOWXdZAl8LJ3r4Bt5B4EJQwhKHIZ3WC+pVB30bV5lgucEH2UynFPSTeZUyWhF7USOJ/5R4gOf1f2KkfD2zEb3rWGSVI440YTvd1qLI4TXWVJqQe3P/vnj1WD/1Ik1a1559tvf/e690pL6xz2dg+zc+Qqx56VGwn0lbzQ5kc3xKZfXjOeXRB7JAZ4LPM45PatC+ETehsOF5tfqkyKpB7yBaoZC7JXzode8ApE60Z4nvDxxQ5UU6dCxcKifyYKqWRwEqVWYG3+GsrJWWEY0wTZ7VOwTf50dU1M9+DrQPy1wqwd37Nizpav9NhNmt3B25zLgEdRCKpMgURxlvRQiIem4RjRPQBw3yaHO8yIUNeMkUVbmJZSMJWxzrwibzvG4P2acATXjXFjo+0NHn9TLKFuiQrzMHiIuKJFCyepGwavyMdzLJmEa1gwXnxxYB16BSUQPbJIGlp0FfTjn6On/Ckb/m/lhlSDycvJfZ+fUi7198xAR30wQKCEZTOJ41eGNP0oQUKDoa5rmkGGZsDfyh5YRFSxDKlikMGoGGdAwypAUMdrjODmmI1GmbHicjoCn1WXsVyEZJQLz3z2sHg1FkuD9quHQD7wB18IxaBFvlFwqoeVbD72AG3ApnFhxyhxi530jcl9j56cZWCXHl1/+6weXgnMmfXwy2YXgG5yCdopEMnmiUSQ5FcK8KkmnllkBThjEINUvFgrHqP+h41qmuZSVbDI6m5zLhia91jHLhYFVAZ0jG9EB2Xje2QY9vSgJxLTJMSXtJCpu4ZQFajMss3Am8z7cS6eg53cVX223hsJpOo9/64qm91UWHJKQ85oDP83AarXbvv2HX4dFFK04OsWwk/ZlHF+E+IhKHDAi0uokQcskk1qIZMT6CTDZfwcGJ1NwWDUUuub5OEHGGpBa6ZzMhR69N7YthtmZUvpNNtIiCknfF3AlvRKycv7Qt8glp3NwQCkY6iTLe9XDYJf5AIYhndiqFootWy3xzXdW3J5DjlxGTv3j/fsO/Okvbf1xoyJBM+rHkp7D3MxUztomhMkpeopP2BTyROReOSDkVKmqqp0gUtL+KLUEozduQbwwDXfPfBiqXYSpZQ4szlbAzr0GRvRbQ1q2btU4da4chmbZqCtqBFuaAxMvIDOmEKYGUdC3LORUtOPpvOl0rST8oOKPnbrROOqQh/2y56GqFSc+JO/LRYTnP9HU1Nz22t71/9EByQFdHc394RHlz/+83Z6TljnHkepQilMkWNeg6PP9joJGAjQIOl4JBfAoKIS1MB0nYlNhHRILE+sE2DhUwdW/EXaulbB0KIWzTwOsHYphYZWOOy2dWHg4gq7rN5AYk4yanFK4uRbhGHFFg5RJ27wAMkeCcUAzFPvUA7Bb2gXyKkFQocZvx97zLCKieElNTXULb+v69evflKgpvZAYr6mpsT06tmpZUT2BSct4iPfJuvLYl/QwZDx0LfOxR/Yy9M7E40xpMdxSitDadRdTU9Po7RqAX1oJtGOTYeyWDXfvRnhebIKdcyk8A67hJBUov/MFaMgrgK6KMaR3HseWP8lh63cysDJygK0dCQKpFc8JHYtiHFQOwZbvbbH/kBe354AbDitegqpmjFj6oB85kT9zRP7wBt7mN9988xUXZGT2fZmUVD2rciyJySr4i6QPuHObt1lDVT+Z0iqQtACaJvnQO52EU8UFCEioxP27k/ALiIerUxAuuAVDEJSE4txamAgyYe1eCG+/Jjh7V8PRtQIeLlkQRuQiwMYZevqeOK7nD6dzCbjkG4cNX/yAE2onoWOYyMOJskFFj0Tiz9ttsX23CyHBg3eCk5G7AEX1cPH+Q/4sJCR31t7e4ZDE+D27d30WF1/6SOVYHJM94r+yQ9qZ27rDEdL7TpOaUAEySJfASJfI5lBcBtuQPJQUNEFGwRhauk6wd4zAQYWzOKJ4GrkhAuRW1EM/MgOOTuVw8a6E/dk85GfW4FEfVelLQkyOz0DPLAYffKaNOApERUEtNv52I0xNw2B4qoxInU1VW4izTsQzVR+qxA7clu/tuS3bHbhde104WQU/8Q973Jm7h5BFRkQbSZWVXbu6fZcL27zNYXnzNjtu30FX2JyKR1x8A2l9NvQsCZeKMRJoWOQWIDKmAnv3a8PFLQIVVd1IFtagu28MO+R9cEjVG6MDD+CUXwibcwLY2grhYJ+KquIGLD6ZxDaZc6Q80dit5IstCpchfdiFZmoOluoncEI/COZnq2FgU4TD1O1eDq3DnZ4nyM5ogbtbOgyNQ7H3gDP37RYbbqe00/Kvf68vio0tWZIKCspa2rHrNHfWMWXZ3SNDXFU5yPX1zCEjq0PSv5g51UBeNQF6vgK4lV+FhYUv5OWNIRIxIncIlPWDERBajO8OeuI3WxyQmdGApPabiEovRP/NXgz19IE9e4ph2h8xz8A+43T8cPQybAQPoGSegrH7k6wqqwAOTkU0JFXD5EwZZKm4qWoG0vD/EE+nxHg4wg86L9DcNCSKj61EanIdczwby/Lzq2ulKsqrHfJyGljL9SHW1/WYtbWOsf6+aebhKYQMabulawN0TxZCKyAF9tlFOLhbC3ExWVh4yXDc6CLUT6fhB41I7KdBXjvwFkISGpHY3oqmjnYwbhFsfprWEyxPPYJ74i1cqplE+NVHcK54jLPxN8FeLqK5tg3mpFg2bnUwsivHQbUIbD/oB1lFH0RElCI8LB+VFZ2sovQWq6/r4hrqO0dzc4oub9jwxw+k3nvvXVIg7f3h4fExaYKy8fy82gl31yjR19/ZsL0KF6BtU4qTDvUwvkySWVgKB+dkVJfWYva5GFdqKtEz/hCnUu7AWdgFl7JxDdcOGwAACnFJREFU5NUP4fK1q7jd0y0xXjzzGOCdeDGDblKt8t4naB9/iZgrg+jrGgF7Oo7zfqWwdKmBg98N6FoXU+DCsUc+GHuVYrBXMQw/+0wNvr6Jy/n5xW5a2tpfHDiw/931618X47fffltS1d599x3JTdeC/OwDrl7Zom0ywdz3+5xwSDMaOjbl0LTNw6mqCthHXkFvzzA/MaG88Q5csu8gtfcFrlGqSzufoKr3Hi5eKQebeQLu+QxejI/i2f17WJx4SFCaxsuxB3g+0I+V7i4sd7UjLjiHhp8cuIV1w/Z8IzRJrncc8sEPBy9xyvrp0KKZQ1EvXWR+OhlhoSE6q60bv6h+rZH68MMP+dL8Fn/0N7/+dG1IqKBdSTeNKelliHdQGjduPS1xYq9CKFQ9Y3G66gqC069hYeopMDOHG80D6OkdxfTwBMYfTODC1Rrc6urETG83hjJz8LKkHLOZuehJTMHy9CQw+RBEMqCtDfP1jchPLoVj0HWYupRTtrPJ2BQo6CRiz5FQTtOsCPq2pVCgueGYRTl3OaoWNtYWsq+bz1fV+K233pJ0docPyfxSmFlx08i+mGlal4r5IV1JV0ipDMGh47HQtM6DjHI0tEkqzfLykV1Ui+WBe2CDgxDfvYc7/f3wJuOzq6rAlp/jDlXpxbQssLIr/GLP8ouxSNHHkwmI7g0A/X0Yv96C6Ih8muh8oW6WAROXahiTaFh6XsVuqsgm567CzL0JcpphBKtITsf+KgT5PcunbW1W54JXOJLes+uXVVf7Hpi61zN9x2rRPiUfKBlkQpVaZDnNZChTIbPyacXxUxXYutMVdjEpcKqrgANVZE/KiAtBxqOoEFcryNixUYCgM9vdiaWcAnDkAEf141lpBZafUgZmH2OZYCV+9ABscRpJQZFQM0uDW+wgHEO7cCaoA8etM7FTzg/WfrdgeK4OVudr4e8vYMcscjhd5yYmLOlbVj2qLHkKJPUxzZqCjJJ6I7cadsK1cdnVO42ZOuXRSUugYpgBaaUgKNF+Pw0eCanVGB99hGvN7TgSEAZ9Bx903WpBf0MjFhuaKBv9r4wjQ5enJzBbWQUx1Y6VnELM37qFlblpcERqJiZ1mptAahxF3bsGHoJRnA3vgX1IF0zcruKwTgyklYNwwqkW1v6tML/YziqqO0RpOddXdJwbRCf9b7LMwqbeT375cykprePHD8Tk3WZK1pUi96AryC25AZMLN6hwUSGzLsXW/R7YfMAX531TJMTl7xjMPZ6DpxsVpD0OuOwairmONiLthERp2AvqNhdnSR6fYWWW5PN2H8RDd8lo/k70kkRSa0toWNF2hq5HNbyzp3CaIu9A87Tp+QYomqRAWjEE+49GQftMBc7FD+IMZcctvJFLSq3kDL2v4+iZMvGllDZmoK+/R6qrq9/NS9ALZevSlZDQPIRkdcEqtA/mfi2w8L8JGa0EbNphi6ePn2Dx+SLmZ+ZJIofQ3tJH1TgRFpYR8POKhqfjRaREC9He2Iy7HZ142NuDlYkxjpufwQqR91pZJTzJWdlDNvjDl1o4aJwIj+wxuApHYB3cRasdMtph2CLtDnnNFKiaZsE+5jZcBSNwTh2Cc8o9qFqlwTy4D3p2aStesc3MyspGU6qluc3GNbGDuedOLGlaJcAqpAUOySNwoB+fCu2GnlczTrsJJA8pmIjWighXSpoRHVkMHb2LaG8eBLcsRvvNfqhruMLMxAfX6jpRkVOBm/mlGC2uwGBGPuIDk3BEyRkXvDOoB6qFvHkC3LJG4Zz+AI7JQ9h/PALfbnOCNJFXWS8DJ9yq4Fv8GC7koGv6fZxN6odtbB9MnLM5B/9CcVzRAFNVVtog9dWXn/8sv6Jj4kx8Dwu48lTsKLwPw8vdcKEfuWQ/QrCgGakJeaR6vYgrqkbLzTvw5uFDPZOpWQSiwjPJOQ4zU/N4/vQFBMklSIjLQytl6Oy5WFiaXoCrnRdCQmlC0/GGIL4SpWVdMHNNxYXiKTgKhuFMU5i8UTx2Hb7IHVKNI+MpWwVjsI2+DWuqD37l0zjpX0dZ6IPF5SaRS0wbi4hKCpeQ+M233pKSlZX5XVZ+TYvZxRq45DwUW8ffhQk5YRTYgfPhxRjpv4fi4loYFudByykQafFFNKCEwss9Fdrablh89hzTkzOkkDPo676HP27QwqbNFvh+uwM2fmMAA+2T+OorLXyzyQqqqh4kUvNwv5iJU7HtuFT3HC65Y1Cmxk/DPgO67uVwSBuC4cVbMApohW/pJNz5TITX43Jur8grZxiREfEx69e/nus//vi/SYqYt1+Q49mQGmYZWL3sUvwU5rED8I+shpXlRSrjaZgYncGN1h5cv34LGYIKmJj44Y8bDbDha0P4+yVRFniJf4rBOyPYf8AR335rSE7oY9N3prCyCMSu3Tb4/AsN6k6DCYagIagfG7eZ4nQc78QcfMqnYJvQjYDKSQpcM8wjehBY+xTBDXOwShgURydXcwG5vUthlWPMzu6M0uupbP2PjzePa2rtSyjq5uVJ7JvewRmHt6G7exBNVzvw6a91oavjAmeHAHxBkUxOLCYsJ+B/bNDH1xuNERuTL1Eo/jlZ6/VeGBr5QUnZmXp5ZxzX9EMbjZJuRPhtO5yhr++Pgb4R3LzRQ87r47udTpA3ToBfxQRC6ucQXD9LsOqFV+EDRDQ/w7n8cXbsbA4LSqphDumDLLO8Y/q7zZt+9uOdlI8++kjqnXfekfRD/pdCTt0bmWaxwlqRXfrQsmdsg2jh6awoXVgrNjrhCo2j1tzloBzx8uIL8a7d5tj83UmKrAN27TJHaXE9Xj5fQnvbbSqyd+HtLcCmrWeQlFiCB8OPcKu1GwpK7lSQ0tFLgZl4OEkD0QXK4klOwSSOIj3DGywKvT6/4pjaIfYsfrjiWfFYdD6xaSFBUNZ9Ka15oayhr9vghOHW11V43ertFL6hk7x8/71/koqOT4sJzr/NfIsfMOfoa4wixSYeTjEe46MjE4xbWmEFedXsd79X5bb/YLeydZv58iefKqx4esSImUgknhp/yj+9JGVaRk/HbYiXlrmx0Qnx4/HH4oW5eTH/pGdh7tlKQ13byp+2GIv2aQfBObtfFNQ0J7pYPcHU7QTs6LlC5iroYb4Zncw/5Rp78ni2ober46tPP/nFj3eB/sNdIUlTt0bygueDp6dMVWWDfVJislJWVp7xtabu7r6eYdZ8rWsxXVjUFRiYfM/FNY3JyTuzzz9XY998a8w2fG3MsjIqWXCQkGUIr7D7Q4/Y7JNZNnB7hCUnldJnVay26ibz9kpkaYJyRplhKqpezD+0mIUW3maChjGWklXZ6hcQXXA5rrgrLiEtQJiWrh+XkhcblyAw2rRp82rAf3pXjqcBf4uCxxQ1d2teT/yvf7BGSkNDfa2ZmdWGAwdkfsv/x2HLls3rbWys/ywUZloODIxGV1e3VmRl1XfU1rYOh4RmTfr5ZbyIjy9dycyseZmYWDYdGpY/GhdXOpSSWtGVJqyu7ewcFD54MHHe0fGcmq6O1tdWllYqmhrHpPkI84/nfv7Pf/E/in+P9Zp1f/mvkdfb/wSW0/o1bM307gAAAABJRU5ErkJggg==";var L0=V(te(),1);function y0({size:e=20}){return(0,L0.jsx)("img",{src:Zu,alt:"",width:e,height:e,draggable:!1,style:{display:"block",flexShrink:0}})}var _e=V(He(),1);var C=V(te(),1),pt={main:{label:"\u4E3B\u5BF9\u8BDD",short:"\u4E3B\u5BF9\u8BDD",tone:"main"},planner:{label:"Planner",short:"\u89C4\u5212",tone:"planner"},builder:{label:"Builder",short:"\u6784\u5EFA",tone:"builder"},worker:{label:"Worker",short:"\u63A2\u7D22",tone:"worker"},verifier:{label:"Verifier",short:"\u590D\u6838",tone:"verifier"},subagent:{label:"\u5B50\u4EE3\u7406",short:"\u5B50\u4EE3\u7406",tone:"subagent"}};function Wa(e){return!Number.isFinite(e)||e<=0?"0":e>=1e9?`${(e/1e9).toFixed(2)}B`:e>=1e6?`${(e/1e6).toFixed(e>=1e8?0:1)}M`:e>=1e3?`${(e/1e3).toFixed(e>=1e5?0:1)}k`:String(Math.round(e))}function je(e,a="\xA5"){return!Number.isFinite(e)||e<=0?`${a}0.00`:e>=100?`${a}${e.toFixed(2)}`:e>=1?`${a}${e.toFixed(2)}`:e>=.01?`${a}${e.toFixed(3)}`:e>=1e-4?`${a}${e.toFixed(4)}`:`<${a}0.0001`}function xp(e){if(typeof e!="number"||!Number.isFinite(e)||e<=0)return"\u2014";let a=Math.round(e/1e3);if(a<60)return`${a}s`;let t=Math.floor(a/60),l=a%60;if(t<60)return`${t}m${String(l).padStart(2,"0")}s`;let o=Math.floor(t/60),n=t%60;return`${o}h${String(n).padStart(2,"0")}m`}function ur(e){if(!Number.isFinite(e)||e<=0)return"0%";let a=e*100;return a>=99.95?"100%":a>=10?`${a.toFixed(1)}%`:a>=.1?`${a.toFixed(1)}%`:"<0.1%"}var an=204,js=104,Ys=18,S0=40,C0=22,Qu=28,w0=5;function uS(e){if(!e.length)return{cards:[],edges:[],width:480,height:240};let a=new Map(e.map(d=>[d.id,d])),t=new Map,l=[];for(let d of e)if(d.parentId&&a.has(d.parentId)&&d.parentId!==d.id){let L=t.get(d.parentId)??[];L.push(d),t.set(d.parentId,L)}else l.push(d);let o=new Set,n=(d,L)=>{o.add(d.id);let v=(t.get(d.id)??[]).filter(H=>!o.has(H.id)),S=[],c=[];for(let H of v)(t.get(H.id)??[]).filter(Y=>!o.has(Y.id)).length>0?S.push(H):c.push(H);for(let H of S)o.add(H.id);for(let H of c)o.add(H.id);let f=S.length>1?Math.min(4,L):L,p=S.map(H=>n(H,f)),y=js,b=[],k=0,I=0;if(p.length>0){y+=S0;let H=0;for(let j=0;j<p.length;j+=1){let Y=p[j];j>0&&(H+=Ys*1.8),b.push({box:Y,rx:H,ry:y}),H+=Y.w,I=Math.max(I,Y.h)}k=H,y+=I}let A=[],E=0;if(c.length>0){y+=S0;let H=Math.min(L,c.length),j=Math.ceil(c.length/H);E=H*an+(H-1)*Ys;for(let Y=0;Y<j;Y+=1){let ae=c.slice(Y*H,(Y+1)*H),W=ae.length*an+(ae.length-1)*Ys,Z=(E-W)/2,Q=y+Y*(js+C0);for(let $=0;$<ae.length;$+=1)A.push({node:ae[$],rx:Z+$*(an+Ys),ry:Q})}y+=j*js+(j-1)*C0}let B=Math.max(an,k,E),P=(B-k)/2;for(let H of b)H.rx+=P;let z=(B-E)/2;for(let H of A)H.rx+=z;return{node:d,w:B,h:y,selfX:(B-an)/2,selfY:0,leafGrid:A,branchChildren:b}},r=[];for(let d of l)o.has(d.id)||r.push(n(d,w0));for(let d of e)o.has(d.id)||r.push(n(d,w0));let s=[],i=new Map,m=(d,L,v)=>{let S={node:d.node,x:L+d.selfX,y:v+d.selfY,w:an,h:js};s.push(S),i.set(d.node.id,S);for(let c of d.branchChildren)m(c.box,L+c.rx,v+c.ry);for(let c of d.leafGrid){let f={node:c.node,x:L+c.rx,y:v+c.ry,w:an,h:js};s.push(f),i.set(c.node.id,f)}},h=Qu,x=0;for(let d=0;d<r.length;d+=1){let L=r[d];d>0&&(h+=Ys*2),m(L,h,Qu),h+=L.w,x=Math.max(x,L.h)}let g=[];for(let d of s){let L=d.node.parentId;if(!L)continue;let v=i.get(L);if(!v)continue;let S=v.x+v.w/2,c=v.y+v.h,f=d.x+d.w/2,p=d.y,y=Math.max(24,p-c),b=Math.min(y*.48,64);g.push({id:`${L}->${d.node.id}`,sourceId:L,targetId:d.node.id,path:`M ${S} ${c} C ${S} ${c+b}, ${f} ${p-b}, ${f} ${p}`,tone:d.node.role})}return{cards:s,edges:g,width:Math.max(h+Qu,480),height:Math.max(x+Qu*2,260)}}function fS({node:e,report:a,onClose:t}){let l=a.symbol||"\xA5",o=pt[e.role]??pt.subagent,n=Math.max(0,e.totalCostWithPlan-e.apiCost);return(0,C.jsxs)("aside",{className:"vf-detail vf-cost-detail","aria-label":"\u4F1A\u8BDD\u8D39\u7528\u8BE6\u60C5",children:[(0,C.jsxs)("div",{className:"vf-detail-head",children:[(0,C.jsxs)("span",{className:`vf-cost-role-pill tone-${o.tone}`,children:[(0,C.jsx)("span",{className:"vf-cost-badge-inline",children:e.badge}),o.label]}),(0,C.jsxs)("span",{className:"vf-muted",children:[e.priced?je(e.cost,l):"\u672A\u5B9A\u4EF7 / \u514D\u8D39"," \xB7 ",Wa(e.totalTokens)," tok"]}),(0,C.jsx)("button",{"aria-label":"\u5173\u95ED\u8BE6\u60C5",onClick:t,children:(0,C.jsx)(Da,{size:14})})]}),(0,C.jsx)("h3",{children:e.title}),e.subtitle&&(0,C.jsx)("p",{className:"vf-cost-detail-sub",children:e.subtitle}),(0,C.jsxs)("div",{className:"vf-cost-detail-meta",children:[(0,C.jsx)("code",{children:e.id}),(0,C.jsxs)("span",{children:["\u8017\u65F6 ",xp(e.durationMs)]}),(0,C.jsxs)("span",{children:[e.calls," \u6B21\u8C03\u7528"]}),e.cacheHitRate>0&&(0,C.jsxs)("span",{children:["\u7F13\u5B58\u547D\u4E2D ",ur(e.cacheHitRate)]})]}),(0,C.jsxs)("div",{className:"vf-cost-detail-grid",children:[(0,C.jsxs)("div",{children:[(0,C.jsx)("small",{children:"\u8F93\u5165 (\u975E\u7F13\u5B58)"}),(0,C.jsx)("strong",{children:Wa(e.input)})]}),(0,C.jsxs)("div",{children:[(0,C.jsx)("small",{children:"\u7F13\u5B58\u8BFB\u53D6"}),(0,C.jsx)("strong",{children:Wa(e.cacheRead)})]}),(0,C.jsxs)("div",{children:[(0,C.jsxs)("small",{children:["\u8F93\u51FA",e.reasoning>0?" (\u542B\u601D\u8003)":""]}),(0,C.jsxs)("strong",{children:[Wa(e.output),e.reasoning>0?` / ${Wa(e.reasoning)}`:""]})]}),(0,C.jsxs)("div",{children:[(0,C.jsx)("small",{children:"\u672C\u4F1A\u8BDD\u82B1\u8D39"}),(0,C.jsx)("strong",{className:"is-money",children:e.priced?je(e.cost,l):"\u672A\u5B9A\u4EF7"})]})]}),n>1e-4&&(0,C.jsxs)("p",{className:"vf-muted vf-cost-detail-note",children:["\u5176\u4E2D API \u6309\u91CF ",je(e.apiCost,l)," \xB7 \u8BA2\u9605\u7B49\u503C"," ",je(n,l)]}),e.descendantCount>0&&(0,C.jsxs)("div",{className:"vf-cost-subtree-row",children:[(0,C.jsxs)("span",{children:["\u542B ",e.descendantCount," \u4E2A\u5B50\u4F1A\u8BDD\u5408\u8BA1\uFF1A"]}),(0,C.jsxs)("strong",{children:[Wa(e.subtreeTokens)," tok \xB7"," ",je(e.subtreeCost,l)]})]}),e.byModel.length>0&&(0,C.jsxs)("div",{className:"vf-cost-models-block",children:[(0,C.jsx)("div",{className:"vf-section-heading",children:"\u6309\u6A21\u578B\u62C6\u5206"}),(0,C.jsx)("div",{className:"vf-cost-model-table",children:e.byModel.map(r=>(0,C.jsxs)("div",{className:"vf-cost-model-row",children:[(0,C.jsxs)("span",{className:"vf-cost-model-name",title:r.key,children:[(0,C.jsx)("b",{children:r.model}),r.provider&&(0,C.jsx)("small",{children:r.provider})]}),(0,C.jsxs)("span",{className:"vf-cost-model-tok",children:[Wa(r.totalTokens)," \xB7 ",r.calls," \u6B21"]}),(0,C.jsx)("span",{className:"vf-cost-model-money",children:r.priced?je(r.cost,l):"\u672A\u5B9A\u4EF7"})]},r.key))})]})]})}function I0({report:e,loading:a,error:t,onRefresh:l}){let[o,n]=(0,_e.useState)("tree"),[r,s]=(0,_e.useState)("all"),[i,m]=(0,_e.useState)("cost"),[h,x]=(0,_e.useState)(null),[g,d]=(0,_e.useState)(null),[L,v]=(0,_e.useState)(!1),[S,c]=(0,_e.useState)(!0),f=(0,_e.useRef)(null),[p,y]=(0,_e.useState)({x:16,y:16,scale:.92}),b=(0,_e.useRef)(null),k=e?.sessions??[],I=(0,_e.useMemo)(()=>{let w=new Set(k.map(q=>q.parentId).filter(Boolean));return k.filter(q=>!q.isRoot&&!q.live&&!w.has(q.id)&&q.totalTokens===0&&q.cost===0).length},[k]),A=(0,_e.useMemo)(()=>{if(!S||I===0||I>=k.length)return k;let w=new Set(k.map(q=>q.parentId).filter(Boolean));return k.filter(q=>q.isRoot||q.live||w.has(q.id)||q.totalTokens>0||q.cost>0)},[k,S,I]),E=e?.symbol||"\xA5",B=(0,_e.useMemo)(()=>uS(A),[A]),P=g??h,z=(0,_e.useMemo)(()=>{let w=new Set;if(!P)return w;let q=new Map(A.map(ge=>[ge.id,ge])),F=q.get(P);for(;F&&!w.has(F.id);)w.add(F.id),F=F.parentId?q.get(F.parentId):void 0;for(let ge of A)ge.parentId===P&&w.add(ge.id);return w},[P,A]),H=(0,_e.useCallback)((w="comfortable")=>{let q=f.current;if(!q)return;let F=q.clientWidth,ge=q.clientHeight;if(!F||!ge)return;let Pe=F/B.width*.94,De=Math.min(F/B.width,ge/B.height)*.94,Fe=w==="all"?Math.min(1,Math.max(.35,De)):Math.min(1,Math.max(.62,Pe)),aa=B.cards.find(At=>At.node.isRoot)??B.cards[0],re=B.width*Fe<=F?(F-B.width*Fe)/2:aa?F/2-(aa.x+aa.w/2)*Fe:16;y({x:re,y:16,scale:Fe})},[B]);(0,_e.useEffect)(()=>{if(o==="tree"&&A.length>0){let w=requestAnimationFrame(()=>H("comfortable"));return()=>cancelAnimationFrame(w)}},[o,e?.taskId,A.length,H]),(0,_e.useEffect)(()=>{x(null)},[e?.taskId]);let j=w=>{y(q=>{let F=Math.min(1.8,Math.max(.35,q.scale*w)),ge=f.current;if(!ge)return{...q,scale:F};let Pe=ge.clientWidth/2,De=ge.clientHeight/2;return{scale:F,x:Pe-(Pe-q.x)/q.scale*F,y:De-(De-q.y)/q.scale*F}})},Y=w=>{w.target.closest("button")||(b.current={x:w.clientX,y:w.clientY,vx:p.x,vy:p.y},w.currentTarget.setPointerCapture(w.pointerId))},ae=w=>{let q=b.current;q&&y(F=>({...F,x:q.vx+w.clientX-q.x,y:q.vy+w.clientY-q.y}))},W=w=>{if(!w.ctrlKey&&!w.metaKey){y(q=>({...q,x:q.x-w.deltaX,y:q.y-w.deltaY}));return}w.preventDefault(),j(w.deltaY<0?1.12:.89)},Z=(0,_e.useMemo)(()=>h?A.find(w=>w.id===h)??null:null,[h,A]),Q=(0,_e.useMemo)(()=>{let w=r==="all"?[...A]:A.filter(q=>q.role===r);return i==="cost"?w.sort((q,F)=>F.cost-q.cost||F.totalTokens-q.totalTokens):i==="tokens"?w.sort((q,F)=>F.totalTokens-q.totalTokens||F.cost-q.cost):i==="calls"&&w.sort((q,F)=>F.calls-q.calls||F.totalTokens-q.totalTokens),w},[A,r,i]);if(a&&!e)return(0,C.jsxs)("div",{className:"vf-empty",role:"status",children:[(0,C.jsx)(ye,{className:"vf-spin",size:24}),(0,C.jsx)("p",{children:"\u6B63\u5728\u805A\u5408\u9879\u76EE\u4F1A\u8BDD\u8D39\u7528\u2026"})]});if(t&&!e)return(0,C.jsxs)("div",{className:"vf-empty",children:[(0,C.jsx)(wt,{size:26}),(0,C.jsx)("strong",{children:"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u8D39\u7528\u7EDF\u8BA1"}),(0,C.jsx)("p",{children:t}),(0,C.jsxs)("button",{type:"button",className:"vf-text-button",onClick:l,children:[(0,C.jsx)(ct,{size:13})," \u91CD\u8BD5"]})]});if(!e||A.length===0)return(0,C.jsxs)("div",{className:"vf-empty",children:[(0,C.jsx)(wt,{size:26}),(0,C.jsx)("strong",{children:"\u6682\u65E0\u4F1A\u8BDD\u8D39\u7528\u8BB0\u5F55"}),(0,C.jsx)("p",{children:"\u4EFB\u52A1\u542F\u52A8\u5E76\u4EA7\u751F\u6A21\u578B\u8C03\u7528\u540E\uFF0C\u8FD9\u91CC\u4F1A\u6309\u5BF9\u8BDD\u5C55\u793A Token \u7528\u91CF\u4E0E\u82B1\u8D39\u3002"})]});let $=e.totals,Be=$.cost>0,O=Math.max(...A.map(w=>w.costShare),.001),le=Math.max(...A.map(w=>w.tokenShare),.001),ve=Math.max(0,$.totalCostWithPlan-$.apiCost);return(0,C.jsxs)("div",{className:"vf-cost-root",children:[(0,C.jsxs)("section",{className:"vf-cost-hero","aria-label":"\u9879\u76EE\u603B\u8D39\u7528",children:[(0,C.jsxs)("div",{className:"vf-cost-hero-top",children:[(0,C.jsxs)("div",{className:"vf-cost-total-block",children:[(0,C.jsxs)("span",{className:"vf-cost-eyebrow",children:[(0,C.jsx)(wt,{size:12}),"\u9879\u76EE\u603B\u82B1\u8D39",!e.meterAvailable&&(0,C.jsx)("em",{className:"vf-cost-warn-pill",children:"\u672A\u68C0\u6D4B\u5230 cost-meter \u8D26\u672C"}),e.meterAvailable&&$.unpricedSessionCount>0&&(0,C.jsxs)("em",{className:"vf-cost-muted-pill",title:"\u90E8\u5206\u5BF9\u8BDD\u4F7F\u7528\u4E86\u514D\u8D39\u6216\u672A\u914D\u7F6E\u5355\u4EF7\u7684\u6A21\u578B",children:["\u542B ",$.unpricedSessionCount," \u4E2A\u672A\u5B9A\u4EF7\u4F1A\u8BDD"]})]}),(0,C.jsxs)("div",{className:"vf-cost-total-row",children:[(0,C.jsx)("strong",{className:"vf-cost-total-amount",children:$.cost>0?je($.cost,E):e.meterAvailable?`${E}0.00`:"\u2014"}),ve>1e-4&&(0,C.jsxs)("span",{className:"vf-cost-plan-split",children:["API ",je($.apiCost,E)," \xB7 Plan"," ",je(ve,E)]})]})]}),(0,C.jsxs)("div",{className:"vf-cost-kpis",children:[(0,C.jsxs)("div",{className:"vf-cost-kpi",children:[(0,C.jsx)("span",{children:"\u603B Token"}),(0,C.jsx)("b",{children:Wa($.totalTokens)})]}),(0,C.jsxs)("div",{className:"vf-cost-kpi",children:[(0,C.jsx)("span",{children:"\u7F13\u5B58\u547D\u4E2D"}),(0,C.jsx)("b",{children:ur($.cacheHitRate)})]}),(0,C.jsxs)("div",{className:"vf-cost-kpi",children:[(0,C.jsx)("span",{children:"\u5BF9\u8BDD\u6570"}),(0,C.jsx)("b",{children:$.sessionCount})]}),(0,C.jsxs)("div",{className:"vf-cost-kpi",children:[(0,C.jsx)("span",{children:"\u6A21\u578B\u8C03\u7528"}),(0,C.jsx)("b",{children:$.calls.toLocaleString("zh-CN")})]})]}),(0,C.jsxs)("div",{className:"vf-cost-toolbar-actions",children:[(0,C.jsxs)("div",{className:"vf-mode",role:"group","aria-label":"\u8D39\u7528\u89C6\u56FE\u5207\u6362",children:[(0,C.jsx)("button",{type:"button","aria-label":"\u6811\u72B6\u56FE","aria-pressed":o==="tree",className:o==="tree"?"is-active":"",onClick:()=>n("tree"),title:"\u4F1A\u8BDD\u6811\u72B6\u56FE",children:(0,C.jsx)(zs,{size:13})}),(0,C.jsx)("button",{type:"button","aria-label":"\u660E\u7EC6\u8868","aria-pressed":o==="list",className:o==="list"?"is-active":"",onClick:()=>n("list"),title:"\u4F1A\u8BDD\u8D39\u7528\u6392\u884C",children:(0,C.jsx)(jo,{size:13})})]}),I>0&&(0,C.jsx)("button",{type:"button",className:`vf-cost-chip-btn ${S?"is-active":""}`,onClick:()=>c(w=>!w),title:S?"\u5DF2\u9690\u85CF 0 Token \u7684\u7A7A\u5B50\u4F1A\u8BDD\uFF0C\u70B9\u51FB\u663E\u793A\u5168\u90E8":"\u70B9\u51FB\u9690\u85CF 0 Token \u7684\u7A7A\u5B50\u4F1A\u8BDD",children:S?`\u5DF2\u9690\u85CF ${I} \u4E2A\u7A7A\u4F1A\u8BDD`:`\u9690\u85CF\u7A7A\u4F1A\u8BDD (${I})`}),e.byModel.length>0&&(0,C.jsxs)("button",{type:"button",className:`vf-cost-chip-btn ${L?"is-active":""}`,onClick:()=>v(w=>!w),"aria-expanded":L,children:[(0,C.jsx)(bl,{size:12}),"\u6A21\u578B (",e.byModel.length,")",L?(0,C.jsx)(xl,{size:12}):(0,C.jsx)(Qt,{size:12})]}),(0,C.jsx)("button",{type:"button",className:"vf-icon-button vf-cost-refresh","aria-label":"\u5237\u65B0\u8D39\u7528",title:"\u5237\u65B0\u8D39\u7528\u7EDF\u8BA1",onClick:l,children:(0,C.jsx)(ct,{size:12,className:a?"vf-spin":""})})]})]}),e.byRole.length>0&&(0,C.jsxs)("div",{className:"vf-cost-dist",children:[(0,C.jsx)("div",{className:"vf-cost-dist-bar","aria-hidden":"true",children:e.byRole.map(w=>{let q=Be?w.costShare:w.tokenShare;if(q<=0)return null;let F=pt[w.role]??pt.subagent;return(0,C.jsx)("span",{className:`vf-cost-dist-seg tone-${F.tone}`,style:{width:`${Math.max(q*100,1.5)}%`},title:`${F.label} (${w.count}): ${Wa(w.totalTokens)} \xB7 ${je(w.cost,E)} (${ur(q)})`},w.role)})}),(0,C.jsx)("div",{className:"vf-cost-dist-legend",children:e.byRole.map(w=>{let q=pt[w.role]??pt.subagent,F=r===w.role&&o==="list";return(0,C.jsxs)("button",{type:"button",className:`vf-cost-legend-item ${F?"is-active":""}`,onClick:()=>{o==="list"?s(ge=>ge===w.role?"all":w.role):(n("list"),s(w.role))},title:"\u70B9\u51FB\u7B5B\u9009\u8BE5\u89D2\u8272\u7684\u5BF9\u8BDD\u660E\u7EC6",children:[(0,C.jsx)("i",{className:`tone-${q.tone}`}),(0,C.jsx)("span",{children:q.label}),(0,C.jsx)("small",{children:w.count}),(0,C.jsx)("b",{children:w.cost>0?je(w.cost,E):Wa(w.totalTokens)})]},w.role)})})]}),L&&e.byModel.length>0&&(0,C.jsx)("div",{className:"vf-cost-models-strip",children:e.byModel.map(w=>(0,C.jsxs)("div",{className:"vf-cost-model-pill",title:w.key,children:[(0,C.jsxs)("span",{className:"vf-cost-model-pill-name",children:[(0,C.jsx)("b",{children:w.model}),w.provider&&(0,C.jsx)("small",{children:w.provider})]}),(0,C.jsxs)("span",{className:"vf-cost-model-pill-val",children:[Wa(w.totalTokens)," \xB7"," ",(0,C.jsx)("strong",{children:w.priced?je(w.cost,E):"\u672A\u5B9A\u4EF7"})]})]},w.key))})]}),o==="tree"?(0,C.jsxs)("div",{ref:f,className:"vf-cost-canvas",onPointerDown:Y,onPointerMove:ae,onPointerUp:()=>{b.current=null},onPointerCancel:()=>{b.current=null},onWheel:W,children:[(0,C.jsxs)("div",{className:"vf-cost-stage",style:{width:B.width,height:B.height,transform:`translate(${p.x}px, ${p.y}px) scale(${p.scale})`},children:[(0,C.jsx)("svg",{className:"vf-cost-edges",width:B.width,height:B.height,"aria-hidden":"true",children:B.edges.map(w=>{let q=!!P&&z.has(w.sourceId)&&z.has(w.targetId),F=!!P&&!q;return(0,C.jsx)("path",{d:w.path,className:`vf-cost-edge tone-${w.tone}${q?" is-hot":""}${F?" is-dim":""}`},w.id)})}),B.cards.map(({node:w,x:q,y:F,w:ge,h:Pe})=>{let De=pt[w.role]??pt.subagent,Fe=Be&&w.priced,aa=Fe?w.costShare:w.tokenShare,re=Fe?O:le,el=Math.min(100,Math.max(aa>0?5:0,aa/re*100)),At=h===w.id,po=!!P&&!z.has(w.id),qa=w.byModel[0]?.model,Mt=xp(w.durationMs),rn=Mt!=="\u2014"&&w.calls>0?`${Mt} \xB7 ${w.calls} \u6B65`:Mt!=="\u2014"?Mt:w.calls>0?`${w.calls} \u6B65`:"\u2014";return(0,C.jsxs)("button",{type:"button",className:`vf-cost-card tone-${De.tone}${w.isRoot?" is-root":""}${At?" is-selected":""}${po?" is-dim":""}`,style:{left:q,top:F,width:ge,height:Pe},onClick:()=>x(hr=>hr===w.id?null:w.id),onMouseEnter:()=>d(w.id),onMouseLeave:()=>d(null),title:`${w.title}${w.subtitle?`
${w.subtitle}`:""}${qa?`
\u6A21\u578B: ${qa}`:""}`,children:[(0,C.jsxs)("div",{className:"vf-cost-card-head",children:[(0,C.jsx)("span",{className:`vf-cost-card-badge tone-${De.tone}`,children:w.badge}),(0,C.jsx)("i",{className:`vf-cost-status-dot s-${w.live?"running":w.status}`,"aria-hidden":"true"}),(0,C.jsx)("span",{className:"vf-cost-card-title",children:w.title}),w.isRoot&&(0,C.jsx)("span",{className:"vf-cost-card-tag",children:"\u4E3B\u5BF9\u8BDD"}),!w.isRoot&&w.live&&(0,C.jsx)("span",{className:"vf-cost-card-tag is-live",children:"\u8FD0\u884C\u4E2D"})]}),(0,C.jsxs)("div",{className:"vf-cost-card-metric",children:[(0,C.jsx)("strong",{children:Wa(w.totalTokens)}),w.priced?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("span",{className:"vf-cost-dot-sep",children:"\xB7"}),(0,C.jsx)("span",{className:"vf-cost-card-money",children:je(w.cost,E)})]}):w.totalTokens>0?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("span",{className:"vf-cost-dot-sep",children:"\xB7"}),(0,C.jsx)("span",{className:"vf-cost-card-unpriced",children:"\u672A\u5B9A\u4EF7"})]}):null]}),(0,C.jsx)("div",{className:"vf-cost-card-bar","aria-hidden":"true",children:(0,C.jsx)("span",{className:`tone-${De.tone}${!Fe&&Be?" is-muted-bar":""}`,style:{width:`${el}%`}})}),(0,C.jsxs)("div",{className:"vf-cost-card-foot",children:[(0,C.jsx)("span",{children:rn}),aa>0&&(0,C.jsxs)("span",{className:`vf-cost-card-share tone-${De.tone}${!Fe&&Be?" is-token-share":""}`,title:Fe?"\u5360\u9879\u76EE\u603B\u82B1\u8D39\u6BD4\u4F8B":"\u5360\u9879\u76EE\u603B Token \u6BD4\u4F8B",children:[ur(aa),!Fe&&Be?" tok":""]})]})]},w.id)})]}),(0,C.jsx)("div",{className:"vf-map-hint",children:"\u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u51FB\u5361\u7247\u67E5\u770B\u660E\u7EC6"}),(0,C.jsxs)("div",{className:"vf-zoom","aria-label":"\u753B\u5E03\u7F29\u653E\u63A7\u5236",children:[(0,C.jsx)("button",{type:"button","aria-label":"\u7F29\u5C0F",onClick:()=>j(.86),children:(0,C.jsx)(Zo,{size:13})}),(0,C.jsxs)("span",{children:[Math.round(p.scale*100),"%"]}),(0,C.jsx)("button",{type:"button","aria-label":"\u653E\u5927",onClick:()=>j(1.16),children:(0,C.jsx)(Ko,{size:13})}),(0,C.jsx)("button",{type:"button","aria-label":"\u9002\u914D\u89C6\u56FE",onClick:()=>H("all"),title:"\u5168\u5C40\u9002\u914D",children:(0,C.jsx)(Yo,{size:13})}),(0,C.jsx)("button",{type:"button","aria-label":"\u91CD\u7F6E\u89C6\u56FE",onClick:()=>H("comfortable"),title:"\u5C45\u4E2D\u590D\u539F",children:(0,C.jsx)(Fo,{size:13})})]})]}):(0,C.jsxs)("div",{className:"vf-cost-list-wrap",children:[(0,C.jsxs)("div",{className:"vf-cost-list-controls",children:[(0,C.jsx)("div",{className:"vf-cost-filter-pills",children:[{id:"all",label:`\u5168\u90E8 (${A.length})`},...e.byRole.map(w=>({id:w.role,label:`${(pt[w.role]??pt.subagent).label} (${w.count})`}))].map(w=>(0,C.jsx)("button",{type:"button",className:r===w.id?"is-active":"",onClick:()=>s(w.id),children:w.label},w.id))}),(0,C.jsxs)("select",{className:"vf-filter","aria-label":"\u6392\u5E8F\u65B9\u5F0F",value:i,onChange:w=>m(w.target.value),children:[(0,C.jsx)("option",{value:"cost",children:"\u6309\u82B1\u8D39\u964D\u5E8F"}),(0,C.jsx)("option",{value:"tokens",children:"\u6309 Token \u964D\u5E8F"}),(0,C.jsx)("option",{value:"calls",children:"\u6309\u8C03\u7528\u6B21\u6570"}),(0,C.jsx)("option",{value:"order",children:"\u6309\u5C42\u7EA7\u987A\u5E8F"})]})]}),(0,C.jsx)("div",{className:"vf-cost-list",children:Q.map(w=>{let q=pt[w.role]??pt.subagent,F=Be&&w.priced,ge=F?w.costShare:w.tokenShare,Pe=F?O:le,De=Math.min(100,Math.max(ge>0?3:0,ge/Pe*100)),Fe=h===w.id;return(0,C.jsxs)("button",{type:"button",className:`vf-cost-list-row${Fe?" is-selected":""}`,onClick:()=>x(aa=>aa===w.id?null:w.id),children:[(0,C.jsx)("span",{className:`vf-cost-card-badge tone-${q.tone}`,children:w.badge}),(0,C.jsxs)("div",{className:"vf-cost-list-main",children:[(0,C.jsxs)("div",{className:"vf-cost-list-title",children:[(0,C.jsx)("strong",{children:w.title}),w.byModel[0]&&(0,C.jsx)("small",{className:"vf-cost-model-tag",children:w.byModel[0].model})]}),w.subtitle&&(0,C.jsx)("div",{className:"vf-cost-list-sub",children:w.subtitle}),(0,C.jsxs)("div",{className:"vf-cost-list-bar-row",children:[(0,C.jsx)("span",{className:"vf-cost-list-bar",children:(0,C.jsx)("i",{className:`tone-${q.tone}`,style:{width:`${De}%`}})}),(0,C.jsxs)("small",{children:[xp(w.durationMs)," \xB7 ",w.calls," \u6B65 \xB7 \u7F13\u5B58"," ",ur(w.cacheHitRate)]})]})]}),(0,C.jsxs)("div",{className:"vf-cost-list-nums",children:[(0,C.jsx)("strong",{className:w.priced?"is-money":"is-unpriced",children:w.priced?je(w.cost,E):"\u672A\u5B9A\u4EF7"}),(0,C.jsxs)("span",{children:[Wa(w.totalTokens)," \xB7 ",ur(ge)]})]})]},w.id)})})]}),Z&&(0,C.jsx)(fS,{node:Z,report:e,onClose:()=>x(null)})]})}var co=V(He(),1);var N=V(te(),1);function dS(e){let a=Date.parse(e);return Number.isNaN(a)?"--:--":new Date(a).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1})}function k0(e){let a=Date.parse(e);return Number.isNaN(a)?"\u2014":new Date(a).toLocaleString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1})}function cS(e){let a=Date.parse(e);return Number.isNaN(a)?"":new Date(a).toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"})}function T0(e){if(e==null||!Number.isFinite(e)||e<0)return"\u2014";let a=Math.floor(e/1e3),t=Math.floor(a/3600),l=Math.floor(a%3600/60),o=a%60;return t>0?`${t}h ${l}m`:l>0?`${l}m ${o}s`:`${o}s`}function Ku(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}K`:String(Math.round(e))}var A0={running:"\u8FDB\u884C\u4E2D",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u5F02\u5E38\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",done:"\u5DF2\u5B8C\u6210",cancelled:"\u5DF2\u7EC8\u6B62",idle:"\u672A\u6784\u5EFA",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u73AF\u5883\u963B\u585E",failed:"\u6784\u5EFA\u5931\u8D25"};function M0({report:e,loading:a,error:t,onRefresh:l,onJumpFinding:o,onJumpIntent:n}){let[r,s]=(0,co.useState)("important"),[i,m]=(0,co.useState)(!1),[h,x]=(0,co.useState)(null),g=(0,co.useMemo)(()=>{if(!e?.items)return[];let v=e.items.filter(S=>r==="important"?S.important:r==="errors"?S.severity==="error"||S.kind.includes("pause")||S.kind==="recovered_stale_owner":r==="findings"?S.category==="finding"||S.category==="review":r==="env_budget"?S.category==="environment"||S.category==="budget":!0);return i?[...v].reverse():v},[e,r,i]),d=e?.createdAt?Date.parse(e.createdAt):e?.items[0]?Date.parse(e.items[0].at):NaN;if(a&&!e)return(0,N.jsxs)("div",{className:"vf-empty",role:"status",children:[(0,N.jsx)(ye,{className:"vf-spin",size:24}),(0,N.jsx)("p",{children:"\u6B63\u5728\u751F\u6210\u4EFB\u52A1\u8FD0\u884C\u65F6\u95F4\u7EBF\u2026"})]});if(t&&!e)return(0,N.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,N.jsx)(Jt,{size:15}),(0,N.jsxs)("span",{children:[(0,N.jsx)("b",{children:"\u65E0\u6CD5\u52A0\u8F7D\u65F6\u95F4\u7EBF"}),t]}),(0,N.jsx)("button",{onClick:l,children:"\u91CD\u8BD5"})]});if(!e)return(0,N.jsxs)("div",{className:"vf-empty",children:[(0,N.jsx)(Ct,{size:28}),(0,N.jsx)("strong",{children:"\u6682\u65E0\u65F6\u95F4\u7EBF\u6570\u636E"}),(0,N.jsx)("p",{children:"\u9009\u4E2D\u4E00\u4E2A\u4EFB\u52A1\u540E\uFF0C\u53EF\u5728\u6B64\u6309\u65F6\u95F4\u987A\u5E8F\u56DE\u6EAF\u5B83\u7684\u5B8C\u6574\u8FD0\u884C\u5386\u7A0B\u3002"})]});let L="";return(0,N.jsxs)("div",{className:"vf-timeline",children:[(0,N.jsxs)("div",{className:"vf-tl-summary",children:[(0,N.jsxs)("div",{className:"vf-tl-stat",children:[(0,N.jsx)("span",{children:"\u603B\u5386\u65F6"}),(0,N.jsx)("strong",{children:T0(e.durationMs)})]}),(0,N.jsxs)("div",{className:"vf-tl-stat",children:[(0,N.jsx)("span",{children:"\u5173\u952E\u91CC\u7A0B\u7891"}),(0,N.jsxs)("strong",{children:[e.summary.importantCount,(0,N.jsxs)("small",{children:["\u5171 ",e.summary.totalItems," \u9879"]})]})]}),(0,N.jsxs)("div",{className:`vf-tl-stat${e.summary.errorCount>0?" is-danger":""}`,children:[(0,N.jsx)("span",{children:"\u5F02\u5E38 / \u6682\u505C"}),(0,N.jsxs)("strong",{children:[e.summary.errorCount," / ",e.summary.pauseCount]})]}),(0,N.jsxs)("div",{className:"vf-tl-stat",children:[(0,N.jsx)("span",{children:"\u7D2F\u8BA1\u8D39\u7528"}),(0,N.jsx)("strong",{children:e.summary.totalCost!=null&&e.summary.totalCost>0?je(e.summary.totalCost,e.symbol):`${Ku(e.summary.totalTokens)} tok`})]})]}),(0,N.jsxs)("div",{className:"vf-tl-toolbar",children:[(0,N.jsx)("div",{className:"vf-tl-filters",role:"group","aria-label":"\u65F6\u95F4\u7EBF\u7B5B\u9009",children:[{id:"important",label:`\u5173\u952E\u8109\u7EDC (${e.summary.importantCount})`},{id:"all",label:`\u5168\u90E8 (${e.summary.totalItems})`},{id:"errors",label:`\u5F02\u5E38\u4E0E\u6682\u505C (${e.summary.errorCount+e.summary.pauseCount})`},{id:"findings",label:"\u53D1\u73B0\u4E0E\u5BA1\u6838"},{id:"env_budget",label:"\u73AF\u5883\u4E0E\u9884\u7B97"}].map(v=>(0,N.jsx)("button",{type:"button",className:r===v.id?"is-active":"",onClick:()=>s(v.id),children:v.label},v.id))}),(0,N.jsxs)("div",{className:"vf-tl-controls",children:[(0,N.jsxs)("button",{type:"button",className:"vf-tl-ctrl-btn",title:i?"\u5F53\u524D\u4E3A\u5012\u5E8F\uFF0C\u70B9\u51FB\u5207\u6362\u4E3A\u6B63\u5E8F":"\u5F53\u524D\u4E3A\u6B63\u5E8F\uFF0C\u70B9\u51FB\u5207\u6362\u4E3A\u5012\u5E8F",onClick:()=>m(v=>!v),children:[(0,N.jsx)(Is,{size:12}),i?"\u6700\u65B0\u5728\u524D":"\u6309\u65F6\u95F4\u6B63\u5E8F"]}),(0,N.jsx)("button",{type:"button",className:"vf-tl-ctrl-btn","aria-label":"\u5237\u65B0\u65F6\u95F4\u7EBF",onClick:l,children:(0,N.jsx)(ct,{size:12,className:a?"vf-spin":""})})]})]}),t&&(0,N.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,N.jsx)(Jt,{size:14}),(0,N.jsxs)("span",{children:[(0,N.jsx)("b",{children:"\u5237\u65B0\u65F6\u95F4\u7EBF\u5931\u8D25"}),t]})]}),g.length?(0,N.jsx)("ol",{className:"vf-tl-list","aria-label":"\u4EFB\u52A1\u8FD0\u884C\u65F6\u95F4\u7EBF",children:g.map(v=>{let S=cS(v.at),c=S&&S!==L;S&&(L=S);let f=h===v.id,p=Date.parse(v.at),y=!Number.isNaN(d)&&!Number.isNaN(p)?Math.max(0,p-d):null;return(0,N.jsxs)(co.default.Fragment,{children:[c&&(0,N.jsx)("li",{className:"vf-tl-day-divider","aria-hidden":"true",children:(0,N.jsx)("span",{children:S})}),(0,N.jsxs)("li",{className:`vf-tl-item sev-${v.severity}${f?" is-expanded":""}`,children:[(0,N.jsxs)("button",{type:"button",className:"vf-tl-row","aria-expanded":f,onClick:()=>x(b=>b===v.id?null:v.id),children:[(0,N.jsx)("time",{className:"vf-tl-clock",dateTime:v.at,title:k0(v.at),children:dS(v.at)}),(0,N.jsx)("span",{className:"vf-tl-rail","aria-hidden":"true",children:(0,N.jsx)("i",{className:`vf-tl-dot sev-${v.severity}`})}),(0,N.jsxs)("span",{className:"vf-tl-main",children:[(0,N.jsxs)("span",{className:"vf-tl-title-row",children:[(0,N.jsx)("strong",{children:v.title}),(0,N.jsxs)("span",{className:"vf-tl-chips",children:[v.error&&(0,N.jsxs)("span",{className:"vf-tl-chip is-error",children:[(0,N.jsx)(io,{size:10})," \u5F02\u5E38"]}),v.cost.cumulativeCost!=null?(0,N.jsxs)("span",{className:"vf-tl-chip is-cost",title:"\u7D2F\u8BA1\u8D39\u7528\u4E0E\u672C\u9636\u6BB5\u589E\u91CF",children:[(0,N.jsx)(wt,{size:10}),je(v.cost.cumulativeCost,v.cost.symbol),v.cost.deltaCost!=null&&v.cost.deltaCost>1e-4?` (+${je(v.cost.deltaCost,v.cost.symbol)})`:""]}):v.cost.deltaTokens>0?(0,N.jsxs)("span",{className:"vf-tl-chip is-tokens",children:["+",Ku(v.cost.deltaTokens)," tok"]}):null]})]}),v.summary&&(0,N.jsx)("span",{className:"vf-tl-summary-text",children:v.summary})]}),(0,N.jsx)("span",{className:"vf-tl-chevron",children:f?(0,N.jsx)(xl,{size:13}):(0,N.jsx)(Qt,{size:13})})]}),f&&(0,N.jsxs)("div",{className:"vf-tl-detail",children:[(0,N.jsxs)("div",{className:"vf-tl-detail-meta",children:[(0,N.jsxs)("span",{children:[(0,N.jsx)(Ct,{size:11})," ",k0(v.at)]}),y!==null&&(0,N.jsxs)("span",{children:["\u8DDD\u542F\u52A8 +",T0(y)]}),(0,N.jsxs)("span",{children:["\u4E8B\u4EF6 #",v.seq]})]}),v.error&&(0,N.jsxs)("div",{className:"vf-tl-error-box",role:"alert",children:[(0,N.jsx)("b",{children:"\u9519\u8BEF\u4E0E\u963B\u585E\u8BE6\u60C5"}),(0,N.jsx)("pre",{children:v.error})]}),(0,N.jsxs)("div",{className:"vf-tl-snapshot-grid",children:[(0,N.jsxs)("div",{children:[(0,N.jsx)("span",{children:"\u5F53\u65F6\u4EFB\u52A1\u72B6\u6001"}),(0,N.jsx)("b",{children:A0[v.snapshot.status]??v.snapshot.status})]}),(0,N.jsxs)("div",{children:[(0,N.jsx)("span",{children:"\u73AF\u5883\u72B6\u6001"}),(0,N.jsx)("b",{children:A0[v.snapshot.envStatus]??v.snapshot.envStatus})]}),(0,N.jsxs)("div",{children:[(0,N.jsx)("span",{children:"\u610F\u56FE\u8FDB\u5EA6"}),(0,N.jsxs)("b",{children:[v.snapshot.intentsDone," / ",v.snapshot.intentsTotal," \u5B8C\u6210",v.snapshot.intentsRunning>0?` (${v.snapshot.intentsRunning} \u8FDB\u884C\u4E2D)`:""]})]}),(0,N.jsxs)("div",{children:[(0,N.jsx)("span",{children:"\u6F0F\u6D1E\u53D1\u73B0"}),(0,N.jsxs)("b",{children:[v.snapshot.findingsTotal," \u6761\uFF08",v.snapshot.verifiedTotal," \u5DF2\u590D\u6838\uFF09"]})]}),(0,N.jsxs)("div",{children:[(0,N.jsx)("span",{children:"\u5DE5\u5177 / \u6A21\u578B\u8C03\u7528"}),(0,N.jsxs)("b",{children:[(0,N.jsx)(bl,{size:10})," ",v.snapshot.toolCalls," \u6B21 / ",v.snapshot.modelCalls," \u6B21"]})]}),(0,N.jsxs)("div",{children:[(0,N.jsx)("span",{children:"\u8D39\u7528\u53D8\u5316"}),(0,N.jsx)("b",{children:v.cost.cumulativeCost!=null?`${je(v.cost.cumulativeCost,v.cost.symbol)}\uFF08\u672C\u6BB5 +${je(v.cost.deltaCost??0,v.cost.symbol)}\uFF09`:`\u7D2F\u8BA1 ${Ku(v.cost.cumulativeTokens)} tok\uFF08\u672C\u6BB5 +${Ku(v.cost.deltaTokens)}\uFF09`})]})]}),(0,N.jsxs)("div",{className:"vf-tl-detail-actions",children:[v.refs?.findingId&&o&&(0,N.jsxs)("button",{type:"button",className:"vf-text-button",onClick:()=>o(v.refs.findingId),children:[(0,N.jsx)(Ua,{size:12})," \u67E5\u770B\u5BF9\u5E94\u6F0F\u6D1E\u53D1\u73B0 ",(0,N.jsx)(Zt,{size:12})]}),v.refs?.intentId&&n&&(0,N.jsxs)("button",{type:"button",className:"vf-text-button",onClick:()=>n(v.refs.intentId),children:["\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",(0,N.jsx)(Zt,{size:12})]})]}),v.detail!=null&&(0,N.jsxs)("details",{className:"vf-tl-raw",children:[(0,N.jsx)("summary",{children:"\u67E5\u770B\u539F\u59CB\u4E8B\u4EF6\u6570\u636E"}),(0,N.jsx)("pre",{children:JSON.stringify(v.detail,null,2)})]})]})]})]},v.id)})}):(0,N.jsxs)("div",{className:"vf-empty",children:[(0,N.jsx)(Ct,{size:26}),(0,N.jsx)("strong",{children:"\u5F53\u524D\u7B5B\u9009\u4E0B\u6682\u65E0\u4E8B\u4EF6"}),(0,N.jsx)("p",{children:"\u5207\u6362\u5230\u300C\u5168\u90E8\u300D\u53EF\u67E5\u770B\u5305\u62EC\u610F\u56FE\u6D3E\u53D1\u3001\u7ED3\u7B97\u5728\u5185\u7684\u5B8C\u6574\u6267\u884C\u8BB0\u5F55\u3002"})]})]})}var dr=V(He(),1);var X=V(te(),1),Ju=[{value:"pending",label:"\u5F85\u4EBA\u5DE5\u590D\u6838",shortLabel:"\u5F85\u590D\u6838",description:"\u5C1A\u672A\u8FDB\u884C\u4EBA\u5DE5\u5224\u65AD",tone:"neutral"},{value:"confirmed",label:"\u4EBA\u5DE5\u786E\u8BA4",shortLabel:"\u4EBA\u5DE5\u786E\u8BA4",description:"\u5DF2\u786E\u8BA4\u7ED3\u8BBA",tone:"success"},{value:"false_positive",label:"\u8BEF\u62A5",shortLabel:"\u8BEF\u62A5",description:"\u4EBA\u5DE5\u5224\u65AD\u7ED3\u8BBA\u4E0D\u6210\u7ACB",tone:"danger"},{value:"duplicate",label:"\u91CD\u590D",shortLabel:"\u91CD\u590D",description:"\u4E0E\u5DF2\u6709\u8BB0\u5F55\u91CD\u590D",tone:"muted"},{value:"insufficient_evidence",label:"\u8BC1\u636E\u4E0D\u8DB3",shortLabel:"\u8BC1\u636E\u4E0D\u8DB3",description:"\u5F53\u524D\u6750\u6599\u4E0D\u8DB3\u4EE5\u5224\u65AD",tone:"warning"},{value:"fixed",label:"\u5DF2\u4FEE\u590D",shortLabel:"\u5DF2\u4FEE\u590D",description:"\u95EE\u9898\u5DF2\u7ECF\u4FEE\u590D",tone:"indigo"},{value:"submitted",label:"\u5DF2\u63D0\u4EA4",shortLabel:"\u5DF2\u63D0\u4EA4",description:"\u5DF2\u63D0\u4EA4\u7ED9\u7EF4\u62A4\u8005",tone:"info"}],fr=Object.fromEntries(Ju.map(e=>[e.value,e])),bp={confirmed:0,submitted:1,fixed:2,pending:3,insufficient_evidence:4,duplicate:5,false_positive:6};function Ll(e){return e.humanReview?e.humanReview:e.humanVerified?{status:"confirmed",note:"",reviewedAt:e.humanVerifiedAt??null,history:e.humanVerifiedAt?[{at:e.humanVerifiedAt,fromStatus:"pending",toStatus:"confirmed",note:""}]:[]}:{status:"pending",note:"",reviewedAt:null,history:[]}}function D0({status:e,size:a=12}){switch(e){case"confirmed":return(0,X.jsx)(ft,{size:a});case"false_positive":return(0,X.jsx)(St,{size:a});case"duplicate":return(0,X.jsx)(As,{size:a});case"insufficient_evidence":return(0,X.jsx)(Ns,{size:a});case"fixed":return(0,X.jsx)(Xs,{size:a});case"submitted":return(0,X.jsx)(_s,{size:a});default:return(0,X.jsx)(Ct,{size:a})}}function yp({review:e}){let a=fr[e.status]??fr.pending,t=e.reviewedAt&&!Number.isNaN(Date.parse(e.reviewedAt))?new Date(e.reviewedAt).toLocaleString("zh-CN"):null;return(0,X.jsxs)("span",{className:`vf-hr-badge is-${e.status}`,title:t?`${a.label} \xB7 \u5BA1\u6838\u65F6\u95F4\uFF1A${t}`:`${a.label} \xB7 ${a.description}`,children:[(0,X.jsx)(D0,{status:e.status,size:11}),a.label]})}function N0({findings:e}){if(!e.length)return null;let a={pending:0,confirmed:0,false_positive:0,duplicate:0,insufficient_evidence:0,fixed:0,submitted:0};for(let r of e){let s=Ll(r).status;a[s]=(a[s]??0)+1}let t=e.length-a.pending,l=a.confirmed+a.fixed+a.submitted,o=t>0?`${(a.false_positive/t*100).toFixed(1)}%`:"\u2014",n=t>0?`${(l/t*100).toFixed(1)}%`:"\u2014";return(0,X.jsxs)("div",{className:"vf-hr-stats","aria-label":"\u4EBA\u5DE5\u5BA1\u6838\u7EDF\u8BA1",children:[(0,X.jsxs)("div",{className:"vf-hr-stat",children:[(0,X.jsx)("span",{children:"\u5DF2\u4EBA\u5DE5\u590D\u6838"}),(0,X.jsxs)("strong",{children:[t," / ",e.length]})]}),(0,X.jsxs)("div",{className:"vf-hr-stat is-success",children:[(0,X.jsx)("span",{children:"\u6709\u6548\u786E\u8BA4"}),(0,X.jsxs)("strong",{children:[l,(0,X.jsx)("small",{children:n})]})]}),(0,X.jsxs)("div",{className:"vf-hr-stat is-danger",children:[(0,X.jsx)("span",{children:"\u8BEF\u62A5\u7387"}),(0,X.jsxs)("strong",{children:[o,(0,X.jsxs)("small",{children:[a.false_positive," \u6761\u8BEF\u62A5"]})]})]}),(0,X.jsxs)("div",{className:"vf-hr-stat is-info",children:[(0,X.jsx)("span",{children:"\u5DF2\u63D0\u4EA4 / \u5DF2\u4FEE\u590D"}),(0,X.jsxs)("strong",{children:[a.submitted," / ",a.fixed]})]})]})}function Lp({finding:e,readOnly:a=!1,saving:t=!1,onSave:l}){let o=Ll(e),[n,r]=(0,dr.useState)(o.status),[s,i]=(0,dr.useState)(o.note),[m,h]=(0,dr.useState)(!1);(0,dr.useEffect)(()=>{r(o.status),i(o.note)},[e.id,o.status,o.note,o.reviewedAt]);let x=n!==o.status||s.trim()!==o.note.trim(),g=fr[n]??fr.pending,d=async()=>{a||t||!x||await l({status:n,note:s.trim()})};return(0,X.jsxs)("section",{className:"vf-hr-editor","aria-label":"\u4EBA\u5DE5\u5BA1\u6838\u7BA1\u7406",children:[(0,X.jsxs)("div",{className:"vf-hr-top-bar",children:[(0,X.jsxs)("div",{className:"vf-hr-select-group",children:[(0,X.jsx)("label",{className:"vf-hr-field-label",htmlFor:`hr-status-${e.id}`,children:"\u5BA1\u6838\u72B6\u6001"}),(0,X.jsxs)("div",{className:`vf-hr-select-wrap is-${n}`,children:[(0,X.jsx)("span",{className:"vf-hr-select-icon","aria-hidden":"true",children:(0,X.jsx)(D0,{status:n,size:13})}),(0,X.jsx)("select",{id:`hr-status-${e.id}`,className:"vf-hr-select",disabled:a||t,value:n,onChange:L=>r(L.target.value),children:Ju.map(L=>(0,X.jsxs)("option",{value:L.value,children:[L.label,"\uFF08",L.description,"\uFF09"]},L.value))})]}),(0,X.jsx)("span",{className:"vf-hr-status-desc",children:g.description})]}),o.reviewedAt&&(0,X.jsxs)("time",{className:"vf-hr-reviewed-at",dateTime:o.reviewedAt,children:["\u4E0A\u6B21\u5BA1\u6838\uFF1A",new Date(o.reviewedAt).toLocaleString("zh-CN")]})]}),a&&(0,X.jsxs)("p",{className:"vf-hr-readonly-note",children:[(0,X.jsx)(Kt,{size:12})," \u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F\uFF0C\u4E0D\u53EF\u4FEE\u6539\u4EBA\u5DE5\u5BA1\u6838\u72B6\u6001\u4E0E\u5907\u6CE8\u3002"]}),(0,X.jsxs)("div",{className:"vf-hr-note-field",children:[(0,X.jsxs)("label",{className:"vf-hr-field-label",htmlFor:`hr-note-${e.id}`,children:[(0,X.jsx)(so,{size:12})," \u4EBA\u5DE5\u5907\u6CE8"]}),(0,X.jsx)("textarea",{id:`hr-note-${e.id}`,rows:3,disabled:a||t,placeholder:"\u8BB0\u5F55\u590D\u73B0\u7ED3\u679C\u3001\u8BEF\u62A5\u7406\u7531\u3001\u5173\u8054\u91CD\u590D\u7F16\u53F7\u3001Issue/CVE \u63D0\u4EA4\u5355\u53F7\u6216\u4FEE\u590D commit\u2026\uFF08Ctrl+Enter \u5FEB\u6377\u4FDD\u5B58\uFF09",value:s,onChange:L=>i(L.target.value),onKeyDown:L=>{(L.ctrlKey||L.metaKey)&&L.key==="Enter"&&x&&!a&&!t&&(L.preventDefault(),d())}})]}),(0,X.jsxs)("div",{className:"vf-hr-editor-footer",children:[(0,X.jsxs)("button",{type:"button",className:"vf-text-button",onClick:()=>h(L=>!L),children:[(0,X.jsx)(Os,{size:12}),"\u4FEE\u6539\u5386\u53F2 (",o.history.length,")"]}),!a&&(0,X.jsxs)("div",{className:"vf-hr-editor-actions",children:[x&&(0,X.jsx)("button",{type:"button",className:"vf-hr-cancel-btn",disabled:t,onClick:()=>{r(o.status),i(o.note)},children:"\u8FD8\u539F"}),(0,X.jsxs)("button",{type:"button",className:"vf-hr-save-btn",disabled:t||!x,onClick:()=>void d(),children:[t?(0,X.jsx)(ye,{size:12,className:"vf-spin"}):(0,X.jsx)(ft,{size:12}),t?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5BA1\u6838"]})]})]}),m&&(0,X.jsx)("div",{className:"vf-hr-history",children:o.history.length?[...o.history].reverse().map((L,v)=>(0,X.jsxs)("div",{className:"vf-hr-history-item",children:[(0,X.jsxs)("div",{className:"vf-hr-history-top",children:[(0,X.jsxs)("span",{children:[(0,X.jsx)("b",{children:fr[L.fromStatus]?.label??L.fromStatus})," \u2192 ",(0,X.jsx)("b",{children:fr[L.toStatus]?.label??L.toStatus})]}),(0,X.jsx)("time",{children:new Date(L.at).toLocaleString("zh-CN")})]}),L.note&&(0,X.jsx)("p",{children:L.note})]},`${L.at}-${v}`)):(0,X.jsx)("p",{className:"vf-muted",children:"\u6682\u65E0\u4EBA\u5DE5\u5BA1\u6838\u4FEE\u6539\u8BB0\u5F55\u3002"})})]})}function Sp(e){let a=`task:${e.taskId}`,t=[{id:a,kind:"goal",title:e.title||e.goal,status:e.status,raw:null,x:0,y:0},...e.intents.map(v=>({id:v.id,kind:"intent",title:v.summary,status:v.status,raw:v,x:0,y:0})),...e.facts.map(v=>({id:v.id,kind:"fact",title:v.summary,status:v.confidence||"observed",raw:v,x:0,y:0})),...e.findings.map(v=>({id:v.id,kind:"finding",title:v.title,status:v.status,raw:v,x:0,y:0}))],l=new Set(t.map(v=>v.id)),o=[],n=(v,S,c)=>{v!==S&&l.has(v)&&l.has(S)&&!o.some(f=>f.source===v&&f.target===S)&&o.push({source:v,target:S,label:c})};for(let v of e.intents){v.parentIds?.length||n(a,v.id,"\u89C4\u5212");for(let S of v.parentIds??[])n(S,v.id,"\u6D3E\u751F")}for(let v of e.facts)v.intentId&&n(v.intentId,v.id,"\u4EA7\u51FA");for(let v of e.findings)v.intentId&&n(v.intentId,v.id,"\u53D1\u73B0");let r=new Set(e.facts.map(v=>v.id));for(let v of e.findings)for(let S of v.factIds??[])r.has(S)&&n(S,v.id,"\u652F\u6491");for(let v of e.edges??[])n(v.src??v.source??"",v.dst??v.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[v.rel??""]??v.rel??"\u5173\u8054");let s=new Map,i=(v,S)=>{if(s.has(v))return s.get(v);if(S.has(v))return 0;let c=new Set(S).add(v),f=o.filter(y=>y.target===v&&!c.has(y.source)),p=f.length?Math.max(...f.map(y=>i(y.source,c)))+1:0;return s.set(v,p),p};t.forEach(v=>i(v.id,new Set));let m=Math.max(0,...s.values());t.filter(v=>v.kind==="finding"&&!o.some(S=>S.source===v.id||S.target===v.id)).forEach(v=>s.set(v.id,m+1));let h=new Map;t.forEach(v=>{let S=s.get(v.id)??0;h.set(S,[...h.get(S)??[],v])});let g=140+(Math.max(1,...[...h.values()].map(v=>v.length))-1)*120,d=new Map(t.map(v=>[v.id,v])),L=v=>{let S=o.filter(c=>c.target===v.id).map(c=>d.get(c.source));return S.length?S.reduce((c,f)=>c+f.y+92/2,0)/S.length:g/2};return[...h].sort(([v],[S])=>v-S).forEach(([v,S])=>{S.sort((c,f)=>L(c)-L(f)),S.forEach((c,f)=>{c.x=24+v*232,c.y=(g-(92+(S.length-1)*120))/2+f*120})}),{nodes:t,edges:o,width:216+Math.max(0,...h.keys())*232,height:g}}function R0(e,a){let t=new Set,l=(o,n)=>{let r=new Set([o]),s=[o];for(;s.length;){let i=s.shift();for(let m of a){if(m[n]!==i)continue;let h=m[n==="source"?"target":"source"];r.has(h)||(r.add(h),t.add(h),s.push(h))}}};return e&&(t.add(e),l(e,"source"),l(e,"target")),t}var Cl=V(He(),1);var cr=V(He(),1);var z0=V(He(),1),E0="vulfinder:consolePlacement";function Qs(e){return e==="both"||e==="center"||e==="sidebar"}function pS(e){return Qs(e)?e:"both"}function mS(){try{if(typeof window<"u"&&window.localStorage){let e=window.localStorage.getItem(E0);if(Qs(e))return e}}catch{}return"both"}function vS(e){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(E0,e)}catch{}}var tn=mS(),Cp=new Set,Zs=null,kt={getSnapshot(){return tn},subscribe(e){return Cp.add(e),()=>{Cp.delete(e)}},set(e){let a=pS(e);if(vS(a),a!==tn){tn=a;for(let t of[...Cp])t()}return tn},syncFromServer(){return typeof fetch!="function"?Promise.resolve(tn):Zs||(Zs=fetch("/vulfinder/api/settings",{cache:"no-store"}).then(e=>e.ok?e.json():null).then(e=>e&&Qs(e.consolePlacement)?kt.set(e.consolePlacement):tn).catch(()=>tn).finally(()=>{Zs=null}),Zs)}};function O0(){return(0,z0.useSyncExternalStore)(kt.subscribe,kt.getSnapshot,kt.getSnapshot)}var mt=V(te(),1),B0=[{value:"both",title:"\u540C\u65F6\u663E\u793A\uFF08\u4E2D\u95F4\u5BF9\u8BDD\u533A + \u53F3\u4FA7\u8FB9\u680F\uFF09",desc:"\u5728\u5BF9\u8BDD\u533A\u4E0A\u65B9\u6807\u7B7E\u680F\uFF08\u5BF9\u8BDD / \u8F68\u8FF9 / \u6F0F\u6D1E\u63A7\u5236\u53F0\uFF09\u4E0E\u53F3\u4FA7\u8FB9\u680F\u540C\u65F6\u4FDD\u7559\u5165\u53E3\uFF0C\u968F\u65F6\u6309\u9700\u5207\u6362\u3002"},{value:"center",title:"\u4EC5\u4E2D\u95F4\u5BF9\u8BDD\u533A\uFF08\u4E0A\u65B9\u6807\u7B7E\u5207\u6362\uFF09",desc:"\u4EC5\u5728\u4E2D\u95F4\u5BF9\u8BDD\u533A\u4E0A\u65B9\u6807\u7B7E\u680F\u663E\u793A\u300C\u6F0F\u6D1E\u63A7\u5236\u53F0\u300D\uFF0C\u9690\u85CF\u53F3\u4FA7\u8FB9\u680F\u5165\u53E3\u4EE5\u91CA\u653E\u4FA7\u680F\u5BBD\u5EA6\u3002"},{value:"sidebar",title:"\u4EC5\u53F3\u4FA7\u8FB9\u680F",desc:"\u4EC5\u4FDD\u7559\u539F\u6709\u7684\u53F3\u4FA7\u8FB9\u680F\u300C\u6F0F\u6D1E\u63A7\u5236\u53F0\u300D\u65B9\u6848\uFF0C\u4E0D\u5728\u4E2D\u95F4\u5BF9\u8BDD\u533A\u4E0A\u65B9\u663E\u793A\u6807\u7B7E\u3002"}];function H0({source:e,onSaved:a}){let t=O0(),[l,o]=(0,cr.useState)(!1),[n,r]=(0,cr.useState)(""),[s,i]=(0,cr.useState)("");(0,cr.useEffect)(()=>{let h=!1;return e.settings().then(x=>{!h&&Qs(x.consolePlacement)&&kt.set(x.consolePlacement)}).catch(()=>{}),()=>{h=!0}},[e]);let m=async h=>{if(l||h===t)return;let x=t;o(!0),i(""),r(""),kt.set(h);try{let g=await e.configurePlacement(h);kt.set(g.consolePlacement);let d=B0.find(L=>L.value===g.consolePlacement)?.title??g.consolePlacement;r(`\u5DF2\u5207\u6362\u4E3A\u300C${d}\u300D\uFF0C\u5F53\u524D\u754C\u9762\u5DF2\u5373\u65F6\u751F\u6548\u3002`),a?.()}catch(g){kt.set(x),i(g.message||"\u4FDD\u5B58\u663E\u793A\u4F4D\u7F6E\u5931\u8D25")}finally{o(!1)}};return(0,mt.jsxs)("div",{className:"vf-settings-form",children:[(0,mt.jsx)("div",{className:"vf-settings-section-head",children:(0,mt.jsx)("h3",{children:"\u63A7\u5236\u53F0\u663E\u793A\u4F4D\u7F6E"})}),(0,mt.jsx)("p",{className:"vf-settings-hint",children:"\u9009\u62E9\u300C\u6F0F\u6D1E\u63A7\u5236\u53F0\u300D\u5728 DeepSeek Harness \u4E2D\u7684\u6302\u8F7D\u4F4D\u7F6E\u3002\u5207\u6362\u540E\u65E0\u9700\u91CD\u542F\u5BA2\u6237\u7AEF\u5373\u53EF\u7ACB\u5373\u751F\u6548\u3002"}),(0,mt.jsx)("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u63A7\u5236\u53F0\u663E\u793A\u4F4D\u7F6E",children:B0.map(h=>{let x=t===h.value;return(0,mt.jsxs)("button",{type:"button",role:"radio","aria-checked":x,disabled:l,className:`vf-settings-preset ${x?"is-active":""}`,onClick:()=>void m(h.value),children:[(0,mt.jsx)("strong",{children:h.title}),(0,mt.jsx)("span",{children:h.desc})]},h.value)})}),n&&(0,mt.jsx)("p",{className:"vf-settings-success",role:"status",children:n}),s&&(0,mt.jsx)("p",{className:"vf-settings-error",role:"alert",children:s})]})}var Wt=V(He(),1);var wa=V(He(),1);var _=V(te(),1),U0="vulfinder.storage.reminderDays",q0=[0,7,30,90,180],ln=(e,a)=>{if(a&&!e)return"\u672A\u80FD\u7EDF\u8BA1";let t=e>0?Math.min(4,Math.floor(Math.log(e)/Math.log(1024))):0,l=(e/1024**t).toLocaleString("zh-CN",{maximumFractionDigits:1});return(a?"\u81F3\u5C11 ":"")+l+" "+["B","KiB","MiB","GiB","TiB"][t]};function gS({usage:e,demo:a}){let[t,l]=(0,wa.useState)(()=>{if(a)return 30;try{let m=Number(localStorage.getItem(U0)??30);if(q0.includes(m))return m}catch{}return 30}),[o,n]=(0,wa.useState)(!1),{trash:r}=e,s=e.measuredAt-t*864e5,i=m=>{if(l(m),!a)try{localStorage.setItem(U0,String(m)),n(!1)}catch{n(!0)}};return(0,_.jsxs)("div",{className:"vf-retention",children:[(0,_.jsxs)("label",{children:["\u4FDD\u7559\u63D0\u9192",(0,_.jsx)("select",{className:"vf-settings-input",value:t,onChange:m=>i(Number(m.target.value)),children:q0.map(m=>(0,_.jsx)("option",{value:m,children:m?m+" \u5929":"\u5173\u95ED"},m))})]}),(0,_.jsxs)("p",{className:"vf-settings-hint",children:["\u6309\u56DE\u6536\u76EE\u5F55\u7684\u6700\u540E\u4FEE\u6539\u65F6\u95F4\u6807\u8BB0\uFF0C\u5B9E\u9645\u79FB\u5165\u65F6\u95F4\u53EF\u80FD\u4E0D\u540C\u3002",a||o?"\u8BBE\u7F6E\u4EC5\u5728\u6B64\u9875\u9762\u751F\u6548\u3002":"\u504F\u597D\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u3002","\u4E0D\u4F1A\u81EA\u52A8\u6E05\u7406\u6587\u4EF6\u3002"]}),r.records.length>0&&(0,_.jsxs)("details",{children:[(0,_.jsxs)("summary",{children:["\u67E5\u770B\u56DE\u6536\u8BB0\u5F55\uFF08",r.records.length,r.count>r.records.length?" \u6761\uFF0C\u6309\u4FEE\u6539\u65F6\u95F4\u622A\u53D6":" \u6761","\uFF09"]}),(0,_.jsx)("ul",{"aria-label":"\u56DE\u6536\u8BB0\u5F55",children:r.records.map((m,h)=>(0,_.jsxs)("li",{children:[(0,_.jsx)("code",{children:m.taskId}),(0,_.jsx)("span",{children:ln(m.bytes,m.partial)}),(0,_.jsxs)("small",{children:["\u4FEE\u6539\u4E8E ",new Date(m.modifiedAt).toLocaleDateString("zh-CN")]}),t>0&&m.modifiedAt<=s&&(0,_.jsxs)("strong",{children:["\u5DF2\u6EE1 ",t," \u5929"]})]},h))})]})]})}function _0({source:e,value:a,onSettingsUpdated:t}){let l=a.storageRoots?.length?a.storageRoots:[a.storageDir],[o,n]=(0,wa.useState)(Math.max(0,l.indexOf(a.storageDir))),[r,s]=(0,wa.useState)(null),[i,m]=(0,wa.useState)(!1),[h,x]=(0,wa.useState)(""),[g,d]=(0,wa.useState)(""),[L,v]=(0,wa.useState)(""),[S,c]=(0,wa.useState)(""),f=(0,wa.useRef)(null);(0,wa.useEffect)(()=>()=>f.current?.abort(),[]),(0,wa.useEffect)(()=>{o>=l.length&&n(Math.max(0,l.indexOf(a.storageDir)))},[o,l,a.storageDir]);let p=o<l.length?o:0,y=l[p]??a.storageDir;(0,wa.useEffect)(()=>{d(""),s(null)},[y,a.storageDir]);let b=y===a.storageDir,k=y.includes("\\")?"\\":"/",I=i||!!h;async function A(z=p,H=y){if(f.current)return;let j=new AbortController;f.current=j,m(!0),s(null),c("");try{let Y=await e.storageUsage(z,j.signal);if(Y.root!==H)throw new Error("\u76EE\u5F55\u5217\u8868\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E\u3002");j.signal.aborted||s(Y)}catch(Y){j.signal.aborted||c(Y.message)}finally{f.current=null,j.signal.aborted||m(!1)}}async function E(){if(!(!e.emptyTrash||I)){x("trash"),d(""),c(""),v("");try{let z=await e.emptyTrash(p,y);v(z.removedCount>0?`\u5DF2\u6E05\u7A7A ${z.removedCount} \u9879\u56DE\u6536\u8BB0\u5F55\uFF0C\u91CA\u653E ${ln(z.freedBytes,!1)}\u3002`:"\u8BE5\u76EE\u5F55\u56DE\u6536\u7AD9\u4E3A\u7A7A\uFF0C\u65E0\u9700\u6E05\u7406\u3002"),await A(p,y)}catch(z){c(z.message)}finally{x("")}}}async function B(){if(!(!e.clearStorageCache||I)){x("cache"),d(""),c(""),v("");try{let z=await e.clearStorageCache(p,y);v(z.freedBytes>0?`\u5DF2\u6E05\u7406\u5DE5\u5177\u7F13\u5B58\uFF0C\u91CA\u653E ${ln(z.freedBytes,!1)}\u3002`:"\u8BE5\u76EE\u5F55\u6682\u65E0\u5DE5\u5177\u7F13\u5B58\u6587\u4EF6\u3002"),await A(p,y)}catch(z){c(z.message)}finally{x("")}}}async function P(){if(!(!e.migrateStorageRoot||I||b)){x("migrate"),d(""),c(""),v("");try{let z=await e.migrateStorageRoot(p,y,a.storageDir,!0),H=[];if(z.migratedTasks.length>0&&H.push(`\u5DF2\u8FC1\u79FB ${z.migratedTasks.length} \u4E2A\u5386\u53F2\u4EFB\u52A1`),z.removedTrashCount>0&&H.push(`\u6E05\u7406 ${z.removedTrashCount} \u9879\u56DE\u6536\u8BB0\u5F55`),z.freedBytes>0&&H.push(`\u91CA\u653E ${ln(z.freedBytes,!1)}`),z.unregistered&&H.push("\u5DF2\u4ECE\u5DF2\u767B\u8BB0\u76EE\u5F55\u4E2D\u79FB\u9664"),z.skippedTasks.length>0&&H.push(`\u8DF3\u8FC7 ${z.skippedTasks.length} \u4E2A\u4EFB\u52A1\uFF08${z.skippedTasks.map(j=>`${j.taskId}: ${j.reason}`).join("\uFF1B")}\uFF09`),v(H.length>0?`${H.join("\uFF0C")}\u3002`:"\u65E7\u76EE\u5F55\u5DF2\u5B8C\u6210\u68C0\u67E5\u4E0E\u6E05\u7406\u3002"),s(null),z.settings){let j=Math.max(0,z.settings.storageRoots.indexOf(z.settings.storageDir));n(j),t?.(z.settings)}}catch(z){c(z.message)}finally{x("")}}}return(0,_.jsxs)("section",{className:"vf-storage-overview","aria-label":"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9",children:[(0,_.jsxs)("h3",{children:[(0,_.jsx)(Es,{size:15,"aria-hidden":"true"}),"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9"]}),(0,_.jsx)("p",{className:"vf-settings-hint",children:"\u6E05\u7406\u4EC5\u9488\u5BF9\u63D2\u4EF6\u4E13\u7528\u7F13\u5B58 .vulfinder-cache\uFF0C\u4FDD\u7559\u539F\u6709 .cache\u3002\u8BF7\u5148\u505C\u6B62\u8BE5\u76EE\u5F55\u4E0B\u7684\u4EFB\u52A1\u3002"}),(0,_.jsxs)("details",{children:[(0,_.jsxs)("summary",{children:["\u67E5\u770B\u4FDD\u5B58\u4F4D\u7F6E\uFF08",l.length," \u4E2A\u76EE\u5F55\uFF09"]}),(0,_.jsxs)("dl",{className:"vf-settings-paths",children:[l.map(z=>(0,_.jsxs)("div",{children:[(0,_.jsx)("dt",{children:z===a.storageDir?"\u65B0\u4EFB\u52A1\u5F53\u524D\u4F7F\u7528":"\u5176\u4ED6\u5DF2\u767B\u8BB0\u76EE\u5F55"}),(0,_.jsx)("dd",{children:(0,_.jsx)("code",{children:z})})]},z)),(0,_.jsxs)("div",{children:[(0,_.jsx)("dt",{children:"\u5F15\u5BFC\u914D\u7F6E\u6587\u4EF6\uFF08<1 KB\uFF0C\u91CD\u542F\u65F6\u7528\u4E8E\u5B9A\u4F4D\u6839\u76EE\u5F55\uFF09"}),(0,_.jsx)("dd",{children:(0,_.jsx)("code",{children:a.settingsFile})})]})]})]}),(0,_.jsxs)("label",{className:"vf-settings-label",children:["\u7BA1\u7406\u76EE\u5F55",(0,_.jsx)("select",{className:"vf-settings-input",disabled:I,value:p,onChange:z=>{s(null),c(""),v(""),d(""),n(Number(z.target.value))},children:l.map((z,H)=>(0,_.jsxs)("option",{value:H,children:[z===a.storageDir?"\u5F53\u524D":"\u65E7\u76EE\u5F55"," \xB7 ",z]},z))})]}),(0,_.jsxs)("div",{className:"vf-trash-location",children:[(0,_.jsx)(Lt,{size:14,"aria-hidden":"true"}),(0,_.jsxs)("code",{children:[y.replace(/[\\/]+$/,""),k,".trash"]})]}),(0,_.jsx)("p",{className:"vf-settings-hint",children:e.kind==="demo"?"\u6F14\u793A\u7EDF\u8BA1\u4F7F\u7528\u793A\u4F8B\u6570\u636E\u3002":"\u4EC5\u5728\u70B9\u51FB\u540E\u7EDF\u8BA1\u4EFB\u52A1\u3001\u56DE\u6536\u7AD9\u4E0E\u7F13\u5B58\u76EE\u5F55\u5927\u5C0F\uFF0C\u4E0D\u8BFB\u53D6\u6587\u4EF6\u6B63\u6587\u3002"}),(0,_.jsxs)("div",{className:"vf-storage-actions",children:[(0,_.jsx)("button",{type:"button",className:"vf-settings-button",disabled:I,onClick:()=>A(),children:i?"\u7EDF\u8BA1\u4E2D\u2026":r?"\u91CD\u65B0\u7EDF\u8BA1":"\u7EDF\u8BA1\u5B58\u50A8\u5360\u7528"}),e.emptyTrash&&(0,_.jsxs)("button",{type:"button",className:"vf-settings-button",disabled:I,onClick:()=>d(g==="trash"?"":"trash"),children:[(0,_.jsx)(yl,{size:13,"aria-hidden":"true"}),h==="trash"?"\u6E05\u7A7A\u4E2D\u2026":"\u6E05\u7A7A\u56DE\u6536\u7AD9"]}),e.clearStorageCache&&(0,_.jsx)("button",{type:"button",className:"vf-settings-button",disabled:I,onClick:B,children:h==="cache"?"\u6E05\u7406\u4E2D\u2026":"\u6E05\u7406\u5DE5\u5177\u7F13\u5B58"}),!b&&e.migrateStorageRoot&&(0,_.jsxs)("button",{type:"button",className:"vf-settings-button is-primary",disabled:I,onClick:()=>d(g==="migrate"?"":"migrate"),children:[(0,_.jsx)(Rs,{size:13,"aria-hidden":"true"}),h==="migrate"?"\u8FC1\u79FB\u6E05\u7406\u4E2D\u2026":"\u8FC1\u79FB\u5230\u5F53\u524D\u6839\u76EE\u5F55\u5E76\u6E05\u7406"]})]}),g==="trash"&&(0,_.jsxs)("div",{className:"vf-storage-confirm",role:"alertdialog","aria-label":"\u786E\u8BA4\u6E05\u7A7A\u56DE\u6536\u7AD9",children:[(0,_.jsxs)("p",{children:["\u5C06\u6C38\u4E45\u5220\u9664 ",(0,_.jsxs)("code",{children:[y.replace(/[\\/]+$/,""),k,".trash"]})," \u4E2D\u6240\u6709\u5DF2\u5F52\u6863\u4EFB\u52A1\uFF0C\u91CA\u653E\u78C1\u76D8\u7A7A\u95F4\u4E14\u65E0\u6CD5\u6062\u590D\u3002"]}),(0,_.jsxs)("div",{className:"vf-storage-confirm-actions",children:[(0,_.jsx)("button",{type:"button",className:"vf-settings-button is-danger",disabled:I,onClick:E,children:"\u786E\u8BA4\u6C38\u4E45\u6E05\u7A7A"}),(0,_.jsx)("button",{type:"button",className:"vf-settings-button",disabled:I,onClick:()=>d(""),children:"\u53D6\u6D88"})]})]}),g==="migrate"&&!b&&(0,_.jsxs)("div",{className:"vf-storage-confirm",role:"alertdialog","aria-label":"\u786E\u8BA4\u8FC1\u79FB\u5E76\u6E05\u7406\u65E7\u76EE\u5F55",children:[(0,_.jsxs)("p",{children:["\u5C06\u628A ",(0,_.jsx)("code",{children:y})," \u4E2D\u7684\u672A\u8FD0\u884C\u5386\u53F2\u4EFB\u52A1\u8FC1\u79FB\u5230\u5F53\u524D\u6839\u76EE\u5F55 ",(0,_.jsx)("code",{children:a.storageDir}),"\uFF0C\u540C\u65F6\u6E05\u7A7A\u65E7\u76EE\u5F55\u56DE\u6536\u7AD9\uFF0C\u5168\u90E8\u4EFB\u52A1\u8FC1\u51FA\u540E\u6E05\u7406\u63D2\u4EF6\u7F13\u5B58\uFF0C\u5E76\u5728\u6E05\u7A7A\u540E\u79FB\u51FA\u5DF2\u767B\u8BB0\u76EE\u5F55\u3002"]}),(0,_.jsxs)("div",{className:"vf-storage-confirm-actions",children:[(0,_.jsx)("button",{type:"button",className:"vf-settings-button is-primary",disabled:I,onClick:P,children:"\u786E\u8BA4\u8FC1\u79FB\u5E76\u6E05\u7406"}),(0,_.jsx)("button",{type:"button",className:"vf-settings-button",disabled:I,onClick:()=>d(""),children:"\u53D6\u6D88"})]})]}),S&&(0,_.jsx)("p",{role:"alert",className:"vf-settings-error",children:S}),L&&(0,_.jsx)("p",{role:"status",className:"vf-settings-success",children:L}),r&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("dl",{className:"vf-settings-values vf-settings-values-3",children:[(0,_.jsxs)("div",{children:[(0,_.jsxs)("dt",{children:["\u4EFB\u52A1\u76EE\u5F55 \xB7 ",r.tasks.partial?"\u90E8\u5206\u7EDF\u8BA1":r.tasks.count+" \u9879"]}),(0,_.jsx)("dd",{children:ln(r.tasks.bytes,r.tasks.partial)})]}),(0,_.jsxs)("div",{children:[(0,_.jsxs)("dt",{children:["\u56DE\u6536\u7AD9 \xB7 ",r.trash.partial?"\u90E8\u5206\u7EDF\u8BA1":r.trash.count+" \u9879"]}),(0,_.jsx)("dd",{children:ln(r.trash.bytes,r.trash.partial)})]}),r.cache&&(0,_.jsxs)("div",{children:[(0,_.jsx)("dt",{children:"\u5DE5\u5177\u7F13\u5B58\uFF08.vulfinder-cache\uFF09"}),(0,_.jsx)("dd",{children:ln(r.cache.bytes,r.cache.partial)})]})]}),(0,_.jsxs)("p",{role:"status",className:"vf-settings-hint",children:[r.tasks.partial||r.trash.partial||r.cache?.partial?"\u90E8\u5206\u7EDF\u8BA1\u3002\u5DF2\u8DF3\u8FC7\u94FE\u63A5\u3001\u4E0D\u53EF\u8BFB\u9879\u6216\u8D85\u51FA\u7EDF\u8BA1\u4E0A\u9650\u7684\u6587\u4EF6\u3002":"\u7EDF\u8BA1\u5B8C\u6210\u3002","\u663E\u793A\u6587\u4EF6\u5927\u5C0F\u4E4B\u548C\uFF0C\u5B9E\u9645\u78C1\u76D8\u5360\u7528\u53EF\u80FD\u4E0D\u540C\u3002"]}),(0,_.jsx)(gS,{usage:r,demo:e.kind==="demo"})]})]})}var de=V(te(),1);function P0({source:e,artifactDir:a,onSaved:t}){let[l,o]=(0,Wt.useState)(null),[n,r]=(0,Wt.useState)(""),[s,i]=(0,Wt.useState)(!0),[m,h]=(0,Wt.useState)(!1),[x,g]=(0,Wt.useState)(""),[d,L]=(0,Wt.useState)(""),[v,S]=(0,Wt.useState)(0);(0,Wt.useEffect)(()=>{let k=new AbortController,I=!0;return i(!0),g(""),e.settings(k.signal).then(A=>{I&&(o(A),r(A.storageDir))}).catch(A=>{I&&g(A.message)}).finally(()=>{I&&i(!1)}),()=>{I=!1,k.abort()}},[e,v]);let c=async()=>{h(!0),g(""),L("");try{let k=await e.saveSettings(n.trim());o(k),r(k.storageDir),L(e.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),t()}catch(k){g(k.message)}finally{h(!1)}},f=n.includes("\\")?"\\":"/",p=n.trim().replace(/[\\/]+$/,""),y=p?`${p}${f}tasks${f}<task-id>`:"\u2014",b=p?`${p}${f}.vulfinder-cache`:"\u2014";return(0,de.jsxs)("div",{className:"vf-settings-form",children:[(0,de.jsx)("div",{className:"vf-settings-section-head",children:(0,de.jsx)("h3",{children:"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E"})}),s?(0,de.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"}):l&&(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("label",{className:"vf-settings-label",children:["\u5B58\u50A8\u6839\u76EE\u5F55",(0,de.jsxs)("span",{className:"vf-settings-path-field",children:[(0,de.jsx)(Xo,{size:15,"aria-hidden":"true"}),(0,de.jsx)("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:n,disabled:m,onChange:k=>{r(k.target.value),L(""),g("")}})]})]}),(0,de.jsxs)("dl",{className:"vf-settings-paths",children:[(0,de.jsxs)("div",{children:[(0,de.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u76EE\u5F55"}),(0,de.jsx)("dd",{children:(0,de.jsx)("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84",children:y})})]}),(0,de.jsxs)("div",{children:[(0,de.jsx)("dt",{children:"\u8FD0\u884C\u7F13\u5B58\u76EE\u5F55\uFF08npm / pip / uv / go\uFF09"}),(0,de.jsx)("dd",{children:(0,de.jsx)("code",{children:b})})]}),a&&(0,de.jsxs)("div",{children:[(0,de.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"}),(0,de.jsx)("dd",{children:(0,de.jsx)("code",{"aria-label":"\u5F53\u524D\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84",children:a})})]})]}),(0,de.jsx)("p",{className:"vf-settings-hint",children:"\u65B0\u4EFB\u52A1\u6570\u636E\u3001\u5B50\u8FDB\u7A0B\u4E34\u65F6\u6587\u4EF6\uFF08TMP/TEMP\uFF09\u4E0E\u5DE5\u5177\u7F13\u5B58\u5747\u4FDD\u5B58\u5728\u5B58\u50A8\u6839\u76EE\u5F55\u4E0B\uFF0C\u4E0D\u518D\u5360\u7528\u7CFB\u7EDF\u76D8\u3002"}),(0,de.jsxs)("div",{className:"vf-settings-actions",children:[(0,de.jsx)("button",{type:"button",className:"vf-settings-button",disabled:m||n===l.defaultDir,onClick:()=>{r(l.defaultDir),L(""),g("")},children:"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"}),(0,de.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:c,disabled:m||!n.trim()||n.trim()===l.storageDir,children:m?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"})]})]}),x&&(0,de.jsxs)("div",{role:"alert",className:"vf-settings-error",children:[x,!l&&(0,de.jsx)("button",{type:"button",className:"vf-settings-link",onClick:()=>S(k=>k+1),children:"\u91CD\u65B0\u8BFB\u53D6"})]}),d&&(0,de.jsx)("p",{role:"status",className:"vf-settings-success",children:d}),l&&!s&&(0,de.jsx)(_0,{source:e,value:l,onSettingsUpdated:k=>{o(k),r(k.storageDir),t()}},l.storageDir)]})}var da=V(He(),1),ke=V(te(),1),F0=e=>e===null?"\u4E0D\u8BBE\u4E0A\u9650":e===void 0?"\u2014":String(e);function V0({source:e,taskId:a,task:t,onSaved:l}){let[o,n]=(0,da.useState)(!0),[r,s]=(0,da.useState)(3),[i,m]=(0,da.useState)(!1),[h,x]=(0,da.useState)("3"),[g,d]=(0,da.useState)(!1),[L,v]=(0,da.useState)(!1),S=(0,da.useRef)(!1),[c,f]=(0,da.useState)(""),[p,y]=(0,da.useState)(""),[b,k]=(0,da.useState)(0),[I,A]=(0,da.useState)(!1),E=(0,da.useRef)(null),B=(0,da.useRef)(!1);E.current?.taskId!==a&&(E.current=null),t?.taskId===a&&(E.current=t);let P=E.current,z=!!P&&!["done","cancelled"].includes(P.status),H=Q=>{m(Q===null),x(String(Q===null?3:Q))};(0,da.useEffect)(()=>{let Q=!0,$=new AbortController;return n(!0),A(!1),f(""),y(""),d(!1),B.current=!1,e.settings($.signal).then(Be=>{if(!Q)return;let O=Be.defaultWorkerLimit===void 0?3:Be.defaultWorkerLimit;s(O);let le=E.current,ve=le&&!["done","cancelled"].includes(le.status)&&le.workerLimit!==void 0?le.workerLimit:O;H(ve),B.current=!!le,A(!0)}).catch(Be=>{Q&&f(Be.message)}).finally(()=>{Q&&n(!1)}),()=>{Q=!1,$.abort()}},[e,a,b]),(0,da.useEffect)(()=>{!I||g||B.current||!P||(z&&P.workerLimit!==void 0&&H(P.workerLimit),B.current=!0)},[I,g,P,z]);let j=i||/^[1-9]\d*$/.test(h)&&Number.isSafeInteger(Number(h)),Y=i?null:Number(h),ae=Y!==r||z&&P?.workerLimit!==Y,W=()=>{d(!0),y(""),f("")},Z=async()=>{if(!(!j||S.current)){S.current=!0,v(!0),f(""),y("");try{let Q=await e.configureWorkers(z?P.taskId:null,Y);s(Q.defaultWorkerLimit),d(!1),y(e.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":Q.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),l()}catch(Q){f(Q.message)}finally{S.current=!1,v(!1)}}};return(0,ke.jsxs)("div",{className:"vf-settings-form",children:[(0,ke.jsx)("div",{className:"vf-settings-section-head",children:(0,ke.jsx)("h3",{children:"Worker \u5E76\u53D1\u4E0A\u9650"})}),o?(0,ke.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"}):I?(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsxs)("dl",{className:"vf-settings-values",children:[P&&(0,ke.jsxs)("div",{children:[(0,ke.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,ke.jsx)("dd",{children:F0(P.workerLimit)})]}),(0,ke.jsxs)("div",{children:[(0,ke.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,ke.jsx)("dd",{children:F0(r)})]})]}),(0,ke.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,ke.jsxs)("label",{className:"vf-settings-label",children:["\u5E76\u53D1\u6570\u91CF",(0,ke.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:i?"":h,placeholder:"\u2014",disabled:L||i,onChange:Q=>{x(Q.target.value),W()}})]}),(0,ke.jsxs)("label",{className:"vf-settings-switch",children:[(0,ke.jsx)("input",{type:"checkbox",role:"switch",checked:i,disabled:L,onChange:Q=>{m(Q.target.checked),W()}}),"\u4E0D\u8BBE\u4E0A\u9650"]})]}),(0,ke.jsx)("p",{className:"vf-settings-hint",children:z?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),g&&!j&&(0,ke.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"}),(0,ke.jsx)("div",{className:"vf-settings-actions",children:(0,ke.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:Z,disabled:L||!j||!ae,children:L?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"})})]}):null,c&&(0,ke.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[c,(0,ke.jsx)("button",{type:"button",className:"vf-settings-link",onClick:I?Z:()=>k(Q=>Q+1),disabled:L||I&&!j,children:I?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),p&&(0,ke.jsx)("p",{className:"vf-settings-success",role:"status",children:p})]})}var Qe=V(He(),1);var Te=V(te(),1),Wu={planner:null,worker:null,verifier:null,builder:null},G0=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function pr(e){return{planner:e?.planner||null,worker:e?.worker||null,verifier:e?.verifier||null,builder:e?.builder||null}}function X0(e,a){return e.planner===a.planner&&e.worker===a.worker&&e.verifier===a.verifier&&e.builder===a.builder}function j0({source:e,taskId:a,task:t,onSaved:l}){let[o,n]=(0,Qe.useState)(!0),[r,s]=(0,Qe.useState)(!1),[i,m]=(0,Qe.useState)({available:!1,defaultModel:null,models:[]}),[h,x]=(0,Qe.useState)(Wu),[g,d]=(0,Qe.useState)(Wu),[L,v]=(0,Qe.useState)(!1),[S,c]=(0,Qe.useState)(!1),[f,p]=(0,Qe.useState)(""),[y,b]=(0,Qe.useState)(""),[k,I]=(0,Qe.useState)(0),A=(0,Qe.useRef)(!1),E=(0,Qe.useRef)(null),B=(0,Qe.useRef)(!1);E.current?.taskId!==a&&(E.current=null),t?.taskId===a&&(E.current=t);let P=E.current,z=!!P&&!["done","cancelled"].includes(P.status);(0,Qe.useEffect)(()=>{let O=!0,le=new AbortController;return n(!0),s(!1),p(""),b(""),v(!1),B.current=!1,Promise.all([e.settings(le.signal),e.models(le.signal)]).then(([ve,w])=>{if(!O)return;let q=pr(ve.defaultRoleModels);m(w),x(q);let F=E.current,ge=F&&!["done","cancelled"].includes(F.status)&&F.roleModels?pr(F.roleModels):q;d(ge),B.current=!!F,s(!0)}).catch(ve=>{O&&p(ve.message)}).finally(()=>{O&&n(!1)}),()=>{O=!1,le.abort()}},[e,a,k]),(0,Qe.useEffect)(()=>{!r||L||B.current||!P||(z&&P.roleModels&&d(pr(P.roleModels)),B.current=!0)},[r,L,P,z]);let H=(0,Qe.useMemo)(()=>{let O=new Map;for(let le of i.models){let ve=le.provider,w=O.get(ve);w||(w={label:le.providerName||le.provider,items:[]},O.set(ve,w)),w.items.push(le)}return[...O.entries()]},[i.models]),j=(0,Qe.useMemo)(()=>new Set(i.models.map(O=>O.value)),[i.models]),Y=P?.roleModels?pr(P.roleModels):Wu,ae=!X0(g,h)||z&&!X0(g,Y),W=G0.some(O=>g[O.key]!==null),Z=(O,le)=>{d(ve=>({...ve,[O]:le||null})),v(!0),b(""),p("")},Q=()=>{d(Wu),v(!0),b(""),p("")},$=async()=>{if(!A.current){A.current=!0,c(!0),p(""),b("");try{let O=await e.configureRoleModels(z?P.taskId:null,g);x(pr(O.defaultRoleModels)),d(pr(O.roleModels)),v(!1),b(e.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":O.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),l()}catch(O){p(O.message)}finally{A.current=!1,c(!1)}}},Be=i.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${i.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return(0,Te.jsxs)("div",{className:"vf-settings-form",children:[(0,Te.jsxs)("div",{className:"vf-settings-section-head",children:[(0,Te.jsx)("h3",{children:"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"}),(0,Te.jsxs)("button",{className:"vf-settings-button",type:"button",disabled:o||S,onClick:()=>I(O=>O+1),children:[(0,Te.jsx)(ct,{size:13,className:o?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868"]})]}),o?(0,Te.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"}):r?(0,Te.jsxs)(Te.Fragment,{children:[i.available?i.models.length===0?(0,Te.jsx)("p",{className:"vf-settings-hint",children:"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"}):null:(0,Te.jsx)("p",{className:"vf-settings-hint",children:"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"}),(0,Te.jsx)("div",{className:"vf-settings-models",children:G0.map(({key:O,label:le,hint:ve})=>{let w=g[O]??"",q=!!(w&&!j.has(w));return(0,Te.jsxs)("label",{className:"vf-settings-model-row",title:ve,children:[(0,Te.jsx)("span",{children:le}),(0,Te.jsxs)("select",{className:"vf-settings-input","aria-label":`${le}\u6A21\u578B`,value:w,disabled:S||!i.available&&!w,onChange:F=>Z(O,F.target.value),children:[(0,Te.jsx)("option",{value:"",children:Be}),q&&(0,Te.jsxs)("option",{value:w,children:[w,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"]}),H.map(([F,ge])=>(0,Te.jsx)("optgroup",{label:ge.label,children:ge.items.map(Pe=>(0,Te.jsx)("option",{value:Pe.value,children:Pe.name===Pe.id?Pe.id:`${Pe.name} (${Pe.id})`},Pe.value))},F))]})]},O)})}),(0,Te.jsx)("p",{className:"vf-settings-hint",children:z?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,Te.jsxs)("div",{className:"vf-settings-actions",children:[W&&(0,Te.jsx)("button",{type:"button",className:"vf-settings-button",onClick:Q,disabled:S,children:"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"}),(0,Te.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:$,disabled:S||!ae,children:S?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,f&&(0,Te.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[f,(0,Te.jsx)("button",{type:"button",className:"vf-settings-link",onClick:r?$:()=>I(O=>O+1),disabled:S,children:r?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),y&&(0,Te.jsx)("p",{className:"vf-settings-success",role:"status",children:y})]})}var ba=V(He(),1),we=V(te(),1),$u=4,hS=[{value:0,label:"\u4E0D\u9650\uFF08\u5168\u90E8\u590D\u6838\uFF09",desc:"\u6240\u6709\u53D1\u73B0\u5747\u81EA\u52A8\u9001 Verifier \u590D\u6D4B"},{value:.1,label:"\u4F4E\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 0.1\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30 0.0 \u5206\u6761\u76EE"},{value:4,label:"\u4E2D\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 4.0\uFF0C\u9ED8\u8BA4\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30\u4F4E\u5371\u6761\u76EE\uFF0C\u8282\u7701 Verifier \u5F00\u9500"},{value:7,label:"\u9AD8\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 7.0\uFF09",desc:"\u4EC5\u81EA\u52A8\u590D\u6838\u9884\u4F30\u9AD8\u5371\u4E0E\u5371\u6025\u6761\u76EE"}];function ef(e){return e===void 0?"\u2014":e<=0?"\u4E0D\u9650\uFF08\u5168\u90E8\uFF09":e===.1?"\u4F4E\u5371 \u2265 0.1":e===4?"\u4E2D\u5371 \u2265 4.0":e===7?"\u9AD8\u5371 \u2265 7.0":`CVSS \u2265 ${e.toFixed(1)}`}function Y0({source:e,taskId:a,task:t,onSaved:l}){let[o,n]=(0,ba.useState)(!0),[r,s]=(0,ba.useState)(!1),[i,m]=(0,ba.useState)($u),[h,x]=(0,ba.useState)($u.toFixed(1)),[g,d]=(0,ba.useState)(!1),[L,v]=(0,ba.useState)(!1),[S,c]=(0,ba.useState)(""),[f,p]=(0,ba.useState)(""),[y,b]=(0,ba.useState)(0),k=(0,ba.useRef)(!1),I=(0,ba.useRef)(null),A=(0,ba.useRef)(!1);I.current?.taskId!==a&&(I.current=null),t?.taskId===a&&(I.current=t);let E=I.current,B=!!E&&!["done","cancelled"].includes(E.status);(0,ba.useEffect)(()=>{let Z=!0,Q=new AbortController;return n(!0),s(!1),c(""),p(""),d(!1),A.current=!1,e.settings(Q.signal).then($=>{if(!Z)return;let Be=typeof $.defaultVerifyMinScore=="number"?$.defaultVerifyMinScore:$u;m(Be);let O=I.current,le=O&&!["done","cancelled"].includes(O.status)&&typeof O.verifyMinScore=="number"?O.verifyMinScore:Be;x(String(le)),A.current=!!O,s(!0)}).catch($=>{Z&&c($.message)}).finally(()=>{Z&&n(!1)}),()=>{Z=!1,Q.abort()}},[e,a,y]),(0,ba.useEffect)(()=>{!r||g||A.current||!E||(B&&typeof E.verifyMinScore=="number"&&x(String(E.verifyMinScore)),A.current=!0)},[r,g,E,B]);let P=Number(h),z=h.trim()!==""&&Number.isFinite(P)&&P>=0&&P<=10,H=z?Math.round(P*10)/10:$u,j=typeof E?.verifyMinScore=="number"?E.verifyMinScore:i,Y=H!==i||B&&j!==H,ae=Z=>{x(String(Z)),d(!0),p(""),c("")},W=async()=>{if(!(!z||k.current)){k.current=!0,v(!0),c(""),p("");try{let Z=await e.configureVerifyThreshold(B?E.taskId:null,H);m(Z.defaultVerifyMinScore??H),x(String(Z.verifyMinScore)),d(!1),p(e.kind==="demo"?"\u6F14\u793A\u590D\u6838\u9608\u503C\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":Z.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u53D1\u73B0\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u9608\u503C\u5206\u6D41\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u590D\u6838\u9608\u503C\u3002"),l()}catch(Z){c(Z.message)}finally{k.current=!1,v(!1)}}};return(0,we.jsxs)("div",{className:"vf-settings-form",children:[(0,we.jsx)("div",{className:"vf-settings-section-head",children:(0,we.jsx)("h3",{children:"\u81EA\u52A8\u590D\u6838\u6700\u4F4E\u6863\u4F4D"})}),o?(0,we.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u590D\u6838\u9608\u503C\u2026"}):r?(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("dl",{className:"vf-settings-values",children:[E&&(0,we.jsxs)("div",{children:[(0,we.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,we.jsx)("dd",{children:ef(E.verifyMinScore)})]}),(0,we.jsxs)("div",{children:[(0,we.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,we.jsx)("dd",{children:ef(i)})]})]}),(0,we.jsx)("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u5FEB\u6377\u590D\u6838\u6863\u4F4D",children:hS.map(Z=>{let Q=z&&H===Z.value;return(0,we.jsxs)("button",{type:"button",role:"radio","aria-checked":Q,className:`vf-settings-preset ${Q?"is-active":""}`,disabled:L,onClick:()=>ae(Z.value),children:[(0,we.jsx)("strong",{children:Z.label}),(0,we.jsx)("span",{children:Z.desc})]},Z.value)})}),(0,we.jsxs)("label",{className:"vf-settings-label",children:["\u81EA\u5B9A\u4E49\u6700\u4F4E CVSS \u5206\u6570\uFF080.0 \u2013 10.0\uFF09",(0,we.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u81EA\u5B9A\u4E49\u6700\u4F4E\u590D\u6838 CVSS \u5206\u6570",min:"0",max:"10",step:"0.1",value:h,disabled:L,onChange:Z=>{x(Z.target.value),d(!0),p(""),c("")}})]}),(0,we.jsx)("p",{className:"vf-settings-hint",children:"\u4F4E\u4E8E\u9608\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF08PR:H\uFF09\u7684\u53D1\u73B0\u4F1A\u9ED8\u8BA4\u6298\u53E0\u3001\u4E0D\u81EA\u52A8\u6D88\u8017 Verifier\uFF1B\u672C\u5730\u6743\u9650\uFF08AV:L\uFF09\u4E0D\u53D7\u6B64\u9650\u5236\u3002\u82E5\u8BE5\u6761\u76EE\u662F\u653B\u51FB\u94FE\u73AF\u8282\uFF0C\u4ECD\u53EF\u5728\u53D1\u73B0\u5217\u8868\u70B9\u51FB\u300C\u4ECD\u8981\u590D\u6838\u300D\u6216\u7531 Planner \u5F3A\u5236\u9001\u9A8C\u3002"}),g&&!z&&(0,we.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165 0 \u5230 10 \u4E4B\u95F4\u7684\u6570\u5B57\uFF080 \u8868\u793A\u4E0D\u8BBE\u9608\u503C\u3001\u5168\u90E8\u590D\u6838\uFF09\u3002"}),(0,we.jsx)("div",{className:"vf-settings-actions",children:(0,we.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:W,disabled:L||!z||!Y,children:L?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u590D\u6838\u9608\u503C"})})]}):null,S&&(0,we.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[S,(0,we.jsx)("button",{type:"button",className:"vf-settings-link",onClick:r?W:()=>b(Z=>Z+1),disabled:L||r&&!z,children:r?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),f&&(0,we.jsx)("p",{className:"vf-settings-success",role:"status",children:f})]})}var Ke=V(He(),1),ne=V(te(),1),Tt={maxWorkerExploreSteps:200,workerWrapupGraceSeconds:120,coldDebounceRounds:3};function Sl(e){return{maxWorkerExploreSteps:e&&Object.hasOwn(e,"maxWorkerExploreSteps")?e.maxWorkerExploreSteps??null:Tt.maxWorkerExploreSteps,workerWrapupGraceSeconds:typeof e?.workerWrapupGraceSeconds=="number"?e.workerWrapupGraceSeconds:Tt.workerWrapupGraceSeconds,coldDebounceRounds:e&&Object.hasOwn(e,"coldDebounceRounds")?e.coldDebounceRounds??null:Tt.coldDebounceRounds}}function Z0(e){let a=Sl(e),t=a.maxWorkerExploreSteps===null?"\u6B65\u6570\u4E0D\u9650":`${a.maxWorkerExploreSteps}\u6B65/${a.workerWrapupGraceSeconds}\u79D2\u62A2\u6551`,l=a.coldDebounceRounds===null?"\u4E0D\u6298\u53E0":`${a.coldDebounceRounds}\u8F6E\u51B7\u6298\u53E0`;return`${t} \xB7 ${l}`}function Q0(e){if(!e)return"\u2014";let a=Sl(e);return a.maxWorkerExploreSteps===null?"\u4E0D\u8BBE\u4E0A\u9650":`${a.maxWorkerExploreSteps} \u6B65\uFF08\u5BBD\u9650 ${a.workerWrapupGraceSeconds} \u79D2\uFF09`}function K0(e){if(!e)return"\u2014";let a=Sl(e);return a.coldDebounceRounds===null?"\u4E0D\u81EA\u52A8\u6298\u53E0":`\u9759\u9ED8 \u2265 ${a.coldDebounceRounds} \u8F6E`}function wp(e,a){return e.maxWorkerExploreSteps===a.maxWorkerExploreSteps&&e.workerWrapupGraceSeconds===a.workerWrapupGraceSeconds&&e.coldDebounceRounds===a.coldDebounceRounds}function J0({source:e,taskId:a,task:t,onSaved:l}){let[o,n]=(0,Ke.useState)(!0),[r,s]=(0,Ke.useState)(!1),[i,m]=(0,Ke.useState)(Tt),[h,x]=(0,Ke.useState)(!1),[g,d]=(0,Ke.useState)(String(Tt.maxWorkerExploreSteps)),[L,v]=(0,Ke.useState)(String(Tt.workerWrapupGraceSeconds)),[S,c]=(0,Ke.useState)(!1),[f,p]=(0,Ke.useState)(String(Tt.coldDebounceRounds)),[y,b]=(0,Ke.useState)(!1),[k,I]=(0,Ke.useState)(!1),[A,E]=(0,Ke.useState)(""),[B,P]=(0,Ke.useState)(""),[z,H]=(0,Ke.useState)(0),j=(0,Ke.useRef)(!1),Y=(0,Ke.useRef)(null),ae=(0,Ke.useRef)(!1);Y.current?.taskId!==a&&(Y.current=null),t?.taskId===a&&(Y.current=t);let W=Y.current,Z=!!W&&!["done","cancelled"].includes(W.status),Q=re=>{x(re.maxWorkerExploreSteps===null),d(String(re.maxWorkerExploreSteps??Tt.maxWorkerExploreSteps)),v(String(re.workerWrapupGraceSeconds)),c(re.coldDebounceRounds===null),p(String(re.coldDebounceRounds??Tt.coldDebounceRounds))};(0,Ke.useEffect)(()=>{let re=!0,el=new AbortController;return n(!0),s(!1),E(""),P(""),b(!1),ae.current=!1,e.settings(el.signal).then(At=>{if(!re)return;let po=Sl(At.defaultRuntimePolicy);m(po);let qa=Y.current,Mt=qa&&!["done","cancelled"].includes(qa.status)&&qa.runtimePolicy?Sl(qa.runtimePolicy):po;Q(Mt),ae.current=!!qa,s(!0)}).catch(At=>{re&&E(At.message)}).finally(()=>{re&&n(!1)}),()=>{re=!1,el.abort()}},[e,a,z]),(0,Ke.useEffect)(()=>{!r||y||ae.current||!W||(Z&&W.runtimePolicy&&Q(Sl(W.runtimePolicy)),ae.current=!0)},[r,y,W,Z]);let $=Number(g),Be=h||/^[1-9]\d*$/.test(g.trim())&&Number.isInteger($)&&$>=1&&$<=1e5,O=Number(L),le=/^[1-9]\d*$/.test(L.trim())&&Number.isInteger(O)&&O>=5&&O<=3600,ve=Number(f),w=S||/^[1-9]\d*$/.test(f.trim())&&Number.isInteger(ve)&&ve>=1&&ve<=100,q=Be&&le&&w,F={maxWorkerExploreSteps:h?null:Be?$:200,workerWrapupGraceSeconds:le?O:120,coldDebounceRounds:S?null:w?ve:3},ge=W?.runtimePolicy?Sl(W.runtimePolicy):i,Pe=!wp(F,i)||Z&&!wp(F,ge),De=()=>{b(!0),P(""),E("")},Fe=()=>{Q(Tt),De()},aa=async()=>{if(!(!q||j.current)){j.current=!0,I(!0),E(""),P("");try{let re=await e.configureRuntimePolicy(Z?W.taskId:null,F),el=Sl(re.defaultRuntimePolicy??re.runtimePolicy);m(el),Q(Sl(re.runtimePolicy)),b(!1),P(e.kind==="demo"?"\u6F14\u793A\u8FD0\u884C\u7B56\u7565\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":re.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u8FD0\u884C\u7B56\u7565\u6267\u884C\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u8FD0\u884C\u7B56\u7565\u3002"),l()}catch(re){E(re.message)}finally{j.current=!1,I(!1)}}};return(0,ne.jsxs)("div",{className:"vf-settings-form",children:[(0,ne.jsx)("div",{className:"vf-settings-section-head",children:(0,ne.jsx)("h3",{children:"\u4E34\u7EC8\u62A2\u6551\u4E0E\u56FE\u8C31\u8BB0\u5FC6"})}),o?(0,ne.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u7B56\u7565\u8BBE\u7F6E\u2026"}):r?(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("dl",{className:"vf-settings-values",children:[W&&(0,ne.jsxs)("div",{children:[(0,ne.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,ne.jsx)("dd",{children:Z0(W.runtimePolicy??i)})]}),(0,ne.jsxs)("div",{children:[(0,ne.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,ne.jsx)("dd",{children:Z0(i)})]})]}),(0,ne.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,ne.jsxs)("label",{className:"vf-settings-label",children:["\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\uFF081 \u2013 100000\uFF09",(0,ne.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650",min:"1",max:"100000",step:"10",value:h?"":g,placeholder:"\u2014",disabled:k||h,onChange:re=>{d(re.target.value),De()}})]}),(0,ne.jsxs)("label",{className:"vf-settings-switch",children:[(0,ne.jsx)("input",{type:"checkbox",role:"switch",checked:h,disabled:k,onChange:re=>{x(re.target.checked),De()}}),"\u4E0D\u8BBE\u4E0A\u9650"]})]}),(0,ne.jsxs)("label",{className:"vf-settings-label",children:["\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF0C5 \u2013 3600\uFF09",(0,ne.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF09",min:"5",max:"3600",step:"10",value:L,disabled:k,onChange:re=>{v(re.target.value),De()}})]}),(0,ne.jsx)("p",{className:"vf-settings-hint",children:"\u5355\u4E2A Worker \u8FBE\u5230\u63A2\u7D22\u6B65\u6570\u540E\u81EA\u52A8\u8FDB\u5165\u300C\u7981\u63A2\u6D4B\u3001\u53EA\u5199\u56DE\u300D\u9636\u6BB5\uFF0C\u5728\u5BBD\u9650\u65F6\u95F4\u5185\u628A\u5DF2\u53D1\u73B0\u7684\u4E8B\u5B9E\u4E0E\u7EBF\u7D22\u5199\u56DE\u56FE\u8C31\uFF1B\u8D85\u65F6\u4EC5\u7ED3\u7B97\u8BE5\u610F\u56FE\uFF0C\u4E0D\u4E2D\u65AD\u6574\u573A\u4EFB\u52A1\u3002"}),(0,ne.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,ne.jsxs)("label",{className:"vf-settings-label",children:["\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21\uFF081 \u2013 100\uFF09",(0,ne.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21",min:"1",max:"100",step:"1",value:S?"":f,placeholder:"\u2014",disabled:k||S,onChange:re=>{p(re.target.value),De()}})]}),(0,ne.jsxs)("label",{className:"vf-settings-switch",children:[(0,ne.jsx)("input",{type:"checkbox",role:"switch",checked:S,disabled:k,onChange:re=>{c(re.target.checked),De()}}),"\u4E0D\u81EA\u52A8\u6298\u53E0"]})]}),(0,ne.jsx)("p",{className:"vf-settings-hint",children:"\u5DF2\u5B8C\u7ED3\u3001\u65E0\u6D3B\u8DC3\u4E0B\u6E38\u4E14\u65E0\u6709\u6548\u6F0F\u6D1E\u7684\u5206\u652F\u9759\u9ED8\u6EE1\u8BE5\u8F6E\u6570\u540E\u81EA\u52A8\u6298\u53E0\u4E3A\u6458\u8981\uFF1B\u653B\u51FB\u9762\u4E0E\u9AD8\u5371 Sink \u70ED\u951A\u70B9\u59CB\u7EC8\u7F6E\u9876\u5E38\u9A7B\uFF0C\u5F15\u7528\u540E\u81EA\u52A8\u590D\u6D3B\u3002"}),y&&!Be&&(0,ne.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\u8BF7\u8F93\u5165 1 \u2013 100000 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u8BBE\u4E0A\u9650\u3002"}),y&&!le&&(0,ne.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u62A2\u6551\u5BBD\u9650\u65F6\u957F\u8BF7\u8F93\u5165 5 \u2013 3600 \u79D2\u4E4B\u95F4\u7684\u6574\u6570\u3002"}),y&&!w&&(0,ne.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u51B7\u5206\u652F\u6298\u53E0\u8F6E\u6B21\u8BF7\u8F93\u5165 1 \u2013 100 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u81EA\u52A8\u6298\u53E0\u3002"}),(0,ne.jsxs)("div",{className:"vf-settings-actions",children:[(0,ne.jsx)("button",{type:"button",className:"vf-settings-button",onClick:Fe,disabled:k||wp(F,Tt),children:"\u6062\u590D\u9ED8\u8BA4"}),(0,ne.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:aa,disabled:k||!q||!Pe,children:k?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u7B56\u7565\u8BBE\u7F6E"})]})]}):null,A&&(0,ne.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[A,(0,ne.jsx)("button",{type:"button",className:"vf-settings-link",onClick:r?aa:()=>H(re=>re+1),disabled:k||r&&!q,children:r?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),B&&(0,ne.jsx)("p",{className:"vf-settings-success",role:"status",children:B})]})}var na=V(He(),1);function mr(e){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=0?e:null}function Ks(e){return[Math.floor(e/3600),Math.floor(e/60)%60,e%60].map(a=>String(a).padStart(2,"0")).join(":")}var R=V(te(),1);function xS(e){if(!Number.isFinite(e)||e<=0)return"0 B";let a=["B","KB","MB","GB"],t=e,l=0;for(;t>=1024&&l<a.length-1;)t/=1024,l+=1;return`${t>=100||l===0?t.toFixed(0):t.toFixed(1)} ${a[l]}`}function bS({task:e}){let a=e.timeBudget,t=mr(a?.maxSeconds),l=mr(a?.elapsedSeconds),o=e.status==="paused_budget";if(!a)return(0,R.jsxs)("p",{className:"vf-settings-hint",children:[o?"\u5DF2\u56E0\u9884\u7B97\u6682\u505C\u3002":"","\u5F53\u524D\u5FEB\u7167\u6CA1\u6709\u672C\u8F6E\u8BA1\u65F6\u4FE1\u606F\u3002"]});let n=t&&l!==null?Math.floor(l/t*100):null;return(0,R.jsxs)("div",{className:"vf-budget","data-warning":o||t===null||(n??0)>=80,children:[(0,R.jsxs)("div",{className:"vf-settings-section-head",children:[(0,R.jsx)("h3",{children:"\u672C\u8F6E\u65F6\u95F4\u9884\u7B97"}),(0,R.jsx)("strong",{children:o?"\u9884\u7B97\u6682\u505C":a.maxSeconds===null?"\u672A\u8BBE\u7F6E\u4E0A\u9650":n!==null?n+"%":"\u2014"})]}),n!==null&&(0,R.jsx)("progress",{"aria-label":"\u65F6\u95F4\u9884\u7B97\u4F7F\u7528\u7387",max:100,value:Math.min(100,n)}),(0,R.jsxs)("div",{className:"vf-budget-time",children:[l!==null&&(0,R.jsxs)("span",{children:["\u5DF2\u7528 ",Ks(l)]}),t!==null&&(0,R.jsxs)("span",{children:["\u4E0A\u9650 ",Ks(t)]})]}),(0,R.jsx)("p",{className:"vf-settings-hint",children:o?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u4EBA\u5DE5\u51B3\u5B9A\u3002":a.maxSeconds===null?"\u6B64\u8F6E\u6CA1\u6709\u65F6\u95F4\u4E0A\u9650\uFF0C\u8BF7\u7559\u610F\u8D44\u6E90\u6D88\u8017\u3002":"\u8BA1\u65F6\u4ECE\u672C\u8F6E\u542F\u52A8\u5F00\u59CB\u3002\u8FBE\u5230\u4E0A\u9650\u540E\uFF0C\u7CFB\u7EDF\u5728\u9884\u7B97\u68C0\u67E5\u65F6\u6682\u505C\u3002"})]})}function W0({source:e,task:a,onSaved:t,onImported:l}){let[o,n]=(0,na.useState)(!1),[r,s]=(0,na.useState)(""),[i,m]=(0,na.useState)("full"),[h,x]=(0,na.useState)(!1),[g,d]=(0,na.useState)(null),[L,v]=(0,na.useState)(!1),[S,c]=(0,na.useState)(!1),[f,p]=(0,na.useState)(""),y=(0,na.useRef)(null),[b,k]=(0,na.useState)(null),[I,A]=(0,na.useState)(!0),[E,B]=(0,na.useState)(!0),[P,z]=(0,na.useState)(!1),[H,j]=(0,na.useState)(null);(0,na.useEffect)(()=>{if(!o)return;let O=setTimeout(()=>n(!1),1800);return()=>clearTimeout(O)},[o]),(0,na.useEffect)(()=>{d(null),p(""),s("")},[a?.taskId,i]);let Y=O=>mr(O)?.toLocaleString("zh-CN")??"\u2014",ae=a?[["Worker \u4E0A\u9650",a.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":a.workerLimit??"\u2014"],["\u590D\u6838\u9608\u503C",ef(a.verifyMinScore)],["\u5355\u610F\u56FE\u6B65\u6570",Q0(a.runtimePolicy)],["\u51B7\u5206\u652F\u6298\u53E0",K0(a.runtimePolicy)],["\u6392\u961F Worker",a.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",Y(a.usage?.calls)],["\u5DE5\u5177\u8C03\u7528",Y(a.stats?.toolCalls)],["\u8F93\u5165 Token",Y(a.usage?.inputTokens)],["\u8F93\u51FA Token",Y(a.usage?.outputTokens)]]:[],W=async()=>{if(a)try{await navigator.clipboard.writeText(JSON.stringify(a,null,2)),n(!0),s("")}catch{n(!1),s("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}},Z=async()=>{if(!a||typeof e.checkArchive!="function")return null;x(!0),s("");try{let O=await e.checkArchive(a.taskId,i);return d(O),O}catch(O){return s(O.message),null}finally{x(!1)}},Q=async()=>{if(!(!a||L)){v(!0),s(""),p("");try{let O=g;if((!O||O.taskId!==a.taskId||O.mode!==i)&&(O=await Z()),O&&!O.ok){s("\u5B8C\u6574\u6027\u68C0\u67E5\u53D1\u73B0\u4E25\u91CD\u7F3A\u5931\u9879\uFF0C\u8BF7\u5148\u67E5\u770B\u4E0B\u65B9\u68C0\u67E5\u7ED3\u679C\u540E\u518D\u51B3\u5B9A\u662F\u5426\u5904\u7406\u3002");return}if(e.kind==="demo"||typeof e.exportArchiveUrl!="function"){p("\u6F14\u793A\u6A21\u5F0F\u5DF2\u5B8C\u6210\u5B8C\u6574\u6027\u68C0\u67E5\uFF08\u4EC5\u5B9E\u65F6\u63A7\u5236\u53F0\u652F\u6301\u4E0B\u8F7D\u771F\u5B9E ZIP \u6587\u4EF6\uFF09\u3002");return}let le=e.exportArchiveUrl(a.taskId,i),ve=document.createElement("a");ve.href=le,ve.download=`${a.taskId}-${i}.zip`,document.body.appendChild(ve),ve.click(),ve.remove(),p(i==="full"?"\u5DF2\u5F00\u59CB\u4E0B\u8F7D\u5B8C\u6574\u4EFB\u52A1 ZIP \u5F52\u6863\uFF08\u542B\u4E8B\u4EF6\u65E5\u5FD7\u3001\u56FE\u8C31\u3001\u62A5\u544A\u4E0E\u8D39\u7528\u5FEB\u7167\uFF09\u3002":"\u5DF2\u5F00\u59CB\u4E0B\u8F7D\u4EC5\u62A5\u544A ZIP \u5F52\u6863\uFF08\u542B\u6C47\u603B Markdown\u3001\u6F0F\u6D1E\u4E0E\u9A8C\u8BC1\u62A5\u544A\uFF09\u3002")}catch(O){s(O.message)}finally{v(!1)}}},$=async()=>{if(!(!a||S||typeof e.setTaskArchived!="function")){c(!0),s(""),p("");try{let O=!a.archived;await e.setTaskArchived(a.taskId,O),p(O?"\u4EFB\u52A1\u5DF2\u8BBE\u4E3A\u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F\u3002":"\u5DF2\u89E3\u9664\u5F52\u6863\u53EA\u8BFB\u4FDD\u62A4\u3002"),t()}catch(O){s(O.message)}finally{c(!1)}}},Be=async()=>{if(!(!b||P||typeof e.importArchive!="function")){z(!0),s(""),j(null);try{let O=await e.importArchive(b,{readOnly:I,conflict:E?"rename":"reject"});j(O),k(null),y.current&&(y.current.value=""),t()}catch(O){s(O.message)}finally{z(!1)}}};return(0,R.jsxs)("div",{className:"vf-settings-form",children:[a?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("div",{className:"vf-settings-section-head",children:[(0,R.jsx)("h3",{children:"\u4EFB\u52A1\u4FE1\u606F\u4E0E\u5F52\u6863\u4FDD\u62A4"}),a.archived&&(0,R.jsxs)("span",{className:"vf-archive-pill",children:[(0,R.jsx)(It,{size:11})," \u5F52\u6863\u53EA\u8BFB"]})]}),(0,R.jsxs)("div",{className:"vf-settings-task-id",children:[(0,R.jsx)("span",{children:"\u4EFB\u52A1 ID"}),(0,R.jsx)("code",{title:a.taskId,children:a.taskId})]}),(0,R.jsx)("div",{className:"vf-archive-card",children:(0,R.jsxs)("div",{className:"vf-archive-card-head",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)("strong",{children:a.archived?"\u5F53\u524D\u4E3A\u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F":"\u5F53\u524D\u4E3A\u53EF\u7F16\u8F91\u4EFB\u52A1"}),(0,R.jsx)("p",{className:"vf-settings-hint",children:a.archived?`\u4EC5\u652F\u6301\u53EA\u8BFB\u6D4F\u89C8\u3001\u67E5\u770B\u62A5\u544A\u4E0E\u5BFC\u51FA${a.archiveMeta?.source==="imported"?"\uFF08\u6765\u81EA ZIP \u5BFC\u5165\uFF09":""}\u3002`:"\u5F52\u6863\u540E\u5C06\u9501\u5B9A\u72B6\u6001\u4E0E\u5BA1\u6838\u8BB0\u5F55\uFF0C\u9632\u6B62\u8BEF\u64CD\u4F5C\u4FEE\u6539\u5B9E\u9A8C\u6570\u636E\u3002"})]}),(0,R.jsxs)("button",{type:"button",className:"vf-settings-button",disabled:S||!a.archived&&a.status==="running",title:!a.archived&&a.status==="running"?"\u8BF7\u5148\u6682\u505C\u6216\u7B49\u5F85\u8FD0\u884C\u7ED3\u675F\u540E\u518D\u5F52\u6863":void 0,onClick:()=>void $(),children:[S?(0,R.jsx)(ye,{size:13,className:"vf-spin"}):a.archived?(0,R.jsx)(ro,{size:13}):(0,R.jsx)(It,{size:13}),a.archived?"\u89E3\u9664\u5F52\u6863":"\u8BBE\u4E3A\u5F52\u6863\u53EA\u8BFB"]})]})}),(0,R.jsxs)("div",{className:"vf-archive-card",children:[(0,R.jsx)("div",{className:"vf-settings-section-head",children:(0,R.jsxs)("h3",{children:[(0,R.jsx)(Ds,{size:13})," \u5BFC\u51FA\u4EFB\u52A1\u5F52\u6863 (ZIP)"]})}),(0,R.jsxs)("div",{className:"vf-archive-modes",role:"radiogroup","aria-label":"\u5BFC\u51FA\u5185\u5BB9\u8303\u56F4",children:[(0,R.jsxs)("label",{className:i==="full"?"is-selected":"",children:[(0,R.jsx)("input",{type:"radio",name:"vf-export-mode",checked:i==="full",onChange:()=>m("full")}),(0,R.jsxs)("span",{children:[(0,R.jsx)("b",{children:"\u5B8C\u6574\u4EFB\u52A1\u6570\u636E"}),(0,R.jsx)("small",{children:"\u5305\u542B state.json\u3001events.jsonl\u3001\u62A5\u544A\u3001\u8BC1\u636E\u4E0E\u8D39\u7528\u5FEB\u7167\uFF0C\u53EF\u8DE8\u673A\u91CD\u65B0\u5BFC\u5165"})]})]}),(0,R.jsxs)("label",{className:i==="reports"?"is-selected":"",children:[(0,R.jsx)("input",{type:"radio",name:"vf-export-mode",checked:i==="reports",onChange:()=>m("reports")}),(0,R.jsxs)("span",{children:[(0,R.jsx)("b",{children:"\u4EC5\u5BFC\u51FA\u62A5\u544A"}),(0,R.jsx)("small",{children:"\u4EC5\u5305\u542B SUMMARY.md\u3001\u6F0F\u6D1E/\u9A8C\u8BC1\u62A5\u544A Markdown\u3001\u4EBA\u5DE5\u5BA1\u6838\u4E0E\u65F6\u95F4\u7EBF"})]})]})]}),(0,R.jsxs)("div",{className:"vf-settings-actions",children:[(0,R.jsxs)("button",{type:"button",className:"vf-settings-button",disabled:h||L,onClick:()=>void Z(),children:[h?(0,R.jsx)(ye,{size:13,className:"vf-spin"}):(0,R.jsx)(Wo,{size:13}),h?"\u68C0\u67E5\u4E2D\u2026":"\u5BFC\u51FA\u524D\u5B8C\u6574\u6027\u68C0\u67E5"]}),(0,R.jsxs)("button",{type:"button",className:"vf-settings-button is-primary",disabled:h||L,onClick:()=>void Q(),children:[L?(0,R.jsx)(ye,{size:13,className:"vf-spin"}):(0,R.jsx)(Vo,{size:13}),L?"\u6B63\u5728\u6253\u5305\u2026":i==="full"?"\u5BFC\u51FA\u5B8C\u6574 ZIP":"\u5BFC\u51FA\u62A5\u544A ZIP"]})]}),g&&(0,R.jsxs)("div",{className:`vf-integrity-box ${g.ok?"is-ok":"is-fail"}`,children:[(0,R.jsxs)("div",{className:"vf-integrity-head",children:[(0,R.jsxs)("strong",{children:[g.ok?(0,R.jsx)(ft,{size:13}):(0,R.jsx)(St,{size:13}),g.ok?"\u5B8C\u6574\u6027\u68C0\u67E5\u901A\u8FC7":"\u5B8C\u6574\u6027\u68C0\u67E5\u5B58\u5728\u9519\u8BEF"]}),(0,R.jsxs)("span",{children:["\u7EA6 ",g.summary.fileCount," \u4E2A\u6587\u4EF6 \xB7 ",xS(g.summary.totalBytes)]})]}),(0,R.jsx)("ul",{className:"vf-integrity-list",children:g.checks.map(O=>(0,R.jsxs)("li",{className:`st-${O.status}`,children:[(0,R.jsxs)("span",{children:[O.status==="pass"?(0,R.jsx)(ft,{size:11}):O.status==="warn"?(0,R.jsx)(Kt,{size:11}):(0,R.jsx)(St,{size:11}),O.label]}),(0,R.jsx)("small",{children:O.detail})]},O.key))}),g.warnings.length>0&&(0,R.jsx)("p",{className:"vf-settings-hint",children:g.warnings.join(" ")})]})]}),(0,R.jsx)(bS,{task:a}),(0,R.jsx)("dl",{className:"vf-settings-values",children:ae.map(([O,le])=>(0,R.jsxs)("div",{children:[(0,R.jsx)("dt",{children:O}),(0,R.jsx)("dd",{children:le})]},O))}),(0,R.jsx)("div",{className:"vf-settings-actions",children:(0,R.jsxs)("button",{type:"button",className:"vf-settings-button",onClick:W,children:[o?(0,R.jsx)(Ts,{size:14}):(0,R.jsx)(Ms,{size:14}),o?"\u5DF2\u590D\u5236\u5B8C\u6574 JSON":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167 (JSON)"]})})]}):(0,R.jsx)("p",{className:"vf-settings-hint",children:"\u5C1A\u672A\u9009\u4E2D\u4EFB\u52A1\u3002\u4F60\u53EF\u4EE5\u76F4\u63A5\u5728\u4E0B\u65B9\u5BFC\u5165\u5386\u53F2\u4EFB\u52A1 ZIP \u5F52\u6863\u3002"}),(0,R.jsxs)("div",{className:"vf-archive-card",children:[(0,R.jsx)("div",{className:"vf-settings-section-head",children:(0,R.jsxs)("h3",{children:[(0,R.jsx)(Lt,{size:13})," \u5BFC\u5165\u5386\u53F2\u4EFB\u52A1 (ZIP)"]})}),(0,R.jsx)("p",{className:"vf-settings-hint",children:"\u652F\u6301\u5BFC\u5165\u300C\u5B8C\u6574\u4EFB\u52A1\u6570\u636E\u300DZIP \u5305\u3002\u6587\u4EF6\u5C06\u76F4\u63A5\u89E3\u538B\u5230\u5F53\u524D\u5B58\u50A8\u6839\u76EE\u5F55\uFF08\u4E0D\u5360\u7528 C \u76D8\u7A7A\u95F4\uFF09\u3002"}),(0,R.jsx)("div",{className:"vf-import-picker",children:(0,R.jsx)("input",{ref:y,type:"file",accept:".zip,application/zip","aria-label":"\u9009\u62E9\u4EFB\u52A1\u5F52\u6863 ZIP \u6587\u4EF6",onChange:O=>{k(O.target.files?.[0]??null),j(null),s("")}})}),(0,R.jsxs)("div",{className:"vf-import-options",children:[(0,R.jsxs)("label",{children:[(0,R.jsx)("input",{type:"checkbox",checked:I,onChange:O=>A(O.target.checked)}),"\u5BFC\u5165\u540E\u8BBE\u4E3A\u5F52\u6863\u53EA\u8BFB\u6D4F\u89C8\uFF08\u63A8\u8350\uFF09"]}),(0,R.jsxs)("label",{children:[(0,R.jsx)("input",{type:"checkbox",checked:E,onChange:O=>B(O.target.checked)}),"\u82E5\u4EFB\u52A1 ID \u51B2\u7A81\u81EA\u52A8\u91CD\u547D\u540D\u4FDD\u7559"]})]}),(0,R.jsx)("div",{className:"vf-settings-actions",children:(0,R.jsxs)("button",{type:"button",className:"vf-settings-button is-primary",disabled:!b||P,onClick:()=>void Be(),children:[P?(0,R.jsx)(ye,{size:13,className:"vf-spin"}):(0,R.jsx)(en,{size:13}),P?"\u6B63\u5728\u5BFC\u5165\u5E76\u6821\u9A8C\u2026":"\u5BFC\u5165\u5386\u53F2\u4EFB\u52A1"]})}),H&&(0,R.jsxs)("div",{className:"vf-import-success",role:"status",children:[(0,R.jsxs)("div",{children:[(0,R.jsxs)("b",{children:["\u5BFC\u5165\u6210\u529F\uFF1A",H.title]}),(0,R.jsxs)("p",{children:["\u4EFB\u52A1 ID\uFF1A",(0,R.jsx)("code",{children:H.taskId}),H.renamed?"\uFF08\u51B2\u7A81\u5DF2\u81EA\u52A8\u91CD\u547D\u540D\uFF09":""," \xB7 ",H.findingsCount," \u6761\u53D1\u73B0 \xB7"," ",H.archived?"\u5F52\u6863\u53EA\u8BFB":"\u53EF\u7F16\u8F91"]})]}),l&&(0,R.jsx)("button",{type:"button",className:"vf-settings-button",onClick:()=>l(H.taskId),children:"\u6253\u5F00\u6B64\u4EFB\u52A1"})]})]}),f&&(0,R.jsx)("p",{className:"vf-settings-success",role:"status",children:f}),r&&(0,R.jsx)("p",{className:"vf-settings-error",role:"alert",children:r})]})}var Je=V(te(),1),vr=[{key:"display",label:"\u663E\u793A",Icon:Hs},{key:"storage",label:"\u5B58\u50A8",Icon:Xo},{key:"workers",label:"\u5E76\u53D1",Icon:dt},{key:"models",label:"\u6A21\u578B",Icon:bl},{key:"verify",label:"\u590D\u6838",Icon:Wo},{key:"policy",label:"\u7B56\u7565",Icon:$o},{key:"task",label:"\u5F52\u6863",Icon:Lt}];function $0({id:e,source:a,taskId:t,task:l,initialTab:o="display",onImported:n,onSaved:r,onClose:s}){let i=Math.max(0,vr.findIndex(v=>v.key===o)),[m,h]=(0,Cl.useState)(i),x=(0,Cl.useRef)([]),g=(0,Cl.useRef)(null);(0,Cl.useEffect)(()=>{let v=vr.findIndex(S=>S.key===o);v>=0&&h(v)},[o]),(0,Cl.useEffect)(()=>{x.current[m]?.focus()},[]),(0,Cl.useEffect)(()=>{g.current?.scrollTo(0,0)},[m]);function d(v,S){let c=vr.length-1,f;switch(v.key){case"ArrowLeft":f=S===0?c:S-1;break;case"ArrowRight":f=S===c?0:S+1;break;case"Home":f=0;break;case"End":f=c;break;default:return}v.preventDefault(),h(f),x.current[f]?.focus()}let L=[(0,Je.jsx)(H0,{source:a,onSaved:r}),(0,Je.jsx)(P0,{source:a,artifactDir:l?.artifactDir,onSaved:r}),(0,Je.jsx)(V0,{source:a,taskId:t,task:l,onSaved:r},t),(0,Je.jsx)(j0,{source:a,taskId:t,task:l,onSaved:r},t),(0,Je.jsx)(Y0,{source:a,taskId:t,task:l,onSaved:r},t),(0,Je.jsx)(J0,{source:a,taskId:t,task:l,onSaved:r},t),vr[m].key==="task"&&(0,Je.jsx)(W0,{source:a,task:l,onSaved:r,onImported:n},t)];return(0,Je.jsxs)("section",{className:"vf-settings",id:e,"aria-labelledby":`${e}-title`,onKeyDown:v=>{v.key!=="Escape"||v.defaultPrevented||(v.stopPropagation(),s())},children:[(0,Je.jsxs)("header",{className:"vf-settings-header",children:[(0,Je.jsx)("span",{className:"vf-settings-icon",children:(0,Je.jsx)(Ps,{size:16})}),(0,Je.jsx)("h2",{id:`${e}-title`,children:"\u63A7\u5236\u53F0\u8BBE\u7F6E"}),(0,Je.jsx)("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:s,children:(0,Je.jsx)(Da,{size:16})})]}),(0,Je.jsx)("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B",children:vr.map(({key:v,label:S,Icon:c},f)=>(0,Je.jsxs)("button",{type:"button",role:"tab",id:`${e}-tab-${v}`,"aria-controls":`${e}-panel-${v}`,"aria-selected":m===f,tabIndex:m===f?0:-1,ref:p=>{x.current[f]=p},onClick:()=>h(f),onKeyDown:p=>d(p,f),children:[(0,Je.jsx)(c,{size:14}),S]},v))}),(0,Je.jsx)("div",{className:"vf-settings-content",ref:g,children:vr.map(({key:v},S)=>(0,Je.jsx)("div",{role:"tabpanel",className:"vf-settings-pane",id:`${e}-panel-${v}`,"aria-labelledby":`${e}-tab-${v}`,hidden:m!==S,children:L[S]},v))})]})}var $a=V(He(),1);var me=V(te(),1);function Ip(e){if(!e)return"";let a=e.title?.replace(/\s+/g," ").trim();if(a)return a;let t=(e.goal||"").replace(/\s+/g," ").trim();if(!t)return"\u672A\u547D\u540D\u4EFB\u52A1";let l=t.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||t,o=l.length>=6?l:t;return o.length<=32?o:`${o.slice(0,31).trimEnd()}\u2026`}function e1(e){return!e||Number.isNaN(Date.parse(e))?"":new Date(e).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function a1({tasks:e,taskId:a,onChange:t,onDelete:l,onOpenImport:o,renderStatus:n,disabled:r=!1}){let[s,i]=(0,$a.useState)(!1),[m,h]=(0,$a.useState)(""),x=(0,$a.useRef)(null),g=(0,$a.useRef)(null),d=(0,$a.useRef)(null),L=(0,$a.useRef)(null),v=(0,$a.useId)(),S=e.find(p=>p.taskId===a),c=e.filter(p=>`${p.title??""} ${p.goal} ${p.taskId}`.toLowerCase().includes(m.trim().toLowerCase())),f=()=>{i(!1),g.current?.focus()};return(0,$a.useEffect)(()=>{if(!s)return;h(""),d.current?.focus();let p=y=>{x.current?.contains(y.target)||i(!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[s]),(0,$a.useEffect)(()=>{i(!1)},[a,r]),(0,me.jsxs)("div",{className:"vf-task-switcher",ref:x,onBlur:p=>{p.relatedTarget&&!p.currentTarget.contains(p.relatedTarget)&&i(!1)},children:[(0,me.jsxs)("button",{ref:g,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":s,"aria-controls":v,disabled:r||!e.length,title:S?.goal,onClick:()=>i(!s),onKeyDown:p=>{(p.key==="ArrowDown"||p.key==="ArrowUp")&&(p.preventDefault(),i(!0))},children:[(0,me.jsx)("span",{className:"vf-task-title",children:Ip(S)||(e.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")}),S?.archived&&(0,me.jsxs)("span",{className:"vf-archive-pill",title:"\u5F52\u6863\u53EA\u8BFB\u4EFB\u52A1",children:[(0,me.jsx)(It,{size:10})," \u53EA\u8BFB"]}),S&&n(S.status),(0,me.jsx)(xl,{size:14,className:s?"is-open":""})]}),s&&(0,me.jsxs)("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:v,onKeyDown:p=>{if(p.nativeEvent.isComposing)return;if(p.key==="Escape"){p.preventDefault(),p.stopPropagation(),f();return}let y=[...L.current?.querySelectorAll(".vf-task-option")??[]];if(!y.length)return;let b=y.indexOf(document.activeElement);if(p.key==="ArrowDown"||p.key==="ArrowUp"){p.preventDefault();let k=b<0?p.key==="ArrowDown"?0:y.length-1:(b+(p.key==="ArrowDown"?1:-1)+y.length)%y.length;y[k].focus()}else b>=0&&(p.key==="Home"||p.key==="End")&&(p.preventDefault(),y[p.key==="Home"?0:y.length-1].focus())},children:[(0,me.jsxs)("div",{className:"vf-task-search",children:[(0,me.jsx)(Jo,{size:14}),(0,me.jsx)("input",{ref:d,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:m,onChange:p=>h(p.target.value)}),m&&(0,me.jsx)("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{h(""),d.current?.focus()},children:(0,me.jsx)(Da,{size:13})}),(0,me.jsxs)("span",{children:[c.length," / ",e.length]})]}),(0,me.jsxs)("div",{ref:L,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868",children:[c.map(p=>(0,me.jsxs)("div",{className:`vf-task-row ${p.taskId===a?"is-selected":""}`,children:[(0,me.jsxs)("button",{className:`vf-task-option ${p.taskId===a?"is-selected":""}`,"data-task-id":p.taskId,"aria-current":p.taskId===a?"true":void 0,title:p.goal,onClick:()=>{t(p.taskId),f()},children:[(0,me.jsxs)("span",{className:"vf-task-option-heading",children:[(0,me.jsx)("span",{children:Ip(p)}),p.taskId===a&&(0,me.jsx)(_o,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})]}),(0,me.jsxs)("span",{className:"vf-task-option-meta",children:[n(p.status),p.archived&&(0,me.jsxs)("span",{className:"vf-archive-pill",children:[(0,me.jsx)(It,{size:9})," \u5F52\u6863\u53EA\u8BFB"]}),(0,me.jsx)("code",{title:p.taskId,children:p.taskId}),e1(p.updatedAt)&&(0,me.jsx)("time",{dateTime:p.updatedAt,children:e1(p.updatedAt)})]})]}),(0,me.jsx)("button",{className:"vf-task-delete","aria-label":`\u79FB\u5165\u56DE\u6536\u7AD9 ${Ip(p)}`,title:"\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4F1A\u4FDD\u7559",onClick:()=>{f(),l(p)},children:(0,me.jsx)(yl,{size:14})})]},p.taskId)),!c.length&&(0,me.jsx)("div",{className:"vf-task-no-results",role:"status",children:"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"})]}),o&&(0,me.jsx)("div",{className:"vf-task-popover-footer",children:(0,me.jsxs)("button",{type:"button",className:"vf-text-button",onClick:()=>{f(),o()},children:[(0,me.jsx)(en,{size:12})," \u5BFC\u5165\u5386\u53F2\u4EFB\u52A1 (ZIP)"]})})]})]})}var t1=V(He(),1);var Oe=V(te(),1);function l1({task:e}){let[a,t]=(0,t1.useState)(!1),l=mr(e.timeBudget?.maxSeconds),o=Date.parse(e.createdAt??""),n=e.scope,r=!n||Array.isArray(n)&&!n.length;return(0,Oe.jsxs)("details",{className:"vf-task-overview",onToggle:s=>t(s.currentTarget.open),children:[(0,Oe.jsxs)("summary",{children:["\u6388\u6743\u4E0E\u5B58\u50A8",e.status==="paused_budget"?(0,Oe.jsx)("strong",{children:"\u9884\u7B97\u6682\u505C"}):e.timeBudget?.maxSeconds===null?(0,Oe.jsx)("strong",{children:"\u672C\u8F6E\u672A\u9650\u65F6"}):l!==null&&(0,Oe.jsxs)("span",{children:["\u672C\u8F6E\u4E0A\u9650 ",Ks(l)]})]}),a&&(0,Oe.jsxs)("dl",{className:"vf-settings-paths",children:[(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("dt",{children:"\u8BB0\u5F55\u7684\u6388\u6743\u8303\u56F4"}),(0,Oe.jsx)("dd",{children:r?"\u5F53\u524D\u8BB0\u5F55\u672A\u63D0\u4F9B\u8303\u56F4\uFF0C\u8BF7\u5148\u6838\u5BF9\u6388\u6743\u3002":(0,Oe.jsx)("code",{children:typeof n=="string"?n:JSON.stringify(n)})})]}),e.constraints?.length?(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("dt",{children:"\u9650\u5236\u6761\u4EF6"}),(0,Oe.jsx)("dd",{children:e.constraints.join(" \xB7 ")})]}):null,(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("dt",{children:"\u521B\u5EFA\u65F6\u95F4"}),(0,Oe.jsx)("dd",{children:Number.isNaN(o)?"\u672A\u77E5":new Date(o).toLocaleString("zh-CN")})]}),(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("dt",{children:"\u6570\u636E\u4F4D\u7F6E"}),(0,Oe.jsx)("dd",{children:(0,Oe.jsx)("code",{children:e.artifactDir||"\u672A\u63D0\u4F9B"})})]}),e.reason&&e.status!=="running"&&(0,Oe.jsxs)("div",{children:[(0,Oe.jsx)("dt",{children:"\u6682\u505C\u6216\u7ED3\u675F\u539F\u56E0"}),(0,Oe.jsx)("dd",{children:e.reason})]})]})]})}var $t=V(He(),1);var on=V(te(),1),o1={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},yS={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function Js({finding:e}){let{rating:a,severity:t,estimate:l,verification:o}=e;if(a&&"score"in a)return(0,on.jsxs)("span",{className:`vf-severity sev-${t}`,title:a.vector,children:[o1[t??""]," \xB7 CVSS 3.1 ",a.score.toFixed(1)]});if(a&&"exclusion"in a)return(0,on.jsxs)("span",{className:"vf-severity sev-neutral",children:["\u4E0D\u8BA1 \xB7 ",yS[a.exclusion]??"\u5DF2\u6392\u9664"]});if(o?.status==="skipped")return(0,on.jsx)("span",{className:"vf-severity sev-neutral",title:l?.vector??o.notes??void 0,children:l?`\u9884\u4F30 ${l.score.toFixed(1)} \xB7 \u672A\u590D\u6838`:"\u4F4E\u4EF7\u503C \xB7 \u672A\u590D\u6838"});if(l)return(0,on.jsxs)("span",{className:"vf-severity sev-neutral",title:l.vector,children:["\u672A\u8BC4\u7EA7 \xB7 \u9884\u4F30 ",l.score.toFixed(1)]});let n=o1[t??""];return(0,on.jsx)("span",{className:"vf-severity sev-neutral",children:n?`\u65E7\u8BC4\u7EA7 \xB7 ${n}`:"\u672A\u8BC4\u7EA7"})}var ce=V(te(),1);function af(e){let a=e?.verification?.status;return a==="verified"||a==="rejected"||a==="inconclusive"}function LS(e){let a=e.split(`
`),t=[],l=0;for(;l<a.length;){let o=a[l],n=l;if(!o.trim()){l++;continue}let r=o.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);if(r){let s=[];for(l++;l<a.length&&a[l]!==r[1];)s.push(a[l++]);l++,t.push((0,ce.jsx)("pre",{children:s.join(`
`)},n))}else if(o.startsWith("# "))t.push((0,ce.jsx)("h1",{children:o.slice(2)},n)),l++;else if(o.startsWith("## "))t.push((0,ce.jsx)("h2",{children:o.slice(3)},n)),l++;else if(o.startsWith("### "))t.push((0,ce.jsx)("h3",{children:o.slice(4)},n)),l++;else if(o.startsWith("> "))t.push((0,ce.jsx)("blockquote",{children:o.slice(2)},n)),l++;else if(o.startsWith("- ")){let s=[];for(;l<a.length&&a[l].startsWith("- ");)s.push(a[l++].slice(2));t.push((0,ce.jsx)("ul",{children:s.map((i,m)=>(0,ce.jsx)("li",{children:i},m))},n))}else if(/^\d+\.\s+/.test(o)){let s=[];for(;l<a.length&&/^\d+\.\s+/.test(a[l]);)s.push(a[l++].replace(/^\d+\.\s+/,""));t.push((0,ce.jsx)("ol",{children:s.map((i,m)=>(0,ce.jsx)("li",{children:i},m))},n))}else t.push((0,ce.jsx)("p",{children:o},n)),l++}return t}function n1({source:e,taskId:a,finding:t,kind:l="vulnerability",onChangeKind:o,onClose:n}){let[r,s]=(0,$t.useState)(""),[i,m]=(0,$t.useState)(""),[h,x]=(0,$t.useState)(!0),[g,d]=(0,$t.useState)(0),L=t.rating,v=L&&("vector"in L?L.vector:L.exclusion),S=`${t.verification?.status??"unverified"}:${t.verification?.verifiedAt??""}`,c=af(t),f=l==="verification"&&c?"verification":"vulnerability",p=(0,$t.useRef)(null);(0,$t.useEffect)(()=>{let k=document.activeElement;return p.current?.focus(),()=>{k?.isConnected&&k.focus()}},[]),(0,$t.useEffect)(()=>{let k=new AbortController,I=!0;return s(""),m(""),x(!0),(f==="verification"?e.verificationReport(a,t.id,k.signal):e.report(a,t.id,k.signal)).then(E=>{I&&s(E)}).catch(E=>{I&&m(E.message)}).finally(()=>{I&&x(!1)}),()=>{I=!1,k.abort()}},[e,a,t.id,f,g,v,S]);let y=()=>{let k=URL.createObjectURL(new Blob([r],{type:"text/markdown;charset=utf-8"})),I=document.createElement("a");I.href=k,I.download=f==="verification"?`${t.id}-verification.md`:`${t.id}.md`,document.body.appendChild(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(k),0)},b=f==="verification"?t.report?.verificationReportPath??`artifacts/verifications/${t.id}.md`:t.report?.path??`${t.id}.md`;return(0,ce.jsxs)("section",{className:"vf-report-panel","aria-label":f==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:p,onKeyDown:k=>{k.key==="Escape"&&(k.stopPropagation(),n())},children:[(0,ce.jsxs)("div",{className:"vf-section-heading",children:[(0,ce.jsxs)("span",{children:[f==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A"," ",(0,ce.jsx)("small",{children:f==="verification"?t.verification?.status==="verified"?"Verifier \u72EC\u7ACB\u590D\u73B0\u6B65\u9AA4":t.verification?.status==="rejected"?"Verifier \u672A\u901A\u8FC7\u7406\u7531":"Verifier \u590D\u6D4B\u8BB0\u5F55":`${t.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":t.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":t.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":t.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":""}\u6807\u51C6\u683C\u5F0F`})]}),(0,ce.jsxs)("div",{className:"vf-report-actions",children:[c&&o&&(0,ce.jsxs)("div",{className:"vf-report-switch",role:"tablist","aria-label":"\u5207\u6362\u62A5\u544A\u7C7B\u578B",children:[(0,ce.jsx)("button",{type:"button",role:"tab","aria-selected":f==="vulnerability",className:f==="vulnerability"?"is-active":"",onClick:()=>o("vulnerability"),children:"\u6F0F\u6D1E\u62A5\u544A"}),(0,ce.jsx)("button",{type:"button",role:"tab","aria-selected":f==="verification",className:f==="verification"?"is-active":"",onClick:()=>o("verification"),children:"\u9A8C\u8BC1\u62A5\u544A"})]}),(0,ce.jsxs)("button",{className:"vf-text-button",disabled:h||!!i||!r,onClick:y,children:[(0,ce.jsx)(Vo,{size:13})," \u4E0B\u8F7D Markdown"]}),(0,ce.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u62A5\u544A\u9762\u677F",onClick:n,children:(0,ce.jsx)(Da,{size:15})})]})]}),(0,ce.jsx)("p",{className:"vf-report-path",title:b,children:b}),(0,ce.jsx)("p",{className:"vf-context-note",children:"\u81EA\u52A8\u751F\u6210\u7684\u5185\u5BB9\u4ECD\u9700\u4EBA\u5DE5\u6838\u5B9E\u3002"}),!/^> 漏洞评级：/m.test(r)&&(0,ce.jsx)(Js,{finding:t}),e.kind==="demo"&&(0,ce.jsx)("p",{className:"vf-muted",children:"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"}),h?(0,ce.jsxs)("p",{role:"status",children:[(0,ce.jsx)(ye,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"]}):i?(0,ce.jsxs)("div",{role:"alert",children:[(0,ce.jsx)("p",{children:i}),(0,ce.jsx)("button",{className:"vf-text-button",onClick:()=>d(k=>k+1),children:"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A"})]}):(0,ce.jsx)("article",{className:"vf-report-content",children:LS(r)})]})}var u=V(te(),1),Rp={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u590D\u6838",confirmed:"\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7",rejected:"\u81EA\u52A8\u590D\u6838\u672A\u901A\u8FC7",skipped:"\u672A\u81EA\u52A8\u590D\u6838",verified:"\u81EA\u52A8\u590D\u6838\u901A\u8FC7",verifying:"\u81EA\u52A8\u590D\u6838\u4E2D",unverified:"\u672A\u81EA\u52A8\u590D\u6838",inconclusive:"\u7ED3\u8BBA\u4E0D\u786E\u5B9A",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},Mp={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:Gs},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:Po},fact:{text:"\u4E8B\u5B9E",icon:Go},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:Ua}},f1="vulfinder:findingsSort",SS=new Set(["cvss-desc","cvss-asc","human-first","verified-first","newest","default"]),r1={critical:9.5,high:7.5,medium:5,low:2.5,info:.1},s1={verified:0,verifying:1,unverified:2,inconclusive:3,rejected:4,skipped:5};function CS(){try{let e=window.localStorage?.getItem(f1);if(e&&SS.has(e))return e}catch{}return"cvss-desc"}function tf(e){return e.rating&&"score"in e.rating&&typeof e.rating.score=="number"?e.rating.score:e.rating&&"exclusion"in e.rating?null:e.estimate&&typeof e.estimate.score=="number"?e.estimate.score:e.severity&&Object.hasOwn(r1,e.severity)?r1[e.severity]:null}function i1(e){let a=e.createdAt??e.updatedAt??e.verification?.verifiedAt??"",t=a?Date.parse(a):NaN;return Number.isNaN(t)?0:t}function u1(e,a){if(a==="default")return[...e];let t=new Map(e.map((o,n)=>[o.id,n])),l=(o,n)=>{let r=tf(o),s=tf(n);if(r!==null&&s!==null&&r!==s)return s-r;if(r!==null&&s===null)return-1;if(r===null&&s!==null)return 1;let i=o.rating&&"score"in o.rating?1:0,m=n.rating&&"score"in n.rating?1:0;return i!==m?m-i:(t.get(o.id)??0)-(t.get(n.id)??0)};return[...e].sort((o,n)=>{if(a==="cvss-desc")return l(o,n);if(a==="cvss-asc"){let r=tf(o),s=tf(n);return r!==null&&s!==null&&r!==s?r-s:r!==null&&s===null?-1:r===null&&s!==null?1:(t.get(o.id)??0)-(t.get(n.id)??0)}if(a==="human-first"){let r=bp[Ll(o).status]??9,s=bp[Ll(n).status]??9;return r!==s?r-s:l(o,n)}if(a==="verified-first"){let r=s1[o.verification?.status??"unverified"]??9,s=s1[n.verification?.status??"unverified"]??9;return r!==s?r-s:l(o,n)}if(a==="newest"){let r=i1(o),s=i1(n);return r!==s?s-r:(t.get(n.id)??0)-(t.get(o.id)??0)}return(t.get(o.id)??0)-(t.get(n.id)??0)})}var Ap=e=>typeof e=="string"?e:e==null?"":JSON.stringify(e,null,2),Dp=e=>e.length>26?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e,Np=e=>e&&!Number.isNaN(Date.parse(e))?new Date(e).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function lf({status:e}){return(0,u.jsxs)("span",{className:`vf-badge s-${e}`,children:[(0,u.jsx)("i",{}),Rp[e]??e]})}function gr({title:e,detail:a}){return(0,u.jsxs)("div",{className:"vf-empty",children:[(0,u.jsx)(Qo,{size:28}),(0,u.jsx)("strong",{children:e}),(0,u.jsx)("p",{children:a})]})}function wS(e,a,t){let l=(0,U.useMemo)(()=>new URLSearchParams(window.location.search).get("taskId")??"",[]),[o,n]=(0,U.useState)([]),[r,s]=(0,U.useState)(l),i=(0,U.useRef)(!!l),m=(0,U.useRef)(void 0),h=(0,U.useCallback)(z=>{i.current=!0,s(z)},[]),[x,g]=(0,U.useState)(null),[d,L]=(0,U.useState)(""),[v,S]=(0,U.useState)(""),[c,f]=(0,U.useState)(!0),[p,y]=(0,U.useState)(0),[b,k]=(0,U.useState)(),[I,A]=(0,U.useState)(),E=(0,U.useRef)(new Set),B=(0,U.useCallback)(()=>y(z=>z+1),[]),P=z=>{E.current.add(z),n(H=>H.filter(j=>j.taskId!==z)),s(H=>H===z?o.find(j=>j.taskId!==z)?.taskId??"":H),g(H=>H?.taskId===z?null:H),B()};return(0,U.useEffect)(()=>{if(!t||i.current||!o.length||m.current===t)return;let z=o.find(H=>H.mainSessionId===t);z&&(m.current=t,s(z.taskId))},[t,o]),(0,U.useEffect)(()=>{if(!a)return;let z=!1,H,j=new AbortController,Y=async()=>{try{let ae=(await e.tasks(j.signal)).filter(W=>!E.current.has(W.taskId));if(z)return;n(ae),A(new Date().toISOString()),s(W=>{let Z=t?ae.find(Q=>Q.mainSessionId===t):void 0;return!i.current&&Z&&m.current!==t?(m.current=t,Z.taskId):ae.some(Q=>Q.taskId===W)?W:Z?.taskId??ae[0]?.taskId??""}),L(""),ae.length||(g(null),f(!1))}catch(ae){z||(L(ae.message),f(!1))}finally{!z&&e.kind==="live"&&(H=setTimeout(Y,5e3))}};return Y(),()=>{z=!0,j.abort(),clearTimeout(H)}},[e,a,p,t]),(0,U.useEffect)(()=>{if(g(ae=>ae?.taskId===r?ae:null),f(!!r),k(void 0),S(""),!a||!r)return;let z=!1,H,j=new AbortController,Y=async()=>{let ae=2e3;try{let W=await e.state(r,j.signal);if(z||E.current.has(r))return;(W.status==="done"||W.status==="cancelled")&&(ae=15e3),g(W),k(new Date().toISOString()),S("")}catch(W){z||S(W.message)}finally{z||(f(!1),e.kind==="live"&&(H=setTimeout(Y,ae)))}};return Y(),()=>{z=!0,j.abort(),clearTimeout(H)}},[r,e,a,p]),{tasks:o,taskId:r,setTaskId:h,snapshot:x?.taskId===r?x:null,listSynced:I,listError:d,detailError:v,error:d||v,loading:c,refresh:B,synced:b,setSnapshot:g,forgetTask:P}}function IS({snapshot:e,selected:a,onSelect:t,query:l,filter:o}){let n=(0,U.useMemo)(()=>Sp(e),[e]),r=(0,U.useMemo)(()=>R0(a,n.edges),[a,n.edges]),s=(0,U.useRef)(null),i=(0,U.useRef)(null),m=(0,U.useRef)(!1),[h,x]=(0,U.useState)({x:0,y:20,scale:1}),g=(0,U.useId)().replace(/:/g,""),d=(0,U.useCallback)(()=>{let b=s.current?.clientWidth??420,k=s.current?.clientHeight??440,I=Math.max(.65,Math.min(1,(b-48)/400,(k-64)/n.height));x({x:8,y:Math.max(16,(k-n.height*I)/2),scale:I})},[n.height]),L=()=>{let b=n.nodes.find(A=>A.id===a);if(!b||!s.current)return;let{clientWidth:k,clientHeight:I}=s.current;x(A=>({...A,x:k/2-(b.x+168/2)*A.scale,y:I/2-(b.y+92/2)*A.scale}))},v=(0,U.useRef)(d);v.current=()=>{d(),L()},(0,U.useEffect)(()=>{let b=new ResizeObserver(()=>v.current());return s.current&&b.observe(s.current),v.current(),()=>b.disconnect()},[e.taskId]),(0,U.useEffect)(()=>{L()},[a]);let S=()=>{let b=s.current?.clientWidth??420,k=s.current?.clientHeight??440,I=Math.min(1,(b-32)/n.width,(k-64)/n.height);x({x:(b-n.width*I)/2,y:(k-n.height*I)/2,scale:I})},c=(0,U.useCallback)((b,k,I)=>x(A=>{let E=Math.max(.05,Math.min(1.6,A.scale*b));return{scale:E,x:k-(k-A.x)*E/A.scale,y:I-(I-A.y)*E/A.scale}}),[]),f=b=>c(b,(s.current?.clientWidth??420)/2,(s.current?.clientHeight??420)/2);(0,U.useEffect)(()=>{let b=s.current;if(!b)return;let k=I=>{I.preventDefault();let{deltaX:A,deltaY:E,deltaMode:B,shiftKey:P,ctrlKey:z,metaKey:H,clientX:j,clientY:Y}=I,ae=b.getBoundingClientRect(),W=B===1?16:B===2?ae.height:1;if(z||H){let $=Math.max(-400,Math.min(400,(E||A)*W));c(Math.exp(-$*.002),j-ae.left,Y-ae.top);return}let Z=(A||(P?0:E))*W,Q=(P?E:0)*W;x($=>({...$,x:$.x-Z,y:$.y-Q}))};return b.addEventListener("wheel",k,{passive:!1}),()=>b.removeEventListener("wheel",k)},[c]);let p=new Map(n.nodes.map(b=>[b.id,b])),y=b=>(!l||`${b.title} ${b.id}`.toLowerCase().includes(l.toLowerCase()))&&(o==="all"||b.status===o||o==="running"&&b.kind==="goal");return(0,u.jsxs)("div",{className:"vf-graph-wrap",children:[(0,u.jsx)("div",{className:"vf-graph",ref:s,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:b=>b.preventDefault(),onClickCapture:b=>{m.current&&b.detail!==0&&(b.preventDefault(),b.stopPropagation()),m.current=!1},onPointerDown:b=>{if(b.button!==0)return;b.preventDefault();let k=b.target.closest("button");k?.focus({preventScroll:!0});let I=window.getSelection();I?.anchorNode&&b.currentTarget.contains(I.anchorNode)&&I.removeAllRanges(),m.current=!1,i.current={x:b.clientX,y:b.clientY,ox:h.x,oy:h.y,pointerId:b.pointerId,moved:!1},k||b.currentTarget.setPointerCapture(b.pointerId)},onPointerMove:b=>{let k=i.current;if(!k||k.pointerId!==b.pointerId||!k.moved&&Math.hypot(b.clientX-k.x,b.clientY-k.y)<4)return;k.moved=!0,m.current=!0,b.currentTarget.setPointerCapture(b.pointerId);let I=k.ox+b.clientX-k.x,A=k.oy+b.clientY-k.y;x(E=>({...E,x:I,y:A}))},onPointerUp:()=>{i.current=null},onPointerCancel:()=>{i.current=null},onLostPointerCapture:()=>{i.current=null},children:(0,u.jsxs)("div",{className:"vf-stage",style:{width:n.width,height:n.height,transform:`translate(${h.x}px, ${h.y}px) scale(${h.scale})`},children:[(0,u.jsxs)("svg",{className:"vf-edges",width:n.width,height:n.height,"aria-hidden":"true",children:[(0,u.jsx)("defs",{children:(0,u.jsx)("marker",{id:g,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto",children:(0,u.jsx)("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"})})}),n.edges.map(b=>{let k=p.get(b.source),I=p.get(b.target),A=k.x+168,E=I.x,B=k.y+92/2,P=I.y+92/2,z=a&&r.has(b.source)&&r.has(b.target),H=I.kind==="finding"&&k.kind==="intent",j=I.kind==="finding"&&k.kind==="fact",Y=H&&E-A>100,ae=Y?`M${A},${B} C${A+24},${B} ${A+24},14 ${A+48},14 L${E-48},14 C${E-24},14 ${E-24},${P} ${E-3},${P}`:`M${A},${B} C${A+32},${B} ${E-32},${P} ${E-3},${P}`;return(0,u.jsxs)("g",{"data-source":b.source,"data-target":b.target,className:`${I.kind==="finding"?"vf-finding-edge":""} ${H?"vf-origin-edge":""} ${j?"vf-support-edge":""} ${a&&!z?"dim":""}`,children:[(0,u.jsx)("path",{className:z?"traced":"",d:ae,markerEnd:`url(#${g})`}),(0,u.jsx)("text",{x:(A+E)/2,y:Y?10:(B+P)/2-7,textAnchor:"middle",children:b.label})]},`${b.source}-${b.target}`)})]}),n.nodes.map(b=>{let k=Mp[b.kind].icon,I=!y(b)||a&&!r.has(b.id);return(0,u.jsxs)("button",{type:"button",className:`vf-node k-${b.kind} ${b.status==="running"?"is-running":""} ${a===b.id?"is-selected":""} ${I?"is-dim":""}`,style:{left:b.x,top:b.y},onClick:()=>t(b.id),"aria-pressed":a===b.id,title:b.title,children:[(0,u.jsxs)("span",{className:"vf-node-top",children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(k,{size:12}),Mp[b.kind].text]}),(0,u.jsx)("span",{className:`vf-node-status s-${b.status}`,children:Rp[b.status]??b.status})]}),(0,u.jsx)("strong",{children:b.title}),(0,u.jsxs)("span",{className:"vf-node-bottom",children:[b.kind==="intent"?`P${b.raw.priority??5} \xB7 ${b.raw.attempts??0} \u6B21\u5C1D\u8BD5`:b.kind==="finding"&&!n.edges.some(A=>A.target===b.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":b.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":b.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":Dp(b.id),(0,u.jsx)(Zt,{size:11})]})]},b.id)})]})}),(0,u.jsxs)("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E",children:[(0,u.jsx)("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"]}),(0,u.jsxs)("div",{className:"vf-zoom",children:[(0,u.jsx)("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>f(1/1.2),children:(0,u.jsx)(Zo,{size:14})}),(0,u.jsxs)("span",{children:[Math.round(h.scale*100),"%"]}),(0,u.jsx)("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>f(1.2),children:(0,u.jsx)(Ko,{size:14})}),(0,u.jsx)("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:d,children:(0,u.jsx)(Yo,{size:13})}),(0,u.jsx)("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:S,children:(0,u.jsx)(Fo,{size:13})})]}),!n.nodes.some(y)&&(0,u.jsx)("div",{className:"vf-graph-no-match",children:"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"})]})}function kS({snapshot:e,nodeId:a,onClose:t,onSelect:l,onReport:o,onVerify:n,verifyingId:r,onSaveHumanReview:s,humanReviewSavingId:i}){let{nodes:m,edges:h}=Sp(e),x=m.find(S=>S.id===a);if(!x)return null;let g=x.kind==="intent"?x.raw:null,d=x.kind==="finding"?x.raw:null,L=x.kind==="fact"?x.raw:null,v=h.filter(S=>(S.target===a||S.source===a)&&!(d&&S.target===a&&m.find(c=>c.id===S.source)?.kind==="fact"));return(0,u.jsxs)("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5",children:[(0,u.jsxs)("div",{className:"vf-section-heading",children:[(0,u.jsxs)("span",{children:[Mp[x.kind].text,"\u8BE6\u60C5"]}),(0,u.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:t,children:(0,u.jsx)(Da,{size:14})})]}),(0,u.jsx)("h3",{children:x.title}),(0,u.jsxs)("div",{className:"vf-detail-meta",children:[(0,u.jsx)(lf,{status:x.status}),d&&(0,u.jsx)(Js,{finding:d}),d&&(0,u.jsx)(yp,{review:Ll(d)}),d?.report?.impactCategory&&(0,u.jsx)("span",{className:"vf-impact-category",children:d.report.impactCategory}),(0,u.jsx)("code",{children:Dp(x.id)})]}),g&&(0,u.jsxs)("div",{className:"vf-detail-grid",children:[(0,u.jsxs)("span",{children:["\u4F18\u5148\u7EA7 ",(0,u.jsxs)("b",{children:["P",g.priority??5]})]}),(0,u.jsxs)("span",{children:["\u6267\u884C\u5C1D\u8BD5 ",(0,u.jsxs)("b",{children:[g.attempts??0," \u6B21"]})]}),(0,u.jsxs)("span",{children:["\u6765\u6E90 ",(0,u.jsx)("b",{children:g.origin??"\u672A\u63D0\u4F9B"})]}),(0,u.jsxs)("span",{children:["\u66F4\u65B0\u65F6\u95F4 ",(0,u.jsx)("b",{children:Np(g.updatedAt)})]})]}),g?.checkpoint?(0,u.jsxs)("div",{className:"vf-detail-text",children:[(0,u.jsx)("span",{children:"\u6267\u884C\u68C0\u67E5\u70B9"}),(0,u.jsx)("pre",{children:Ap(g.checkpoint)})]}):null,g?.result?(0,u.jsxs)("div",{className:"vf-detail-text",children:[(0,u.jsx)("span",{children:"\u6267\u884C\u7ED3\u679C"}),(0,u.jsx)("pre",{children:Ap(g.result)})]}):null,x.kind==="goal"&&(0,u.jsxs)("div",{className:"vf-detail-text",children:[(0,u.jsx)("span",{children:"\u6388\u6743\u8303\u56F4"}),(0,u.jsx)("pre",{children:Ap(e.scope)}),e.constraints?.map(S=>(0,u.jsx)("p",{children:S},S))]}),x.kind==="finding"&&(0,u.jsxs)("p",{className:"vf-muted",children:["\u8BC1\u636E ID\uFF1A",e.findings.find(S=>S.id===x.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"]}),L&&(0,u.jsxs)("p",{className:"vf-muted",children:["\u5173\u8054\u8BC1\u636E\uFF1A",L.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"]}),d&&(0,u.jsxs)("div",{className:"vf-support-facts",children:[d.verification?.status==="rejected"&&d.verification.notes&&(0,u.jsxs)("p",{className:"vf-verification-summary is-rejected",children:[(0,u.jsx)("b",{children:"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"}),d.verification.notes]}),d.verification?.status==="skipped"&&d.verification.notes&&(0,u.jsxs)("p",{className:"vf-verification-summary",children:[(0,u.jsx)("b",{children:"\u5DF2\u8DF3\u8FC7\u590D\u6838\uFF1A"}),d.verification.notes]}),(0,u.jsxs)("div",{className:"vf-finding-actions",children:[(0,u.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>o(d.id,"vulnerability"),children:[(0,u.jsx)(no,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"]}),af(d)&&(0,u.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>o(d.id,"verification"),children:[(0,u.jsx)(Ua,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A"]}),d.verification?.status==="skipped"&&(0,u.jsxs)("button",{className:"vf-text-button vf-report-entry",disabled:!!e.archived||e.status!=="running"||r===d.id,title:e.archived?"\u5F52\u6863\u53EA\u8BFB\u4EFB\u52A1\u4E0D\u53EF\u53D1\u8D77\u590D\u6838":e.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>n(d.id),children:[r===d.id?(0,u.jsx)(ye,{size:12,className:"vf-spin"}):(0,u.jsx)(Ua,{size:13}),r===d.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"]}),d.verification?.status==="verifying"&&(0,u.jsxs)("span",{className:"vf-muted",children:[(0,u.jsx)(ye,{size:11,className:"vf-spin"})," Verifier \u590D\u6D4B\u4E2D\u2026"]})]}),(0,u.jsx)(Lp,{finding:d,readOnly:!!e.archived,saving:i===d.id,onSave:S=>s(d,S)}),(0,u.jsxs)("div",{className:"vf-section-heading",children:["\u652F\u6491\u4E8B\u5B9E ",(0,u.jsxs)("span",{children:[d.factIds?.length??0," \u6761"]})]}),(d.factIds??[]).map(S=>{let c=e.facts.find(f=>f.id===S);return c?(0,u.jsxs)("button",{className:"vf-support-fact",onClick:()=>l(S),children:[(0,u.jsx)(Go,{size:12}),(0,u.jsx)("span",{children:c.summary}),(0,u.jsx)(Qt,{size:12})]},S):(0,u.jsxs)("p",{className:"vf-muted",children:["\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",Dp(S)]},S)}),!d.factIds?.length&&(0,u.jsx)("p",{className:"vf-muted",children:"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002"})]}),(0,u.jsxs)("div",{className:"vf-relations",children:[v.map(S=>{let c=m.find(f=>f.id===(S.source===a?S.target:S.source));return c&&(0,u.jsxs)("button",{onClick:()=>l(c.id),children:[(0,u.jsx)("span",{children:S.source===a?S.label:`\u4E0A\u6E38 \xB7 ${S.label}`}),(0,u.jsx)("b",{children:c.title}),(0,u.jsx)(Qt,{size:13})]},`${S.source}-${S.target}`)}),!v.length&&!d?.factIds?.length&&(0,u.jsx)("p",{className:"vf-muted",children:"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002"})]})]})}function d1({source:e,visible:a=!0,preferredSessionId:t,renderAgentSessions:l}){let{tasks:o,taskId:n,setTaskId:r,snapshot:s,error:i,loading:m,refresh:h,synced:x,setSnapshot:g,listSynced:d,listError:L,detailError:v,forgetTask:S}=wS(e,a,t),[c,f]=(0,U.useState)("chain"),[p,y]=(0,U.useState)(!1),[b,k]=(0,U.useState)(null),[I,A]=(0,U.useState)(!1),[E,B]=(0,U.useState)(""),[P,z]=(0,U.useState)(0),H=(0,U.useCallback)(()=>z(T=>T+1),[]),[j,Y]=(0,U.useState)(null),[ae,W]=(0,U.useState)(!1),[Z,Q]=(0,U.useState)(""),[$,Be]=(0,U.useState)(0),O=(0,U.useCallback)(()=>Be(T=>T+1),[]);(0,U.useEffect)(()=>{if(Y(Ye=>Ye?.taskId===n?Ye:null),Q(""),!a||!n||c!=="timeline"||typeof e.timeline!="function"){W(!1);return}let T=!1,se,ya=new AbortController,ra=async()=>{W(!0);try{let Ye=await e.timeline(n,ya.signal);if(T)return;Y(Ye),Q("")}catch(Ye){!T&&!ya.signal.aborted&&Q(Ye.message)}finally{T||(W(!1),e.kind==="live"&&c==="timeline"&&(se=setTimeout(ra,s?.status==="running"?5e3:15e3)))}};return ra(),()=>{T=!0,ya.abort(),clearTimeout(se)}},[e,n,a,c,s?.status,$]),(0,U.useEffect)(()=>{if(k(Ye=>Ye?.taskId===n?Ye:null),B(""),!a||!n||typeof e.costs!="function"){A(!1);return}let T=!1,se,ya=new AbortController,ra=async()=>{A(!0);try{let Ye=await e.costs(n,ya.signal);if(T)return;k(Ye),B("")}catch(Ye){!T&&!ya.signal.aborted&&B(Ye.message)}finally{T||(A(!1),e.kind==="live"&&c==="costs"&&(se=setTimeout(ra,s?.status==="running"?5e3:15e3)))}};return ra(),()=>{T=!0,ya.abort(),clearTimeout(se)}},[e,n,a,c,s?.status,P]);let[le,ve]=(0,U.useState)("graph"),[w,q]=(0,U.useState)("all"),[F,ge]=(0,U.useState)(""),[Pe,De]=(0,U.useState)(null),[Fe,aa]=(0,U.useState)(!1),[re,el]=(0,U.useState)("display"),At=(0,U.useId)(),po=(0,U.useRef)(null),qa=T=>{el(T),aa(!0)},[Mt,rn]=(0,U.useState)(null),hr=(T,se="vulnerability")=>rn({id:T,kind:se}),[nf,x1]=(0,U.useState)("light"),[al,Ep]=(0,U.useState)(!1),[wl,Ws]=(0,U.useState)(null),sn=(0,U.useRef)(!1),Il=(0,U.useRef)(!1),[xr,Dt]=(0,U.useState)(null),[$s,rf]=(0,U.useState)(null),[un,Op]=(0,U.useState)(!1),mo=(0,U.useRef)(!1),[b1,sf]=(0,U.useState)(""),[ei,Bp]=(0,U.useState)(null),[br,Hp]=(0,U.useState)(null),[uf,yr]=(0,U.useState)(null),[ff,y1]=(0,U.useState)(()=>CS()),[ai,df]=(0,U.useState)("all"),[cf,Up]=(0,U.useState)(null),[L1,pf]=(0,U.useState)(null),ti=(0,U.useRef)(null);(0,U.useEffect)(()=>{if(e.kind!=="live"||!a||!n)return;let T=()=>h();window.addEventListener("focus",T);try{let se=new BroadcastChannel("dsh-vulfinder:human-review");ti.current=se,se.onmessage=({data:ya})=>{ya?.taskId===n&&h()}}catch{}return()=>{window.removeEventListener("focus",T),ti.current?.close(),ti.current=null}},[e,a,n,h]);let S1=T=>{y1(T);try{window.localStorage?.setItem(f1,T)}catch{}},qp=async(T,se)=>{if(!n||cf||s?.archived)return;let ya=e.setFindingHumanReview;if(typeof ya=="function"){Up(T.id),yr(null);try{let ra=await ya(n,T.id,se);g(Ye=>Ye?.taskId===n?{...Ye,findings:Ye.findings.map(G=>G.id===T.id?{...G,humanReview:ra.humanReview,humanVerified:ra.humanVerified,humanVerifiedAt:ra.humanVerifiedAt}:G)}:Ye),h(),O(),ti.current?.postMessage({taskId:n})}catch(ra){yr({taskId:n,error:ra.message})}finally{Up(null)}}},_p=async T=>{if(!(!s||s.status!=="running"||br)){Hp(T),yr(null);try{await e.verifyFinding(n,T),h()}catch(se){yr({taskId:n,error:se.message})}finally{Hp(null)}}},C1=T=>{sf(""),rf(T)},w1=async()=>{if(!$s||mo.current||sn.current||Il.current)return;let T=$s.taskId;mo.current=!0,Op(!0),sf("");try{let se=await e.deleteTask(T);if(se.taskId!==T||!se.deleted)throw new Error("\u672A\u80FD\u786E\u8BA4\u4EFB\u52A1\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u8BF7\u91CD\u8BD5\u3002");Bp({path:se.trashDir}),S(T),rf(null)}catch(se){sf(se.message),h()}finally{mo.current=!1,Op(!1)}};(0,U.useEffect)(()=>{De(null),rn(null),pf(null),ge(""),q("all"),Dt(null),yr(null)},[n]);let Pp=T=>{De(se=>se===T?null:T)},I1=s?.intents.filter(T=>T.status==="running").length??0,kl=!!s?.archived,li=s?.findings.find(T=>T.id===Mt?.id),oi=xr?.taskId===n&&xr.error||s?.terminationError,mf=s?.status==="done"||s?.status==="cancelled"&&s.terminationStatus==="complete"&&!oi,Fp=!!(s&&!kl&&s.status==="running"),Vp=!!(s&&!kl&&["paused","paused_model","paused_error","paused_budget","paused_env","cancelled","done"].includes(s.status)),k1=async()=>{if(!(!s||!Fp||Il.current||sn.current||mo.current)){Il.current=!0,Ws("pause"),Dt(null);try{let T=await e.pause(n);Dt({taskId:n,message:T.status==="paused"?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u6062\u590D\u65F6\u5C06\u76F4\u63A5\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),h()}catch(T){Dt({taskId:n,error:T.message})}finally{Il.current=!1,Ws(null)}}},T1=async()=>{if(!(!s||!Vp||Il.current||sn.current||mo.current)){Il.current=!0,Ws("resume"),Dt(null);try{let T=s.status==="done",se=await e.resume(n);Dt({taskId:n,message:se.status==="running"?T?"\u5DF2\u91CD\u65B0\u5F00\u542F\u4EFB\u52A1\u5E76\u590D\u7528\u539F Planner \u4F1A\u8BDD\u7EE7\u7EED\u6316\u6398\u3002":"\u4EFB\u52A1\u5DF2\u6062\u590D\uFF0C\u6B63\u5728\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),h()}catch(T){Dt({taskId:n,error:T.message})}finally{Il.current=!1,Ws(null)}}},Gp=async()=>{if(!(!s||sn.current||Il.current||mo.current||mf)){sn.current=!0,Ep(!0),Dt(null);try{let T=await e.cancel(n);if(T.taskId!==n||!["cancelled","done"].includes(T.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");Dt({taskId:n,message:T.status==="cancelled"?e.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),h()}catch(T){Dt({taskId:n,error:T.message})}finally{sn.current=!1,Ep(!1)}}},A1=()=>{aa(!1),po.current?.focus()};return a?(0,u.jsxs)("div",{className:"vf-console","data-vf-theme":nf,children:[(0,u.jsxs)("header",{className:"vf-header",children:[(0,u.jsxs)("div",{className:"vf-brand",children:[(0,u.jsx)(y0,{}),(0,u.jsx)("span",{children:"\u6F0F\u6D1E\u63A7\u5236\u53F0"})]}),(0,u.jsxs)("div",{className:"vf-header-actions",children:[(0,u.jsxs)("span",{className:`vf-connection ${L?"offline":""}`,"aria-live":"polite",title:"\u4EFB\u52A1\u5217\u8868\u8FDE\u63A5\u72B6\u6001",children:[(0,u.jsx)("i",{}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E":L?"\u8FDE\u63A5\u5F02\u5E38":d?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"]}),(0,u.jsx)("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>x1(nf==="dark"?"light":"dark"),children:nf==="dark"?(0,u.jsx)(Vs,{size:14}):(0,u.jsx)(Bs,{size:14})}),(0,u.jsx)("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let T=s?.taskId??n;T&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(T)}`,`vulfinder-${T}`,"popup=yes,width=1440,height=960")},children:(0,u.jsx)(Zt,{size:15})}),(0,u.jsx)("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:()=>{h(),O(),H()},children:(0,u.jsx)(ct,{size:15,className:m?"vf-spin":""})}),(0,u.jsx)("button",{className:`vf-icon-button ${Fe&&re==="task"?"is-active":""}`,"aria-label":"\u4EFB\u52A1\u5F52\u6863\u4E0E\u5BFC\u5165\u5BFC\u51FA",title:"\u4EFB\u52A1\u5F52\u6863\u4E0E\u5BFC\u5165\u5BFC\u51FA (ZIP)",onClick:()=>{Fe&&re==="task"?aa(!1):qa("task")},children:(0,u.jsx)(Lt,{size:15})}),(0,u.jsx)("button",{ref:po,className:`vf-icon-button ${Fe&&re!=="task"?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":Fe,"aria-controls":Fe?At:void 0,onClick:()=>{Fe?aa(!1):qa("display")},children:(0,u.jsx)($o,{size:15})})]})]}),(0,u.jsxs)("div",{className:"vf-body",children:[(0,u.jsxs)("section",{className:"vf-task",children:[(0,u.jsx)(a1,{tasks:o,taskId:n,onChange:r,onDelete:C1,onOpenImport:()=>qa("task"),disabled:al||un||wl!==null,renderStatus:T=>(0,u.jsx)(lf,{status:T})}),Fp&&(0,u.jsxs)("button",{className:"vf-lifecycle-button is-pause","aria-label":"\u6682\u505C\u4EFB\u52A1",title:"\u6682\u505C\u5F53\u524D\u4EFB\u52A1\uFF0C\u4FDD\u7559\u9776\u573A\u5BB9\u5668\u53CA\u6240\u6709\u672A\u5B8C\u6210\u4F1A\u8BDD\u4EE5\u4FBF\u540E\u7EED\u65E0\u7F1D\u6062\u590D",disabled:!s||al||un||wl!==null,onClick:k1,children:[wl==="pause"?(0,u.jsx)(ye,{size:13,className:"vf-spin"}):(0,u.jsx)(Us,{size:12}),wl==="pause"?"\u6682\u505C\u4E2D":"\u6682\u505C"]}),Vp&&(0,u.jsxs)("button",{className:"vf-lifecycle-button is-resume","aria-label":s?.status==="done"?"\u7EE7\u7EED\u6316\u6398":"\u6062\u590D\u4EFB\u52A1",title:"\u76F4\u63A5\u590D\u7528\u539F\u6765\u7684 Planner \u4F1A\u8BDD\u548C\u672A\u6267\u884C\u5B8C\u6BD5\u7684 Worker \u4F1A\u8BDD\u7EE7\u7EED\u8FD0\u884C",disabled:!s||al||un||wl!==null,onClick:T1,children:[wl==="resume"?(0,u.jsx)(ye,{size:13,className:"vf-spin"}):(0,u.jsx)(qs,{size:12}),wl==="resume"?"\u6062\u590D\u4E2D":s?.status==="done"?"\u7EE7\u7EED":"\u6062\u590D"]}),!kl&&(0,u.jsxs)("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!s||al||un||wl!==null||mf,onClick:Gp,children:[al?(0,u.jsx)(ye,{size:13,className:"vf-spin"}):(0,u.jsx)(Fs,{size:12}),al?"\u7EC8\u6B62\u4E2D":mf&&s?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":oi?"\u91CD\u8BD5\u7EC8\u6B62":"\u7EC8\u6B62"]})]}),kl&&(0,u.jsxs)("div",{className:"vf-archived-banner",role:"status",children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(It,{size:13}),(0,u.jsx)("b",{children:"\u5F52\u6863\u53EA\u8BFB\u6A21\u5F0F"}),"\u4EC5\u652F\u6301\u6D4F\u89C8\u3001\u67E5\u770B\u62A5\u544A\u4E0E\u5BFC\u51FA ZIP\uFF0C\u5DF2\u9501\u5B9A\u4EFB\u52A1\u6267\u884C\u4E0E\u4EBA\u5DE5\u5BA1\u6838\u4FEE\u6539\u3002"]}),(0,u.jsx)("button",{type:"button",onClick:()=>qa("task"),children:"\u7BA1\u7406\u5F52\u6863"})]}),s&&(0,u.jsx)(l1,{task:s},s.taskId),ei&&(0,u.jsxs)("div",{className:"vf-retention-notice",children:[(0,u.jsxs)("div",{children:[(0,u.jsx)("span",{role:"status",children:e.kind==="demo"?"\u5DF2\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u78C1\u76D8\u672A\u6539\u52A8\u3002":"\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4FDD\u7559\u5728\u78C1\u76D8\u4E0A\u3002"}),ei.path&&(0,u.jsxs)("details",{children:[(0,u.jsx)("summary",{children:"\u67E5\u770B\u5B58\u653E\u4F4D\u7F6E"}),(0,u.jsx)("code",{children:ei.path})]},ei.path)]}),(0,u.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u56DE\u6536\u63D0\u793A",onClick:()=>Bp(null),children:(0,u.jsx)(Da,{size:14})})]}),al&&(0,u.jsx)("p",{className:"vf-termination-feedback",role:"status",children:"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"}),oi&&!al?(0,u.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,u.jsx)(Jt,{size:14}),(0,u.jsxs)("span",{children:[(0,u.jsx)("b",{children:"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"}),oi]}),(0,u.jsx)("button",{onClick:Gp,disabled:al||un,children:"\u91CD\u8BD5\u7EC8\u6B62"})]}):xr?.taskId===n&&xr.message&&(0,u.jsx)("p",{className:"vf-termination-feedback",role:"status",children:xr.message}),i&&(0,u.jsxs)("div",{role:"alert",className:"vf-alert",children:[(0,u.jsx)(Jt,{size:15}),(0,u.jsxs)("span",{children:[(0,u.jsx)("b",{children:L?"\u4EFB\u52A1\u5217\u8868\u540C\u6B65\u5931\u8D25":"\u4EFB\u52A1\u8BE6\u60C5\u540C\u6B65\u5931\u8D25"}),i,s&&v?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""]}),(0,u.jsx)("button",{onClick:h,children:"\u91CD\u8BD5"})]}),Fe&&(0,u.jsx)($0,{id:At,source:e,taskId:n,task:s,initialTab:re,onImported:T=>{r(T),aa(!1),h()},onSaved:()=>{h(),O()},onClose:A1}),(0,u.jsxs)("div",{className:"vf-metrics",children:[(0,u.jsxs)("div",{children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(Po,{size:13}),"\u63A2\u7D22\u4E2D"]}),(0,u.jsx)("strong",{children:I1.toString().padStart(2,"0")})]}),(0,u.jsxs)("div",{children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(Go,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"]}),(0,u.jsx)("strong",{children:(s?.totals?.facts??s?.facts.length??0).toString().padStart(2,"0")})]}),(0,u.jsxs)("div",{className:"vf-metric-findings",children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(Ua,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"]}),(0,u.jsxs)("strong",{children:[(s?.findings.length??0).toString().padStart(2,"0"),(0,u.jsxs)("small",{children:[s?.findings.filter(T=>T.status==="confirmed"&&T.severity!=="not_counted"&&T.verification?.status!=="skipped").length??0," ","\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7"]})]})]})]}),(0,u.jsx)("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE",children:[{id:"chain",label:"\u610F\u56FE\u94FE",icon:Qo,count:s?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:Ua,count:s?.findings.length},{id:"timeline",label:"\u65F6\u95F4\u7EBF",icon:Ct},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:dt},{id:"costs",label:"\u8D39\u7528",icon:wt,badge:b&&b.taskId===n&&b.totals.cost>0?je(b.totals.cost,b.symbol):void 0}].map(T=>(0,u.jsxs)("button",{onClick:()=>{f(T.id),T.id==="sessions"&&y(!0)},"aria-current":c===T.id?"page":void 0,className:c===T.id?"is-active":"",children:[(0,u.jsx)(T.icon,{size:14}),T.label,T.count!=null&&(0,u.jsx)("span",{children:T.count}),"badge"in T&&T.badge&&(0,u.jsx)("span",{className:"vf-tab-cost-badge",children:T.badge})]},T.id))}),p&&(0,u.jsx)("div",{className:"vf-sessions-panel",hidden:c!=="sessions","aria-label":"Agent\u4F1A\u8BDD",children:l?l(a&&c==="sessions",s,m&&!!n&&!s):(0,u.jsx)(gr,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})}),c==="sessions"?null:c==="costs"?(0,u.jsx)(I0,{report:b?.taskId===n?b:null,loading:I,error:E,onRefresh:H}):c==="timeline"?(0,u.jsx)(M0,{report:j?.taskId===n?j:null,loading:ae,error:Z,onRefresh:O,onJumpFinding:T=>{df("all"),pf(T),f("findings")},onJumpIntent:T=>{De(T),f("chain"),ve("graph")}}):m&&!s?(0,u.jsxs)("div",{className:"vf-empty",role:"status",children:[(0,u.jsx)(ye,{className:"vf-spin",size:24}),(0,u.jsx)("p",{children:"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026"})]}):s?(0,u.jsxs)(u.Fragment,{children:[c==="chain"&&(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)("div",{className:"vf-chain-toolbar",children:[(0,u.jsxs)("div",{className:"vf-mode",children:[(0,u.jsx)("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":le==="graph",className:le==="graph"?"is-active":"",onClick:()=>ve("graph"),children:(0,u.jsx)(Qo,{size:14})}),(0,u.jsx)("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":le==="list",className:le==="list"?"is-active":"",onClick:()=>ve("list"),children:(0,u.jsx)(jo,{size:14})})]}),(0,u.jsxs)("label",{className:"vf-search",children:[(0,u.jsx)(Jo,{size:13}),(0,u.jsx)("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:F,onChange:T=>ge(T.target.value)}),F&&(0,u.jsx)("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>ge(""),children:(0,u.jsx)(Da,{size:12})})]}),(0,u.jsxs)("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:w,onChange:T=>q(T.target.value),children:[(0,u.jsx)("option",{value:"all",children:"\u5168\u90E8\u72B6\u6001"}),(0,u.jsx)("option",{value:"running",children:"\u8FDB\u884C\u4E2D"}),(0,u.jsx)("option",{value:"done",children:"\u5DF2\u5B8C\u6210"}),(0,u.jsx)("option",{value:"pending",children:"\u5F85\u6267\u884C"}),(0,u.jsx)("option",{value:"failed",children:"\u5931\u8D25"}),(0,u.jsx)("option",{value:"cancelled",children:"\u5DF2\u7EC8\u6B62"})]})]}),s.intents.length===0&&s.facts.length===0&&s.findings.length===0?(0,u.jsx)(gr,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):le==="graph"?(0,u.jsx)(IS,{snapshot:s,selected:Pe,onSelect:Pp,query:F,filter:w}):(0,u.jsxs)("div",{className:"vf-intent-list",children:[s.intents.filter(T=>(w==="all"||T.status===w)&&`${T.summary} ${T.id}`.toLowerCase().includes(F.toLowerCase())).map((T,se)=>(0,u.jsxs)("button",{className:`vf-intent-row ${Pe===T.id?"is-selected":""}`,onClick:()=>Pp(T.id),children:[(0,u.jsx)("span",{className:`vf-step s-${T.status}`,children:T.status==="done"?(0,u.jsx)(_o,{size:13}):String(se+1).padStart(2,"0")}),(0,u.jsxs)("span",{children:[(0,u.jsx)("strong",{children:T.summary}),(0,u.jsxs)("small",{children:[T.parentIds?.length?`\u4F9D\u636E ${T.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",T.priority??5]})]}),(0,u.jsx)(lf,{status:T.status})]},T.id)),!s.intents.some(T=>(w==="all"||T.status===w)&&`${T.summary} ${T.id}`.toLowerCase().includes(F.toLowerCase()))&&(0,u.jsx)(gr,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})]}),(0,u.jsxs)("div",{className:"vf-legend",children:[(0,u.jsxs)("span",{children:[(0,u.jsx)("i",{className:"intent"}),"\u610F\u56FE"]}),(0,u.jsxs)("span",{children:[(0,u.jsx)("i",{className:"fact"}),"\u4E8B\u5B9E"]}),(0,u.jsxs)("span",{children:[(0,u.jsx)("i",{className:"finding"}),"\u53D1\u73B0"]}),(0,u.jsx)("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF",children:"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90"})]}),Pe&&(0,u.jsx)(kS,{snapshot:s,nodeId:Pe,onClose:()=>De(null),onSelect:De,onReport:hr,onVerify:_p,verifyingId:br,onSaveHumanReview:qp,humanReviewSavingId:cf})]}),c==="findings"&&(()=>{let T=new Map;for(let G of s.findings){let Tl=Ll(G).status;T.set(Tl,(T.get(Tl)??0)+1)}let se=G=>ai==="all"?!0:Ll(G).status===ai,ya=u1(s.findings.filter(G=>G.verification?.status!=="skipped"&&se(G)),ff),ra=u1(s.findings.filter(G=>G.verification?.status==="skipped"&&se(G)),ff),Ye=G=>{let Tl=G.verification?.status==="skipped",Nt=Ll(G),Lr=L1===G.id,M1=Nt.status==="confirmed"||Nt.status==="fixed"||Nt.status==="submitted";return(0,u.jsxs)("article",{className:`vf-finding-card${Tl?" is-skipped":""}${M1?" is-human-verified":""}${Nt.status==="false_positive"?" is-false-positive":""}`,children:[(0,u.jsxs)("div",{children:[(0,u.jsxs)("span",{className:"vf-finding-tags",children:[(0,u.jsx)(Js,{finding:G}),G.report?.impactCategory&&(0,u.jsx)("span",{className:"vf-impact-category",children:G.report.impactCategory}),(0,u.jsx)(yp,{review:Nt})]}),(0,u.jsx)(lf,{status:G.verification?.status??G.status})]}),(0,u.jsx)("h3",{children:G.title}),Nt.note&&!Lr&&(0,u.jsxs)("p",{className:"vf-hr-note-preview",children:[(0,u.jsx)(so,{size:12}),(0,u.jsxs)("span",{children:[(0,u.jsx)("b",{children:"\u4EBA\u5DE5\u5907\u6CE8\uFF1A"}),Nt.note]})]}),G.verification?.status==="rejected"&&G.verification.notes&&(0,u.jsxs)("p",{className:"vf-verification-summary is-rejected",children:[(0,u.jsx)("b",{children:"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"}),G.verification.notes]}),Tl&&G.verification?.notes&&(0,u.jsxs)("p",{className:"vf-verification-summary",children:[(0,u.jsx)("b",{children:"\u8DF3\u8FC7\u8BF4\u660E\uFF1A"}),G.verification.notes]}),(0,u.jsxs)("p",{children:[(0,u.jsx)(no,{size:13}),G.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E",Nt.reviewedAt&&(0,u.jsxs)("span",{className:"vf-hr-inline-time",children:["\xB7 \u5BA1\u6838\u4E8E ",new Date(Nt.reviewedAt).toLocaleString("zh-CN")]})]}),(0,u.jsxs)("div",{className:"vf-finding-actions",children:[(0,u.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>hr(G.id,"vulnerability"),children:[(0,u.jsx)(no,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",G.report?.origin==="worker"?(0,u.jsx)("small",{children:"Worker \u64B0\u5199"}):G.report?.origin==="legacy-template"?(0,u.jsx)("small",{children:"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"}):G.report?.missingFields.length?(0,u.jsxs)("small",{children:["\u5F85\u8865\u5145 ",G.report.missingFields.length," \u9879"]}):null]}),af(G)&&(0,u.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>hr(G.id,"verification"),children:[(0,u.jsx)(Ua,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A",(0,u.jsx)("small",{children:G.verification?.status==="verified"?"\u542B\u590D\u73B0\u6B65\u9AA4":G.verification?.status==="rejected"?"\u542B\u672A\u901A\u8FC7\u7406\u7531":"\u590D\u6D4B\u53D7\u963B"})]}),Tl&&(0,u.jsxs)("button",{className:"vf-text-button vf-report-entry",disabled:kl||s.status!=="running"||br===G.id,title:kl?"\u5F52\u6863\u53EA\u8BFB\u4EFB\u52A1\u4E0D\u53EF\u53D1\u8D77\u590D\u6838":s.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>_p(G.id),children:[br===G.id?(0,u.jsx)(ye,{size:12,className:"vf-spin"}):(0,u.jsx)(Ua,{size:13}),br===G.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"]}),G.verification?.status==="verifying"&&(0,u.jsxs)("span",{className:"vf-muted vf-verifying-pill",children:[(0,u.jsx)(ye,{size:11,className:"vf-spin"})," \u590D\u6D4B\u8BC4\u7EA7\u4E2D\u2026"]}),(0,u.jsxs)("button",{type:"button",className:`vf-human-verify-btn${Nt.status!=="pending"?" is-verified":""}${Lr?" is-open":""}`,"aria-expanded":Lr,onClick:()=>pf(fn=>fn===G.id?null:G.id),children:[(0,u.jsx)(so,{size:12}),Lr?"\u6536\u8D77\u4EBA\u5DE5\u5BA1\u6838":kl?"\u67E5\u770B\u5BA1\u6838\u8BB0\u5F55":"\u4EBA\u5DE5\u5BA1\u6838"]}),(0,u.jsxs)("button",{className:"vf-text-button",onClick:()=>{De(G.id),f("chain"),ve("graph")},children:["\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",(0,u.jsx)(Zt,{size:13})]})]}),Lr&&(0,u.jsx)(Lp,{finding:G,readOnly:kl,saving:cf===G.id,onSave:fn=>qp(G,fn)}),(0,u.jsxs)("details",{children:[(0,u.jsx)("summary",{children:"\u8BC1\u636E\u7D22\u5F15"}),G.evidenceIds?.map(fn=>(0,u.jsx)("code",{children:fn},fn)),(0,u.jsx)("p",{className:"vf-muted",children:"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002"})]})]},G.id)};return(0,u.jsxs)("div",{className:"vf-findings",children:[(0,u.jsx)(N0,{findings:s.findings}),(0,u.jsxs)("div",{className:"vf-findings-toolbar",children:[(0,u.jsxs)("div",{className:"vf-findings-filters",role:"group","aria-label":"\u4EBA\u5DE5\u5BA1\u6838\u72B6\u6001\u7B5B\u9009",children:[(0,u.jsxs)("button",{type:"button",className:ai==="all"?"is-active":"",onClick:()=>df("all"),children:["\u5168\u90E8 (",s.findings.length,")"]}),Ju.map(G=>{let Tl=T.get(G.value)??0;return(0,u.jsxs)("button",{type:"button",className:ai===G.value?"is-active":"",title:G.description,onClick:()=>df(G.value),children:[G.shortLabel," (",Tl,")"]},G.value)})]}),(0,u.jsxs)("div",{className:"vf-findings-toolbar-right",children:[(0,u.jsxs)("span",{className:"vf-findings-evidence-count",children:[s.totals?.evidence??0," \u4EFD\u8BC1\u636E"]}),(0,u.jsxs)("label",{className:"vf-findings-sort",children:[(0,u.jsx)(ks,{size:12}),(0,u.jsxs)("select",{"aria-label":"\u6F0F\u6D1E\u53D1\u73B0\u6392\u5E8F\u65B9\u5F0F",value:ff,onChange:G=>S1(G.target.value),children:[(0,u.jsx)("option",{value:"cvss-desc",children:"CVSS \u8BC4\u5206\u4ECE\u9AD8\u5230\u4F4E"}),(0,u.jsx)("option",{value:"cvss-asc",children:"CVSS \u8BC4\u5206\u4ECE\u4F4E\u5230\u9AD8"}),(0,u.jsx)("option",{value:"human-first",children:"\u4EBA\u5DE5\u5BA1\u6838\u72B6\u6001\u4F18\u5148"}),(0,u.jsx)("option",{value:"verified-first",children:"\u81EA\u52A8\u590D\u6838\u72B6\u6001\u4F18\u5148"}),(0,u.jsx)("option",{value:"newest",children:"\u6700\u65B0\u53D1\u73B0\u4F18\u5148"}),(0,u.jsx)("option",{value:"default",children:"\u9ED8\u8BA4\u53D1\u73B0\u987A\u5E8F"})]})]})]})]}),uf?.taskId===n&&uf.error&&(0,u.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,u.jsx)(Jt,{size:14}),(0,u.jsxs)("span",{children:[(0,u.jsx)("b",{children:"\u64CD\u4F5C\u5931\u8D25"}),uf.error]})]}),!s.findings.length&&(0,u.jsx)(gr,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"\u7CFB\u7EDF\u8F93\u51FA\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002\u81EA\u52A8\u590D\u6838\u7684\u7ED3\u8BBA\u4ECD\u9700\u4EBA\u5DE5\u5224\u65AD\u3002"}),s.findings.length>0&&!ya.length&&!ra.length&&(0,u.jsx)(gr,{title:"\u5F53\u524D\u5BA1\u6838\u72B6\u6001\u4E0B\u6682\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"\u53EF\u5728\u53D1\u73B0\u5361\u7247\u70B9\u51FB\u300C\u4EBA\u5DE5\u5BA1\u6838\u300D\u66F4\u65B0\u5BA1\u6838\u72B6\u6001\uFF0C\u6216\u5207\u6362\u5230\u300C\u5168\u90E8\u300D\u67E5\u770B\u6240\u6709\u8BB0\u5F55\u3002"}),s.findings.length>0&&!ya.length&&ra.length>0&&(0,u.jsxs)("p",{className:"vf-muted vf-skipped-empty-note",children:["\u4EE5\u4E0B ",ra.length," \u6761\u672A\u81EA\u52A8\u590D\u6838\u7684\u8BB0\u5F55\u5DF2\u9ED8\u8BA4\u6298\u53E0\u3002"]}),ya.map(Ye),ra.length>0&&(0,u.jsxs)("details",{className:"vf-skipped-group",children:[(0,u.jsxs)("summary",{children:["\u672A\u81EA\u52A8\u590D\u6838\uFF08",ra.length," \u6761 \xB7 \u4F4E\u4EF7\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF09"]}),(0,u.jsx)("div",{className:"vf-skipped-list",children:ra.map(Ye)})]})]})})(),(0,u.jsxs)("details",{className:"vf-agents",children:[(0,u.jsxs)("summary",{className:"vf-section-heading",children:[(0,u.jsxs)("span",{children:[(0,u.jsx)(dt,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",(0,u.jsx)("b",{children:s.activeAgents?.length??0})]}),(0,u.jsxs)("span",{className:"vf-muted",children:[s.environment&&s.environment.status!=="idle"?`Docker: ${s.environment.status==="ready"?s.environment.endpoints?.[0]??"\u5C31\u7EEA":Rp[s.environment.status]??s.environment.status} \xB7 `:"","Workers"," ",s.activeAgents?.filter(T=>T.role==="worker").length??0," ","/ ",s.workerLimit===null?"\u221E":s.workerLimit??3]})]}),(0,u.jsxs)("div",{className:"vf-agent-items",children:[s.activeAgents?.map(T=>(0,u.jsxs)("button",{disabled:!T.intentId,title:T.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":T.role==="verifier"?s.findings.find(se=>se.id===T.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":T.intentId?s.intents.find(se=>se.id===T.intentId)?.summary??T.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{T.intentId&&(De(T.intentId),f("chain"))},children:[(0,u.jsx)("span",{className:`vf-agent-icon ${T.role}`,children:T.role==="planner"?(0,u.jsx)(uo,{size:13}):T.role==="builder"?(0,u.jsx)(dt,{size:13}):T.role==="verifier"?(0,u.jsx)(Ua,{size:13}):(0,u.jsx)(Po,{size:13})}),(0,u.jsxs)("span",{children:[(0,u.jsx)("strong",{children:T.label||T.role}),(0,u.jsx)("small",{children:T.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":T.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":T.role==="verifier"?s.findings.find(se=>se.id===T.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":s.intents.find(se=>se.id===T.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE"})]}),(0,u.jsx)("span",{className:"vf-live-dot"})]},T.key)),!s.activeAgents?.length&&(0,u.jsx)("p",{className:"vf-muted",children:"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent"})]})]})]}):(0,u.jsx)(gr,{title:i?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:i?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})]}),li&&Mt&&(0,u.jsx)(n1,{source:e,taskId:n,finding:li,kind:Mt.kind,onChangeKind:T=>rn({id:li.id,kind:T}),onClose:()=>rn(null)},`${n}:${li.id}`),$s&&(0,u.jsx)(b0,{task:$s,demo:e.kind==="demo",busy:un,error:b1,onConfirm:w1,onClose:()=>{mo.current||rf(null)}}),(0,u.jsxs)("footer",{className:"vf-footer",children:[(0,u.jsxs)("span",{children:[(0,u.jsx)("span",{className:`vf-live-dot ${i?"offline":""}`}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":i?"\u540C\u6B65\u4E2D\u65AD":n?x?`\u8BE6\u60C5\u540C\u6B65 ${Np(x)}`:"\u6B63\u5728\u8BFB\u53D6\u8BE6\u60C5":d?`\u6682\u65E0\u4EFB\u52A1 \xB7 \u5217\u8868\u540C\u6B65 ${Np(d)}`:"\u6B63\u5728\u8BFB\u53D6\u5217\u8868"]}),(0,u.jsxs)("span",{children:[s?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",(0,u.jsx)(no,{size:11})]})]})]}):null}async function nn(e,a){let t=await fetch(e,{signal:a,cache:"no-store"}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l}var c1={kind:"live",async models(e){return nn("/vulfinder/api/models",e)},async configureRoleModels(e,a){let t=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},roleModels:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.defaultRoleModels!="object"||typeof l.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configureVerifyThreshold(e,a){let t=await fetch("/vulfinder/api/verify-threshold",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},verifyMinScore:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.verifyMinScore!="number")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u590D\u6838\u9608\u503C\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configureRuntimePolicy(e,a){let t=await fetch("/vulfinder/api/runtime-policy",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},runtimePolicy:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.runtimePolicy!="object"||l.runtimePolicy===null)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u8FD0\u884C\u7B56\u7565\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configurePlacement(e){let a=await fetch("/vulfinder/api/placement",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({consolePlacement:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);if(!t||typeof t.consolePlacement!="string")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u663E\u793A\u4F4D\u7F6E\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return{consolePlacement:kt.set(t.consolePlacement)}},async verifyFinding(e,a){let t=await fetch("/vulfinder/api/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async setFindingHumanReview(e,a,t){let l=await fetch("/vulfinder/api/finding-human-review",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a,...t})}),o=await l.json();if(!l.ok)throw new Error(o.error||`HTTP ${l.status}`);return o},async setFindingHumanVerified(e,a,t){let l=await fetch("/vulfinder/api/finding-human-verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a,verified:t})}),o=await l.json();if(!l.ok)throw new Error(o.error||`HTTP ${l.status}`);return o},timeline(e,a){return nn(`/vulfinder/api/timeline?taskId=${encodeURIComponent(e)}`,a)},checkArchive(e,a,t){let l=new URLSearchParams({taskId:e,mode:a});return nn(`/vulfinder/api/archive/check?${l}`,t)},exportArchiveUrl(e,a){return`/vulfinder/api/archive/export?${new URLSearchParams({taskId:e,mode:a})}`},async importArchive(e,a={}){let t=new URLSearchParams({readOnly:a.readOnly===!1?"0":"1",conflict:a.conflict==="reject"?"reject":"rename"}),l=await fetch(`/vulfinder/api/archive/import?${t}`,{method:"POST",headers:{"content-type":"application/zip"},body:e}),o=await l.json();if(!l.ok)throw new Error(o.error||`HTTP ${l.status}`);return o},async setTaskArchived(e,a){let t=await fetch("/vulfinder/api/archive/toggle",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,archived:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async configureWorkers(e,a){let t=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},workerLimit:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!Object.hasOwn(l,"defaultWorkerLimit")||l.defaultWorkerLimit!==a||l.workerLimit!==a)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async pause(e){let a=await fetch("/vulfinder/api/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async resume(e,a){let t=await fetch("/vulfinder/api/resume",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,...a?{hint:a}:{}})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async cancel(e){let a=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async deleteTask(e){let a=await fetch("/vulfinder/api/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async report(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),o=await fetch(`/vulfinder/api/report?${l}`,{signal:t,cache:"no-store"});if(!o.ok){let n=await o.json();throw new Error(n.error||`HTTP ${o.status}`)}return o.text()},async verificationReport(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),o=await fetch(`/vulfinder/api/verification-report?${l}`,{signal:t,cache:"no-store"});if(!o.ok){let n=await o.json();throw new Error(n.error||`HTTP ${o.status}`)}return o.text()},async tasks(e){return(await nn("/vulfinder/api/tasks",e)).tasks??[]},state(e,a){return nn(`/vulfinder/api/state?taskId=${encodeURIComponent(e)}`,a)},costs(e,a){return nn(`/vulfinder/api/costs?taskId=${encodeURIComponent(e)}`,a)},settings(e){return nn("/vulfinder/api/settings",e)},async storageUsage(e,a){let t=await fetch("/vulfinder/api/storage-usage?index="+e,{headers:{"X-Storage-Summary":"1"},signal:a,cache:"no-store"});if(!t.headers.get("content-type")?.includes("application/json"))throw new Error("\u5F53\u524D\u670D\u52A1\u672A\u63D0\u4F9B\u5B58\u50A8\u7EDF\u8BA1\u3002");let l=await t.json();if(!t.ok)throw new Error(l.error||"\u6682\u65F6\u65E0\u6CD5\u7EDF\u8BA1\u5B58\u50A8\u7528\u91CF\u3002");return l},async emptyTrash(e,a){let t=await fetch("/vulfinder/api/storage-empty-trash",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({index:e,expectedRoot:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async clearStorageCache(e,a){let t=await fetch("/vulfinder/api/storage-clear-cache",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({index:e,expectedRoot:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async migrateStorageRoot(e,a,t,l=!0){let o=await fetch("/vulfinder/api/storage-migrate-root",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({index:e,expectedRoot:a,expectedTarget:t,removeSourceTrash:l})}),n=await o.json();if(!o.ok)throw new Error(n.error||`HTTP ${o.status}`);return n},async saveSettings(e){let a=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t}};var p1=`.vf-console {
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


/* \u2500\u2500 Session & Project Cost View \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-console {
  --vf-cost-main: #60a5fa;
  --vf-cost-main-soft: rgba(59, 130, 246, 0.14);
  --vf-cost-planner: #f472b6;
  --vf-cost-planner-soft: rgba(244, 114, 182, 0.14);
  --vf-cost-builder: #fbbf24;
  --vf-cost-builder-soft: rgba(251, 191, 36, 0.14);
  --vf-cost-worker: #fb7185;
  --vf-cost-worker-soft: rgba(251, 113, 133, 0.14);
  --vf-cost-verifier: #34d399;
  --vf-cost-verifier-soft: rgba(52, 211, 153, 0.14);
  --vf-cost-subagent: #a5b4fc;
  --vf-cost-subagent-soft: rgba(165, 180, 252, 0.14);
}
.vf-console[data-vf-theme="light"] {
  --vf-cost-main: #2563eb;
  --vf-cost-main-soft: rgba(37, 99, 235, 0.1);
  --vf-cost-planner: #be3455;
  --vf-cost-planner-soft: rgba(190, 52, 85, 0.09);
  --vf-cost-builder: #d97706;
  --vf-cost-builder-soft: rgba(217, 119, 6, 0.1);
  --vf-cost-worker: #d94854;
  --vf-cost-worker-soft: rgba(217, 72, 84, 0.09);
  --vf-cost-verifier: #059669;
  --vf-cost-verifier-soft: rgba(5, 150, 105, 0.1);
  --vf-cost-subagent: #6366f1;
  --vf-cost-subagent-soft: rgba(99, 102, 241, 0.1);
}

.vf-tab-cost-badge {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--vf-cost-worker);
  background: var(--vf-cost-worker-soft);
  padding: 0 5px;
  border-radius: 999px;
}

.vf-cost-root {
  flex: 1 1 240px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  font-variant-numeric: tabular-nums;
}

.vf-cost-hero {
  flex: none;
  padding: 10px 14px 10px;
  border-bottom: 1px solid var(--vf-line);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-panel) 94%, var(--vf-cost-main)) 0%,
    var(--vf-panel) 100%
  );
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.vf-cost-hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
}

.vf-cost-total-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 140px;
}

.vf-cost-eyebrow {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-eyebrow svg {
  color: var(--vf-amber);
}

.vf-cost-warn-pill,
.vf-cost-muted-pill {
  font-style: normal;
  font-size: 9.5px;
  padding: 1px 6px;
  border-radius: 999px;
}

.vf-cost-warn-pill {
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 14%, transparent);
}

.vf-cost-muted-pill {
  color: var(--vf-muted);
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
}

.vf-cost-total-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
}

.vf-cost-total-amount {
  font-size: 22px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vf-text);
}

.vf-cost-plan-split {
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-kpis {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.vf-cost-kpi {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 5px 10px;
  border-radius: 7px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  min-width: 68px;
}

.vf-cost-kpi span {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-cost-kpi b {
  font-size: 12.5px;
  font-weight: 650;
  color: var(--vf-text);
}

.vf-cost-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.vf-cost-chip-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-cost-chip-btn:hover,
.vf-cost-chip-btn.is-active {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}

.vf-cost-refresh {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  display: grid;
  place-items: center;
  color: var(--vf-muted);
}

.vf-cost-refresh:hover {
  color: var(--vf-text);
  background: var(--vf-raised);
}

/* Role distribution stacked bar + legend */
.vf-cost-dist {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vf-cost-dist-bar {
  height: 6px;
  border-radius: 999px;
  background: var(--vf-raised);
  overflow: hidden;
  display: flex;
  gap: 1.5px;
}

.vf-cost-dist-seg {
  height: 100%;
  transition: width 0.25s ease;
}

.vf-cost-dist-seg.tone-main { background: var(--vf-cost-main); }
.vf-cost-dist-seg.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-dist-seg.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-dist-seg.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-dist-seg.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-dist-seg.tone-subagent { background: var(--vf-cost-subagent); }

.vf-cost-dist-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 10px;
}

.vf-cost-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 10.5px;
  color: var(--vf-muted);
  border: 1px solid transparent;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.vf-cost-legend-item:hover,
.vf-cost-legend-item.is-active {
  background: var(--vf-raised);
  border-color: var(--vf-line);
  color: var(--vf-text);
}

.vf-cost-legend-item i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
}

.vf-cost-legend-item i.tone-main { background: var(--vf-cost-main); }
.vf-cost-legend-item i.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-legend-item i.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-legend-item i.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-legend-item i.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-legend-item i.tone-subagent { background: var(--vf-cost-subagent); }

.vf-cost-legend-item small {
  color: var(--vf-muted);
  opacity: 0.75;
  font-size: 10px;
}

.vf-cost-legend-item b {
  color: var(--vf-text);
  font-weight: 600;
}

.vf-cost-models-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
  border-top: 1px dashed var(--vf-line);
}

.vf-cost-model-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 9px;
  border-radius: 6px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  font-size: 10.5px;
}

.vf-cost-model-pill-name {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}

.vf-cost-model-pill-name b {
  font-weight: 600;
  color: var(--vf-text);
}

.vf-cost-model-pill-name small {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-cost-model-pill-val {
  color: var(--vf-muted);
}

.vf-cost-model-pill-val strong {
  color: var(--vf-text);
  font-weight: 650;
}

/* Interactive Tree Canvas */
.vf-cost-canvas {
  flex: 1 1 200px;
  min-height: 0;
  position: relative;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  background:
    radial-gradient(
      circle at 1px 1px,
      color-mix(in srgb, var(--vf-line) 55%, transparent) 1px,
      transparent 0
    )
    0 0 / 22px 22px,
    var(--vf-bg);
}

.vf-cost-canvas:active {
  cursor: grabbing;
}

.vf-cost-stage {
  position: relative;
  transform-origin: 0 0;
  will-change: transform;
}

.vf-cost-edges {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: visible;
}

.vf-cost-edge {
  fill: none;
  stroke: var(--vf-edge);
  stroke-width: 1.25;
  opacity: 0.2;
  transition: opacity 0.16s ease, stroke-width 0.16s ease;
}

.vf-cost-edge.tone-main { stroke: var(--vf-cost-main); }
.vf-cost-edge.tone-planner { stroke: var(--vf-cost-planner); opacity: 0.45; stroke-width: 1.5; }
.vf-cost-edge.tone-builder { stroke: var(--vf-cost-builder); }
.vf-cost-edge.tone-worker { stroke: var(--vf-cost-worker); }
.vf-cost-edge.tone-verifier { stroke: var(--vf-cost-verifier); }
.vf-cost-edge.tone-subagent { stroke: var(--vf-cost-subagent); }

.vf-cost-edge.is-hot {
  opacity: 0.9;
  stroke-width: 2.1;
}

.vf-cost-edge.is-dim {
  opacity: 0.06;
}

/* Session Cost Card */
.vf-cost-card {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 12px 9px;
  border-radius: 10px;
  border: 1px solid var(--vf-line);
  border-top-width: 2.5px;
  background: var(--vf-panel);
  text-align: left;
  box-shadow: 0 2px 8px var(--vf-shadow);
  transition: transform 0.14s ease, box-shadow 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
}

.vf-cost-card.tone-main {
  border-color: color-mix(in srgb, var(--vf-cost-main) 45%, var(--vf-line));
  border-top-color: var(--vf-cost-main);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-main-soft) 90%, var(--vf-panel)) 0%,
    var(--vf-panel) 65%
  );
  box-shadow: 0 4px 14px color-mix(in srgb, var(--vf-cost-main) 14%, transparent);
}
.vf-cost-card.tone-planner {
  border-top-color: var(--vf-cost-planner);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-planner-soft) 75%, var(--vf-panel)) 0%,
    var(--vf-panel) 55%
  );
}
.vf-cost-card.tone-builder {
  border-top-color: var(--vf-cost-builder);
}
.vf-cost-card.tone-worker {
  border-top-color: var(--vf-cost-worker);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-worker-soft) 50%, var(--vf-panel)) 0%,
    var(--vf-panel) 55%
  );
}
.vf-cost-card.tone-verifier {
  border-top-color: var(--vf-cost-verifier);
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vf-cost-verifier-soft) 50%, var(--vf-panel)) 0%,
    var(--vf-panel) 55%
  );
}
.vf-cost-card.tone-subagent {
  border-top-color: var(--vf-cost-subagent);
}

.vf-cost-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px var(--vf-overlay-shadow);
  z-index: 3;
}

.vf-cost-card.is-selected {
  box-shadow:
    0 0 0 2px var(--vf-accent),
    0 8px 22px var(--vf-overlay-shadow);
  z-index: 4;
}

.vf-cost-card.is-dim {
  opacity: 0.42;
}

.vf-cost-card-head {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.vf-cost-card-badge {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 22px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.vf-cost-card-badge.tone-main {
  border-radius: 6px;
  color: var(--vf-cost-main);
  background: var(--vf-cost-main-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-main) 35%, transparent);
}
.vf-cost-card-badge.tone-planner {
  color: var(--vf-cost-planner);
  background: var(--vf-cost-planner-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-planner) 30%, transparent);
}
.vf-cost-card-badge.tone-builder {
  color: var(--vf-cost-builder);
  background: var(--vf-cost-builder-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-builder) 32%, transparent);
}
.vf-cost-card-badge.tone-worker {
  color: var(--vf-cost-worker);
  background: var(--vf-cost-worker-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-worker) 30%, transparent);
}
.vf-cost-card-badge.tone-verifier {
  color: var(--vf-cost-verifier);
  background: var(--vf-cost-verifier-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-verifier) 30%, transparent);
}
.vf-cost-card-badge.tone-subagent {
  color: var(--vf-cost-subagent);
  background: var(--vf-cost-subagent-soft);
  border: 1px solid color-mix(in srgb, var(--vf-cost-subagent) 30%, transparent);
}

.vf-cost-status-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--vf-green);
}

.vf-cost-status-dot.s-running {
  background: var(--vf-cost-main);
  box-shadow: 0 0 0 3px var(--vf-cost-main-soft);
}
.vf-cost-status-dot.s-failed,
.vf-cost-status-dot.s-cancelled {
  background: var(--vf-red);
}
.vf-cost-status-dot.s-paused,
.vf-cost-status-dot.s-pending {
  background: var(--vf-amber);
}

.vf-cost-card-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
  color: var(--vf-text);
}

.vf-cost-card-tag {
  flex: none;
  font-size: 9.5px;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid var(--vf-line);
  color: var(--vf-muted);
  background: var(--vf-panel);
}

.vf-cost-card-tag.is-live {
  color: var(--vf-cost-main);
  border-color: color-mix(in srgb, var(--vf-cost-main) 35%, transparent);
  background: var(--vf-cost-main-soft);
}

.vf-cost-card-metric {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 2px;
  font-size: 13px;
  color: var(--vf-text);
}

.vf-cost-card-metric strong {
  font-weight: 650;
}

.vf-cost-dot-sep {
  color: var(--vf-muted);
  opacity: 0.7;
}

.vf-cost-card-money {
  font-weight: 700;
  color: var(--vf-text);
}

.vf-cost-card-unpriced {
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-card-bar {
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--vf-line) 75%, transparent);
  overflow: hidden;
}

.vf-cost-card-bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width 0.25s ease;
}

.vf-cost-card-bar > span.tone-main { background: var(--vf-cost-main); }
.vf-cost-card-bar > span.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-card-bar > span.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-card-bar > span.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-card-bar > span.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-card-bar > span.tone-subagent { background: var(--vf-cost-subagent); }
.vf-cost-card-bar > span.is-muted-bar { opacity: 0.4; }

.vf-cost-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-card-share {
  font-weight: 650;
}
.vf-cost-card-share.is-token-share {
  font-weight: 500;
  color: var(--vf-muted) !important;
}
.vf-cost-card-share.tone-main { color: var(--vf-cost-main); }
.vf-cost-card-share.tone-planner { color: var(--vf-cost-planner); }
.vf-cost-card-share.tone-builder { color: var(--vf-cost-builder); }
.vf-cost-card-share.tone-worker { color: var(--vf-cost-worker); }
.vf-cost-card-share.tone-verifier { color: var(--vf-cost-verifier); }
.vf-cost-card-share.tone-subagent { color: var(--vf-cost-subagent); }

/* Ranking List View */
.vf-cost-list-wrap {
  flex: 1 1 200px;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.vf-cost-list-controls {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--vf-line);
  background: var(--vf-panel);
}

.vf-cost-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vf-cost-filter-pills button {
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 10.5px;
}

.vf-cost-filter-pills button.is-active,
.vf-cost-filter-pills button:hover {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
}

.vf-cost-list {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.vf-cost-list-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  text-align: left;
  transition: border-color 0.14s ease, background 0.14s ease;
}

.vf-cost-list-row:hover {
  background: var(--vf-raised);
}

.vf-cost-list-row.is-selected {
  border-color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
}

.vf-cost-list-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf-cost-list-title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.vf-cost-list-title strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
}

.vf-cost-model-tag {
  flex: none;
  font-size: 9.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  color: var(--vf-muted);
}

.vf-cost-list-sub {
  font-size: 11px;
  color: var(--vf-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vf-cost-list-bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vf-cost-list-bar {
  flex: 1;
  max-width: 180px;
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--vf-line) 75%, transparent);
  overflow: hidden;
}

.vf-cost-list-bar > i {
  display: block;
  height: 100%;
  border-radius: inherit;
}

.vf-cost-list-bar > i.tone-main { background: var(--vf-cost-main); }
.vf-cost-list-bar > i.tone-planner { background: var(--vf-cost-planner); }
.vf-cost-list-bar > i.tone-builder { background: var(--vf-cost-builder); }
.vf-cost-list-bar > i.tone-worker { background: var(--vf-cost-worker); }
.vf-cost-list-bar > i.tone-verifier { background: var(--vf-cost-verifier); }
.vf-cost-list-bar > i.tone-subagent { background: var(--vf-cost-subagent); }

.vf-cost-list-bar-row small {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-cost-list-nums {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.vf-cost-list-nums strong {
  font-size: 13px;
  font-weight: 700;
}

.vf-cost-list-nums strong.is-unpriced {
  font-size: 11px;
  font-weight: 500;
  color: var(--vf-muted);
}

.vf-cost-list-nums span {
  font-size: 10.5px;
  color: var(--vf-muted);
}

/* Detail Drawer */
.vf-cost-detail {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.vf-cost-role-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
}

.vf-cost-badge-inline {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
}

.vf-cost-role-pill.tone-main { color: var(--vf-cost-main); }
.vf-cost-role-pill.tone-main .vf-cost-badge-inline { background: var(--vf-cost-main-soft); }
.vf-cost-role-pill.tone-planner { color: var(--vf-cost-planner); }
.vf-cost-role-pill.tone-planner .vf-cost-badge-inline { background: var(--vf-cost-planner-soft); }
.vf-cost-role-pill.tone-builder { color: var(--vf-cost-builder); }
.vf-cost-role-pill.tone-builder .vf-cost-badge-inline { background: var(--vf-cost-builder-soft); }
.vf-cost-role-pill.tone-worker { color: var(--vf-cost-worker); }
.vf-cost-role-pill.tone-worker .vf-cost-badge-inline { background: var(--vf-cost-worker-soft); }
.vf-cost-role-pill.tone-verifier { color: var(--vf-cost-verifier); }
.vf-cost-role-pill.tone-verifier .vf-cost-badge-inline { background: var(--vf-cost-verifier-soft); }
.vf-cost-role-pill.tone-subagent { color: var(--vf-cost-subagent); }
.vf-cost-role-pill.tone-subagent .vf-cost-badge-inline { background: var(--vf-cost-subagent-soft); }

.vf-cost-detail-sub {
  font-size: 11.5px;
  color: var(--vf-muted);
}

.vf-cost-detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 10.5px;
  color: var(--vf-muted);
}

.vf-cost-detail-meta code {
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
}

.vf-cost-detail-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}

.vf-cost-detail-grid > div {
  padding: 7px 9px;
  border-radius: 7px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vf-cost-detail-grid small {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-cost-detail-grid strong {
  font-size: 13px;
  font-weight: 650;
}

.vf-cost-detail-grid strong.is-money {
  color: var(--vf-cost-worker);
}

.vf-cost-detail-note {
  font-size: 10.5px;
}

.vf-cost-subtree-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 9px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--vf-accent) 8%, var(--vf-input));
  font-size: 11px;
}

.vf-cost-models-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.vf-cost-model-table {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vf-cost-model-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 10px;
  padding: 5px 8px;
  border-radius: 6px;
  background: var(--vf-input);
  border: 1px solid var(--vf-line);
  font-size: 11px;
}

.vf-cost-model-name {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
}

.vf-cost-model-name b {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vf-cost-model-name small {
  color: var(--vf-muted);
  font-size: 10px;
  flex-shrink: 0;
}

.vf-cost-model-tok {
  color: var(--vf-muted);
  font-size: 10.5px;
}

.vf-cost-model-money {
  font-weight: 650;
  min-width: 56px;
  text-align: right;
}

@container (max-width: 480px) {
  .vf-cost-detail-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}


/* \u2500\u2500 Findings Sort Toolbar & Human Verification Button \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-findings-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vf-line);
}

.vf-findings-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.vf-findings-filters button {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.vf-findings-filters button:hover,
.vf-findings-filters button.is-active {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
  font-weight: 600;
}

.vf-findings-toolbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.vf-findings-evidence-count {
  font-size: 11px;
  color: var(--vf-muted);
  font-variant-numeric: tabular-nums;
}

.vf-findings-sort {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-findings-sort select {
  border: 0;
  background: transparent;
  color: var(--vf-text);
  font-size: 11px;
  padding: 2px 0;
  outline: none;
}

.vf-finding-card.is-human-verified {
  border-color: color-mix(in srgb, var(--vf-green) 45%, var(--vf-line));
  border-left: 3px solid var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 4%, var(--vf-panel));
}

.vf-human-verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  color: var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-green) 38%, transparent);
  border-radius: 999px;
  padding: 1px 7px;
}

.vf-console button.vf-human-verify-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
  font-weight: 500;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.vf-console button.vf-human-verify-btn:hover:enabled {
  border-color: color-mix(in srgb, var(--vf-green) 55%, var(--vf-line));
  color: var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 8%, var(--vf-panel));
}

.vf-console button.vf-human-verify-btn.is-verified {
  border-color: color-mix(in srgb, var(--vf-green) 60%, transparent);
  background: color-mix(in srgb, var(--vf-green) 16%, var(--vf-panel));
  color: var(--vf-green);
  font-weight: 650;
}

.vf-console button.vf-human-verify-btn.is-verified:hover:enabled {
  background: color-mix(in srgb, var(--vf-green) 24%, var(--vf-panel));
}


/* \u2500\u2500 Full Human Review Management \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-hr-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}

.vf-hr-stat {
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 7px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf-hr-stat span {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-hr-stat strong {
  font-size: 14px;
  font-weight: 650;
  color: var(--vf-text);
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}

.vf-hr-stat strong small {
  font-size: 10px;
  font-weight: 500;
  color: var(--vf-muted);
}

.vf-hr-stat.is-success strong {
  color: var(--vf-green);
}

.vf-hr-stat.is-danger strong {
  color: var(--vf-red);
}

.vf-hr-stat.is-info strong {
  color: var(--vf-accent);
}

@container (max-width: 520px) {
  .vf-hr-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.vf-hr-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  border-radius: 999px;
  padding: 1px 7px;
  border: 1px solid var(--vf-line);
  color: var(--vf-muted);
  background: var(--vf-raised);
}

.vf-hr-badge.is-confirmed {
  color: var(--vf-green);
  background: color-mix(in srgb, var(--vf-green) 14%, transparent);
  border-color: color-mix(in srgb, var(--vf-green) 42%, transparent);
}

.vf-hr-badge.is-false_positive {
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 12%, transparent);
  border-color: color-mix(in srgb, var(--vf-red) 40%, transparent);
}

.vf-hr-badge.is-duplicate {
  color: var(--vf-muted);
  background: color-mix(in srgb, var(--vf-muted) 12%, transparent);
  border-color: color-mix(in srgb, var(--vf-muted) 35%, transparent);
}

.vf-hr-badge.is-insufficient_evidence {
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 14%, transparent);
  border-color: color-mix(in srgb, var(--vf-amber) 42%, transparent);
}

.vf-hr-badge.is-fixed {
  color: #6366f1;
  background: color-mix(in srgb, #6366f1 14%, transparent);
  border-color: color-mix(in srgb, #6366f1 42%, transparent);
}

.vf-hr-badge.is-submitted {
  color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 14%, transparent);
  border-color: color-mix(in srgb, var(--vf-accent) 42%, transparent);
}

.vf-finding-card.is-false-positive {
  border-color: color-mix(in srgb, var(--vf-red) 35%, var(--vf-line));
  opacity: 0.84;
}

.vf-hr-note-preview {
  display: flex !important;
  align-items: flex-start !important;
  gap: 6px !important;
  font-size: 11px !important;
  color: var(--vf-text) !important;
  background: color-mix(in srgb, var(--vf-accent) 6%, var(--vf-bg));
  border: 1px solid color-mix(in srgb, var(--vf-accent) 22%, var(--vf-line));
  border-radius: 6px;
  padding: 6px 9px;
  margin: 0 0 10px !important;
  line-height: 1.5;
}

.vf-hr-note-preview svg {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--vf-accent);
}

.vf-hr-inline-time {
  color: var(--vf-muted);
  margin-left: 4px;
}

.vf-hr-editor {
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid var(--vf-line);
  border-radius: 8px;
  background: color-mix(in srgb, var(--vf-raised) 55%, var(--vf-bg));
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  text-align: left;
}

.vf-hr-top-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 12px;
}

.vf-hr-select-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.vf-hr-field-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--vf-text);
  white-space: nowrap;
}

.vf-hr-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 10px 0 9px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-text);
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.vf-hr-select-wrap:focus-within {
  border-color: var(--vf-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--vf-accent) 16%, transparent);
}

.vf-hr-select-icon {
  display: inline-flex;
  align-items: center;
  color: var(--vf-muted);
  flex-shrink: 0;
}

.vf-hr-select-wrap.is-confirmed {
  border-color: color-mix(in srgb, var(--vf-green) 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-confirmed .vf-hr-select-icon {
  color: var(--vf-green);
}

.vf-hr-select-wrap.is-false_positive {
  border-color: color-mix(in srgb, var(--vf-red) 45%, var(--vf-line));
}
.vf-hr-select-wrap.is-false_positive .vf-hr-select-icon {
  color: var(--vf-red);
}

.vf-hr-select-wrap.is-insufficient_evidence {
  border-color: color-mix(in srgb, var(--vf-amber) 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-insufficient_evidence .vf-hr-select-icon {
  color: var(--vf-amber);
}

.vf-hr-select-wrap.is-fixed {
  border-color: color-mix(in srgb, #6366f1 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-fixed .vf-hr-select-icon {
  color: #6366f1;
}

.vf-hr-select-wrap.is-submitted {
  border-color: color-mix(in srgb, var(--vf-accent) 48%, var(--vf-line));
}
.vf-hr-select-wrap.is-submitted .vf-hr-select-icon {
  color: var(--vf-accent);
}

.vf-hr-select {
  border: 0;
  background: transparent;
  color: var(--vf-text);
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  padding: 2px 4px 2px 0;
  outline: none;
  cursor: pointer;
  min-width: 190px;
}

.vf-hr-select:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.vf-hr-status-desc {
  font-size: 11px;
  color: var(--vf-muted);
}

.vf-hr-reviewed-at {
  font-size: 10.5px;
  color: var(--vf-muted);
  font-variant-numeric: tabular-nums;
}

.vf-hr-readonly-note {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 6px 9px;
  border-radius: 6px;
  font-size: 11px;
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 10%, transparent);
}

.vf-hr-note-field {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
}

.vf-hr-note-field textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  resize: vertical;
  min-height: 68px;
  padding: 8px 11px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-text);
  font: inherit;
  font-size: 11.5px;
  line-height: 1.55;
  transition: border-color 0.14s ease, box-shadow 0.14s ease;
}

.vf-hr-note-field textarea::placeholder {
  color: var(--vf-muted);
  opacity: 0.78;
}

.vf-hr-note-field textarea:focus {
  outline: none;
  border-color: var(--vf-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--vf-accent) 14%, transparent);
}

.vf-hr-note-field textarea:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.vf-hr-editor-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
}

.vf-hr-editor-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.vf-console button.vf-hr-cancel-btn {
  padding: 5px 11px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-console button.vf-hr-cancel-btn:hover:enabled {
  color: var(--vf-text);
  border-color: var(--vf-muted);
}

.vf-console button.vf-hr-save-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 13px;
  border-radius: 6px;
  border: 1px solid var(--vf-accent);
  background: var(--vf-accent);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}

.vf-console button.vf-hr-save-btn:hover:enabled {
  filter: brightness(1.06);
}

.vf-console button.vf-hr-save-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.vf-hr-history {
  border-top: 1px solid var(--vf-line);
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 180px;
  overflow-y: auto;
}

.vf-hr-history-item {
  font-size: 10.5px;
  padding: 6px 8px;
  border-radius: 5px;
  background: var(--vf-panel);
  border: 1px solid var(--vf-line);
}

.vf-hr-history-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.vf-hr-history-top time {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-hr-history-item p {
  margin: 4px 0 0;
  color: var(--vf-muted);
  line-height: 1.45;
  white-space: pre-wrap;
}

/* \u2500\u2500 Task Execution Timeline View \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-timeline {
  padding: 16px 20px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.vf-tl-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.vf-tl-stat {
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  border-radius: 7px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vf-tl-stat span {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-tl-stat strong {
  font-size: 14px;
  font-weight: 650;
  color: var(--vf-text);
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}

.vf-tl-stat strong small {
  font-size: 10px;
  font-weight: 400;
  color: var(--vf-muted);
}

.vf-tl-stat.is-danger strong {
  color: var(--vf-red);
}

@container (max-width: 520px) {
  .vf-tl-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.vf-tl-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vf-line);
}

.vf-tl-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.vf-tl-filters button {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--vf-line);
  background: var(--vf-input);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-tl-filters button.is-active,
.vf-tl-filters button:hover {
  color: var(--vf-accent);
  border-color: color-mix(in srgb, var(--vf-accent) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
  font-weight: 600;
}

.vf-tl-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.vf-tl-ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  color: var(--vf-muted);
  font-size: 11px;
}

.vf-tl-ctrl-btn:hover {
  color: var(--vf-text);
  border-color: var(--vf-accent);
}

.vf-tl-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.vf-tl-day-divider {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0 6px;
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-tl-day-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--vf-line);
}

.vf-tl-day-divider span {
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
  font-variant-numeric: tabular-nums;
}

.vf-tl-item {
  position: relative;
}

.vf-console button.vf-tl-row {
  width: 100%;
  display: grid;
  grid-template-columns: 44px 20px minmax(0, 1fr) 16px;
  align-items: start;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 7px;
  text-align: left;
  transition: background 0.14s ease;
}

.vf-console button.vf-tl-row:hover {
  background: var(--vf-raised);
}

.vf-tl-item.is-expanded > .vf-tl-row {
  background: color-mix(in srgb, var(--vf-accent) 7%, var(--vf-panel));
}

.vf-tl-clock {
  font-family: Consolas, ui-monospace, monospace;
  font-size: 11px;
  font-weight: 600;
  color: var(--vf-muted);
  padding-top: 2px;
  font-variant-numeric: tabular-nums;
}

.vf-tl-rail {
  position: relative;
  display: flex;
  justify-content: center;
  padding-top: 5px;
  align-self: stretch;
}

.vf-tl-rail::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: -18px;
  width: 1.5px;
  background: var(--vf-line);
}

.vf-tl-item:last-child .vf-tl-rail::before {
  bottom: 50%;
}

.vf-tl-dot {
  position: relative;
  z-index: 1;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--vf-accent);
  border: 2px solid var(--vf-bg);
  box-shadow: 0 0 0 1px var(--vf-accent);
}

.vf-tl-dot.sev-success {
  background: var(--vf-green);
  box-shadow: 0 0 0 1px var(--vf-green);
}

.vf-tl-dot.sev-warning {
  background: var(--vf-amber);
  box-shadow: 0 0 0 1px var(--vf-amber);
}

.vf-tl-dot.sev-error {
  background: var(--vf-red);
  box-shadow: 0 0 0 1px var(--vf-red);
}

.vf-tl-main {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.vf-tl-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.vf-tl-title-row strong {
  font-size: 12px;
  font-weight: 600;
  color: var(--vf-text);
}

.vf-tl-chips {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
}

.vf-tl-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  padding: 1px 6px;
  border-radius: 999px;
  font-variant-numeric: tabular-nums;
}

.vf-tl-chip.is-error {
  color: var(--vf-red);
  background: color-mix(in srgb, var(--vf-red) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-red) 35%, transparent);
}

.vf-tl-chip.is-cost {
  color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-accent) 28%, transparent);
}

.vf-tl-chip.is-tokens {
  color: var(--vf-muted);
  background: var(--vf-raised);
  border: 1px solid var(--vf-line);
}

.vf-tl-summary-text {
  font-size: 11px;
  color: var(--vf-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.vf-tl-chevron {
  color: var(--vf-muted);
  padding-top: 2px;
}

.vf-tl-detail {
  margin: 4px 10px 10px 68px;
  padding: 11px 12px;
  border-radius: 7px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.vf-tl-detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-tl-detail-meta span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.vf-tl-error-box {
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--vf-red) 40%, transparent);
  background: color-mix(in srgb, var(--vf-red) 8%, transparent);
  color: var(--vf-red);
  font-size: 11px;
}

.vf-tl-error-box pre {
  margin: 4px 0 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 10.5px;
}

.vf-tl-snapshot-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.vf-tl-snapshot-grid > div {
  padding: 7px 8px;
  border-radius: 5px;
  background: var(--vf-bg);
  border: 1px solid var(--vf-line);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vf-tl-snapshot-grid span {
  font-size: 9.5px;
  color: var(--vf-muted);
}

.vf-tl-snapshot-grid b {
  font-size: 11px;
  font-weight: 600;
  color: var(--vf-text);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

@container (max-width: 520px) {
  .vf-tl-snapshot-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .vf-tl-detail {
    margin-left: 16px;
  }
}

.vf-tl-detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.vf-tl-raw {
  font-size: 10px;
  color: var(--vf-muted);
  border-top: 1px solid var(--vf-line);
  padding-top: 6px;
}

.vf-tl-raw summary {
  cursor: pointer;
}

.vf-tl-raw pre {
  margin: 6px 0 0;
  padding: 8px;
  border-radius: 5px;
  background: var(--vf-bg);
  color: var(--vf-text);
  max-height: 180px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

/* \u2500\u2500 Task Archiving, Read-Only Mode & ZIP Import/Export \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.vf-archive-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  color: var(--vf-amber);
  background: color-mix(in srgb, var(--vf-amber) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--vf-amber) 38%, transparent);
  flex-shrink: 0;
}

.vf-archived-banner {
  margin: 0 20px 10px;
  padding: 8px 12px;
  border-radius: 7px;
  border: 1px solid color-mix(in srgb, var(--vf-amber) 40%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-amber) 9%, var(--vf-panel));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
  color: var(--vf-text);
}

.vf-archived-banner > span {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.vf-archived-banner svg {
  color: var(--vf-amber);
  flex-shrink: 0;
}

.vf-archived-banner button {
  padding: 3px 9px;
  border-radius: 5px;
  border: 1px solid color-mix(in srgb, var(--vf-amber) 45%, var(--vf-line));
  background: var(--vf-panel);
  color: var(--vf-text);
  font-size: 10.5px;
  white-space: nowrap;
}

.vf-task-popover-footer {
  padding: 8px 10px;
  border-top: 1px solid var(--vf-line);
  display: flex;
  justify-content: flex-end;
}

.vf-archive-card {
  border: 1px solid var(--vf-line);
  border-radius: 7px;
  padding: 11px 12px;
  background: var(--vf-bg);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.vf-archive-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.vf-archive-card-head strong {
  font-size: 11.5px;
  display: block;
}

.vf-archive-modes {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.vf-archive-modes label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 9px;
  border-radius: 6px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  cursor: pointer;
}

.vf-archive-modes label.is-selected {
  border-color: var(--vf-accent);
  background: color-mix(in srgb, var(--vf-accent) 8%, var(--vf-panel));
}

.vf-archive-modes label span {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.vf-archive-modes b {
  font-size: 11px;
  color: var(--vf-text);
}

.vf-archive-modes small {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-settings-button.is-primary {
  background: var(--vf-accent);
  border-color: var(--vf-accent);
  color: #fff;
}

.vf-integrity-box {
  border-radius: 6px;
  padding: 9px 10px;
  border: 1px solid var(--vf-line);
  background: var(--vf-panel);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.vf-integrity-box.is-ok {
  border-color: color-mix(in srgb, var(--vf-green) 42%, var(--vf-line));
}

.vf-integrity-box.is-fail {
  border-color: color-mix(in srgb, var(--vf-red) 45%, var(--vf-line));
}

.vf-integrity-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}

.vf-integrity-head strong {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.vf-integrity-box.is-ok .vf-integrity-head strong {
  color: var(--vf-green);
}

.vf-integrity-box.is-fail .vf-integrity-head strong {
  color: var(--vf-red);
}

.vf-integrity-head span {
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-integrity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vf-integrity-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
}

.vf-integrity-list li span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.vf-integrity-list li.st-pass svg {
  color: var(--vf-green);
}

.vf-integrity-list li.st-warn svg {
  color: var(--vf-amber);
}

.vf-integrity-list li.st-fail svg {
  color: var(--vf-red);
}

.vf-integrity-list li small {
  color: var(--vf-muted);
  font-size: 10px;
  text-align: right;
}

.vf-import-picker input[type="file"] {
  width: 100%;
  font-size: 11px;
  color: var(--vf-text);
}

.vf-import-options {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 11px;
  color: var(--vf-text);
}

.vf-import-options label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.vf-import-success {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--vf-green) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-green) 10%, var(--vf-panel));
  font-size: 11px;
}

.vf-import-success p {
  margin: 3px 0 0;
  font-size: 10px;
  color: var(--vf-muted);
}

.vf-settings-success {
  margin: 0;
  font-size: 11px;
  color: var(--vf-green);
}
`;var m1=`/* Compact sidebar: the canvas consumes the remaining space. */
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
.vf-console .vf-session-context-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.vf-console button.vf-context-action {
  flex-shrink: 0;
  padding: 3px 7px;
  border-radius: 4px;
  border: 1px solid color-mix(in srgb, var(--vf-accent) 30%, var(--vf-line));
  background: var(--vf-panel);
  color: var(--vf-accent);
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}
.vf-console button.vf-context-action:hover {
  background: color-mix(in srgb, var(--vf-accent) 10%, var(--vf-panel));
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
  width: min(472px, calc(100% - 16px));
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
  grid-template-columns: repeat(7, minmax(0, 1fr));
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
.vf-storage-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.vf-storage-confirm {
  display: grid;
  gap: 8px;
  padding: 9px 10px;
  border: 1px solid color-mix(in srgb, var(--vf-warn, #d97706) 40%, var(--vf-line));
  border-radius: 7px;
  background: color-mix(in srgb, var(--vf-warn, #d97706) 7%, var(--vf-surface));
  font-size: 12px;
  line-height: 1.5;
}
.vf-storage-confirm p { margin: 0; overflow-wrap: anywhere; }
.vf-storage-confirm-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.vf-console .vf-settings button.vf-settings-button.is-danger {
  border-color: color-mix(in srgb, var(--vf-bad, #dc2626) 45%, var(--vf-line));
  background: color-mix(in srgb, var(--vf-bad, #dc2626) 10%, var(--vf-surface));
  color: var(--vf-bad, #dc2626);
}
.vf-console .vf-settings button.vf-settings-button.is-danger:hover:enabled {
  background: color-mix(in srgb, var(--vf-bad, #dc2626) 18%, var(--vf-surface));
}
.vf-settings-values.vf-settings-values-3 { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
.vf-settings-values.vf-settings-values-3 > div:nth-child(n) { border-left: none; border-top: none; }
.vf-settings-values.vf-settings-values-3 > div { border-right: 1px solid var(--vf-line); border-bottom: 1px solid var(--vf-line); }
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
[data-conversation-scroll]:has(.vf-center-view-host) > [data-composer-seat] {
  display: none !important;
}
.vf-center-view-host {
  isolation: isolate;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  box-sizing: border-box;
}
.vf-center-view-host > .vf-console {
  flex: 1;
  min-height: 0;
}
.vf-plugin-config-card {
  display: grid;
  gap: 8px;
  padding: 4px 0;
  font-size: 12px;
}
.vf-plugin-config-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.vf-plugin-config-options {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 2px;
  border-radius: 6px;
  border: 1px solid rgba(128, 138, 152, 0.28);
}
.vf-plugin-config-options button {
  padding: 4px 9px;
  border-radius: 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  cursor: pointer;
  opacity: 0.78;
}
.vf-plugin-config-options button[aria-checked="true"] {
  background: rgba(77, 120, 221, 0.16);
  color: #4d78dd;
  font-weight: 600;
  opacity: 1;
}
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
`;var zp=V(te(),1),h1=document.createElement("style");h1.textContent=p1+m1;var of=document.createElement("link");of.rel="icon";of.type="image/png";of.href=Zu;document.head.append(h1,of);document.body.style.margin="0";document.body.style.background="#101713";(0,g1.createRoot)(document.getElementById("root")).render((0,zp.jsx)(v1.default.StrictMode,{children:(0,zp.jsx)(d1,{source:c1,visible:!0})}));})();
