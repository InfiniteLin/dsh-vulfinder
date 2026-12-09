"use strict";(()=>{var Gh=Object.create;var Fd=Object.defineProperty;var Fh=Object.getOwnPropertyDescriptor;var Vh=Object.getOwnPropertyNames;var Ph=Object.getPrototypeOf,Xh=Object.prototype.hasOwnProperty;var Ka=(e,a)=>()=>(a||e((a={exports:{}}).exports,a),a.exports);var Yh=(e,a,t,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let u of Vh(a))!Xh.call(e,u)&&u!==t&&Fd(e,u,{get:()=>a[u],enumerable:!(l=Fh(a,u))||l.enumerable});return e};var G=(e,a,t)=>(t=e!=null?Gh(Ph(e)):{},Yh(a||!e||!e.__esModule?Fd(t,"default",{value:e,enumerable:!0}):t,e));var ac=Ka(E=>{"use strict";var wi=Symbol.for("react.transitional.element"),jh=Symbol.for("react.portal"),Qh=Symbol.for("react.fragment"),Zh=Symbol.for("react.strict_mode"),Kh=Symbol.for("react.profiler"),Jh=Symbol.for("react.consumer"),Wh=Symbol.for("react.context"),$h=Symbol.for("react.forward_ref"),ex=Symbol.for("react.suspense"),ax=Symbol.for("react.memo"),jd=Symbol.for("react.lazy"),tx=Symbol.for("react.activity"),lx=Symbol.for("react.view_transition"),Vd=Symbol.iterator;function ux(e){return e===null||typeof e!="object"?null:(e=Vd&&e[Vd]||e["@@iterator"],typeof e=="function"?e:null)}var Qd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zd=Object.assign,Kd={};function Zl(e,a,t){this.props=e,this.context=a,this.refs=Kd,this.updater=t||Qd}Zl.prototype.isReactComponent={};Zl.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Zl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Jd(){}Jd.prototype=Zl.prototype;function Ti(e,a,t){this.props=e,this.context=a,this.refs=Kd,this.updater=t||Qd}var Ai=Ti.prototype=new Jd;Ai.constructor=Ti;Zd(Ai,Zl.prototype);Ai.isPureReactComponent=!0;var Pd=Array.isArray;function Ii(){}var re={H:null,A:null,T:null,S:null},Wd=Object.prototype.hasOwnProperty;function ki(e,a,t){var l=t.ref;return{$$typeof:wi,type:e,key:a,ref:l!==void 0?l:null,props:t}}function ox(e,a){return ki(e.type,a,e.props)}function Mi(e){return typeof e=="object"&&e!==null&&e.$$typeof===wi}function nx(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Xd=/\/+/g;function bi(e,a){return typeof e=="object"&&e!==null&&e.key!=null?nx(""+e.key):a.toString(36)}function fx(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ii,Ii):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ql(e,a,t,l,u){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var n=!1;if(e===null)n=!0;else switch(o){case"bigint":case"string":case"number":n=!0;break;case"object":switch(e.$$typeof){case wi:case jh:n=!0;break;case jd:return n=e._init,Ql(n(e._payload),a,t,l,u)}}if(n)return u=u(e),n=l===""?"."+bi(e,0):l,Pd(u)?(t="",n!=null&&(t=n.replace(Xd,"$&/")+"/"),Ql(u,a,t,"",function(d){return d})):u!=null&&(Mi(u)&&(u=ox(u,t+(u.key==null||e&&e.key===u.key?"":(""+u.key).replace(Xd,"$&/")+"/")+n)),a.push(u)),1;n=0;var f=l===""?".":l+":";if(Pd(e))for(var i=0;i<e.length;i++)l=e[i],o=f+bi(l,i),n+=Ql(l,a,t,o,u);else if(i=ux(e),typeof i=="function")for(e=i.call(e),i=0;!(l=e.next()).done;)l=l.value,o=f+bi(l,i++),n+=Ql(l,a,t,o,u);else if(o==="object"){if(typeof e.then=="function")return Ql(fx(e),a,t,l,u);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return n}function bn(e,a,t){if(e==null)return e;var l=[],u=0;return Ql(e,l,"","",function(o){return a.call(t,o,u++)}),l}function ix(e){if(e._status===-1){var a=e._result,t=a();t.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,t.status===void 0&&(t.status="fulfilled",t.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,t.status===void 0&&(t.status="rejected",t.reason=l))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Yd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function $d(e){var a=re.T,t={};t.types=a!==null?a.types:null,re.T=t;try{var l=e(),u=re.S;u!==null&&u(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(Ii,Yd)}catch(o){Yd(o)}finally{a!==null&&t.types!==null&&(a.types=t.types),re.T=a}}function ec(e){var a=re.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else $d(ec.bind(null,e))}var sx={map:bn,forEach:function(e,a,t){bn(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return bn(e,function(){a++}),a},toArray:function(e){return bn(e,function(a){return a})||[]},only:function(e){if(!Mi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};E.Activity=tx;E.Children=sx;E.Component=Zl;E.Fragment=Qh;E.Profiler=Kh;E.PureComponent=Ti;E.StrictMode=Zh;E.Suspense=ex;E.ViewTransition=lx;E.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=re;E.__COMPILER_RUNTIME={__proto__:null,c:function(e){return re.H.useMemoCache(e)}};E.addTransitionType=ec;E.cache=function(e){return function(){return e.apply(null,arguments)}};E.cacheSignal=function(){return null};E.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=Zd({},e.props),u=e.key;if(a!=null)for(o in a.key!==void 0&&(u=""+a.key),a)!Wd.call(a,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&a.ref===void 0||(l[o]=a[o]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var n=Array(o),f=0;f<o;f++)n[f]=arguments[f+2];l.children=n}return ki(e.type,u,l)};E.createContext=function(e){return e={$$typeof:Wh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Jh,_context:e},e};E.createElement=function(e,a,t){var l,u={},o=null;if(a!=null)for(l in a.key!==void 0&&(o=""+a.key),a)Wd.call(a,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(u[l]=a[l]);var n=arguments.length-2;if(n===1)u.children=t;else if(1<n){for(var f=Array(n),i=0;i<n;i++)f[i]=arguments[i+2];u.children=f}if(e&&e.defaultProps)for(l in n=e.defaultProps,n)u[l]===void 0&&(u[l]=n[l]);return ki(e,o,u)};E.createRef=function(){return{current:null}};E.forwardRef=function(e){return{$$typeof:$h,render:e}};E.isValidElement=Mi;E.lazy=function(e){return{$$typeof:jd,_payload:{_status:-1,_result:e},_init:ix}};E.memo=function(e,a){return{$$typeof:ax,type:e,compare:a===void 0?null:a}};E.startTransition=$d;E.unstable_useCacheRefresh=function(){return re.H.useCacheRefresh()};E.use=function(e){return re.H.use(e)};E.useActionState=function(e,a,t){return re.H.useActionState(e,a,t)};E.useCallback=function(e,a){return re.H.useCallback(e,a)};E.useContext=function(e){return re.H.useContext(e)};E.useDebugValue=function(){};E.useDeferredValue=function(e,a){return re.H.useDeferredValue(e,a)};E.useEffect=function(e,a){return re.H.useEffect(e,a)};E.useEffectEvent=function(e){return re.H.useEffectEvent(e)};E.useId=function(){return re.H.useId()};E.useImperativeHandle=function(e,a,t){return re.H.useImperativeHandle(e,a,t)};E.useInsertionEffect=function(e,a){return re.H.useInsertionEffect(e,a)};E.useLayoutEffect=function(e,a){return re.H.useLayoutEffect(e,a)};E.useMemo=function(e,a){return re.H.useMemo(e,a)};E.useOptimistic=function(e,a){return re.H.useOptimistic(e,a)};E.useReducer=function(e,a,t){return re.H.useReducer(e,a,t)};E.useRef=function(e){return re.H.useRef(e)};E.useState=function(e){return re.H.useState(e)};E.useSyncExternalStore=function(e,a,t){return re.H.useSyncExternalStore(e,a,t)};E.useTransition=function(){return re.H.useTransition()};E.version="19.3.1"});var $e=Ka((D1,tc)=>{"use strict";tc.exports=ac()});var cc=Ka(ve=>{"use strict";function Oi(e,a){var t=e.length;e.push(a);e:for(;0<t;){var l=t-1>>>1,u=e[l];if(0<In(u,a))e[l]=a,e[t]=u,t=l;else break e}}function Ja(e){return e.length===0?null:e[0]}function Tn(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var l=0,u=e.length,o=u>>>1;l<o;){var n=2*(l+1)-1,f=e[n],i=n+1,d=e[i];if(0>In(f,t))i<u&&0>In(d,f)?(e[l]=d,e[i]=t,l=i):(e[l]=f,e[n]=t,l=n);else if(i<u&&0>In(d,t))e[l]=d,e[i]=t,l=i;else break e}}return a}function In(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}ve.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(lc=performance,ve.unstable_now=function(){return lc.now()}):(Di=Date,uc=Di.now(),ve.unstable_now=function(){return Di.now()-uc});var lc,Di,uc,mt=[],zt=[],rx=1,ka=null,Ke=3,Ei=!1,Zu=!1,Ku=!1,Bi=!1,fc=typeof setTimeout=="function"?setTimeout:null,ic=typeof clearTimeout=="function"?clearTimeout:null,oc=typeof setImmediate<"u"?setImmediate:null;function wn(e){for(var a=Ja(zt);a!==null;){if(a.callback===null)Tn(zt);else if(a.startTime<=e)Tn(zt),a.sortIndex=a.expirationTime,Oi(mt,a);else break;a=Ja(zt)}}function Ni(e){if(Ku=!1,wn(e),!Zu)if(Ja(mt)!==null)Zu=!0,Jl||(Jl=!0,Kl());else{var a=Ja(zt);a!==null&&Ui(Ni,a.startTime-e)}}var Jl=!1,Ju=-1,sc=5,rc=-1;function dc(){return Bi?!0:!(ve.unstable_now()-rc<sc)}function zi(){if(Bi=!1,Jl){var e=ve.unstable_now();rc=e;var a=!0;try{e:{Zu=!1,Ku&&(Ku=!1,ic(Ju),Ju=-1),Ei=!0;var t=Ke;try{a:{for(wn(e),ka=Ja(mt);ka!==null&&!(ka.expirationTime>e&&dc());){var l=ka.callback;if(typeof l=="function"){ka.callback=null,Ke=ka.priorityLevel;var u=l(ka.expirationTime<=e);if(e=ve.unstable_now(),typeof u=="function"){ka.callback=u,wn(e),a=!0;break a}ka===Ja(mt)&&Tn(mt),wn(e)}else Tn(mt);ka=Ja(mt)}if(ka!==null)a=!0;else{var o=Ja(zt);o!==null&&Ui(Ni,o.startTime-e),a=!1}}break e}finally{ka=null,Ke=t,Ei=!1}a=void 0}}finally{a?Kl():Jl=!1}}}var Kl;typeof oc=="function"?Kl=function(){oc(zi)}:typeof MessageChannel<"u"?(Ri=new MessageChannel,nc=Ri.port2,Ri.port1.onmessage=zi,Kl=function(){nc.postMessage(null)}):Kl=function(){fc(zi,0)};var Ri,nc;function Ui(e,a){Ju=fc(function(){e(ve.unstable_now())},a)}ve.unstable_IdlePriority=5;ve.unstable_ImmediatePriority=1;ve.unstable_LowPriority=4;ve.unstable_NormalPriority=3;ve.unstable_Profiling=null;ve.unstable_UserBlockingPriority=2;ve.unstable_cancelCallback=function(e){e.callback=null};ve.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):sc=0<e?Math.floor(1e3/e):5};ve.unstable_getCurrentPriorityLevel=function(){return Ke};ve.unstable_next=function(e){switch(Ke){case 1:case 2:case 3:var a=3;break;default:a=Ke}var t=Ke;Ke=a;try{return e()}finally{Ke=t}};ve.unstable_requestPaint=function(){Bi=!0};ve.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=Ke;Ke=e;try{return a()}finally{Ke=t}};ve.unstable_scheduleCallback=function(e,a,t){var l=ve.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,e){case 1:var u=-1;break;case 2:u=250;break;case 5:u=1073741823;break;case 4:u=1e4;break;default:u=5e3}return u=t+u,e={id:rx++,callback:a,priorityLevel:e,startTime:t,expirationTime:u,sortIndex:-1},t>l?(e.sortIndex=t,Oi(zt,e),Ja(mt)===null&&e===Ja(zt)&&(Ku?(ic(Ju),Ju=-1):Ku=!0,Ui(Ni,t-l))):(e.sortIndex=u,Oi(mt,e),Zu||Ei||(Zu=!0,Jl||(Jl=!0,Kl()))),e};ve.unstable_shouldYield=dc;ve.unstable_wrapCallback=function(e){var a=Ke;return function(){var t=Ke;Ke=a;try{return e.apply(this,arguments)}finally{Ke=t}}}});var mc=Ka((R1,pc)=>{"use strict";pc.exports=cc()});var hc=Ka(Je=>{"use strict";var dx=$e();function gc(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Rt(){}var ea={d:{f:Rt,r:function(){throw Error(gc(522))},D:Rt,C:Rt,L:Rt,m:Rt,X:Rt,S:Rt,M:Rt},p:0,findDOMNode:null},cx=Symbol.for("react.portal"),px=Symbol.for("react.recoverable"),vc=Symbol.for("react.optimistic_key");function mx(e,a,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:cx,key:l==null?null:l===vc?vc:""+l,children:e,containerInfo:a,implementation:t}}var Wu=dx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function An(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}Je.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ea;Je.browser=function(e){return{$$typeof:px,_reason:e}};Je.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(gc(299));return mx(e,a,null,t)};Je.flushSync=function(e){var a=Wu.T,t=ea.p;try{if(Wu.T=null,ea.p=2,e)return e()}finally{Wu.T=a,ea.p=t,ea.d.f()}};Je.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,ea.d.C(e,a))};Je.prefetchDNS=function(e){typeof e=="string"&&ea.d.D(e)};Je.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,l=An(t,a.crossOrigin),u=typeof a.integrity=="string"?a.integrity:void 0,o=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?ea.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:l,integrity:u,fetchPriority:o}):t==="script"&&ea.d.X(e,{crossOrigin:l,integrity:u,fetchPriority:o,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};Je.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=An(a.as,a.crossOrigin);ea.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&ea.d.M(e)};Je.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,l=An(t,a.crossOrigin);ea.d.L(e,t,{crossOrigin:l,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};Je.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=An(a.as,a.crossOrigin);ea.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else ea.d.m(e)};Je.requestFormReset=function(e){ea.d.r(e)};Je.unstable_batchedUpdates=function(e,a){return e(a)};Je.useFormState=function(e,a,t){return Wu.H.useFormState(e,a,t)};Je.useFormStatus=function(){return Wu.H.useHostTransitionStatus()};Je.version="19.3.1"});var yc=Ka((E1,Lc)=>{"use strict";function xc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xc)}catch(e){console.error(e)}}xc(),Lc.exports=hc()});var nh=Ka(si=>{"use strict";var ze=mc(),om=$e(),vx=yc();function b(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function nm(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function _o(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function fm(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function im(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Sc(e){if(_o(e)!==e)throw Error(b(188))}function gx(e){var a=e.alternate;if(!a){if(a=_o(e),a===null)throw Error(b(188));return a!==e?null:e}for(var t=e,l=a;;){var u=t.return;if(u===null)break;var o=u.alternate;if(o===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===o.child){for(o=u.child;o;){if(o===t)return Sc(u),e;if(o===l)return Sc(u),a;o=o.sibling}throw Error(b(188))}if(t.return!==l.return)t=u,l=o;else{for(var n=!1,f=u.child;f;){if(f===t){n=!0,t=u,l=o;break}if(f===l){n=!0,l=u,t=o;break}f=f.sibling}if(!n){for(f=o.child;f;){if(f===t){n=!0,t=o,l=u;break}if(f===l){n=!0,l=o,t=u;break}f=f.sibling}if(!n)throw Error(b(189))}}if(t.alternate!==l)throw Error(b(190))}if(t.tag!==3)throw Error(b(188));return t.stateNode.current===t?e:a}function sm(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=sm(e),a!==null)return a;e=e.sibling}return null}function da(e,a,t,l,u,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,u,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&da(e.child,a,t,l,u,o))return!0;e=e.sibling}return!1}function Rl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Cc(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function rm(e){var a=[null,null],t=Rl(e);return t===null||dm(a,e,t.child,{foundSelf:!1}),a}function dm(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&dm(e,a,t.child,l))return!0;t=t.sibling}return!1}function De(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(b(559))}}var uu=null,vs=null;function hx(e,a,t){return e===t?!0:e===a?(uu=e,!0):!1}function xx(e,a,t){return e===t?(vs=e,!1):e===a?(vs!==null&&(uu=e),!0):!1}function bc(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function gs(e,a,t){for(var l=0,u=e;u;u=t(u))l++;u=0;for(var o=a;o;o=t(o))u++;for(;0<l-u;)e=t(e),l--;for(;0<u-l;)a=t(a),u--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var ie=Object.assign,Lx=Symbol.for("react.element"),kn=Symbol.for("react.transitional.element"),oo=Symbol.for("react.portal"),ou=Symbol.for("react.fragment"),cm=Symbol.for("react.strict_mode"),hs=Symbol.for("react.profiler"),pm=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),Tr=Symbol.for("react.forward_ref"),xs=Symbol.for("react.suspense"),Ls=Symbol.for("react.suspense_list"),Ar=Symbol.for("react.memo"),Nt=Symbol.for("react.lazy");Symbol.for("react.scope");var ys=Symbol.for("react.activity"),yx=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var Sx=Symbol.for("react.memo_cache_sentinel"),Ss=Symbol.for("react.view_transition"),Cx=Symbol.for("react.recoverable"),Ic=Symbol.iterator;function $u(e){return e===null||typeof e!="object"?null:(e=Ic&&e[Ic]||e["@@iterator"],typeof e=="function"?e:null)}var bx=Symbol.for("react.client.reference");function Cs(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===bx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ou:return"Fragment";case hs:return"Profiler";case cm:return"StrictMode";case xs:return"Suspense";case Ls:return"SuspenseList";case ys:return"Activity";case Ss:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case oo:return"Portal";case lt:return e.displayName||"Context";case pm:return(e._context.displayName||"Context")+".Consumer";case Tr:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ar:return a=e.displayName||null,a!==null?a:Cs(e.type)||"Memo";case Nt:a=e._payload,e=e._init;try{return Cs(e(a))}catch{}}return null}var no=Array.isArray,O=om.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=vx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ll={pending:!1,data:null,method:null,action:null},bs=[],nu=-1;function rt(e){return{current:e}}function Ge(e){0>nu||(e.current=bs[nu],bs[nu]=null,nu--)}function pe(e,a){nu++,bs[nu]=e.current,e.current=a}var ft=rt(null),Io=rt(null),Xt=rt(null),vf=rt(null);function gf(e,a){switch(pe(Xt,a),pe(Io,e),pe(ft,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?qp(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=qp(a),e=Bg(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ge(ft),pe(ft,e)}function Tu(){Ge(ft),Ge(Io),Ge(Xt)}function Is(e){var a=e.memoizedState;a!==null&&(Nu._currentValue=a.memoizedState,pe(vf,e)),a=ft.current;var t=Bg(a,e.type);a!==t&&(pe(Io,e),pe(ft,t))}function hf(e){Io.current===e&&(Ge(ft),Ge(Io)),vf.current===e&&(Ge(vf),Nu._currentValue=Ll)}var qi,wc;function Et(e){if(qi===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);qi=a&&a[1]||"",wc=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qi+e+wc}var Hi=!1;function _i(e,a){if(!e||Hi)return"";Hi=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var L=function(){throw Error()};if(Object.defineProperty(L.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(L,[])}catch(S){var c=S}Reflect.construct(e,[],L)}else{try{L.call()}catch(S){c=S}L=!1;try{var v=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),L=!0,new e}finally{L&&(v!==void 0?Object.defineProperty(e.prototype,"props",v):delete e.prototype.props)}}}else{try{throw Error()}catch(S){c=S}(L=e())&&typeof L.catch=="function"&&L.catch(function(){})}}catch(S){if(S&&c&&typeof S.stack=="string")return[S.stack,c.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=l.DetermineComponentFrameRoot(),n=o[0],f=o[1];if(n&&f){var i=n.split(`
`),d=f.split(`
`);for(u=l=0;l<i.length&&!i[l].includes("DetermineComponentFrameRoot");)l++;for(;u<d.length&&!d[u].includes("DetermineComponentFrameRoot");)u++;if(l===i.length||u===d.length)for(l=i.length-1,u=d.length-1;1<=l&&0<=u&&i[l]!==d[u];)u--;for(;1<=l&&0<=u;l--,u--)if(i[l]!==d[u]){if(l!==1||u!==1)do if(l--,u--,0>u||i[l]!==d[u]){var m=`
`+i[l].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=l&&0<=u);break}}}finally{Hi=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Et(t):""}function Ix(e,a){switch(e.tag){case 26:case 27:case 5:return Et(e.type);case 16:return Et("Lazy");case 13:return e.child!==a&&a!==null?Et("Suspense Fallback"):Et("Suspense");case 19:return Et("SuspenseList");case 0:case 15:return _i(e.type,!1);case 11:return _i(e.type.render,!1);case 1:return _i(e.type,!0);case 31:return Et("Activity");case 30:return Et("ViewTransition");default:return""}}function Tc(e){try{var a="",t=null;do a+=Ix(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ws=Object.prototype.hasOwnProperty,kr=ze.unstable_scheduleCallback,Gi=ze.unstable_cancelCallback,wx=ze.unstable_shouldYield,Tx=ze.unstable_requestPaint,ya=ze.unstable_now,Ax=ze.unstable_getCurrentPriorityLevel,mm=ze.unstable_ImmediatePriority,vm=ze.unstable_UserBlockingPriority,xf=ze.unstable_NormalPriority,kx=ze.unstable_LowPriority,gm=ze.unstable_IdlePriority,Mx=ze.log,Dx=ze.unstable_setDisableYieldValue,Go=null,Sa=null;function Ht(e){if(typeof Mx=="function"&&Dx(e),Sa&&typeof Sa.setStrictMode=="function")try{Sa.setStrictMode(Go,e)}catch{}}var Ca=Math.clz32?Math.clz32:Ox,zx=Math.log,Rx=Math.LN2;function Ox(e){return e>>>=0,e===0?32:31-(zx(e)/Rx|0)|0}var Mn=256,Dn=262144,zn=4194304;function ml(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pf(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var u=0,o=e.suspendedLanes,n=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~o,l!==0?u=ml(l):(n&=f,n!==0?u=ml(n):t||(t=f&~e,t!==0&&(u=ml(t))))):(f=l&~o,f!==0?u=ml(f):n!==0?u=ml(n):t||(t=l&~e,t!==0&&(u=ml(t)))),u===0?0:a!==0&&a!==u&&(a&o)===0&&(o=u&-u,t=a&-a,o>=t||o===32&&(t&4194048)!==0)?a:u}function Fo(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function hm(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-Ca(t),u=1<<l;a|=e[l],t&=~u}return a}function Ex(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xm(){var e=zn;return zn<<=1,(zn&62914560)===0&&(zn=4194304),e}function Fi(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function Vo(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Bx(e,a,t,l,u,o){var n=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,i=e.expirationTimes,d=e.hiddenUpdates;for(t=n&~t;0<t;){var m=31-Ca(t),L=1<<m;f[m]=0,i[m]=-1;var c=d[m];if(c!==null)for(d[m]=null,m=0;m<c.length;m++){var v=c[m];v!==null&&(v.lane&=-536870913)}t&=~L}l!==0&&Lm(e,l,0),o!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=o&~(n&~a))}function Lm(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-Ca(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function ym(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-Ca(t),u=1<<l;u&a|e[l]&a&&(e[l]|=a),t&=~u}}function Sm(e,a){var t=a&-a;return t=(t&42)!==0?1:Mr(t),(t&(e.suspendedLanes|a))!==0?0:t}function Mr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Dr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cm(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:lh(e.type))}function Ac(e,a){var t=Z.p;try{return Z.p=e,a()}finally{Z.p=t}}var At=Math.random().toString(36).slice(2),He="__reactFiber$"+At,ca="__reactProps$"+At,Hu="__reactContainer$"+At,kc="__reactEvents$"+At,Nx="__reactListeners$"+At,Ux="__reactHandles$"+At,Mc="__reactResources$"+At,Po="__reactMarker$"+At,Lf="__reactLoad$"+At;function Xf(e){delete e[He],delete e[ca],delete e[Nx],delete e[Ux]}function hl(e){var a;if(a=e[He])return a;for(var t=e.parentNode;t;){if(a=t[Hu]||t[He]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Yp(e);e!==null;){if(t=e[He])return t;e=Yp(e)}return a}e=t,t=e.parentNode}return null}function _u(e){if(e=e[He]||e[Hu]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function fo(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(b(33))}function gu(e){var a=e[Mc];return a||(a=e[Mc]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ee(e){e[Po]=!0}function bm(e){e[Lf]=void 0}var Im=new Set,wm={};function Ol(e,a){Au(e,a),Au(e+"Capture",a)}function Au(e,a){for(wm[e]=a,e=0;e<a.length;e++)Im.add(a[e])}var qx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dc={},zc={};function Hx(e){return ws.call(zc,e)?!0:ws.call(Dc,e)?!1:qx.test(e)?zc[e]=!0:(Dc[e]=!0,!1)}var j=!1;function Rc(){var e=j;return j=!1,e}function Zn(e,a,t){if(Hx(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function Rn(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function vt(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function ga(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Tm(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function _x(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,o=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return u.call(this)},set:function(n){t=""+n,o.call(this,n)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(n){t=""+n},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ts(e){if(!e._valueTracker){var a=Tm(e)?"checked":"value";e._valueTracker=_x(e,a,""+e[a])}}function Am(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=Tm(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var Gx=/[\n"\\]/g;function Oa(e){return e.replace(Gx,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function As(e,a,t,l,u,o,n,f){e.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.type=n:e.removeAttribute("type"),a!=null?n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+ga(a)):e.value!==""+ga(a)&&(e.value=""+ga(a)):n!=="submit"&&n!=="reset"||e.removeAttribute("value"),a!=null?n==="number"&&e.value==a?Vi(e,ga(e.value)):Vi(e,ga(a)):t!=null?Vi(e,ga(t)):l!=null&&e.removeAttribute("value"),u==null&&o!=null&&(e.defaultChecked=!!o),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+ga(f):e.removeAttribute("name")}function km(e,a,t,l,u,o,n,f){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||t!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){Ts(e);return}t=t!=null?""+ga(t):"",a=a!=null?""+ga(a):t,f||a===e.value||(e.value=a),e.defaultValue=a}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.name=n),Ts(e)}function Vi(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function hu(e,a,t,l){if(e=e.options,a){a={};for(var u=0;u<t.length;u++)a["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=a.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&l&&(e[t].defaultSelected=!0)}else{for(t=""+ga(t),a=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}a!==null||e[u].disabled||(a=e[u])}a!==null&&(a.selected=!0)}}function Mm(e,a,t){if(a!=null&&(a=""+ga(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+ga(t):""}function Dm(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(b(92));if(no(l)){if(1<l.length)throw Error(b(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=ga(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),Ts(e)}function ku(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var Fx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Oc(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||Fx.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function zm(e,a,t){if(a!=null&&typeof a!="object")throw Error(b(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",j=!0);for(var u in a)l=a[u],a.hasOwnProperty(u)&&t[u]!==l&&(Oc(e,u,l),j=!0)}else for(var o in a)a.hasOwnProperty(o)&&Oc(e,o,a[o])}function zr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Px=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Kn(e){return Px.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ut(){}var ks=null;function Rr(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fu=null,xu=null;function Ec(e){var a=_u(e);if(a&&(e=a.stateNode)){var t=e[ca]||null;e:switch(e=a.stateNode,a.type){case"input":if(As(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Oa(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var u=l[ca]||null;if(!u)throw Error(b(90));As(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&Am(l)}break e;case"textarea":Mm(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&hu(e,!!t.multiple,a,!1)}}}var Pi=!1;function Rm(e,a,t){if(Pi)return e(a,t);Pi=!0;try{var l=e(a);return l}finally{if(Pi=!1,(fu!==null||xu!==null)&&(oi(),fu&&(a=fu,e=xu,xu=fu=null,Ec(a),e)))for(a=0;a<e.length;a++)Ec(e[a])}}function wo(e,a){var t=e.stateNode;if(t===null)return null;var l=t[ca]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(b(231,a,typeof t));return t}var St=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ms=!1;if(St)try{Wl={},Object.defineProperty(Wl,"passive",{get:function(){Ms=!0}}),window.addEventListener("test",Wl,Wl),window.removeEventListener("test",Wl,Wl)}catch{Ms=!1}var Wl,_t=null,Or=null,Jn=null;function Om(){if(Jn)return Jn;var e,a=Or,t=a.length,l,u="value"in _t?_t.value:_t.textContent,o=u.length;for(e=0;e<t&&a[e]===u[e];e++);var n=t-e;for(l=1;l<=n&&a[t-l]===u[o-l];l++);return Jn=u.slice(e,1<l?1-l:void 0)}function Wn(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function On(){return!0}function Bc(){return!1}function ua(e){function a(t,l,u,o,n){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=o,this.target=n,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(o):o[f]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?On:Bc,this.isPropagationStopped=Bc,this}return ie(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=On)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=On)},persist:function(){},isPersistent:On}),a}var nl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yf=ua(nl),Xo=ie({},nl,{view:0,detail:0}),Xx=ua(Xo),Xi,Yi,eo,jf=ie({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Er,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==eo&&(eo&&e.type==="mousemove"?(Xi=e.screenX-eo.screenX,Yi=e.screenY-eo.screenY):Yi=Xi=0,eo=e),Xi)},movementY:function(e){return"movementY"in e?e.movementY:Yi}}),Nc=ua(jf),Yx=ie({},jf,{dataTransfer:0}),jx=ua(Yx),Qx=ie({},Xo,{relatedTarget:0}),ji=ua(Qx),Zx=ie({},nl,{animationName:0,elapsedTime:0,pseudoElement:0}),Kx=ua(Zx),Jx=ie({},nl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Wx=ua(Jx),$x=ie({},nl,{data:0}),Uc=ua($x),eL={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},aL={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tL={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lL(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=tL[e])?!!a[e]:!1}function Er(){return lL}var uL=ie({},Xo,{key:function(e){if(e.key){var a=eL[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Wn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?aL[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Er,charCode:function(e){return e.type==="keypress"?Wn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),oL=ua(uL),nL=ie({},jf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qc=ua(nL),fL=ie({},nl,{submitter:0}),iL=ua(fL),sL=ie({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Er}),rL=ua(sL),dL=ie({},nl,{propertyName:0,elapsedTime:0,pseudoElement:0}),cL=ua(dL),pL=ie({},jf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mL=ua(pL),vL=ie({},nl,{newState:0,oldState:0,source:0}),gL=ua(vL),hL=[9,13,27,32],Br=St&&"CompositionEvent"in window,ro=null;St&&"documentMode"in document&&(ro=document.documentMode);var xL=St&&"TextEvent"in window&&!ro,Em=St&&(!Br||ro&&8<ro&&11>=ro),Hc=" ",_c=!1;function Bm(e,a){switch(e){case"keyup":return hL.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var iu=!1;function LL(e,a){switch(e){case"compositionend":return Nm(a);case"keypress":return a.which!==32?null:(_c=!0,Hc);case"textInput":return e=a.data,e===Hc&&_c?null:e;default:return null}}function yL(e,a){if(iu)return e==="compositionend"||!Br&&Bm(e,a)?(e=Om(),Jn=Or=_t=null,iu=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return Em&&a.locale!=="ko"?null:a.data;default:return null}}var SL={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!SL[e.type]:a==="textarea"}function Um(e,a,t,l){fu?xu?xu.push(l):xu=[l]:fu=l,a=Gf(a,"onChange"),0<a.length&&(t=new Yf("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var co=null,To=null;function CL(e){Rg(e,0)}function Qf(e){var a=fo(e);if(Am(a))return e}function Fc(e,a){if(e==="change")return a}var qm=!1;St&&(St?(Bn="oninput"in document,Bn||(Qi=document.createElement("div"),Qi.setAttribute("oninput","return;"),Bn=typeof Qi.oninput=="function"),En=Bn):En=!1,qm=En&&(!document.documentMode||9<document.documentMode));var En,Bn,Qi;function Vc(){co&&(co.detachEvent("onpropertychange",Hm),To=co=null)}function Hm(e){if(e.propertyName==="value"&&Qf(To)){var a=[];Um(a,To,e,Rr(e)),Rm(CL,a)}}function bL(e,a,t){e==="focusin"?(Vc(),co=a,To=t,co.attachEvent("onpropertychange",Hm)):e==="focusout"&&Vc()}function IL(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Qf(To)}function wL(e,a){if(e==="click")return Qf(a)}function TL(e,a){if(e==="input"||e==="change")return Qf(a)}function AL(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Ia=typeof Object.is=="function"?Object.is:AL;function Ao(e,a){if(Ia(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!ws.call(a,u)||!Ia(e[u],a[u]))return!1}return!0}function Ds(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Pc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xc(e,a){var t=Pc(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Pc(t)}}function _m(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?_m(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Gm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Ds(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Ds(e.document)}return a}function Nr(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var kL=St&&"documentMode"in document&&11>=document.documentMode,su=null,zs=null,po=null,Rs=!1;function Yc(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Rs||su==null||su!==Ds(l)||(l=su,"selectionStart"in l&&Nr(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),po&&Ao(po,l)||(po=l,l=Gf(zs,"onSelect"),0<l.length&&(a=new Yf("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=su)))}function cl(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var ru={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionrun:cl("Transition","TransitionRun"),transitionstart:cl("Transition","TransitionStart"),transitioncancel:cl("Transition","TransitionCancel"),transitionend:cl("Transition","TransitionEnd")},Zi={},Fm={};St&&(Fm=document.createElement("div").style,"AnimationEvent"in window||(delete ru.animationend.animation,delete ru.animationiteration.animation,delete ru.animationstart.animation),"TransitionEvent"in window||delete ru.transitionend.transition);function El(e){if(Zi[e])return Zi[e];if(!ru[e])return e;var a=ru[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Fm)return Zi[e]=a[t];return e}var Vm=El("animationend"),Pm=El("animationiteration"),Xm=El("animationstart"),ML=El("transitionrun"),DL=El("transitionstart"),zL=El("transitioncancel"),Ym=El("transitionend"),jm=new Map,Os="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Os.push("scrollEnd");function ja(e,a){jm.set(e,a),Ol(a,[e])}var RL=0;function Ct(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Ya.identifierPrefix;var t=RL++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function jc(e){if(e==null||typeof e=="string")return e;var a=null,t=wu;if(t!==null)for(var l=0;l<t.length;l++){var u=e[t[l]];if(u!=null){if(u==="none")return"none";a=a==null?u:a+(" "+u)}}return a??e.default}function kt(e,a){return e=jc(e),a=jc(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var yf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Da=[],du=0,Ur=0;function Zf(){for(var e=du,a=Ur=du=0;a<e;){var t=Da[a];Da[a++]=null;var l=Da[a];Da[a++]=null;var u=Da[a];Da[a++]=null;var o=Da[a];if(Da[a++]=null,l!==null&&u!==null){var n=l.pending;n===null?u.next=u:(u.next=n.next,n.next=u),l.pending=u}o!==0&&Qm(t,u,o)}}function Kf(e,a,t,l){Da[du++]=e,Da[du++]=a,Da[du++]=t,Da[du++]=l,Ur|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function qr(e,a,t,l){return Kf(e,a,t,l),Sf(e)}function Bl(e,a){return Kf(e,null,null,a),Sf(e)}function Qm(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var u=!1,o=e.return;o!==null;)o.childLanes|=t,l=o.alternate,l!==null&&(l.childLanes|=t),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(u=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,u&&a!==null&&(u=31-Ca(t),e=o.hiddenUpdates,l=e[u],l===null?e[u]=[a]:l.push(a),a.lane=t|536870912),o):null}function Sf(e){if(50<bo)throw bo=0,sf=null,Error(b(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var cu={};function OL(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sa(e,a,t,l){return new OL(e,a,t,l)}function Hr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Lt(e,a){var t=e.alternate;return t===null?(t=sa(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Zm(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function $n(e,a,t,l,u,o){var n=0;if(l=e,typeof l=="function")Hr(l)&&(n=1);else if(typeof l=="string")n=o1(e,t,ft.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case ys:return e=sa(31,t,a,u),e.elementType=ys,e.lanes=o,e;case ou:return yl(t.children,u,o,a);case cm:n=8,u|=24;break;case hs:return e=sa(12,t,a,u|2),e.elementType=hs,e.lanes=o,e;case xs:return e=sa(13,t,a,u),e.elementType=xs,e.lanes=o,e;case Ls:return e=sa(19,t,a,u),e.elementType=Ls,e.lanes=o,e;case yx:case Ss:return e=u|32,e=sa(30,t,a,e),e.elementType=Ss,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case lt:n=10;break e;case pm:n=9;break e;case Tr:n=11;break e;case Ar:n=14;break e;case Nt:n=16,l=null;break e}n=29,t=Error(b(130,e===null?"null":typeof e,"")),l=null}return a=sa(n,t,a,u),a.elementType=e,a.type=l,a.lanes=o,a}function yl(e,a,t,l){return e=sa(7,e,l,a),e.lanes=t,e}function Ki(e,a,t){return e=sa(6,e,null,a),e.lanes=t,e}function Km(e){var a=sa(18,null,null,0);return a.stateNode=e,a}function Ji(e,a,t){return a=sa(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Qc=new WeakMap;function Ea(e,a){if(typeof e=="object"&&e!==null){var t=Qc.get(e);return t!==void 0?t:(a={value:e,source:a,stack:Tc(a)},Qc.set(e,a),a)}return{value:e,source:a,stack:Tc(a)}}var pu=[],mu=0,Cf=null,ko=0,za=[],Ra=0,al=null,ot=1,nt="";function ht(e,a){pu[mu++]=ko,pu[mu++]=Cf,Cf=e,ko=a}function Jm(e,a,t){za[Ra++]=ot,za[Ra++]=nt,za[Ra++]=al,al=e;var l=ot;e=nt;var u=32-Ca(l)-1;l&=~(1<<u),t+=1;var o=32-Ca(a)+u;if(30<o){var n=u-u%5;o=(l&(1<<n)-1).toString(32),l>>=n,u-=n,ot=1<<32-Ca(a)+u|t<<u|l,nt=o+e}else ot=1<<o|t<<u|l,nt=e}function Jf(e){e.return!==null&&(ht(e,1),Jm(e,1,0))}function _r(e){for(;e===Cf;)Cf=pu[--mu],pu[mu]=null,ko=pu[--mu],pu[mu]=null;for(;e===al;)al=za[--Ra],za[Ra]=null,nt=za[--Ra],za[Ra]=null,ot=za[--Ra],za[Ra]=null}function Wm(e,a){za[Ra++]=ot,za[Ra++]=nt,za[Ra++]=al,ot=a.id,nt=a.overflow,al=e}var Be=null,ce=null,U=!1,Yt=null,Ba=!1,Es=Error(b(519));function tl(e){var a=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mo(Ea(a,e)),Es}function Zc(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[He]=e,a[ca]=l,t){case"dialog":q("cancel",a),q("close",a);break;case"iframe":case"object":case"embed":q("load",a);break;case"video":case"audio":for(t=0;t<Oo.length;t++)q(Oo[t],a);break;case"source":q("error",a);break;case"img":case"image":case"link":q("error",a),q("load",a);break;case"details":q("toggle",a);break;case"input":q("invalid",a),km(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":q("invalid",a);break;case"textarea":q("invalid",a),Dm(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||Eg(a.textContent,t)?(l.popover!=null&&(q("beforetoggle",a),q("toggle",a)),l.onScroll!=null&&q("scroll",a),l.onScrollEnd!=null&&q("scrollend",a),l.onClick!=null&&(a.onclick=ut),a=!0):a=!1,a||tl(e,!0)}function bf(e){for(Be=e.return;Be;)switch(Be.tag){case 5:case 31:case 13:Ba=!1;return;case 27:case 3:Ba=!0;return;default:Be=Be.return}}function $l(e){if(e!==Be)return!1;if(!U)return bf(e),U=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||xr(e.type,e.memoizedProps)),t=!t),t&&ce&&tl(e),bf(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(317));ce=Xp(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(317));ce=Xp(e)}else a===27?(a=ce,fl(e.type)?(e=Cr,Cr=null,ce=e):ce=a):ce=Be?Na(e.stateNode.nextSibling):null;return!0}function Il(){ce=Be=null,U=!1}function Wi(){var e=Yt;return e!==null&&(fa===null?fa=e:fa.push.apply(fa,e),Yt=null),e}function Mo(e){Yt===null?Yt=[e]:Yt.push(e)}var Bs=rt(null),Nl=null,xt=null;function Gt(e,a,t){pe(Bs,a._currentValue),a._currentValue=t}function yt(e){e._currentValue=Bs.current,Ge(Bs)}function ef(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function Ns(e,a,t,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var o=u.dependencies;if(o!==null){var n=u.child;o=o.firstContext;e:for(;o!==null;){var f=o;o=u;for(var i=0;i<a.length;i++)if(f.context===a[i]){o.lanes|=t,f=o.alternate,f!==null&&(f.lanes|=t),ef(o.return,t,e),l||(n=null);break e}o=f.next}}else if(u.tag===18){if(n=u.return,n===null)throw Error(b(341));n.lanes|=t,o=n.alternate,o!==null&&(o.lanes|=t),ef(n,t,e),n=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=t,n=u.alternate,n!==null&&(n.lanes|=t),ef(u.return,t,e),n=u.child,n=n!==null?n.sibling:null):n=u.child;if(n!==null)n.return=u;else for(n=u;n!==null;){if(n===e){n=null;break}if(u=n.sibling,u!==null){u.return=n.return,n=u;break}n=n.return}u=n}}function wl(e,a,t,l){e=null;for(var u=a,o=!1;u!==null;){if(!o){if((u.flags&524288)!==0)o=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var n=u.alternate;if(n===null)throw Error(b(387));if(n=n.memoizedProps,n!==null){var f=u.type;Ia(u.pendingProps.value,n.value)||(e!==null?e.push(f):e=[f])}}else if(u===vf.current){if(n=u.alternate,n===null)throw Error(b(387));n.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Nu):e=[Nu])}u=u.return}return e!==null&&Ns(a,e,t,l),a.flags|=262144,e!==null}function If(e){for(e=e.firstContext;e!==null;){if(!Ia(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Tl(e){Nl=e,xt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _e(e){return $m(Nl,e)}function Nn(e,a){return Nl===null&&Tl(e),$m(e,a)}function $m(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},xt===null){if(e===null)throw Error(b(308));xt=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else xt=xt.next=a;return t}var EL=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},BL=ze.unstable_scheduleCallback,NL=ze.unstable_NormalPriority,Te={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gr(){return{controller:new EL,data:new Map,refCount:0}}function Yo(e){e.refCount--,e.refCount===0&&BL(NL,function(){e.controller.abort()})}function Kc(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var io=null;function UL(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var mo=null,Us=0,Al=0,Lu=null;function qL(e,a){if(mo===null){var t=mo=[];Us=0,Al=vd(),Lu={status:"pending",value:void 0,then:function(l){t.push(l)}}}return Us++,a.then(Jc,Jc),a}function Jc(){if(--Us===0&&(io=null,mo!==null)){Lu!==null&&(Lu.status="fulfilled");var e=mo;mo=null,Al=0,Lu=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function HL(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var u=0;u<t.length;u++)(0,t[u])(a)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var Wc=O.S;O.S=function(e,a){if(hg=ya(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&qL(e,a),io!==null)for(var t=Ou;t!==null;)Kc(t,io),t=t.next;if(t=e.types,t!==null){for(var l=Ou;l!==null;)Kc(l,t),l=l.next;if(Al!==0){l=io,l===null&&(l=io=[]);for(var u=0;u<t.length;u++){var o=t[u];l.indexOf(o)===-1&&l.push(o)}}}Wc!==null&&Wc(e,a)};var Sl=rt(null);function Fr(){var e=Sl.current;return e!==null?e:fe.pooledCache}function af(e,a){a===null?pe(Sl,Sl.current):pe(Sl,a.pool)}function ev(){var e=Fr();return e===null?null:{parent:Te._currentValue,pool:e}}var Gu=Error(b(460)),Vr=Error(b(474)),Wf=Error(b(542)),wf={then:function(){}};function $c(e){return e=e.status,e==="fulfilled"||e==="rejected"}function av(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(ut,ut),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,ap(e),e===void 0&&!("reason"in a)?Error(b(600)):e;default:if(typeof a.status=="string")a.then(ut,ut);else{if(e=fe,e!==null&&100<e.shellSuspendCounter)throw Error(b(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var u=a;u.status="fulfilled",u.value=l}},function(l){if(a.status==="pending"){var u=a;u.status="rejected",u.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,ap(e),e}throw Cl=a,Gu}}function vl(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Cl=t,Gu):t}}var Cl=null;function ep(){if(Cl===null)throw Error(b(459));var e=Cl;return Cl=null,e}function ap(e){if(e===Gu||e===Wf)throw Error(b(483))}var yu=null,Do=0;function Un(e){var a=Do;return Do+=1,yu===null&&(yu=[]),av(yu,e,a)}function Ot(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function qn(e,a){throw a.$$typeof===Lx?Error(b(525)):(e=Object.prototype.toString.call(a),Error(b(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function tv(e){function a(p,s){if(e){var g=p.deletions;g===null?(p.deletions=[s],p.flags|=16):g.push(s)}}function t(p,s){if(!e)return null;for(;s!==null;)a(p,s),s=s.sibling;return null}function l(p){for(var s=new Map;p!==null;)p.key===null?s.set(p.index,p):s.set(p.key,p),p=p.sibling;return s}function u(p,s){return p=Lt(p,s),p.index=0,p.sibling=null,p}function o(p,s,g){return p.index=g,e?(g=p.alternate,g!==null?(g=g.index,g<s?(p.flags|=2,s):g):(p.flags|=134217730,s)):(p.flags|=1048576,s)}function n(p){return e&&p.alternate===null&&(p.flags|=134217730),p}function f(p,s,g,y){return s===null||s.tag!==6?(s=Ki(g,p.mode,y),s.return=p,s):(s=u(s,g),s.return=p,s)}function i(p,s,g,y){var h=g.type;return h===ou?(p=m(p,s,g.props.children,y,g.key),Ot(p,g),p):s!==null&&(s.elementType===h||typeof h=="object"&&h!==null&&h.$$typeof===Nt&&vl(h)===s.type)?(s=u(s,g.props),Ot(s,g),s.return=p,s):(s=$n(g.type,g.key,g.props,null,p.mode,y),Ot(s,g),s.return=p,s)}function d(p,s,g,y){return s===null||s.tag!==4||s.stateNode.containerInfo!==g.containerInfo||s.stateNode.implementation!==g.implementation?(s=Ji(g,p.mode,y),s.return=p,s):(s=u(s,g.children||[]),s.return=p,s)}function m(p,s,g,y,h){return s===null||s.tag!==7?(s=yl(g,p.mode,y,h),s.return=p,s):(s=u(s,g),s.return=p,s)}function L(p,s,g){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=Ki(""+s,p.mode,g),s.return=p,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case kn:return g=$n(s.type,s.key,s.props,null,p.mode,g),Ot(g,s),g.return=p,g;case oo:return s=Ji(s,p.mode,g),s.return=p,s;case Nt:return s=vl(s),L(p,s,g)}if(no(s)||$u(s))return s=yl(s,p.mode,g,null),s.return=p,s;if(typeof s.then=="function")return L(p,Un(s),g);if(s.$$typeof===lt)return L(p,Nn(p,s),g);qn(p,s)}return null}function c(p,s,g,y){var h=s!==null?s.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return h!==null?null:f(p,s,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case kn:return g.key===h?i(p,s,g,y):null;case oo:return g.key===h?d(p,s,g,y):null;case Nt:return g=vl(g),c(p,s,g,y)}if(no(g)||$u(g))return h!==null?null:m(p,s,g,y,null);if(typeof g.then=="function")return c(p,s,Un(g),y);if(g.$$typeof===lt)return c(p,s,Nn(p,g),y);qn(p,g)}return null}function v(p,s,g,y,h){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return p=p.get(g)||null,f(s,p,""+y,h);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case kn:return p=p.get(y.key===null?g:y.key)||null,i(s,p,y,h);case oo:return p=p.get(y.key===null?g:y.key)||null,d(s,p,y,h);case Nt:return y=vl(y),v(p,s,g,y,h)}if(no(y)||$u(y))return p=p.get(g)||null,m(s,p,y,h,null);if(typeof y.then=="function")return v(p,s,g,Un(y),h);if(y.$$typeof===lt)return v(p,s,g,Nn(s,y),h);qn(s,y)}return null}function S(p,s,g,y){for(var h=null,I=null,C=s,A=s=0,k=null;C!==null&&A<g.length;A++){C.index>A?(k=C,C=null):k=C.sibling;var D=c(p,C,g[A],y);if(D===null){C===null&&(C=k);break}e&&C&&D.alternate===null&&a(p,C),s=o(D,s,A),I===null?h=D:I.sibling=D,I=D,C=k}if(A===g.length)return t(p,C),U&&ht(p,A),h;if(C===null){for(;A<g.length;A++)C=L(p,g[A],y),C!==null&&(s=o(C,s,A),I===null?h=C:I.sibling=C,I=C);return U&&ht(p,A),h}for(C=l(C);A<g.length;A++)k=v(C,p,A,g[A],y),k!==null&&(e&&(D=k.alternate,D!==null&&C.delete(D.key===null?A:D.key)),s=o(k,s,A),I===null?h=k:I.sibling=k,I=k);return e&&C.forEach(function(R){return a(p,R)}),U&&ht(p,A),h}function x(p,s,g,y){if(g==null)throw Error(b(151));for(var h=null,I=null,C=s,A=s=0,k=null,D=g.next();C!==null&&!D.done;A++,D=g.next()){C.index>A?(k=C,C=null):k=C.sibling;var R=c(p,C,D.value,y);if(R===null){C===null&&(C=k);break}e&&C&&R.alternate===null&&a(p,C),s=o(R,s,A),I===null?h=R:I.sibling=R,I=R,C=k}if(D.done)return t(p,C),U&&ht(p,A),h;if(C===null){for(;!D.done;A++,D=g.next())D=L(p,D.value,y),D!==null&&(s=o(D,s,A),I===null?h=D:I.sibling=D,I=D);return U&&ht(p,A),h}for(C=l(C);!D.done;A++,D=g.next())D=v(C,p,A,D.value,y),D!==null&&(e&&(k=D.alternate,k!==null&&C.delete(k.key===null?A:k.key)),s=o(D,s,A),I===null?h=D:I.sibling=D,I=D);return e&&C.forEach(function(J){return a(p,J)}),U&&ht(p,A),h}function w(p,s,g,y){if(typeof g=="object"&&g!==null&&g.type===ou&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case kn:e:{for(var h=g.key;s!==null;){if(s.key===h){if(h=g.type,h===ou){if(s.tag===7){t(p,s.sibling),y=u(s,g.props.children),Ot(y,g),y.return=p,p=y;break e}}else if(s.elementType===h||typeof h=="object"&&h!==null&&h.$$typeof===Nt&&vl(h)===s.type){t(p,s.sibling),y=u(s,g.props),Ot(y,g),y.return=p,p=y;break e}t(p,s);break}else a(p,s);s=s.sibling}g.type===ou?(y=yl(g.props.children,p.mode,y,g.key),Ot(y,g),y.return=p,p=y):(y=$n(g.type,g.key,g.props,null,p.mode,y),Ot(y,g),y.return=p,p=y)}return n(p);case oo:e:{for(h=g.key;s!==null;){if(s.key===h)if(s.tag===4&&s.stateNode.containerInfo===g.containerInfo&&s.stateNode.implementation===g.implementation){t(p,s.sibling),y=u(s,g.children||[]),y.return=p,p=y;break e}else{t(p,s);break}else a(p,s);s=s.sibling}y=Ji(g,p.mode,y),y.return=p,p=y}return n(p);case Nt:return g=vl(g),w(p,s,g,y)}if(no(g))return S(p,s,g,y);if($u(g)){if(h=$u(g),typeof h!="function")throw Error(b(150));return g=h.call(g),x(p,s,g,y)}if(typeof g.then=="function")return w(p,s,Un(g),y);if(g.$$typeof===lt)return w(p,s,Nn(p,g),y);qn(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,s!==null&&s.tag===6?(t(p,s.sibling),y=u(s,g),y.return=p,p=y):(t(p,s),y=Ki(g,p.mode,y),y.return=p,p=y),n(p)):t(p,s)}return function(p,s,g,y){try{Do=0;var h=w(p,s,g,y);return yu=null,h}catch(C){if(C===Gu||C===Wf)throw C;var I=sa(29,C,null,p.mode);return I.lanes=y,I.return=p,I}finally{}}}var kl=tv(!0),lv=tv(!1),Ut=!1;function Pr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qs(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function jt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qt(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Q&2)!==0){var u=l.pending;return u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a,a=Sf(e),Qm(e,null,t),a}return Kf(e,l,a,t),Sf(e)}function vo(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,ym(e,t)}}function $i(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var n={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};o===null?u=o=n:o=o.next=n,t=t.next}while(t!==null);o===null?u=o=a:o=o.next=a}else u=o=a;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:o,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Hs=!1;function go(){if(Hs){var e=Lu;if(e!==null)throw e}}function ho(e,a,t,l){Hs=!1;var u=e.updateQueue;Ut=!1;var o=u.firstBaseUpdate,n=u.lastBaseUpdate,f=u.shared.pending;if(f!==null){u.shared.pending=null;var i=f,d=i.next;i.next=null,n===null?o=d:n.next=d,n=i;var m=e.alternate;m!==null&&(m=m.updateQueue,f=m.lastBaseUpdate,f!==n&&(f===null?m.firstBaseUpdate=d:f.next=d,m.lastBaseUpdate=i))}if(o!==null){var L=u.baseState;n=0,m=d=i=null,f=o;do{var c=f.lane&-536870913,v=c!==f.lane;if(v?(_&c)===c:(l&c)===c){c!==0&&c===Al&&(Hs=!0),m!==null&&(m=m.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var S=e,x=f;c=a;var w=t;switch(x.tag){case 1:if(S=x.payload,typeof S=="function"){L=S.call(w,L,c);break e}L=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=x.payload,c=typeof S=="function"?S.call(w,L,c):S,c==null)break e;L=ie({},L,c);break e;case 2:Ut=!0}}c=f.callback,c!==null&&(e.flags|=64,v&&(e.flags|=8192),v=u.callbacks,v===null?u.callbacks=[c]:v.push(c))}else v={lane:c,tag:f.tag,payload:f.payload,callback:f.callback,next:null},m===null?(d=m=v,i=L):m=m.next=v,n|=c;if(f=f.next,f===null){if(f=u.shared.pending,f===null)break;v=f,f=v.next,v.next=null,u.lastBaseUpdate=v,u.shared.pending=null}}while(!0);m===null&&(i=L),u.baseState=i,u.firstBaseUpdate=d,u.lastBaseUpdate=m,o===null&&(u.shared.lanes=0),ol|=n,e.lanes=n,e.memoizedState=L}}function uv(e,a){if(typeof e!="function")throw Error(b(191,e));e.call(a)}function ov(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)uv(t[e],a)}var ll=rt(null),Tf=rt(0);function tp(e,a){e=Tt,pe(Tf,e),pe(ll,a),Tt=e|a.baseLanes}function _s(){pe(Tf,Tt),pe(ll,ll.current)}function Xr(){Tt=Tf.current,Ge(ll),Ge(Tf)}var Pe=rt(null),We=null;function Zt(e){var a=e.alternate;pe(Fe,Fe.current&1),pe(Pe,e),We===null&&(a===null||ll.current!==null||a.memoizedState!==null)&&(We=e)}function Gs(e){pe(Fe,Fe.current),pe(Pe,e),We===null&&(We=e)}function nv(e){e.tag===22?(pe(Fe,Fe.current),pe(Pe,e),We===null&&(We=e)):Kt()}function Kt(){pe(Fe,Fe.current),pe(Pe,Pe.current)}function ha(e){Ge(Pe),We===e&&(We=null),Ge(Fe)}var Fe=rt(0);function zo(e,a){pe(Pe,Pe.current),pe(Fe,a)}function Yr(e){Ge(Fe),Ge(Pe),We===e&&(We=null)}function Af(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Sr(t)||Ld(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var bt=0,N=null,le=null,we=null,kf=!1,Su=!1,Ml=!1,Mf=0,Ro=0,Cu=null,_L=0;function ye(){throw Error(b(321))}function jr(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!Ia(e[t],a[t]))return!1;return!0}function Qr(e,a,t,l,u,o){return bt=o,N=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,O.H=e===null||e.memoizedState===null?Uv:qv,Ml=!1,o=t(l,u),Ml=!1,Su&&(o=iv(a,t,l,u)),fv(e),o}function fv(e){O.H=Df;var a=le!==null&&le.next!==null;if(bt=0,we=le=N=null,kf=!1,Ro=0,Cu=null,a)throw Error(b(300));e===null||Ae||(e=e.dependencies,e!==null&&If(e)&&(Ae=!0))}function iv(e,a,t,l){N=e;var u=0;do{if(Su&&(Cu=null),Ro=0,Su=!1,25<=u)throw Error(b(301));if(u+=1,we=le=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}O.H=QL,o=a(t,l)}while(Su);return o}function GL(){var e=O.H,a=e.useState()[0];return a=typeof a.then=="function"?jo(a):a,e=e.useState()[0],(le!==null?le.memoizedState:null)!==e&&(N.flags|=1024),a}function Zr(){var e=Mf!==0;return Mf=0,e}function Kr(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Jr(e){if(kf){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}kf=!1}bt=0,we=le=N=null,Su=!1,Ro=Mf=0,Cu=null}function la(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return we===null?N.memoizedState=we=e:we=we.next=e,we}function Ce(){if(le===null){var e=N.alternate;e=e!==null?e.memoizedState:null}else e=le.next;var a=we===null?N.memoizedState:we.next;if(a!==null)we=a,le=e;else{if(e===null)throw N.alternate===null?Error(b(467)):Error(b(310));le=e,e={memoizedState:le.memoizedState,baseState:le.baseState,baseQueue:le.baseQueue,queue:le.queue,next:null},we===null?N.memoizedState=we=e:we=we.next=e}return we}function $f(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(e){var a=Ro;return Ro+=1,Cu===null&&(Cu=[]),e=av(Cu,e,a),a=N,(we===null?a.memoizedState:we.next)===null&&(a=a.alternate,O.H=a===null||a.memoizedState===null?Uv:qv),e}function ei(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return jo(e);if(e.$$typeof===Cx)return;if(e.$$typeof===lt)return _e(e)}throw Error(b(438,String(e)))}function Wr(e){var a=null,t=N.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=N.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(u){return u.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=$f(),N.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=Sx;return a.index++,t}function It(e,a){return typeof a=="function"?a(e):a}function tf(e){var a=Ce();return $r(a,le,e)}function $r(e,a,t){var l=e.queue;if(l===null)throw Error(b(311));l.lastRenderedReducer=t;var u=e.baseQueue,o=l.pending;if(o!==null){if(u!==null){var n=u.next;u.next=o.next,o.next=n}a.baseQueue=u=o,l.pending=null}if(o=e.baseState,u===null)e.memoizedState=o;else{a=u.next;var f=n=null,i=null,d=a,m=!1;do{var L=d.lane&-536870913;if(L!==d.lane?(_&L)===L:(bt&L)===L){var c=d.revertLane;if(c===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),L===Al&&(m=!0);else if((bt&c)===c){d=d.next,c===Al&&(m=!0);continue}else L={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},i===null?(f=i=L,n=o):i=i.next=L,N.lanes|=c,ol|=c;L=d.action,Ml&&t(o,L),o=d.hasEagerState?d.eagerState:t(o,L)}else c={lane:L,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},i===null?(f=i=c,n=o):i=i.next=c,N.lanes|=L,ol|=L;d=d.next}while(d!==null&&d!==a);if(i===null?n=o:i.next=f,!Ia(o,e.memoizedState)&&(Ae=!0,m&&(t=Lu,t!==null)))throw t;e.memoizedState=o,e.baseState=n,e.baseQueue=i,l.lastRenderedState=o}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function es(e){var a=Ce(),t=a.queue;if(t===null)throw Error(b(311));t.lastRenderedReducer=e;var l=t.dispatch,u=t.pending,o=a.memoizedState;if(u!==null){t.pending=null;var n=u=u.next;do o=e(o,n.action),n=n.next;while(n!==u);Ia(o,a.memoizedState)||(Ae=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,l]}function sv(e,a,t){var l=N,u=Ce(),o=U;if(o){if(t===void 0)throw Error(b(407));t=t()}else t=a();var n=!Ia((le||u).memoizedState,t);if(n&&(u.memoizedState=t,Ae=!0),u=u.queue,ed(cv.bind(null,l,u,e),[e]),e=u.getSnapshot!==a||n||we!==null&&(we.memoizedState.tag&1)!==0,Mu(e?9:8,{destroy:void 0},dv.bind(null,l,u,t,a),null),e){if(l.flags|=2048,fe===null)throw Error(b(349));o||(bt&127)!==0||rv(l,a,t)}return t}function rv(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=N.updateQueue,a===null?(a=$f(),N.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function dv(e,a,t,l){a.value=t,a.getSnapshot=l,pv(a)&&mv(e)}function cv(e,a,t){return t(function(){pv(a)&&mv(e)})}function pv(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!Ia(e,t)}catch{return!0}}function mv(e){var a=Bl(e,2);a!==null&&ra(a,e,2)}function Fs(e){var a=la();if(typeof e=="function"){var t=e;if(e=t(),Ml){Ht(!0);try{t()}finally{Ht(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:It,lastRenderedState:e},a}function vv(e,a,t,l){return e.baseState=t,$r(e,le,typeof l=="function"?l:It)}function FL(e,a,t,l,u){if(ti(e))throw Error(b(485));if(e=a.action,e!==null){var o={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){o.listeners.push(n)}};O.T!==null?t(!0):o.isTransition=!1,l(o),t=a.pending,t===null?(o.next=a.pending=o,gv(a,o)):(o.next=t.next,a.pending=t.next=o)}}function gv(e,a){var t=a.action,l=a.payload,u=e.state;if(a.isTransition){var o=O.T,n={};n.types=o!==null?o.types:null,O.T=n;try{var f=t(u,l),i=O.S;i!==null&&i(n,f),lp(e,a,f)}catch(d){Vs(e,a,d)}finally{o!==null&&n.types!==null&&(o.types=n.types),O.T=o}}else try{o=t(u,l),lp(e,a,o)}catch(d){Vs(e,a,d)}}function lp(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){up(e,a,l)},function(l){return Vs(e,a,l)}):up(e,a,t)}function up(e,a,t){a.status="fulfilled",a.value=t,hv(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,gv(e,t)))}function Vs(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,hv(a),a=a.next;while(a!==l)}e.action=null}function hv(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function xv(e,a){return a}function op(e,a){if(U){var t=fe.formState;if(t!==null){e:{var l=N;if(U){if(ce){a:{for(var u=ce,o=Ba;u.nodeType!==8;){if(!o){u=null;break a}if(u=Na(u.nextSibling),u===null){u=null;break a}}o=u.data,u=o==="F!"||o==="F"?u:null}if(u){ce=Na(u.nextSibling),l=u.data==="F!";break e}}tl(l)}l=!1}l&&(a=t[0])}}return t=la(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xv,lastRenderedState:a},t.queue=l,t=Ev.bind(null,N,l),l.dispatch=t,l=Fs(!1),o=ud.bind(null,N,!1,l.queue),l=la(),u={state:a,dispatch:null,action:e,pending:null},l.queue=u,t=FL.bind(null,N,u,o,t),u.dispatch=t,l.memoizedState=e,[a,t,!1]}function np(e){var a=Ce();return Lv(a,le,e)}function Lv(e,a,t){if(a=$r(e,a,xv)[0],e=tf(It)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=jo(a)}catch(n){throw n===Gu?Wf:n}else l=a;a=Ce();var u=a.queue,o=u.dispatch;return t!==a.memoizedState&&(N.flags|=2048,Mu(9,{destroy:void 0},VL.bind(null,u,t),null)),[l,o,e]}function VL(e,a){e.action=a}function fp(e){var a=Ce(),t=le;if(t!==null)return Lv(a,t,e);Ce(),a=a.memoizedState,t=Ce();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function Mu(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=N.updateQueue,a===null&&(a=$f(),N.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function yv(){return Ce().memoizedState}function lf(e,a,t,l){var u=la();N.flags|=e,u.memoizedState=Mu(1|a,{destroy:void 0},t,l===void 0?null:l)}function ai(e,a,t,l){var u=Ce();l=l===void 0?null:l;var o=u.memoizedState.inst;le!==null&&l!==null&&jr(l,le.memoizedState.deps)?u.memoizedState=Mu(a,o,t,l):(N.flags|=e,u.memoizedState=Mu(1|a,o,t,l))}function ip(e,a){lf(8390656,8,e,a)}function ed(e,a){ai(2048,8,e,a)}function PL(e){N.flags|=4;var a=N.updateQueue;if(a===null)a=$f(),N.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function Sv(e){var a=Ce().memoizedState;return PL({ref:a,nextImpl:e}),function(){if((Q&2)!==0)throw Error(b(440));return a.impl.apply(void 0,arguments)}}function Cv(e,a){return ai(4,2,e,a)}function bv(e,a){return ai(4,4,e,a)}function Iv(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function wv(e,a,t){t=t!=null?t.concat([e]):null,ai(4,4,Iv.bind(null,a,e),t)}function ad(){}function Tv(e,a){var t=Ce();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&jr(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function Av(e,a){var t=Ce();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&jr(a,l[1]))return l[0];if(l=e(),Ml){Ht(!0);try{e()}finally{Ht(!1)}}return t.memoizedState=[l,a],l}function td(e,a,t){return t===void 0||(bt&1073741824)!==0&&(_&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=Lg(),N.lanes|=e,ol|=e,t)}function kv(e,a,t,l){return Ia(t,a)?t:ll.current!==null?(e=td(e,t,l),Ia(e,a)||(Ae=!0),e):(bt&106)===0||(bt&1073741824)!==0&&(_&261930)===0?(Ae=!0,e.memoizedState=t):(e=Lg(),N.lanes|=e,ol|=e,a)}function Mv(e,a,t,l,u){var o=Z.p;Z.p=o!==0&&8>o?o:8;var n=O.T,f={};f.types=n!==null?n.types:null,O.T=f,ud(e,!1,a,t);try{var i=u(),d=O.S;if(d!==null&&d(f,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var m=HL(i,l);xo(e,a,m,ba(e))}else xo(e,a,l,ba(e))}catch(L){xo(e,a,{then:function(){},status:"rejected",reason:L},ba())}finally{Z.p=o,n!==null&&f.types!==null&&(n.types=f.types),O.T=n}}function XL(){}function Ps(e,a,t,l){if(e.tag!==5)throw Error(b(476));var u=Dv(e).queue;Mv(e,u,a,Ll,t===null?XL:function(){return zv(e),t(l)})}function Dv(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Ll,baseState:Ll,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:It,lastRenderedState:Ll},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:It,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function zv(e){var a=Dv(e);a.next===null&&(a=e.alternate.memoizedState),xo(e,a.next.queue,{},ba())}function ld(){return _e(Nu)}function Rv(){return Ce().memoizedState}function Ov(){return Ce().memoizedState}function YL(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=ba();e=jt(t);var l=Qt(a,e,t);l!==null&&(ra(l,a,t),vo(l,a,t)),a={cache:Gr()},e.payload=a;return}a=a.return}}function jL(e,a,t){var l=ba();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ti(e)?Bv(a,t):(t=qr(e,a,t,l),t!==null&&(ra(t,e,l),Nv(t,a,l)))}function Ev(e,a,t){var l=ba();xo(e,a,t,l)}function xo(e,a,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ti(e))Bv(a,u);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var n=a.lastRenderedState,f=o(n,t);if(u.hasEagerState=!0,u.eagerState=f,Ia(f,n))return Kf(e,a,u,0),fe===null&&Zf(),!1}catch{}finally{}if(t=qr(e,a,u,l),t!==null)return ra(t,e,l),Nv(t,a,l),!0}return!1}function ud(e,a,t,l){if(l={lane:2,revertLane:vd(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ti(e)){if(a)throw Error(b(479))}else a=qr(e,t,l,2),a!==null&&ra(a,e,2)}function ti(e){var a=e.alternate;return e===N||a!==null&&a===N}function Bv(e,a){Su=kf=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Nv(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,ym(e,t)}}var Df={readContext:_e,use:ei,useCallback:ye,useContext:ye,useEffect:ye,useImperativeHandle:ye,useLayoutEffect:ye,useInsertionEffect:ye,useMemo:ye,useReducer:ye,useRef:ye,useState:ye,useDebugValue:ye,useDeferredValue:ye,useTransition:ye,useSyncExternalStore:ye,useId:ye,useHostTransitionStatus:ye,useFormState:ye,useActionState:ye,useOptimistic:ye,useMemoCache:ye,useCacheRefresh:ye,useEffectEvent:ye},Uv={readContext:_e,use:ei,useCallback:function(e,a){return la().memoizedState=[e,a===void 0?null:a],e},useContext:_e,useEffect:ip,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,lf(4194308,4,Iv.bind(null,a,e),t)},useLayoutEffect:function(e,a){return lf(4194308,4,e,a)},useInsertionEffect:function(e,a){lf(4,2,e,a)},useMemo:function(e,a){var t=la();a=a===void 0?null:a;var l=e();if(Ml){Ht(!0);try{e()}finally{Ht(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=la();if(t!==void 0){var u=t(a);if(Ml){Ht(!0);try{t(a)}finally{Ht(!1)}}}else u=a;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=jL.bind(null,N,e),[l.memoizedState,e]},useRef:function(e){var a=la();return e={current:e},a.memoizedState=e},useState:function(e){e=Fs(e);var a=e.queue,t=Ev.bind(null,N,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:ad,useDeferredValue:function(e,a){var t=la();return td(t,e,a)},useTransition:function(){var e=Fs(!1);return e=Mv.bind(null,N,e.queue,!0,!1),la().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=N,u=la();if(U){if(t===void 0)throw Error(b(407));t=t()}else{if(t=a(),fe===null)throw Error(b(349));(_&127)!==0||rv(l,a,t)}u.memoizedState=t;var o={value:t,getSnapshot:a};return u.queue=o,ip(cv.bind(null,l,o,e),[e]),l.flags|=2048,Mu(9,{destroy:void 0},dv.bind(null,l,o,t,a),null),t},useId:function(){var e=la(),a=fe.identifierPrefix;if(U){var t=nt,l=ot;t=(l&~(1<<32-Ca(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Mf++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=_L++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:ld,useFormState:op,useActionState:op,useOptimistic:function(e){var a=la();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=ud.bind(null,N,!0,t),t.dispatch=a,[e,a]},useMemoCache:Wr,useCacheRefresh:function(){return la().memoizedState=YL.bind(null,N)},useEffectEvent:function(e){var a=la(),t={impl:e};return a.memoizedState=t,function(){if((Q&2)!==0)throw Error(b(440));return t.impl.apply(void 0,arguments)}}},qv={readContext:_e,use:ei,useCallback:Tv,useContext:_e,useEffect:ed,useImperativeHandle:wv,useInsertionEffect:Cv,useLayoutEffect:bv,useMemo:Av,useReducer:tf,useRef:yv,useState:function(){return tf(It)},useDebugValue:ad,useDeferredValue:function(e,a){var t=Ce();return kv(t,le.memoizedState,e,a)},useTransition:function(){var e=tf(It)[0],a=Ce().memoizedState;return[typeof e=="boolean"?e:jo(e),a]},useSyncExternalStore:sv,useId:Rv,useHostTransitionStatus:ld,useFormState:np,useActionState:np,useOptimistic:function(e,a){var t=Ce();return vv(t,le,e,a)},useMemoCache:Wr,useCacheRefresh:Ov,useEffectEvent:Sv},QL={readContext:_e,use:ei,useCallback:Tv,useContext:_e,useEffect:ed,useImperativeHandle:wv,useInsertionEffect:Cv,useLayoutEffect:bv,useMemo:Av,useReducer:es,useRef:yv,useState:function(){return es(It)},useDebugValue:ad,useDeferredValue:function(e,a){var t=Ce();return le===null?td(t,e,a):kv(t,le.memoizedState,e,a)},useTransition:function(){var e=es(It)[0],a=Ce().memoizedState;return[typeof e=="boolean"?e:jo(e),a]},useSyncExternalStore:sv,useId:Rv,useHostTransitionStatus:ld,useFormState:fp,useActionState:fp,useOptimistic:function(e,a){var t=Ce();return le!==null?vv(t,le,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Wr,useCacheRefresh:Ov,useEffectEvent:Sv};function as(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:ie({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Xs={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=ba(),u=jt(l);u.payload=a,t!=null&&(u.callback=t),a=Qt(e,u,l),a!==null&&(ra(a,e,l),vo(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=ba(),u=jt(l);u.tag=1,u.payload=a,t!=null&&(u.callback=t),a=Qt(e,u,l),a!==null&&(ra(a,e,l),vo(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=ba(),l=jt(t);l.tag=2,a!=null&&(l.callback=a),a=Qt(e,l,t),a!==null&&(ra(a,e,t),vo(a,e,t))}};function sp(e,a,t,l,u,o,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,o,n):a.prototype&&a.prototype.isPureReactComponent?!Ao(t,l)||!Ao(u,o):!0}function rp(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&Xs.enqueueReplaceState(a,a.state,null)}function Dl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=ie({},t));for(var u in e)t[u]===void 0&&(t[u]=e[u])}return t}function Hv(e){yf(e)}function _v(e){console.error(e)}function Gv(e){yf(e)}function zf(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function dp(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ys(e,a,t){return t=jt(t),t.tag=3,t.payload={element:null},t.callback=function(){zf(e,a)},t}function Fv(e){return e=jt(e),e.tag=3,e}function Vv(e,a,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var o=l.value;e.payload=function(){return u(o)},e.callback=function(){dp(a,t,l)}}var n=t.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(e.callback=function(){dp(a,t,l),typeof u!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function ZL(e,a,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&wl(a,t,u,!0),t=Pe.current,t!==null){switch(t.tag){case 31:case 13:case 19:return We===null?Hf():t.alternate===null&&Se===0&&(Se=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===wf?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),is(e,l,u)),!1;case 22:return t.flags|=65536,l===wf?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),is(e,l,u)),!1}throw Error(b(435,t.tag))}return is(e,l,u),Hf(),!1}if(U)return a=Pe.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=u,l!==Es&&(e=Error(b(422),{cause:l}),Mo(Ea(e,t)))):(l!==Es&&(a=Error(b(423),{cause:l}),Mo(Ea(a,t))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=Ea(l,t),u=Ys(e.stateNode,l,u),$i(e,u),Se!==4&&(Se=2)),!1;var o=Error(b(520),{cause:l});if(o=Ea(o,t),Co===null?Co=[o]:Co.push(o),Se!==4&&(Se=2),a===null)return!0;l=Ea(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=u&-u,t.lanes|=e,e=Ys(t.stateNode,l,e),$i(t,e),!1;case 1:if(a=t.type,o=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Jt===null||!Jt.has(o))))return t.flags|=65536,u&=-u,t.lanes|=u,u=Fv(u),Vv(u,e,t,l),$i(t,u),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var od=Error(b(461)),Ae=!1;function Me(e,a,t,l){a.child=e===null?lv(a,null,t,l):kl(a,e.child,t,l)}function cp(e,a,t,l,u){t=t.render;var o=a.ref;if("ref"in l){var n={};for(var f in l)f!=="ref"&&(n[f]=l[f])}else n=l;return Tl(a),l=Qr(e,a,t,n,o,u),f=Zr(),e!==null&&!Ae?(Kr(e,a,u),wt(e,a,u)):(U&&f&&Jf(a),a.flags|=1,Me(e,a,l,u),a.child)}function pp(e,a,t,l,u){if(e===null){var o=t.type;return typeof o=="function"&&!Hr(o)&&o.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=o,Pv(e,a,o,l,u)):(e=$n(t.type,null,l,a,a.mode,u),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!fd(e,u)){var n=o.memoizedProps;if(t=t.compare,t=t!==null?t:Ao,t(n,l)&&e.ref===a.ref)return wt(e,a,u)}return a.flags|=1,e=Lt(o,l),e.ref=a.ref,e.return=a,a.child=e}function Pv(e,a,t,l,u){if(e!==null){var o=e.memoizedProps;if(Ao(o,l)&&e.ref===a.ref)if(Ae=!1,a.pendingProps=l=o,fd(e,u))(e.flags&131072)!==0&&(Ae=!0);else return a.lanes=e.lanes,wt(e,a,u)}return js(e,a,t,l,u)}function Xv(e,a,t,l){var u=l.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|t:t,e!==null){for(l=a.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~o}else l=0,a.child=null;return mp(e,a,o,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&af(a,o!==null?o.cachePool:null),o!==null?tp(a,o):_s(),nv(a);else return l=a.lanes=536870912,mp(e,a,o!==null?o.baseLanes|t:t,t,l)}else o!==null?(af(a,o.cachePool),tp(a,o),Kt(),a.memoizedState=null):(e!==null&&af(a,null),_s(),Kt());return Me(e,a,u,t),a.child}function Lo(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function mp(e,a,t,l,u){var o=Fr();return o=o===null?null:{parent:Te._currentValue,pool:o},a.memoizedState={baseLanes:t,cachePool:o},e!==null&&af(a,null),_s(),nv(a),e!==null&&wl(e,a,l,!0),a.childLanes=u,null}function uf(e,a){return a=li({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function vp(e,a,t){return kl(a,e.child,null,t),e=uf(a,a.pendingProps),e.flags|=2,ha(a),a.memoizedState=null,e}function KL(e,a,t){var l=a.pendingProps,u=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(U){if(l.mode==="hidden")return e=uf(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Lo(null,e);if(Gs(a),(e=ce)?(e=Xg(e,Ba),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:al!==null?{id:ot,overflow:nt}:null,retryLane:536870912,hydrationErrors:null},t=Km(e),t.return=a,a.child=t,Be=a,ce=null)):e=null,e===null)throw tl(a);return a.lanes=536870912,null}return uf(a,l)}var o=e.memoizedState;if(o!==null){var n=o.dehydrated;if(Gs(a),u)if(a.flags&256)a.flags&=-257,a=vp(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(b(558));else if(Ae||wl(e,a,t,!1),u=(t&e.childLanes)!==0,Ae||u){if(ll.current===null){if(l=fe,l!==null&&(n=Sm(l,t),n!==0&&n!==o.retryLane))throw o.retryLane=n,Bl(e,n),ra(l,e,n),od;Hf()}a=vp(e,a,t)}else e=o.treeContext,ce=Na(n.nextSibling),Be=a,U=!0,Yt=null,Ba=!1,e!==null&&Wm(a,e),a=uf(a,l),a.flags|=134221824;return a}return e=Lt(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function au(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(b(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function js(e,a,t,l,u){return Tl(a),t=Qr(e,a,t,l,void 0,u),l=Zr(),e!==null&&!Ae?(Kr(e,a,u),wt(e,a,u)):(U&&l&&Jf(a),a.flags|=1,Me(e,a,t,u),a.child)}function gp(e,a,t,l,u,o){return Tl(a),a.updateQueue=null,t=iv(a,l,t,u),fv(e),l=Zr(),e!==null&&!Ae?(Kr(e,a,o),wt(e,a,o)):(U&&l&&Jf(a),a.flags|=1,Me(e,a,t,o),a.child)}function hp(e,a,t,l,u){if(Tl(a),a.stateNode===null){var o=cu,n=t.contextType;typeof n=="object"&&n!==null&&(o=_e(n)),o=new t(l,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Xs,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=l,o.state=a.memoizedState,o.refs={},Pr(a),n=t.contextType,o.context=typeof n=="object"&&n!==null?_e(n):cu,o.state=a.memoizedState,n=t.getDerivedStateFromProps,typeof n=="function"&&(as(a,t,n,l),o.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(n=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),n!==o.state&&Xs.enqueueReplaceState(o,o.state,null),ho(a,l,o,u),go(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){o=a.stateNode;var f=a.memoizedProps,i=Dl(t,f);o.props=i;var d=o.context,m=t.contextType;n=cu,typeof m=="object"&&m!==null&&(n=_e(m));var L=t.getDerivedStateFromProps;m=typeof L=="function"||typeof o.getSnapshotBeforeUpdate=="function",f=a.pendingProps!==f,m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(f||d!==n)&&rp(a,o,l,n),Ut=!1;var c=a.memoizedState;o.state=c,ho(a,l,o,u),go(),d=a.memoizedState,f||c!==d||Ut?(typeof L=="function"&&(as(a,t,L,l),d=a.memoizedState),(i=Ut||sp(a,t,i,l,c,d,n))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=d),o.props=l,o.state=d,o.context=n,l=i):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{o=a.stateNode,qs(e,a),n=a.memoizedProps,m=Dl(t,n),o.props=m,L=a.pendingProps,c=o.context,d=t.contextType,i=cu,typeof d=="object"&&d!==null&&(i=_e(d)),f=t.getDerivedStateFromProps,(d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n!==L||c!==i)&&rp(a,o,l,i),Ut=!1,c=a.memoizedState,o.state=c,ho(a,l,o,u),go();var v=a.memoizedState;n!==L||c!==v||Ut||e!==null&&e.dependencies!==null&&If(e.dependencies)?(typeof f=="function"&&(as(a,t,f,l),v=a.memoizedState),(m=Ut||sp(a,t,m,l,c,v,i)||e!==null&&e.dependencies!==null&&If(e.dependencies))?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(l,v,i),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(l,v,i)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=v),o.props=l,o.state=v,o.context=i,l=m):(typeof o.componentDidUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&c===e.memoizedState||(a.flags|=1024),l=!1)}return o=l,au(e,a),l=(a.flags&128)!==0,o||l?(o=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&l?(a.child=kl(a,e.child,null,u),a.child=kl(a,null,t,u)):Me(e,a,t,u),a.memoizedState=o.state,e=a.child):e=wt(e,a,u),e}function xp(e,a,t,l){return Il(),a.flags|=256,Me(e,a,t,l),a.child}var Qs={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zs(e){return{baseLanes:e,cachePool:ev()}}function Ks(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=La),e}function Yv(e,a,t){var l=a.pendingProps,u=!1,o=(a.flags&128)!==0,n;if((n=o)||(n=e!==null&&e.memoizedState===null?!1:(Fe.current&2)!==0),n&&(u=!0,a.flags&=-129),n=(a.flags&32)!==0,a.flags&=-33,e===null){if(U){if(u?Zt(a):Kt(),(e=ce)?(e=Xg(e,Ba),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:al!==null?{id:ot,overflow:nt}:null,retryLane:536870912,hydrationErrors:null},t=Km(e),t.return=a,a.child=t,Be=a,ce=null)):e=null,e===null)throw tl(a);return Ld(e)?a.lanes=32:a.lanes=536870912,null}return o=l.children,l=l.fallback,u?(Kt(),u=a.mode,o=li({mode:"hidden",children:o},u),l=yl(l,u,t,null),o.return=a,l.return=a,o.sibling=l,a.child=o,l=a.child,l.memoizedState=Zs(t),l.childLanes=Ks(e,n,t),a.memoizedState=Qs,Lo(null,l)):(Zt(a),nd(a,o))}var f=e.memoizedState;if(f!==null){var i=f.dehydrated;if(i!==null)return JL(e,a,o,n,l,i,f,t)}return u?(Kt(),u=l.fallback,o=a.mode,f=e.child,i=f.sibling,l=Lt(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,i!==null?u=Lt(i,u):(u=yl(u,o,t,null),u.flags|=2),u.return=a,l.return=a,l.sibling=u,a.child=l,Lo(null,l),l=a.child,u=e.child.memoizedState,u===null?u=Zs(t):(o=u.cachePool,o!==null?(f=Te._currentValue,o=o.parent!==f?{parent:f,pool:f}:o):o=ev(),u={baseLanes:u.baseLanes|t,cachePool:o}),l.memoizedState=u,l.childLanes=Ks(e,n,t),a.memoizedState=Qs,Lo(e.child,l)):(Zt(a),t=e.child,e=t.sibling,t=Lt(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(n=a.deletions,n===null?(a.deletions=[e],a.flags|=16):n.push(e)),a.child=t,a.memoizedState=null,t)}function nd(e,a){return a=li({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function li(e,a){return e=sa(22,e,null,a),e.lanes=0,e}function Hn(e,a,t){return kl(a,e.child,null,t),e=nd(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function JL(e,a,t,l,u,o,n,f){if(t)return a.flags&256?(Zt(a),a.flags&=-257,Hn(e,a,f)):a.memoizedState!==null?(Kt(),a.child=e.child,a.flags|=128,null):(Kt(),o=u.fallback,n=a.mode,u=li({mode:"visible",children:u.children},n),o=yl(o,n,f,null),o.flags|=2,u.return=a,o.return=a,u.sibling=o,a.child=u,kl(a,e.child,null,f),u=a.child,u.memoizedState=Zs(f),u.childLanes=Ks(e,l,f),a.memoizedState=Qs,Lo(null,u));if(Zt(a),Ld(o)){if(l=o.nextSibling&&o.nextSibling.dataset,l)var i=l.dgst;return l=i,l!==""&&(u=Error(b(419)),u.stack="",u.digest=l,Mo({value:u,source:null,stack:null})),Hn(e,a,f)}if(Ae||wl(e,a,f,!1),l=(f&e.childLanes)!==0,Ae||l){if(ll.current!==null)return Hn(e,a,f);if(l=fe,l!==null&&(u=Sm(l,f),u!==0&&u!==n.retryLane))throw n.retryLane=u,Bl(e,u),ra(l,e,u),od;return Sr(o)||Hf(),Hn(e,a,f)}return Sr(o)?(a.flags|=192,a.child=e.child,null):(e=n.treeContext,ce=Na(o.nextSibling),Be=a,U=!0,Yt=null,Ba=!1,e!==null&&Wm(a,e),a=nd(a,u.children),a.flags|=134221824,a)}function Lp(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),ef(e.return,a,t)}function yp(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&Af(t)===null&&(a=e),e=e.sibling}return a}function _n(e,a,t,l,u,o){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:o}:(n.isBackwards=a,n.rendering=null,n.renderingStartTime=0,n.last=l,n.tail=t,n.tailMode=u,n.treeForkCount=o)}function ts(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function Js(e,a,t){var l=a.pendingProps,u=l.revealOrder,o=l.tail;l=l.children;var n=Fe.current;if(a.flags&128)return zo(a,n),null;var f=(n&2)!==0;if(f?(n=n&1|2,a.flags|=128):n&=1,zo(a,n),u==="backwards"&&e!==null?(ts(e),Me(e,a,l,t),ts(e)):Me(e,a,l,t),l=U?ko:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Lp(e,t,a);else if(e.tag===19)Lp(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":t=yp(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null,ts(a)),_n(a,!0,u,null,o,l);break;case"unstable_legacy-backwards":for(t=null,u=a.child,a.child=null;u!==null;){if(e=u.alternate,e!==null&&Af(e)===null){a.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}_n(a,!0,t,null,o,l);break;case"together":_n(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=yp(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null),_n(a,!1,u,t,o,l)}return a.child}function Sp(e,a,t){var l=a.pendingProps;return Gt(a,a.type,l.value),Me(e,a,l.children,t),a.child}function wt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),ol|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(wl(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(b(153));if(a.child!==null){for(e=a.child,t=Lt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=Lt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function fd(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&If(e)))}function WL(e,a,t){switch(a.tag){case 3:gf(a,a.stateNode.containerInfo),Gt(a,Te,e.memoizedState.cache),Il();break;case 27:case 5:Is(a);break;case 4:gf(a,a.stateNode.containerInfo);break;case 10:Gt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Gs(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return Zt(a),a.flags|=128,null;l=wl(e,a,t,!1);var u=a.child.childLanes;return l||(t&u)!==0?Yv(e,a,t):(Zt(a),e=wt(e,a,t),e!==null?e.sibling:null)}Zt(a);break;case 19:if(a.flags&128)return Js(e,a,t);if(u=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(wl(e,a,t,!1),l=(t&a.childLanes)!==0),u){if(l)return Js(e,a,t);a.flags|=128}if(u=a.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),zo(a,Fe.current),l)break;return null;case 22:return a.lanes=0,Xv(e,a,t,a.pendingProps);case 24:Gt(a,Te,e.memoizedState.cache)}return wt(e,a,t)}function jv(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)Ae=!0;else{if(!fd(e,t)&&(a.flags&128)===0)return Ae=!1,WL(e,a,t);Ae=(e.flags&131072)!==0}else Ae=!1,U&&(a.flags&1048576)!==0&&Jm(a,ko,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=vl(a.elementType),a.type=e,typeof e=="function")Hr(e)?(l=Dl(e,l),a.tag=1,a=hp(null,a,e,l,t)):(a.tag=0,a=js(null,a,e,l,t));else{if(e!=null){var u=e.$$typeof;if(u===Tr){a.tag=11,a=cp(null,a,e,l,t);break e}else if(u===Ar){a.tag=14,a=pp(null,a,e,l,t);break e}else if(u===lt){a.tag=10,a.type=e,a=Sp(null,a,t);break e}}throw a=Cs(e)||e,Error(b(306,a,""))}}return a;case 0:return js(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,u=Dl(l,a.pendingProps),hp(e,a,l,u,t);case 3:e:{if(gf(a,a.stateNode.containerInfo),e===null)throw Error(b(387));l=a.pendingProps;var o=a.memoizedState;u=o.element,qs(e,a),ho(a,l,null,t);var n=a.memoizedState;if(l=n.cache,Gt(a,Te,l),l!==o.cache&&Ns(a,[Te],t,!0),go(),l=n.element,o.isDehydrated)if(o={element:l,isDehydrated:!1,cache:n.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=xp(e,a,l,t);break e}else if(l!==u){u=Ea(Error(b(424)),a),Mo(u),a=xp(e,a,l,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ce=Na(e.firstChild),Be=a,U=!0,Yt=null,Ba=!0,t=lv(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Il(),l===u){a=wt(e,a,t);break e}Me(e,a,l,t)}a=a.child}return a;case 26:return au(e,a),e===null?(t=Qp(a.type,null,a.pendingProps,null))?a.memoizedState=t:U||(a.stateNode=Ng(a.type,a.pendingProps,Xt.current,a)):a.memoizedState=Qp(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Is(a),e===null&&U&&(l=a.stateNode=Yg(a.type,a.pendingProps,Xt.current),Be=a,Ba=!0,u=ce,fl(a.type)?(Cr=u,ce=Na(l.firstChild)):ce=u),Me(e,a,a.pendingProps.children,t),au(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&U&&((u=l=ce)&&(l=P0(l,a.type,a.pendingProps,Ba),l!==null?(a.stateNode=l,Be=a,ce=Na(l.firstChild),Ba=!1,u=!0):u=!1),u||tl(a)),Is(a),u=a.type,o=a.pendingProps,n=e!==null?e.memoizedProps:null,l=o.children,xr(u,o)?l=null:n!==null&&xr(u,n)&&(a.flags|=32),a.memoizedState!==null&&(u=Qr(e,a,GL,null,null,t),Nu._currentValue=u),au(e,a),Me(e,a,l,t),a.child;case 6:return e===null&&U&&((e=t=ce)&&(t=X0(t,a.pendingProps,Ba),t!==null?(a.stateNode=t,Be=a,ce=null,e=!0):e=!1),e||tl(a)),null;case 13:return Yv(e,a,t);case 4:return gf(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=kl(a,null,l,t):Me(e,a,l,t),a.child;case 11:return cp(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,au(e,a),Me(e,a,l,t),a.child;case 8:return Me(e,a,a.pendingProps.children,t),a.child;case 12:return Me(e,a,a.pendingProps.children,t),a.child;case 10:return Sp(e,a,t);case 9:return u=a.type._context,l=a.pendingProps.children,Tl(a),u=_e(u),l=l(u),a.flags|=1,Me(e,a,l,t),a.child;case 14:return pp(e,a,a.type,a.pendingProps,t);case 15:return Pv(e,a,a.type,a.pendingProps,t);case 19:return Js(e,a,t);case 31:return KL(e,a,t);case 22:return Xv(e,a,t,a.pendingProps);case 24:return Tl(a),l=_e(Te),e===null?(u=Fr(),u===null&&(u=fe,o=Gr(),u.pooledCache=o,o.refCount++,o!==null&&(u.pooledCacheLanes|=t),u=o),a.memoizedState={parent:l,cache:u},Pr(a),Gt(a,Te,u)):((e.lanes&t)!==0&&(qs(e,a),ho(a,null,null,t),go()),u=e.memoizedState,o=a.memoizedState,u.parent!==l?(u={parent:l,cache:l},a.memoizedState=u,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=u),Gt(a,Te,l)):(l=o.cache,Gt(a,Te,l),l!==u.cache&&Ns(a,[Te],t,!0))),Me(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:U&&Jf(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:au(e,a),Me(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(b(156,a.tag))}function gt(e){e.flags|=4}function ls(e,a,t,l,u){var o;if((o=(e.mode&32)!==0)&&(o=t===null?Jp(a,l):Jp(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),o){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Cg())e.flags|=8192;else throw Cl=wf,Vr}else e.flags&=-16777217}function Cp(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Kg(a))if(Cg())e.flags|=8192;else throw Cl=wf,Vr}function Gn(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?xm():536870912,e.lanes|=a,Du|=a)}function ao(e,a){if(!U)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function de(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&1206910976,l|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function $L(e,a,t){var l=a.pendingProps;switch(_r(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return de(a),null;case 1:return de(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),yt(Te),Tu(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&($l(a)?gt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Wi())),de(a),null;case 26:var u=a.type,o=a.memoizedState;return e===null?(gt(a),o!==null?(de(a),Cp(a,o)):(de(a),ls(a,u,null,l,t))):o?o!==e.memoizedState?(gt(a),de(a),Cp(a,o)):(de(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&gt(a),de(a),ls(a,u,e,l,t)),null;case 27:if(hf(a),t=Xt.current,u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&gt(a);else{if(!l){if(a.stateNode===null)throw Error(b(166));return de(a),a.subtreeFlags&=-33554433,null}e=ft.current,$l(a)?Zc(a,e):(e=Yg(u,l,t),a.stateNode=e,gt(a))}return de(a),a.subtreeFlags&=-33554433,null;case 5:if(hf(a),u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&gt(a);else{if(!l){if(a.stateNode===null)throw Error(b(166));return de(a),a.subtreeFlags&=-33554433,null}if(o=ft.current,$l(a))Zc(a,o);else{var n=Bo(Xt.current);switch(o){case 1:o=n.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:o=n.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":o=n.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":o=n.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":o=n.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof l.is=="string"?n.createElement("select",{is:l.is}):n.createElement("select"),l.multiple?o.multiple=!0:l.size&&(o.size=l.size);break;default:o=typeof l.is=="string"?n.createElement(u,{is:l.is}):n.createElement(u)}}o[He]=a,o[ca]=l;e:for(n=a.child;n!==null;){if(n.tag===5||n.tag===6)o.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break e;for(;n.sibling===null;){if(n.return===null||n.return===a)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}a.stateNode=o;e:switch(Ve(o,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&gt(a)}}return de(a),a.subtreeFlags&=-33554433,ls(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&gt(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(b(166));if(e=Xt.current,$l(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,u=Be,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[He]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||Eg(e.nodeValue,t)),e||tl(a,!0)}else e=Bo(e).createTextNode(l),e[He]=a,a.stateNode=e}return de(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=$l(a),t!==null){if(e===null){if(!l)throw Error(b(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(557));e[He]=a}else Il(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;de(a),e=!1}else t=Wi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(ha(a),a):(ha(a),null);if((a.flags&128)!==0)throw Error(b(558))}return de(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=$l(a),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(b(318));if(u=a.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(b(317));u[He]=a}else Il(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;de(a),u=!1}else u=Wi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return a.flags&256?(ha(a),a):(ha(a),null)}return ha(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),o=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(o=l.memoizedState.cachePool.pool),o!==u&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),Gn(a,a.updateQueue),de(a),null);case 4:return Tu(),e===null&&gd(a.stateNode.containerInfo),a.flags|=67108864,de(a),null;case 10:return yt(a.type),de(a),null;case 19:if(Yr(a),l=a.memoizedState,l===null)return de(a),null;if(u=(a.flags&128)!==0,o=l.rendering,o===null)if(u)ao(l,!1);else{if(Se!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=Af(e),o!==null){for(a.flags|=128,ao(l,!1),e=o.updateQueue,a.updateQueue=e,Gn(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Zm(t,e),t=t.sibling;return zo(a,Fe.current&1|2),U&&ht(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&ya()>Uf&&(a.flags|=128,u=!0,ao(l,!1),a.lanes=4194304)}else{if(!u)if(e=Af(o),e!==null){if(a.flags|=128,u=!0,e=e.updateQueue,a.updateQueue=e,Gn(a,e),ao(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!o.alternate&&!U)return de(a),null}else 2*ya()-l.renderingStartTime>Uf&&t!==536870912&&(a.flags|=128,u=!0,ao(l,!1),a.lanes=4194304);l.isBackwards?(o.sibling=a.child,a.child=o):(e=l.last,e!==null?e.sibling=o:a.child=o,l.last=o)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ya(),e.sibling=null,o=Fe.current,o=u?o&1|2:o&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||U?zo(a,o):(t=o,pe(Pe,a),pe(Fe,t),We===null&&(We=a)),U&&ht(a,l.treeForkCount),e}return de(a),null;case 22:case 23:return ha(a),Xr(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(de(a),a.subtreeFlags&6&&(a.flags|=8192)):de(a),t=a.updateQueue,t!==null&&Gn(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&Ge(Sl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),yt(Te),de(a),null;case 25:return null;case 30:return a.flags|=33554432,de(a),null}throw Error(b(156,a.tag))}function e0(e,a){switch(_r(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return yt(Te),Tu(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return hf(a),null;case 31:if(a.memoizedState!==null){if(ha(a),a.alternate===null)throw Error(b(340));Il()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(ha(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(b(340));Il()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Yr(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Tu(),null;case 10:return yt(a.type),null;case 22:case 23:return ha(a),Xr(),e!==null&&Ge(Sl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return yt(Te),null;case 25:return null;default:return null}}function Qv(e,a){switch(_r(a),a.tag){case 3:yt(Te),Tu();break;case 26:case 27:case 5:hf(a);break;case 4:Tu();break;case 31:a.memoizedState!==null&&ha(a);break;case 13:ha(a);break;case 19:Yr(a);break;case 10:yt(a.type);break;case 22:case 23:ha(a),Xr(),e!==null&&Ge(Sl);break;case 24:yt(Te)}}function Qo(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&e)===e){l=void 0;var o=t.create,n=t.inst;l=o(),n.destroy=l}t=t.next}while(t!==u)}}catch(f){ee(a,a.return,f)}}function ul(e,a,t){try{var l=a.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var o=u.next;l=o;do{if((l.tag&e)===e){var n=l.inst,f=n.destroy;if(f!==void 0){n.destroy=void 0,u=a;var i=t,d=f;try{d()}catch(m){ee(u,i,m)}}}l=l.next}while(l!==o)}}catch(m){ee(a,a.return,m)}}function Zv(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{ov(a,t)}catch(l){ee(e,e.return,l)}}}function Kv(e,a,t){t.props=Dl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){ee(e,a,l)}}function at(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var u=e.stateNode,o=Ct(e.memoizedProps,u);(u.ref===null||u.ref.name!==o)&&(u.ref=_g(o)),l=u.ref;break;case 7:if(e.stateNode===null){var n=new wa(e);da(e.child,!1,F0,n,void 0,void 0),e.stateNode=n}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(f){ee(e,a,f)}}function qe(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){ee(e,a,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){ee(e,a,u)}else t.current=null}function Rf(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Pg(e.stateNode,a[t])}function bp(e){for(var a=e.return;a!==null&&(sd(a)&&Pg(e.stateNode,a.stateNode),!id(a));)a=a.return}function yo(e){for(var a=e.return;a!==null&&(sd(a)&&V0(e.stateNode,a.stateNode),!id(a));)a=a.return}function id(e){return e.tag===5||e.tag===3||e.tag===27}function sd(e){return e&&e.tag===7&&e.stateNode!==null}function Ws(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){ee(e,e.return,u)}}function us(e,a,t){try{var l=e.stateNode;I0(l,e.type,t,a),l[ca]=a}catch(u){ee(e,e.return,u)}}function Jv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fl(e.type)||e.tag===4}function os(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $s(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(u,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(u),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=ut)),Rf(e,l),j=!0;else if(u!==4&&(u===27&&(Rf(e,l),l=null,fl(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for($s(e,a,t,l),e=e.sibling;e!==null;)$s(e,a,t,l),e=e.sibling}function Of(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?t.insertBefore(u,a):t.appendChild(u),Rf(e,l),j=!0;else if(u!==4&&(u===27&&(Rf(e,l),l=null,fl(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Of(e,a,t,l),e=e.sibling;e!==null;)Of(e,a,t,l),e=e.sibling}function Wv(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,u=a.attributes;u.length;)a.removeAttributeNode(u[0]);Ve(a,l,t),a[He]=e,a[ca]=t}catch(o){ee(e,e.return,o)}}var Ef=!1,xa=null;function Ip(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ef=!0)}var tt=null;function wp(){var e=tt;return tt=null,e}var ia=0;function Fu(e,a,t,l,u){return ia=0,$v(e.child,a,t,l,u)}function $v(e,a,t,l,u){for(var o=!1;e!==null;){if(e.tag===5){var n=e.stateNode;if(l!==null){var f=Lr(n);l.push(f),f.view&&(o=!0)}else o||Lr(n).view&&(o=!0);Ef=!0,Ug(n,ia===0?a:a+"_"+ia,t),ia++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||$v(e.child,a,t,l,u)&&(o=!0));e=e.sibling}return o}function st(e,a){for(;e!==null;)e.tag===5?qg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||st(e.child,a)),e=e.sibling}function of(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(of(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(b(544));var t=a.name;a=kt(a.default,a.share),a!=="none"&&(Fu(e,t,a,null,!1)||st(e.child,!1))}e=e.sibling}}function er(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,u=Ct(l,t),o=kt(l.default,t.paired?l.share:l.enter);o!=="none"?Fu(e,u,o,null,!1)?(of(e),t.paired||a||zu(e,l.onEnter)):st(e.child,!1):of(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)er(e,a),e=e.sibling;else of(e)}function ar(e){if(xa!==null&&xa.size!==0){var a=xa;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var u=a.get(l);if(u!==void 0){var o=kt(t.default,t.share);if(o!=="none"&&(Fu(e,l,o,null,!1)?(o=e.stateNode,u.paired=o,o.paired=u,zu(e,t.onShare)):st(e.child,!1)),a.delete(l),a.size===0)break}}}ar(e)}e=e.sibling}}}function tr(e){if(e.tag===30){var a=e.memoizedProps,t=Ct(a,e.stateNode),l=xa!==null?xa.get(t):void 0,u=kt(a.default,l!==void 0?a.share:a.exit);u!=="none"&&(Fu(e,t,u,null,!1)?l!==void 0?(u=e.stateNode,l.paired=u,u.paired=l,xa.delete(t),zu(e,a.onShare)):zu(e,a.onExit):st(e.child,!1)),xa!==null&&ar(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)tr(e),e=e.sibling;else xa!==null&&ar(e)}function eg(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=Ct(a,e.stateNode);a=kt(a.default,a.update),e.flags&=-5,a!=="none"&&Fu(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&eg(e);e=e.sibling}}function lr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,st(e.child,!1))}lr(e)}e=e.sibling}}function nf(e){if(e.tag===30)e.stateNode.paired=null,st(e.child,!1),lr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nf(e),e=e.sibling;else lr(e)}function ag(e){for(e=e.child;e!==null;)e.tag===30?st(e.child,!1):(e.subtreeFlags&33554432)!==0&&ag(e),e=e.sibling}function rd(e,a,t,l,u,o,n){for(var f=!1;a!==null;){if(a.tag===5){var i=a.stateNode;if(o!==null&&ia<o.length){var d=o[ia],m=Lr(i);(d.view||m.view)&&(f=!0);var L;if(L=(e.flags&4)===0)if(m.clip)L=!0;else{L=d.rect;var c=m.rect;L=L.y!==c.y||L.x!==c.x||L.height!==c.height||L.width!==c.width}L&&(e.flags|=4),m.abs?m=!d.abs:(d=d.rect,m=m.rect,m=d.height!==m.height||d.width!==m.width),m&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Ug(i,ia===0?t:t+"_"+ia,u),f&&(e.flags&4)!==0||(tt===null&&(tt=[]),tt.push(i,ia===0?l:l+"_"+ia,a.memoizedProps)),ia++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&n?e.flags|=a.flags&32:rd(e,a.child,t,l,u,o,n)&&(f=!0));a=a.sibling}return f}function tg(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,u=Ct(t,l),o=kt(t.default,t.update);if(a){l=l.clones;var n=l===null?null:l.map(D0)}else n=e.memoizedState,e.memoizedState=null;l=e;var f=e.child;ia=0,u=rd(l,f,u,u,o,n,!1),(e.flags&4)!==0&&u&&(a||zu(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&tg(e,a);e=e.sibling}}var Re=!1,K=!1,Wa=!1,ns=!1,Tp=typeof WeakSet=="function"?WeakSet:Set,Oe=null,$a=!1,so=!1,Bf=!1,ur=!1;function a0(e,a,t){if(e=e.containerInfo,gr=Uu,e=Gm(e),Nr(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var o=u.anchorOffset,n=u.focusNode;u=u.focusOffset;try{l.nodeType,n.nodeType}catch{l=null;break e}var f=0,i=-1,d=-1,m=0,L=0,c=e,v=null;a:for(;;){for(var S;c!==l||o!==0&&c.nodeType!==3||(i=f+o),c!==n||u!==0&&c.nodeType!==3||(d=f+u),c.nodeType===3&&(f+=c.nodeValue.length),(S=c.firstChild)!==null;)v=c,c=S;for(;;){if(c===e)break a;if(v===l&&++m===o&&(i=f),v===n&&++L===u&&(d=f),(S=c.nextSibling)!==null)break;c=v,v=c.parentNode}c=S}l=i===-1||d===-1?null:{start:i,end:d}}else l=null}l=l||{start:0,end:0}}else l=null;for(hr={focusedElem:e,selectionRange:l},Uu=!1,t=(t&335544064)===t,Oe=a,a=t?9270:1024;Oe!==null;){if(e=Oe,t&&(l=e.deletions,l!==null))for(o=0;o<l.length;o++)t&&tr(l[o]);if(e.alternate===null&&(e.flags&2)!==0)t&&Ip(e),Fn(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&tr(l),Fn(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Ip(e),Fn(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Oe=l):(t&&eg(e),Fn(t))}}xa=null}function Fn(e){for(;Oe!==null;){var a=Oe,t=e,l=a.alternate,u=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&l!==null){t=void 0,u=l.memoizedProps,l=l.memoizedState;var o=a.stateNode;try{var n=Dl(a.type,u);t=o.getSnapshotBeforeUpdate(n,l),o.__reactInternalSnapshotBeforeUpdate=t}catch(f){ee(a,a.return,f)}}break;case 3:if((u&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)yr(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":yr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=Ct(l.memoizedProps,l.stateNode),u=a.memoizedProps,u=kt(u.default,u.update),u!=="none"&&Fu(l,t,u,l.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(b(163))}if(l=a.sibling,l!==null){l.return=a.return,Oe=l;break}Oe=a.return}}function lg(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:et(e,t),l&4&&Qo(5,t);break;case 1:if(et(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(n){ee(t,t.return,n)}else{var u=Dl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(u,a,e.__reactInternalSnapshotBeforeUpdate)}catch(n){ee(t,t.return,n)}}l&64&&Zv(t),l&512&&at(t,t.return);break;case 3:if(et(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{ov(e,a)}catch(n){ee(t,t.return,n)}}break;case 27:a===null&&l&4&&Wv(t);case 26:case 5:et(e,t),a===null&&l&4&&Ws(t),l&512&&at(t,t.return);break;case 12:et(e,t);break;case 31:et(e,t),l&4&&fg(e,t);break;case 13:et(e,t),l&4&&ig(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=p0.bind(null,t),Y0(e,t))));break;case 22:if(l=t.memoizedState!==null||Re,!l){var o=a!==null&&a.memoizedState!==null||K;a=Re,u=K,Re=l,(K=o)&&!u?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),Va(e,t,l)):et(e,t),Re=a,K=u}break;case 30:et(e,t),l&512&&at(t,t.return);break;case 7:l&512&&at(t,t.return);default:et(e,t)}}function or(e,a){for(e=e.child;e!==null;)ug(e,a),e=e.sibling}function ug(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var u=e.stateNode,o=e.memoizedProps.style,n=o!=null&&o.hasOwnProperty("display")?o.display:null;u.style.display=n==null||typeof n=="boolean"?"":(""+n).trim()}}catch(i){ee(e,e.return,i)}nr(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,j=!0}catch(i){ee(e,e.return,i)}break;case 18:try{var f=e.stateNode;a?Fp(f,!0):Fp(e.stateNode,!1)}catch(i){ee(e,e.return,i)}break;case 22:case 23:e.memoizedState===null&&or(e,a);break;default:or(e,a)}}function nr(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:ug(t,l);break e;case 22:t.memoizedState===null&&nr(t,l);break e;default:nr(t,l)}}e=e.sibling}}function og(e){var a=e.alternate;a!==null&&(e.alternate=null,og(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Xf(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ge=null,na=!1;function Fa(e,a,t){for(t=t.child;t!==null;)ng(e,a,t),t=t.sibling}function ng(e,a,t){if(Sa&&typeof Sa.onCommitFiberUnmount=="function")try{Sa.onCommitFiberUnmount(Go,t)}catch{}switch(t.tag){case 26:K||qe(t,a),Fa(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!K&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:K||qe(t,a),yo(t);var l=ge,u=na;fl(t.type)&&(ge=t.stateNode,na=!1),Fa(e,a,t),jg(t.stateNode,t.type,t.memoizedProps),ge=l,na=u;break;case 5:K||qe(t,a),yo(t);case 6:if(t.tag===6&&yo(t),l=ge,u=na,ge=null,Fa(e,a,t),ge=l,na=u,ge!==null)if(na)try{(ge.nodeType===9?ge.body:ge.nodeName==="HTML"?ge.ownerDocument.body:ge).removeChild(t.stateNode),j=!0}catch(o){ee(t,a,o)}else try{ge.removeChild(t.stateNode),j=!0}catch(o){ee(t,a,o)}break;case 18:ge!==null&&(na?(e=ge,Gp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),qu(e)):Gp(ge,t.stateNode));break;case 4:l=ge,u=na,ge=t.stateNode.containerInfo,na=!0,Fa(e,a,t),ge=l,na=u;break;case 0:case 11:case 14:case 15:ul(2,t,a),K||ul(4,t,a),Fa(e,a,t);break;case 1:K||(qe(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&Kv(t,a,l)),Fa(e,a,t);break;case 21:Fa(e,a,t);break;case 22:K=(l=K)||t.memoizedState!==null,Fa(e,a,t),K=l;break;case 30:qe(t,a),Fa(e,a,t);break;case 7:K||qe(t,a),Fa(e,a,t);break;default:Fa(e,a,t)}}function fg(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{qu(e)}catch(t){ee(a,a.return,t)}}}function ig(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{qu(e)}catch(t){ee(a,a.return,t)}}function t0(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Tp),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Tp),a;default:throw Error(b(435,e.tag))}}function Vn(e,a){var t=t0(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var u=m0.bind(null,e,l);l.then(u,u)}})}function aa(e,a,t){var l=a.deletions;if(l!==null)for(var u=0;u<l.length;u++){var o=l[u],n=e,f=a,i=f;e:for(;i!==null;){switch(i.tag){case 27:if(fl(i.type)){ge=i.stateNode,na=!1;break e}break;case 5:ge=i.stateNode,na=!1;break e;case 3:case 4:ge=i.stateNode.containerInfo,na=!0;break e}i=i.return}if(ge===null)throw Error(b(160));ng(n,f,o),ge=null,na=!1,n=o.alternate,n!==null&&(n.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)sg(a,e,t),a=a.sibling}var Pa=null;function sg(e,a,t){var l=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var o=0;o<l.length;o++){var n=l[o];n.ref.impl=n.nextImpl}aa(a,e,t),ta(e),u&4&&(ul(3,e,e.return),Qo(3,e),ul(5,e,e.return));break;case 1:aa(a,e,t),ta(e),u&512&&(K||l===null||qe(l,l.return)),u&64&&Re&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(o=Pa,aa(a,e,t),ta(e),u&512&&(K||l===null||qe(l,l.return)),u&4)if(u=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(Re)e.stateNode=Ng(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,u=o.ownerDocument||o;a:switch(a){case"title":l=u.getElementsByTagName("title")[0],(!l||l[Po]||l[He]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=u.createElement(a),u.head.insertBefore(l,u.querySelector("head > title"))),Ve(l,a,t),l[He]=e,Ee(l),a=l;break e;case"link":if(o=Kp("link","href",u).get(a+(t.href||""))){for(n=0;n<o.length;n++)if(l=o[n],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(n,1);break a}}l=u.createElement(a),Ve(l,a,t),u.head.appendChild(l);break;case"meta":if(o=Kp("meta","content",u).get(a+(t.content||""))){for(n=0;n<o.length;n++)if(l=o[n],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(n,1);break a}}l=u.createElement(a),Ve(l,a,t),u.head.appendChild(l);break;default:throw Error(b(468,a))}l[He]=e,Ee(l),a=l}e.stateNode=a}else Re||br(o,e.type,e.stateNode);else e.stateNode=Zp(o,t,e.memoizedProps);else u!==t?(u===null?(a=l.stateNode,a===null||K||a.parentNode.removeChild(a)):u.count--,t===null?Re||br(o,e.type,e.stateNode):Zp(o,t,e.memoizedProps)):t===null&&e.stateNode!==null&&us(e,e.memoizedProps,l.memoizedProps);break;case 27:aa(a,e,t),ta(e),u&512&&(K||l===null||qe(l,l.return)),l!==null&&u&4&&us(e,e.memoizedProps,l.memoizedProps);break;case 5:if(o=Wa,Wa=!1,aa(a,e,t),Wa=o,ta(e),u&512&&(K||l===null||qe(l,l.return)),e.flags&32){a=e.stateNode;try{ku(a,""),j=!0}catch(m){ee(e,e.return,m)}}u&4&&e.stateNode!=null&&(a=e.memoizedProps,us(e,a,l!==null?l.memoizedProps:a)),u&1024&&(ns=!0);break;case 6:if(aa(a,e,t),ta(e),u&4){if(e.stateNode===null)throw Error(b(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,j=!0}catch(m){ee(e,e.return,m)}}break;case 3:if(j=!1,df=null,o=Pa,Pa=No(a.containerInfo),aa(a,e,t),Pa=o,ta(e),u&4&&l!==null&&l.memoizedState.isDehydrated)try{qu(a.containerInfo)}catch(m){ee(e,e.return,m)}ns&&(ns=!1,rg(e)),j=!1;break;case 4:u=Wa,Wa=Re,l=Rc(),o=Pa,Pa=No(e.stateNode.containerInfo),aa(a,e,t),ta(e),Pa=o,j&&so&&(Bf=!0),j=l,Wa=u;break;case 12:aa(a,e,t),ta(e);break;case 31:aa(a,e,t),ta(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Vn(e,a)));break;case 13:aa(a,e,t),ta(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(ui=ya()),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Vn(e,a)));break;case 22:o=e.memoizedState!==null,n=l!==null&&l.memoizedState!==null;var f=Re,i=K,d=Wa;Re=f||o,Wa=d||o,K=i||n,aa(a,e,t),K=i,Wa=d,Re=f,ta(e),u&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||l===null||n||Re||K||(a=n||K,t=Re,l=K,Re=o||Re,K=a,Bt(e,2),Re=t,K=l),!o&&Wa||or(e,o)),u&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,Vn(e,t))));break;case 19:aa(a,e,t),ta(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Vn(e,a)));break;case 30:u&512&&(K||l===null||qe(l,l.return)),u=Rc(),o=so,n=(t&335544064)===t,f=e.memoizedProps,so=n&&kt(f.default,f.update)!=="none",aa(a,e,t),ta(e),n&&l!==null&&j&&(e.flags|=4),so=o,j=u;break;case 21:break;case 7:u&512&&(K||l===null||qe(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:aa(a,e,t),ta(e)}}function ta(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(Jv(l)){t=l;break}l=l.return}l=null;for(var u=e.return;u!==null;){if(sd(u)){var o=u.stateNode;l===null?l=[o]:l.push(o)}if(id(u))break;u=u.return}var n=l;if(t==null)throw Error(b(160));switch(t.tag){case 27:var f=t.stateNode,i=os(e);Of(e,i,f,n);break;case 5:var d=t.stateNode;t.flags&32&&(ku(d,""),t.flags&=-33);var m=os(e);Of(e,m,d,n);break;case 3:case 4:var L=t.stateNode.containerInfo,c=os(e);$s(e,c,L,n);break;default:throw Error(b(161))}}catch(v){ee(e,e.return,v)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function rg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;rg(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Uu=!0,a.reset(),Uu=!1),e=e.sibling}}function eu(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)dg(a,e),a=a.sibling;else tg(a,!1)}function dg(e,a){var t=e.alternate;if(t===null)er(e,!1);else switch(e.tag){case 3:if(ur=$a=!1,wp(),eu(a,e),!$a&&!Bf){if(e=tt,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var u=e[l+1];qg(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ur=!0}tt=null;break;case 5:eu(a,e);break;case 4:l=$a,$a=!1,eu(a,e),$a&&(Bf=!0),$a=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?er(e,!1):eu(a,e));break;case 30:l=$a,u=wp(),$a=!1,eu(a,e),$a&&(e.flags|=4);var o=e.memoizedProps,n=e.stateNode;a=Ct(o,n),n=Ct(t.memoizedProps,n);var f=kt(o.default,o.update);f==="none"?a=!1:(o=t.memoizedState,t.memoizedState=null,t=e.child,ia=0,a=rd(e,t,a,n,f,o,!0),ia!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(zu(e,e.memoizedProps.onUpdate),tt=u):u!==null&&(u.push.apply(u,tt),tt=u),$a=(e.flags&32)!==0?!0:l;break;default:eu(a,e)}}function et(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)lg(e,a.alternate,a),a=a.sibling}function Bt(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:ul(4,t,t.return),Bt(t,l);break;case 1:qe(t,t.return);var u=t.stateNode;typeof u.componentWillUnmount=="function"&&Kv(t,t.return,u),Bt(t,l);break;case 27:(l&2)!==0&&jg(t.stateNode,t.type,t.memoizedProps);case 5:qe(t,t.return),t.tag!==5&&t.tag!==27||yo(t),Bt(t,l);break;case 6:yo(t);break;case 26:qe(t,t.return),u=t.stateNode,t.memoizedState!==null||u===null||K||u.parentNode.removeChild(u),Bt(t,l);break;case 22:t.memoizedState===null&&Bt(t,l);break;case 30:qe(t,t.return),Bt(t,l);break;case 7:qe(t,t.return);default:Bt(t,l)}e=e.sibling}}function Va(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,u=e,o=a,n=o.flags,f=(t&1)!==0;switch(o.tag){case 0:case 11:case 15:Va(u,o,t),Qo(4,o);break;case 1:if(Va(u,o,t),l=o,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(m){ee(l,l.return,m)}if(l=o,u=l.updateQueue,u!==null){var i=l.stateNode;try{var d=u.shared.hiddenCallbacks;if(d!==null)for(u.shared.hiddenCallbacks=null,u=0;u<d.length;u++)uv(d[u],i)}catch(m){ee(l,l.return,m)}}f&&n&64&&Zv(o),at(o,o.return);break;case 27:(t&2)!==0&&Wv(o);case 5:o.tag!==5&&o.tag!==27||bp(o),Va(u,o,t),f&&l===null&&n&4&&Ws(o),at(o,o.return);break;case 6:bp(o);break;case 26:i=o.stateNode,o.memoizedState!==null||i===null||Re||br(No(i.ownerDocument),o.type,i),Va(u,o,t),f&&l===null&&n&4&&Ws(o),at(o,o.return);break;case 12:Va(u,o,t);break;case 31:Va(u,o,t),f&&n&4&&fg(u,o);break;case 13:Va(u,o,t),f&&n&4&&ig(u,o);break;case 22:o.memoizedState===null&&Va(u,o,t),at(o,o.return);break;case 30:Va(u,o,t),at(o,o.return);break;case 7:at(o,o.return);default:Va(u,o,t)}a=a.sibling}}function dd(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Yo(t))}function cd(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Yo(e))}function Ma(e,a,t,l){var u=(t&335544064)===t;if(a.subtreeFlags&(u?10262:10256))for(a=a.child;a!==null;)cg(e,a,t,l),a=a.sibling;else u&&ag(a)}function cg(e,a,t,l){var u=(t&335544064)===t;u&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&nf(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ma(e,a,t,l),o&2048&&Qo(9,a);break;case 1:Ma(e,a,t,l);break;case 3:Ma(e,a,t,l),u&&ur&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&Yo(o)));break;case 12:if(o&2048){Ma(e,a,t,l),o=a.stateNode;try{var n=a.memoizedProps,f=n.id,i=n.onPostCommit;typeof i=="function"&&i(f,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(d){ee(a,a.return,d)}}else Ma(e,a,t,l);break;case 31:Ma(e,a,t,l);break;case 13:Ma(e,a,t,l);break;case 23:break;case 22:n=a.stateNode,f=a.alternate,a.memoizedState!==null?(u&&f!==null&&f.memoizedState===null&&nf(f),n._visibility&2?Ma(e,a,t,l):So(e,a)):(u&&f!==null&&f.memoizedState!==null&&nf(a),n._visibility&2?Ma(e,a,t,l):(n._visibility|=2,tu(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),o&2048&&dd(f,a);break;case 24:Ma(e,a,t,l),o&2048&&cd(a.alternate,a);break;case 30:u&&(o=a.alternate,o!==null&&(st(o.child,!0),st(a.child,!0))),Ma(e,a,t,l);break;default:Ma(e,a,t,l)}}function tu(e,a,t,l,u){for(u=u&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,n=a,f=t,i=l,d=n.flags;switch(n.tag){case 0:case 11:case 15:tu(o,n,f,i,u),Qo(8,n);break;case 23:break;case 22:var m=n.stateNode;n.memoizedState!==null?m._visibility&2?tu(o,n,f,i,u):So(o,n):(m._visibility|=2,tu(o,n,f,i,u)),u&&d&2048&&dd(n.alternate,n);break;case 24:tu(o,n,f,i,u),u&&d&2048&&cd(n.alternate,n);break;default:tu(o,n,f,i,u)}a=a.sibling}}function So(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,u=l.flags;switch(l.tag){case 22:So(t,l),u&2048&&dd(l.alternate,l);break;case 24:So(t,l),u&2048&&cd(l.alternate,l);break;default:So(t,l)}a=a.sibling}}var gl=8192;function pl(e,a,t){if(e.subtreeFlags&gl)for(e=e.child;e!==null;)pg(e,a,t),e=e.sibling}function pg(e,a,t){switch(e.tag){case 26:pl(e,a,t),e.flags&gl&&(e.memoizedState!==null?n1(t,Pa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Wp(t,e)));break;case 5:pl(e,a,t),e.flags&gl&&(e=e.stateNode,(a&335544128)===a&&Wp(t,e));break;case 3:case 4:var l=Pa;Pa=No(e.stateNode.containerInfo),pl(e,a,t),Pa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=gl,gl=16777216,pl(e,a,t),gl=l):pl(e,a,t));break;case 30:if((e.flags&gl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var u=e.stateNode;u.paired=null,xa===null&&(xa=new Map),xa.set(l,u)}pl(e,a,t);break;default:pl(e,a,t)}}function mg(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function to(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Oe=l,gg(l,e)}mg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vg(e),e=e.sibling}function vg(e){switch(e.tag){case 0:case 11:case 15:to(e),e.flags&2048&&ul(9,e,e.return);break;case 3:to(e);break;case 12:to(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,ff(e)):to(e);break;default:to(e)}}function ff(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Oe=l,gg(l,e)}mg(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:ul(8,a,a.return),ff(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,ff(a));break;default:ff(a)}e=e.sibling}}function gg(e,a){for(;Oe!==null;){var t=Oe;switch(t.tag){case 0:case 11:case 15:ul(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Yo(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Oe=l;else e:for(t=e;Oe!==null;){l=Oe;var u=l.sibling,o=l.return;if(og(l),l===t){Oe=null;break e}if(u!==null){u.return=o,Oe=u;break e}Oe=o}}}var l0={getCacheForType:function(e){var a=_e(Te),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return _e(Te).controller.signal}},u0=typeof WeakMap=="function"?WeakMap:Map,Q=0,fe=null,H=null,_=0,W=0,va=null,Ft=!1,Vu=!1,pd=!1,Tt=0,Se=0,ol=0,bl=0,Nf=0,La=0,Du=0,Co=null,fa=null,fr=!1,ui=0,hg=0,Uf=1/0,qf=null,Jt=null,he=0,Ya=null,zl=null,it=0,ir=0,sr=null,xg=null,bu=null,Iu=null,wu=null,bo=0,sf=null;function ba(){return(Q&2)!==0&&_!==0?_&-_:O.T!==null?vd():Cm()}function Lg(){if(La===0)if((_&536870912)===0||U){var e=Dn;Dn<<=1,(Dn&3932160)===0&&(Dn=262144),La=e}else La=536870912;return e=Pe.current,e!==null&&(e.flags|=32),La}function zu(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=_g(Ct(e.memoizedProps,t))),Iu===null&&(Iu=[]),Iu.push(a.bind(null,l))}}function ra(e,a,t){(e===fe&&(W===2||W===9)||e.cancelPendingCommit!==null)&&(Ru(e,0),Vt(e,_,La,!1)),Vo(e,t),((Q&2)===0||e!==fe)&&(e===fe&&((Q&2)===0&&(bl|=t),Se===4&&Vt(e,_,La,!1)),dt(e))}function yg(e,a,t){if((Q&6)!==0)throw Error(b(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||Fo(e,a),u=l?f0(e,a):fs(e,a,!0),o=l;do{if(u===0){Vu&&!l&&Vt(e,a,0,!1);break}else{if(t=e.current.alternate,o&&!o0(t)){u=fs(e,a,!1),o=!1;continue}if(u===2){if(o=a,e.errorRecoveryDisabledLanes&o)var n=0;else n=e.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){a=n;e:{var f=e;u=Co;var i=f.current.memoizedState.isDehydrated;if(i&&(Ru(f,n).flags|=256),n=fs(f,n,!1),n!==2&&n!==6){if(pd&&!i){f.errorRecoveryDisabledLanes|=o,bl|=o,u=4;break e}o=fa,fa=u,o!==null&&(fa===null?fa=o:fa.push.apply(fa,o))}u=n}if(o=!1,u!==2)continue}}if(u===1){Ru(e,0),Vt(e,a,0,!0);break}e:{switch(l=e,o=u,o){case 0:case 1:throw Error(b(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Vt(l,a,La,!Ft);break e;case 2:fa=null;break;case 3:case 5:break;default:throw Error(b(329))}if((a&62914560)===a&&(u=ui+300-ya(),10<u)){if(Vt(l,a,La,!Ft),Pf(l,0,!0)!==0)break e;it=a,l.timeoutHandle=hd(Ap.bind(null,l,t,fa,qf,fr,a,La,bl,Du,Ft,o,"Throttled",-0,0),u);break e}Ap(l,t,fa,qf,fr,a,La,bl,Du,Ft,o,null,-0,0)}}break}while(!0);dt(e)}function Ap(e,a,t,l,u,o,n,f,i,d,m,L,c,v){e.timeoutHandle=-1;var S=a.subtreeFlags,x=(o&335544064)===o;if(L=null,(x||S&8192||(S&16785408)===16785408)&&(L={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ut},xa=null,pg(a,o,L),x&&(S=L,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(S.count++,S.waitingForViewTransition=!0,S=Uo.bind(S),x.finished.then(S,S))),S=(o&62914560)===o?ui-ya():(o&4194048)===o?hg-ya():0,S=f1(L,S),S!==null)){it=o,e.cancelPendingCommit=S(Mp.bind(null,e,a,o,t,l,u,n,f,i,d,m,L,null,c,v)),Vt(e,o,n,!d);return}Mp(e,a,o,t,l,u,n,f,i,d,m,L)}function o0(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],o=u.getSnapshot;u=u.value;try{if(!Ia(o(),u))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Vt(e,a,t,l){a=hm(e,a),a&=~Nf,a&=~bl,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var u=a;0<u;){var o=31-Ca(u),n=1<<o;l[o]=-1,u&=~n}t!==0&&Lm(e,t,a)}function oi(){return(Q&6)===0?(Zo(0,!1),!1):!0}function md(){if(H!==null){if(W===0)var e=H.return;else e=H,xt=Nl=null,Jr(e),yu=null,Do=0,e=H;for(;e!==null;)Qv(e.alternate,e),e=e.return;H=null}}function Ru(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,A0(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),it=0,md(),fe=e,H=t=Lt(e.current,null),_=a,W=0,va=null,Ft=!1,Vu=Fo(e,a),pd=!1,Du=La=Nf=bl=ol=Se=0,fa=Co=null,fr=!1,Tt=hm(e,a),Zf(),t}function Sg(e,a){N=null,O.H=Df,a===Gu||a===Wf?(a=ep(),W=3):a===Vr?(a=ep(),W=4):W=a===od?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,va=a,H===null&&(Se=1,zf(e,Ea(a,e.current)))}function Cg(){var e=Pe.current;return e===null?!0:(_&4194048)===_?We===null:(_&62914560)===_||(_&536870912)!==0?e===We:!1}function bg(){var e=O.H;return O.H=Df,e===null?Df:e}function Ig(){var e=O.A;return O.A=l0,e}function Hf(){Se=4,Ft||(_&4194048)!==_&&Pe.current!==null||(Vu=!0),(ol&134217727)===0&&(bl&134217727)===0||fe===null||Vt(fe,_,La,!1)}function fs(e,a,t){var l=Q;Q|=2;var u=bg(),o=Ig();(fe!==e||_!==a)&&(qf=null,Ru(e,a)),a=!1;var n=Se;e:do try{if(W!==0&&H!==null){var f=H,i=va;switch(W){case 8:md(),n=6;break e;case 3:case 2:case 9:case 6:Pe.current===null&&(a=!0);var d=W;if(W=0,va=null,vu(e,f,i,d),t&&Vu){n=0;break e}break;default:d=W,W=0,va=null,vu(e,f,i,d)}}n0(),n=Se;break}catch(m){Sg(e,m)}while(!0);return a&&e.shellSuspendCounter++,xt=Nl=null,Q=l,O.H=u,O.A=o,H===null&&(fe=null,_=0,Zf()),n}function n0(){for(;H!==null;)wg(H)}function f0(e,a){var t=Q;Q|=2;var l=bg(),u=Ig();fe!==e||_!==a?(qf=null,Uf=ya()+500,Ru(e,a)):Vu=Fo(e,a);e:do try{if(W!==0&&H!==null){a=H;var o=va;a:switch(W){case 1:W=0,va=null,vu(e,a,o,1);break;case 2:case 9:if($c(o)){W=0,va=null,kp(a);break}a=function(){W!==2&&W!==9||fe!==e||(W=7),dt(e)},o.then(a,a);break e;case 3:W=7;break e;case 4:W=5;break e;case 7:$c(o)?(W=0,va=null,kp(a)):(W=0,va=null,vu(e,a,o,7));break;case 5:var n=null;switch(H.tag){case 26:n=H.memoizedState;case 5:case 27:var f=H;if(n?Kg(n):f.stateNode.complete){W=0,va=null;var i=f.sibling;if(i!==null)H=i;else{var d=f.return;d!==null?(H=d,ni(d)):H=null}break a}}W=0,va=null,vu(e,a,o,5);break;case 6:W=0,va=null,vu(e,a,o,6);break;case 8:md(),Se=6;break e;default:throw Error(b(462))}}i0();break}catch(m){Sg(e,m)}while(!0);return xt=Nl=null,O.H=l,O.A=u,Q=t,H!==null?0:(fe=null,_=0,Zf(),Se)}function i0(){for(;H!==null&&!wx();)wg(H)}function wg(e){var a=jv(e.alternate,e,Tt);e.memoizedProps=e.pendingProps,a===null?ni(e):H=a}function kp(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=gp(t,a,a.pendingProps,a.type,void 0,_);break;case 11:a=gp(t,a,a.pendingProps,a.type.render,a.ref,_);break;case 5:Jr(a);var l=a;l===Be&&(U?(bf(l),l.tag===5&&l.stateNode!=null&&(ce=l.stateNode)):(bf(l),U=!0));default:Qv(t,a),a=H=Zm(a,Tt),a=jv(t,a,Tt)}e.memoizedProps=e.pendingProps,a===null?ni(e):H=a}function vu(e,a,t,l){xt=Nl=null,Jr(a),yu=null,Do=0;var u=a.return;try{if(ZL(e,u,a,t,_)){Se=1,zf(e,Ea(t,e.current)),H=null;return}}catch(o){if(u!==null)throw H=u,o;Se=1,zf(e,Ea(t,e.current)),H=null;return}a.flags&32768?(U||l===1?e=!0:Vu||(_&536870912)!==0?e=!1:(Ft=e=!0,(l===2||l===9||l===3||l===6)&&(l=Pe.current,l!==null&&l.tag===13&&(l.flags|=16384))),Tg(a,e)):ni(a)}function ni(e){var a=e;do{if((a.flags&32768)!==0){Tg(a,Ft);return}e=a.return;var t=$L(a.alternate,a,Tt);if(t!==null){H=t;return}if(a=a.sibling,a!==null){H=a;return}H=a=e}while(a!==null);Se===0&&(Se=5)}function Tg(e,a){do{var t=e0(e.alternate,e);if(t!==null){t.flags&=32767,H=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){H=e;return}H=e=t}while(e!==null);Se=6,H=null}function Mp(e,a,t,l,u,o,n,f,i,d,m,L){e.cancelPendingCommit=null;do fi();while(he!==0);if((Q&6)!==0)throw Error(b(327));if(a!==null){if(a===e.current)throw Error(b(177));e===fe&&(H=fe=null,_=0),zl=a,Ya=e,it=t,sr=u,xg=l,s0(e,a,t,n,f,i,L)}}function s0(e,a,t,l,u,o,n){var f=a.lanes|a.childLanes;if(ir=f,f|=Ur,Bx(e,t,f,l,u,o),Iu=null,(t&335544064)===t?(wu=UL(e),l=10262):(wu=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,v0(xf,function(){return pr(),null})):(e.callbackNode=null,e.callbackPriority=0),Ef=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=O.T,O.T=null,u=Z.p,Z.p=2,o=Q,Q|=4;try{a0(e,a,t)}finally{Q=o,Z.p=u,O.T=l}}he=1,Ef?bu=O0(n,e.containerInfo,wu,rr,dr,d0,cr,pr,r0,null,null):(rr(),dr(),cr())}function r0(e){if(he!==0){var a=Ya.onRecoverableError;a(e,{componentStack:null})}}function d0(){he===3&&(he=0,dg(zl,Ya),he=4)}function rr(){if(he===1){he=0;var e=Ya,a=zl,t=it,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=O.T,O.T=null;var u=Z.p;Z.p=2;var o=Q;Q|=4;try{so=Bf=!1,sg(a,e,t),t=hr;var n=Gm(e.containerInfo),f=t.focusedElem,i=t.selectionRange;if(n!==f&&f&&f.ownerDocument&&_m(f.ownerDocument.documentElement,f)){if(i!==null&&Nr(f)){var d=i.start,m=i.end;if(m===void 0&&(m=d),"selectionStart"in f)f.selectionStart=d,f.selectionEnd=Math.min(m,f.value.length);else{var L=f.ownerDocument||document,c=L&&L.defaultView||window;if(c.getSelection){var v=c.getSelection(),S=f.textContent.length,x=Math.min(i.start,S),w=i.end===void 0?x:Math.min(i.end,S);!v.extend&&x>w&&(n=w,w=x,x=n);var p=Xc(f,x),s=Xc(f,w);if(p&&s&&(v.rangeCount!==1||v.anchorNode!==p.node||v.anchorOffset!==p.offset||v.focusNode!==s.node||v.focusOffset!==s.offset)){var g=L.createRange();g.setStart(p.node,p.offset),v.removeAllRanges(),x>w?(v.addRange(g),v.extend(s.node,s.offset)):(g.setEnd(s.node,s.offset),v.addRange(g))}}}}for(L=[],v=f;v=v.parentNode;)v.nodeType===1&&L.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<L.length;f++){var y=L[f];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Uu=!!gr,hr=gr=null}finally{Q=o,Z.p=u,O.T=l}}e.current=a,he=2}}function dr(){if(he===2){he=0;var e=Ya,a=zl,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=O.T,O.T=null;var l=Z.p;Z.p=2;var u=Q;Q|=4;try{lg(e,a.alternate,a)}finally{Q=u,Z.p=l,O.T=t}}he=3}}function cr(){if(he===4||he===3){he=0;var e=bu;bu=null,Tx();var a=Ya,t=zl,l=it,u=xg,o=(l&335544064)===l?10262:10256;if((t.subtreeFlags&o)!==0||(t.flags&o)!==0?he=5:(he=0,zl=Ya=null,Ag(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(Jt=null),Dr(l),t=t.stateNode,Sa&&typeof Sa.onCommitFiberRoot=="function")try{Sa.onCommitFiberRoot(Go,t,void 0,(t.current.flags&128)===128)}catch{}if(u!==null){t=O.T,o=Z.p,Z.p=2,O.T=null;try{for(var n=a.onRecoverableError,f=0;f<u.length;f++){var i=u[f];n(i.value,{componentStack:i.stack})}}finally{O.T=t,Z.p=o}}if(u=Iu,n=wu,wu=null,u!==null&&(Iu=null,n===null&&(n=[]),e!==null))for(i=0;i<u.length;i++)t=(0,u[i])(n),t!==void 0&&e.finished.finally(t);(it&3)!==0&&fi(),dt(a),o=a.pendingLanes,(l&261930)!==0&&(o&42)!==0?a===sf?bo++:(bo=0,sf=a):(bo=0,sf=null),Zo(0,!1)}}function Ag(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Yo(a)))}function fi(){return bu!==null&&(bu.skipTransition(),bu=null),rr(),dr(),cr(),pr()}function pr(){if(he!==5)return!1;var e=Ya,a=ir;ir=0;var t=Dr(it),l=O.T,u=Z.p;try{Z.p=32>t?32:t,O.T=null,t=sr,sr=null;var o=Ya,n=it;if(he=0,zl=Ya=null,it=0,(Q&6)!==0)throw Error(b(331));var f=Q;if(Q|=4,vg(o.current),cg(o,o.current,n,t),Q=f,Zo(0,!1),Sa&&typeof Sa.onPostCommitFiberRoot=="function")try{Sa.onPostCommitFiberRoot(Go,o)}catch{}return!0}finally{Z.p=u,O.T=l,Ag(e,a)}}function Dp(e,a,t){a=Ea(t,a),a=Ys(e.stateNode,a,2),e=Qt(e,a,2),e!==null&&(Vo(e,2),dt(e))}function ee(e,a,t){if(e.tag===3)Dp(e,e,t);else for(;a!==null;){if(a.tag===3){Dp(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Jt===null||!Jt.has(l))){e=Ea(t,e),t=Fv(2),l=Qt(a,t,2),l!==null&&(Vv(t,l,a,e),Vo(l,2),dt(l));break}}a=a.return}}function is(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new u0;var u=new Set;l.set(a,u)}else u=l.get(a),u===void 0&&(u=new Set,l.set(a,u));u.has(t)||(pd=!0,u.add(t),e=c0.bind(null,e,a,t),a.then(e,e))}function c0(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,fe===e&&(_&t)===t&&((Se===4||Se===3&&(_&62914560)===_&&300>ya()-ui)&&(Q&2)===0?Ru(e,0):Nf|=t,Du===_&&(Du=0)),dt(e)}function kg(e,a){a===0&&(a=xm()),e=Bl(e,a),e!==null&&(Vo(e,a),dt(e))}function p0(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),kg(e,t)}function m0(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(b(314))}l!==null&&l.delete(a),kg(e,t)}function v0(e,a){return kr(e,a)}var Ou=null,lu=null,mr=!1,_f=!1,ss=!1,Pt=0;function dt(e){e!==lu&&e.next===null&&(lu===null?Ou=lu=e:lu=lu.next=e),_f=!0,mr||(mr=!0,h0())}function Zo(e,a){if(!ss&&_f){ss=!0;do for(var t=!1,l=Ou;l!==null;){if(!a)if(e!==0){var u=l.pendingLanes;if(u===0)var o=0;else{var n=l.suspendedLanes,f=l.pingedLanes;o=(1<<31-Ca(42|e)+1)-1,o&=u&~(n&~f),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(t=!0,zp(l,o))}else o=_,o=Pf(l,l===fe?o:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(o&3)===0||Fo(l,o)||(t=!0,zp(l,o));l=l.next}while(t);ss=!1}}function g0(){Mg()}function Mg(){_f=mr=!1;var e=0;Pt!==0&&T0()&&(e=Pt);for(var a=ya(),t=null,l=Ou;l!==null;){var u=l.next,o=Dg(l,a);o===0?(l.next=null,t===null?Ou=u:t.next=u,u===null&&(lu=t)):(t=l,(e!==0||(o&3)!==0)&&(_f=!0)),l=u}he!==0&&he!==5||Zo(e,!1),Pt!==0&&(Pt=0)}function Dg(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var n=31-Ca(o),f=1<<n,i=u[n];i===-1?((f&t)===0||(f&l)!==0)&&(u[n]=Ex(f,a)):i<=a&&(e.expiredLanes|=f),o&=~f}if(a=fe,t=_,t=Pf(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(W===2||W===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Gi(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||Fo(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&Gi(l),Dr(t)){case 2:case 8:t=vm;break;case 32:t=xf;break;case 268435456:t=gm;break;default:t=xf}return l=zg.bind(null,e),t=kr(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&Gi(l),e.callbackPriority=2,e.callbackNode=null,2}function zg(e,a){if(he!==0&&he!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(fi()&&e.callbackNode!==t)return null;var l=_;return l=Pf(e,e===fe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(yg(e,l,a),Dg(e,ya()),e.callbackNode!=null&&e.callbackNode===t?zg.bind(null,e):null)}function zp(e,a){if(fi())return null;yg(e,a,!0)}function h0(){k0(function(){(Q&6)!==0?kr(mm,g0):Mg()})}function vd(){if(Pt===0){var e=Al;e===0&&(e=Mn,Mn<<=1,(Mn&261888)===0&&(Mn=256)),Pt=e}return Pt}function Rp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Kn(e)}function x0(e,a,t,l,u){if(a==="submit"&&t&&t.stateNode===u){var o=Rp((u[ca]||null).action),n=l.submitter;n&&(a=(a=n[ca]||null)?Rp(a.formAction):n.getAttribute("formAction"),a!==null&&(o=a,n=null));var f=new Yf("action","action",null,l,u);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Pt!==0){var i=new FormData(u,n);Ps(t,{pending:!0,data:i,method:u.method,action:o},null,i)}}else typeof o=="function"&&(f.preventDefault(),i=new FormData(u,n),Ps(t,{pending:!0,data:i,method:u.method,action:o},o,i))},currentTarget:u}]})}}for(Pn=0;Pn<Os.length;Pn++)Xn=Os[Pn],Op=Xn.toLowerCase(),Ep=Xn[0].toUpperCase()+Xn.slice(1),ja(Op,"on"+Ep);var Xn,Op,Ep,Pn;ja(Vm,"onAnimationEnd");ja(Pm,"onAnimationIteration");ja(Xm,"onAnimationStart");ja("dblclick","onDoubleClick");ja("focusin","onFocus");ja("focusout","onBlur");ja(ML,"onTransitionRun");ja(DL,"onTransitionStart");ja(zL,"onTransitionCancel");ja(Ym,"onTransitionEnd");Au("onMouseEnter",["mouseout","mouseover"]);Au("onMouseLeave",["mouseout","mouseover"]);Au("onPointerEnter",["pointerout","pointerover"]);Au("onPointerLeave",["pointerout","pointerover"]);Ol("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ol("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ol("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ol("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ol("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ol("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),L0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Oo));function Rg(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],u=l.event;l=l.listeners;e:{var o=void 0;if(a)for(var n=l.length-1;0<=n;n--){var f=l[n],i=f.instance,d=f.currentTarget;if(f=f.listener,i!==o&&u.isPropagationStopped())break e;o=f,u.currentTarget=d;try{o(u)}catch(m){yf(m)}u.currentTarget=null,o=i}else for(n=0;n<l.length;n++){if(f=l[n],i=f.instance,d=f.currentTarget,f=f.listener,i!==o&&u.isPropagationStopped())break e;o=f,u.currentTarget=d;try{o(u)}catch(m){yf(m)}u.currentTarget=null,o=i}}}}function q(e,a){var t=a[kc];t===void 0&&(t=a[kc]=new Set);var l=e+"__bubble";t.has(l)||(Og(a,e,2,!1),t.add(l))}function rs(e,a,t){var l=0;a&&(l|=4),Og(t,e,l,a)}var Yn="_reactListening"+Math.random().toString(36).slice(2);function gd(e){if(!e[Yn]){e[Yn]=!0,Im.forEach(function(t){t!=="selectionchange"&&(L0.has(t)||rs(t,!1,e),rs(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Yn]||(a[Yn]=!0,rs("selectionchange",!1,a))}}function Og(e,a,t,l){switch(lh(a)){case 2:var u=d1;break;case 8:u=c1;break;default:u=bd}t=u.bind(null,a,t,e),u=void 0,!Ms||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(a,t,{capture:!0,passive:u}):e.addEventListener(a,t,!0):u!==void 0?e.addEventListener(a,t,{passive:u}):e.addEventListener(a,t,!1)}function ds(e,a,t,l,u){var o=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var n=l.tag;if(n===3||n===4){var f=l.stateNode.containerInfo;if(f===u)break;if(n===4)for(n=l.return;n!==null;){var i=n.tag;if((i===3||i===4)&&n.stateNode.containerInfo===u)return;n=n.return}for(;f!==null;){if(n=hl(f),n===null)return;if(i=n.tag,i===5||i===6||i===26||i===27){l=o=n;continue e}f=f.parentNode}}l=l.return}Rm(function(){var d=o,m=Rr(t),L=[];e:{var c=jm.get(e);if(c!==void 0){var v=Yf,S=e;switch(e){case"keypress":if(Wn(t)===0)break e;case"keydown":case"keyup":v=oL;break;case"focusin":S="focus",v=ji;break;case"focusout":S="blur",v=ji;break;case"beforeblur":case"afterblur":v=ji;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Nc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=jx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=rL;break;case Vm:case Pm:case Xm:v=Kx;break;case Ym:v=cL;break;case"scroll":case"scrollend":v=Xx;break;case"wheel":v=mL;break;case"copy":case"cut":case"paste":v=Wx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=qc;break;case"submit":v=iL;break;case"toggle":case"beforetoggle":v=gL}var x=(a&4)!==0,w=!x&&(e==="scroll"||e==="scrollend"),p=x?c!==null?c+"Capture":null:c;x=[];for(var s=d,g;s!==null;){var y=s;if(g=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||g===null||p===null||(y=wo(s,p),y!=null&&x.push(Eo(s,y,g))),w)break;s=s.return}0<x.length&&(c=new v(c,S,null,t,m),L.push({event:c,listeners:x}))}}if((a&7)===0){e:{if(v=e==="mouseover"||e==="pointerover",c=e==="mouseout"||e==="pointerout",v&&t!==ks&&(S=t.relatedTarget||t.fromElement)&&(hl(S)||S[Hu]))break e;(c||v)&&(S=m.window===m?m:(v=m.ownerDocument)?v.defaultView||v.parentWindow:window,c?(v=t.relatedTarget||t.toElement,c=d,v=v?hl(v):null,v!==null&&(w=_o(v),x=v.tag,v!==w||x!==5&&x!==27&&x!==6)&&(v=null)):(c=null,v=d),c!==v&&(x=Nc,y="onMouseLeave",p="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(x=qc,y="onPointerLeave",p="onPointerEnter",s="pointer"),w=c==null?S:fo(c),g=v==null?S:fo(v),S=new x(y,s+"leave",c,t,m),S.target=w,S.relatedTarget=g,y=null,hl(m)===d&&(x=new x(p,s+"enter",v,t,m),x.target=g,x.relatedTarget=w,y=x),w=y,x=c&&v?gs(c,v,y0):null,c!==null&&Bp(L,S,c,x,!1),v!==null&&w!==null&&Bp(L,w,v,x,!0)))}e:{if(c=d?fo(d):window,v=c.nodeName&&c.nodeName.toLowerCase(),v==="select"||v==="input"&&c.type==="file")var h=Fc;else if(Gc(c))if(qm)h=TL;else{h=IL;var I=bL}else v=c.nodeName,!v||v.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?d&&zr(d.elementType)&&(h=Fc):h=wL;if(h&&(h=h(e,d))){Um(L,h,t,m);break e}I&&I(e,c,d)}switch(I=d?fo(d):window,e){case"focusin":(Gc(I)||I.contentEditable==="true")&&(su=I,zs=d,po=null);break;case"focusout":po=zs=su=null;break;case"mousedown":Rs=!0;break;case"contextmenu":case"mouseup":case"dragend":Rs=!1,Yc(L,t,m);break;case"selectionchange":if(kL)break;case"keydown":case"keyup":Yc(L,t,m)}var C;if(Br)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else iu?Bm(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(Em&&t.locale!=="ko"&&(iu||A!=="onCompositionStart"?A==="onCompositionEnd"&&iu&&(C=Om()):(_t=m,Or="value"in _t?_t.value:_t.textContent,iu=!0)),I=Gf(d,A),0<I.length&&(A=new Uc(A,e,null,t,m),L.push({event:A,listeners:I}),C?A.data=C:(C=Nm(t),C!==null&&(A.data=C)))),(C=xL?LL(e,t):yL(e,t))&&(A=Gf(d,"onBeforeInput"),0<A.length&&(I=new Uc("onBeforeInput","beforeinput",null,t,m),L.push({event:I,listeners:A}),I.data=C)),x0(L,e,d,t,m)}Rg(L,a)})}function Eo(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Gf(e,a){for(var t=a+"Capture",l=[];e!==null;){var u=e,o=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||o===null||(u=wo(e,t),u!=null&&l.unshift(Eo(e,u,o)),u=wo(e,a),u!=null&&l.push(Eo(e,u,o))),e.tag===3)return l;e=e.return}return[]}function y0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Bp(e,a,t,l,u){for(var o=a._reactName,n=[];t!==null&&t!==l;){var f=t,i=f.alternate,d=f.stateNode;if(f=f.tag,i!==null&&i===l)break;f!==5&&f!==26&&f!==27||d===null||(i=d,u?(d=wo(t,o),d!=null&&n.unshift(Eo(t,d,i))):u||(d=wo(t,o),d!=null&&n.push(Eo(t,d,i)))),t=t.return}n.length!==0&&e.push({event:a,listeners:n})}var S0=/\r\n?/g,C0=/\u0000|\uFFFD/g;function Np(e){return(typeof e=="string"?e:""+e).replace(S0,`
`).replace(C0,"")}function Eg(e,a){return a=Np(a),Np(e)===a}function $(e,a,t,l,u,o){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||ku(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&ku(e,""+l);else return;break;case"className":Rn(e,"class",l);break;case"tabIndex":Rn(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Rn(e,t,l);break;case"style":zm(e,l,o);return;case"data":if(a!=="object"){Rn(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=Kn(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(t==="formAction"?(a!=="input"&&$(e,a,"name",u.name,u,null),$(e,a,"formEncType",u.formEncType,u,null),$(e,a,"formMethod",u.formMethod,u,null),$(e,a,"formTarget",u.formTarget,u,null)):($(e,a,"encType",u.encType,u,null),$(e,a,"method",u.method,u,null),$(e,a,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=Kn(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=ut);return;case"onScroll":l!=null&&q("scroll",e);return;case"onScrollEnd":l!=null&&q("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(b(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=Kn(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":q("beforetoggle",e),q("toggle",e),Zn(e,"popover",l);break;case"xlinkActuate":vt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":vt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":vt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":vt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":vt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":vt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":vt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":vt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":vt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Zn(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Vx.get(t)||t,Zn(e,t,l);else return}j=!0}function vr(e,a,t,l,u,o){switch(t){case"style":zm(e,l,o);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(b(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")ku(e,l);else if(typeof l=="number"||typeof l=="bigint")ku(e,""+l);else return;break;case"onScroll":l!=null&&q("scroll",e);return;case"onScrollEnd":l!=null&&q("scrollend",e);return;case"onClick":l!=null&&(e.onclick=ut);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wm.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),o=t.slice(2,u?t.length-7:void 0),a=e[ca]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(o,a,u),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(o,l,u);break e}j=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):Zn(e,t,l)}return}j=!0}function Ve(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":q("error",e),q("load",e);var l=!1,u=!1,o;for(o in t)if(t.hasOwnProperty(o)){var n=t[o];if(n!=null)switch(o){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,a));default:$(e,a,o,n,t,null)}}u&&$(e,a,"srcSet",t.srcSet,t,null),l&&$(e,a,"src",t.src,t,null);return;case"input":q("invalid",e);var f=o=n=u=null,i=null,d=null;for(l in t)if(t.hasOwnProperty(l)){var m=t[l];if(m!=null)switch(l){case"name":u=m;break;case"type":n=m;break;case"checked":i=m;break;case"defaultChecked":d=m;break;case"value":o=m;break;case"defaultValue":f=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(b(137,a));break;default:$(e,a,l,m,t,null)}}km(e,o,f,i,d,n,u,!1);return;case"select":q("invalid",e),l=n=o=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":o=f;break;case"defaultValue":n=f;break;case"multiple":l=f;default:$(e,a,u,f,t,null)}a=o,t=n,e.multiple=!!l,a!=null?hu(e,!!l,a,!1):t!=null&&hu(e,!!l,t,!0);return;case"textarea":q("invalid",e),o=u=l=null;for(n in t)if(t.hasOwnProperty(n)&&(f=t[n],f!=null))switch(n){case"value":l=f;break;case"defaultValue":u=f;break;case"children":o=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(b(91));break;default:$(e,a,n,f,t,null)}Dm(e,l,u,o);return;case"option":for(i in t)if(t.hasOwnProperty(i)&&(l=t[i],l!=null))switch(i){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:$(e,a,i,l,t,null)}return;case"dialog":q("beforetoggle",e),q("toggle",e),q("cancel",e),q("close",e);break;case"iframe":case"object":q("load",e);break;case"video":case"audio":for(l=0;l<Oo.length;l++)q(Oo[l],e);break;case"image":q("error",e),q("load",e);break;case"details":q("toggle",e);break;case"embed":case"source":case"link":q("error",e),q("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in t)if(t.hasOwnProperty(d)&&(l=t[d],l!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,a));default:$(e,a,d,l,t,null)}return;default:if(zr(a)){for(m in t)t.hasOwnProperty(m)&&(l=t[m],l!==void 0&&vr(e,a,m,l,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(l=t[f],l!=null&&$(e,a,f,l,t,null))}var b0={};function I0(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,o=null,n=null,f=null,i=null,d=null,m=null;for(v in t){var L=t[v];if(t.hasOwnProperty(v)&&L!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":i=L;default:l.hasOwnProperty(v)||$(e,a,v,null,l,L)}}for(var c in l){var v=l[c];if(L=t[c],l.hasOwnProperty(c)&&(v!=null||L!=null))switch(c){case"type":v!==L&&(j=!0),o=v;break;case"name":v!==L&&(j=!0),u=v;break;case"checked":v!==L&&(j=!0),d=v;break;case"defaultChecked":v!==L&&(j=!0),m=v;break;case"value":v!==L&&(j=!0),n=v;break;case"defaultValue":v!==L&&(j=!0),f=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(b(137,a));break;default:v!==L&&$(e,a,c,v,l,L)}}As(e,n,f,i,d,m,o,u);return;case"select":v=n=f=c=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null)switch(o){case"value":break;case"multiple":v=i;default:l.hasOwnProperty(o)||$(e,a,o,null,l,i)}for(u in l)if(o=l[u],i=t[u],l.hasOwnProperty(u)&&(o!=null||i!=null))switch(u){case"value":o!==i&&(j=!0),c=o;break;case"defaultValue":o!==i&&(j=!0),f=o;break;case"multiple":o!==i&&(j=!0),n=o;default:o!==i&&$(e,a,u,o,l,i)}a=f,t=n,l=v,c!=null?hu(e,!!t,c,!1):!!l!=!!t&&(a!=null?hu(e,!!t,a,!0):hu(e,!!t,t?[]:"",!1));return;case"textarea":v=c=null;for(f in t)if(u=t[f],t.hasOwnProperty(f)&&u!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:$(e,a,f,null,l,u)}for(n in l)if(u=l[n],o=t[n],l.hasOwnProperty(n)&&(u!=null||o!=null))switch(n){case"value":u!==o&&(j=!0),c=u;break;case"defaultValue":u!==o&&(j=!0),v=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(b(91));break;default:u!==o&&$(e,a,n,u,l,o)}Mm(e,c,v);return;case"option":for(var S in t)if(c=t[S],t.hasOwnProperty(S)&&c!=null&&!l.hasOwnProperty(S))switch(S){case"selected":e.selected=!1;break;default:$(e,a,S,null,l,c)}for(i in l)if(c=l[i],v=t[i],l.hasOwnProperty(i)&&c!==v&&(c!=null||v!=null))switch(i){case"selected":c!==v&&(j=!0),e.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:$(e,a,i,c,l,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in t)c=t[x],t.hasOwnProperty(x)&&c!=null&&!l.hasOwnProperty(x)&&$(e,a,x,null,l,c);for(d in l)if(c=l[d],v=t[d],l.hasOwnProperty(d)&&c!==v&&(c!=null||v!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(b(137,a));break;default:$(e,a,d,c,l,v)}return;default:if(zr(a)){for(var w in t)c=t[w],t.hasOwnProperty(w)&&c!==void 0&&!l.hasOwnProperty(w)&&vr(e,a,w,void 0,l,c);for(m in l)c=l[m],v=t[m],!l.hasOwnProperty(m)||c===v||c===void 0&&v===void 0||vr(e,a,m,c,l,v);return}}for(var p in t)c=t[p],t.hasOwnProperty(p)&&c!=null&&!l.hasOwnProperty(p)&&$(e,a,p,null,l,c);for(L in l)c=l[L],v=t[L],!l.hasOwnProperty(L)||c===v||c==null&&v==null||$(e,a,L,c,l,v)}function Up(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function w0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],o=u.transferSize,n=u.initiatorType,f=u.duration;if(o&&f&&Up(n)){for(n=0,f=u.responseEnd,l+=1;l<t.length;l++){var i=t[l],d=i.startTime;if(d>f)break;var m=i.transferSize,L=i.initiatorType;m&&Up(L)&&(i=i.responseEnd,n+=m*(i<f?1:(f-d)/(i-d)))}if(--l,a+=8*(o+n)/(u.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var gr=null,hr=null;function Bo(e){return e.nodeType===9?e:e.ownerDocument}function qp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Bg(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Ng(e,a,t,l){return t=Bo(t).createElement(e),t[He]=l,t[ca]=a,Ve(t,e,a),Ee(t),t}function xr(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var cs=null;function T0(){var e=window.event;return e&&e.type==="popstate"?e===cs?!1:(cs=e,!0):(cs=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,A0=typeof clearTimeout=="function"?clearTimeout:void 0,Hp=typeof Promise=="function"?Promise:void 0,_p=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,k0=typeof queueMicrotask=="function"?queueMicrotask:typeof Hp<"u"?function(e){return Hp.resolve(null).then(e).catch(M0)}:hd;function M0(e){setTimeout(function(){throw e})}function fl(e){return e==="head"}function Gp(e,a){var t=a,l=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(u),qu(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")ms(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,ms(t);for(var o=t.firstChild;o;){var n=o.nextSibling,f=o.nodeName;o[Po]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&o.rel.toLowerCase()==="stylesheet"||t.removeChild(o),o=n}}else t==="body"&&ms(e.ownerDocument.body);t=u}while(t);qu(a)}function Fp(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function Ug(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var u=l=0;u<a.length;u++){var o=a[u];0<o.width&&0<o.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function qg(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Hg(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Lr(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Hg(a,t,e)}function D0(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return Hg(a,t,e)}function z0(e){return e.documentElement.clientHeight}function R0(e){this.addEventListener("load",e),this.addEventListener("error",e)}function O0(e,a,t,l,u,o,n,f,i){var d=a.nodeType===9?a:a.ownerDocument;try{var m=d.startViewTransition({update:function(){var c=d.defaultView,v=c.navigation&&c.navigation.transition,S=d.fonts.status;l();var x=[];if(S==="loaded"&&(z0(d),d.fonts.status==="loading"&&x.push(d.fonts.ready)),S=x.length,e!==null)for(var w=e.suspenseyImages,p=0,s=0;s<w.length;s++){var g=w[s];if(!g.complete){var y=g.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<c.innerHeight&&y.left<c.innerWidth){if(p+=Jg(g),p>cf){x.length=S;break}g=new Promise(R0.bind(g)),x.push(g)}}}if(0<x.length)return c=Promise.race([Promise.all(x),new Promise(function(h){return setTimeout(h,500)})]).then(u,u),(v?Promise.allSettled([v.finished,c]):c).then(o,o);if(u(),v)return v.finished.then(o,o);o()},types:t});d.__reactViewTransition=m;var L=[];return m.ready.then(function(){for(var c=d.documentElement.getAnimations({subtree:!0}),v=0;v<c.length;v++){var S=c[v],x=S.effect,w=x.pseudoElement;if(w!=null&&w.startsWith("::view-transition")){L.push(S),S=x.getKeyframes();for(var p=w=void 0,s=!0,g=0;g<S.length;g++){var y=S[g],h=y.width;if(w===void 0)w=h;else if(w!==h){s=!1;break}if(h=y.height,p===void 0)p=h;else if(p!==h){s=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}s&&w!==void 0&&p!==void 0&&(x.setKeyframes(S),s=getComputedStyle(x.target,x.pseudoElement),s.width!==w||s.height!==p)&&(s=S[0],s.width=w,s.height=p,s=S[S.length-1],s.width=w,s.height=p,x.setKeyframes(S))}}n()},function(c){d.__reactViewTransition===m&&(d.__reactViewTransition=null);try{if(typeof c=="object"&&c!==null)switch(c.name){case"InvalidStateError":(c.message==="View transition was skipped because document visibility state is hidden."||c.message==="Skipping view transition because document visibility state has become hidden."||c.message==="Skipping view transition because viewport size changed."||c.message==="Transition was aborted because of invalid state")&&(c=null)}c!==null&&i(c)}finally{l(),u(),n()}}),m.finished.finally(function(){for(var c=0;c<L.length;c++)L[c].cancel();d.__reactViewTransition===m&&(d.__reactViewTransition=null),f()}),m}catch{return l(),u(),n(),null}}function xl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}xl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:ie({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};xl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],u=0;u<t.length;u++){var o=t[u].effect;o!==null&&o.target===e&&o.pseudoElement===a&&l.push(t[u])}return l};xl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function _g(e){return{name:e,group:new xl("group",e),imagePair:new xl("image-pair",e),old:new xl("old",e),new:new xl("new",e)}}function wa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}wa.prototype.addEventListener=function(e,a,t){var l=null,u=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(Gg(o,e,a,t)===-1){var n=this,f=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(i){n.removeEventListener(e,a,t),typeof a=="function"?a.call(this,i):a.handleEvent(i)}),l!==null&&(u=n.removeEventListener.bind(n,e,a,t),l.addEventListener("abort",u,{once:!0}),u=l.removeEventListener.bind(l,"abort",u)),l=Eu(t),o.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:f,cleanup:u}),da(this._fragmentFiber.child,!1,E0,e,f,l)}this._eventListeners=o}};function E0(e,a,t,l){return De(e).addEventListener(a,t,l),!1}wa.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=Gg(l,e,a,t),a!==-1)){var u=l[a];t=u.attachedListener;var o=u.cleanup;u=Eu(u.optionsOrUseCapture),da(this._fragmentFiber.child,!1,B0,e,t,u),l.splice(a,1),o!==null&&o()}};function B0(e,a,t,l){return De(e).removeEventListener(a,t,l),!1}function Eu(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Vp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gg(e,a,t,l){if(e.length===0)return-1;l=Vp(l);for(var u=0;u<e.length;u++){var o=e[u];if(o.type===a&&o.listener===t&&Vp(o.optionsOrUseCapture)===l)return u}return-1}wa.prototype.dispatchEvent=function(e){var a=Rl(this._fragmentFiber);if(a===null)return!0;a=De(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var u=0;u<t.length;u++){var o=t[u];l.addEventListener(o.type,o.attachedListener,Eu(o.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(u=0;u<t.length;u++)o=t[u],l.removeEventListener(o.type,o.attachedListener,Eu(o.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)};wa.prototype.focus=function(e){da(this._fragmentFiber.child,!0,Fg,e,void 0,void 0)};function Fg(e,a){return e.tag===6?!1:(e=De(e),j0(e,a))}wa.prototype.focusLast=function(e){var a=[];da(this._fragmentFiber.child,!0,xd,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Fg(a[t],e);t--);};function xd(e,a){return a.push(e),!1}wa.prototype.blur=function(){var e=Rl(this._fragmentFiber);e!==null&&(e=De(e),e=Bo(e).activeElement,e!==null&&da(this._fragmentFiber.child,!1,N0,e,void 0,void 0))};function N0(e,a){return e.tag===6?!1:(e=De(e),e===a||e.contains(a)?(a.blur(),!0):!1)}wa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),da(this._fragmentFiber.child,!1,U0,e,void 0,void 0)};function U0(e,a){return e.tag===6||(e=De(e),a.observe(e)),!1}wa.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),da(this._fragmentFiber.child,!1,q0,e,void 0,void 0);for(var t=a=0;t<Xa.length;t++){var l=Xa[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Xa[a++]=l}Xa.length=a}};function q0(e,a){return e.tag===6||(e=De(e),a.unobserve(e)),!1}var Xa=[],ps=!1;function H0(e,a,t){Xa.push({fragmentInstance:e,observer:a,instance:t}),ps||(ps=!0,Q0(function(){ps=!1;var l=Xa;Xa=[];for(var u=0;u<l.length;u++){var o=l[u];o.observer.unobserve(o.instance)}}))}wa.prototype.getClientRects=function(){var e=[];return da(this._fragmentFiber.child,!1,_0,e,void 0,void 0),e};function _0(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=De(e),a.push.apply(a,e.getClientRects());return!1}wa.prototype.getRootNode=function(e){var a=Rl(this._fragmentFiber);return a===null?this:De(a).getRootNode(e)};wa.prototype.compareDocumentPosition=function(e){var a=Rl(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];da(this._fragmentFiber.child,!1,xd,t,void 0,void 0);var l=De(a);if(t.length===0){if(t=l,Cc(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var u=l=t.compareDocumentPosition(e);return t===e?u=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=rm(a)[1],t===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=De(t).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=De(t[0]),u=De(t[t.length-1]);var o=Cc(this._fragmentFiber)?a.parentElement:l;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var n=a.compareDocumentPosition(e),f=u.compareDocumentPosition(e),i=n&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&o&&n&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||o&&u===e||i||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!o&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:n,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||G0(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function G0(e,a,t,l,u){var o=hl(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){t=!0;break e}o=o.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=u.ownerDocument,u===o||u===o.documentElement||u===o.body;e:{for(o=a,a=Rl(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===t)&&(a=gs(t,o,bc),a===null?a=!1:(da(a,!0,hx,o,t),o=uu,uu=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===l)&&(a=gs(l,o,bc),a===null?a=!1:(da(a,!0,xx,o,l),o=uu,vs=uu=null,a=o!==null)),a):!1}function Pp(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}wa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(b(566));var a=[];da(this._fragmentFiber.child,!1,xd,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=rm(this._fragmentFiber);if(l=t?l[1]||l[0]||Rl(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=De(l),Pp(e,t);return}if(l=De(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var u=a[l];u.tag===6?(u=De(u),Pp(u,t)):De(u).scrollIntoView(e),l+=t?-1:1}};function F0(e,a){return e=De(e),Vg(e,a),!1}function Vg(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Pg(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.addEventListener(u.type,u.attachedListener,Eu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){for(var n=0,f=0;f<Xa.length;f++){var i=Xa[f];(i.fragmentInstance!==a||i.observer!==o||i.instance!==e)&&(Xa[n++]=i)}Xa.length=n,o.observe(e)}),Vg(e,a))}function V0(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.removeEventListener(u.type,u.attachedListener,Eu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){typeof o.rootMargin=="string"?H0(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function yr(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":yr(t),Xf(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function P0(e,a,t,l){for(;e.nodeType===1;){var u=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Po])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Na(e.nextSibling),e===null)break}return null}function X0(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Na(e.nextSibling),e===null))return null;return e}function Xg(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Na(e.nextSibling),e===null))return null;return e}function Sr(e){return e.data==="$?"||e.data==="$~"}function Ld(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Y0(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Na(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Cr=null;function Xp(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return Na(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Yp(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function j0(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function Q0(e){_p(function(){_p(function(a){return e(a)})})}function Yg(e,a,t){switch(a=Bo(t),e){case"html":if(e=a.documentElement,!e)throw Error(b(452));return e;case"head":if(e=a.head,!e)throw Error(b(453));return e;case"body":if(e=a.body,!e)throw Error(b(454));return e;default:throw Error(b(451))}}function jg(e,a,t){for(var l in t){var u=t[l];t.hasOwnProperty(l)&&u!=null&&$(e,a,l,null,b0,u)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ut&&(e.onclick=null),Xf(e)}function ms(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Xf(e)}var Ua=new Map,jp=new Set;function No(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var Mt=Z.d;Z.d={f:Z0,r:K0,D:J0,C:W0,L:$0,m:e1,X:t1,S:a1,M:l1};function Z0(){var e=Mt.f(),a=oi();return e||a}function K0(e){var a=_u(e);a!==null&&a.tag===5&&a.type==="form"?zv(a):Mt.r(e)}var Pu=typeof document>"u"?null:document;function Qg(e,a,t){var l=Pu;if(l&&typeof a=="string"&&a){var u=Oa(a);u='link[rel="'+e+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),jp.has(u)||(jp.add(u),e={rel:e,crossOrigin:t,href:a},l.querySelector(u)===null&&(a=l.createElement("link"),Ve(a,"link",e),Ee(a),l.head.appendChild(a)))}}function J0(e){Mt.D(e),Qg("dns-prefetch",e,null)}function W0(e,a){Mt.C(e,a),Qg("preconnect",e,a)}function $0(e,a,t){Mt.L(e,a,t);var l=Pu;if(l&&e&&a){var u='link[rel="preload"][as="'+Oa(a)+'"]';a==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+Oa(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+Oa(t.imageSizes)+'"]')):u+='[href="'+Oa(e)+'"]';var o=u;switch(a){case"style":o=Bu(e);break;case"script":o=Xu(e)}if(!(Ua.has(o)||(e=ie({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ua.set(o,e),l.querySelector(u)!==null||a==="style"&&l.querySelector(Ko(o))||a==="script"&&l.querySelector(Jo(o))))){var n=l.createElement("link");Ve(n,"link",e),a==="style"&&(n[Lf]=!0,n.onload=n.onerror=function(){bm(n)}),Ee(n),l.head.appendChild(n)}}}function e1(e,a){Mt.m(e,a);var t=Pu;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",u='link[rel="modulepreload"][as="'+Oa(l)+'"][href="'+Oa(e)+'"]',o=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Xu(e)}if(!Ua.has(o)&&(e=ie({rel:"modulepreload",href:e},a),Ua.set(o,e),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Jo(o)))return}l=t.createElement("link"),Ve(l,"link",e),Ee(l),t.head.appendChild(l)}}}function a1(e,a,t){Mt.S(e,a,t);var l=Pu;if(l&&e){var u=gu(l).hoistableStyles,o=Bu(e);a=a||"default";var n=u.get(o);if(!n){var f={loading:0,preload:null};if(n=l.querySelector(Ko(o)))f.loading=5;else{e=ie({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ua.get(o))&&yd(e,t);var i=n=l.createElement("link");Ee(i),Ve(i,"link",e),i._p=new Promise(function(d,m){i.onload=d,i.onerror=m}),i.addEventListener("load",function(){f.loading|=1}),i.addEventListener("error",function(){f.loading|=2}),f.loading|=4,rf(n,a,l)}n={type:"stylesheet",instance:n,count:1,state:f},u.set(o,n)}}}function t1(e,a){Mt.X(e,a);var t=Pu;if(t&&e){var l=gu(t).hoistableScripts,u=Xu(e),o=l.get(u);o||(o=t.querySelector(Jo(u)),o||(e=ie({src:e,async:!0},a),(a=Ua.get(u))&&Sd(e,a),o=t.createElement("script"),Ee(o),Ve(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function l1(e,a){Mt.M(e,a);var t=Pu;if(t&&e){var l=gu(t).hoistableScripts,u=Xu(e),o=l.get(u);o||(o=t.querySelector(Jo(u)),o||(e=ie({src:e,async:!0,type:"module"},a),(a=Ua.get(u))&&Sd(e,a),o=t.createElement("script"),Ee(o),Ve(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function Qp(e,a,t,l){var u=(u=Xt.current)?No(u):null;if(!u)throw Error(b(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Bu(t.href),a=gu(u).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Bu(t.href);var o=gu(u).hoistableStyles,n=o.get(e);if(n||(u=u.ownerDocument||u,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,n),(o=u.querySelector(Ko(e)))?o._p||(n.instance=o,n.state.loading=5):(o=Ua.get(e),o||(o={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ua.set(e,o)),u1(u,e,o,n.state))),a&&l===null)throw Error(b(528,""));return n}if(a&&l!==null)throw Error(b(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=Xu(t),a=gu(u).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,e))}}function Bu(e){return'href="'+Oa(e)+'"'}function Ko(e){return'link[rel="stylesheet"]['+e+"]"}function Zg(e){return ie({},e,{"data-precedence":e.precedence,precedence:null})}function u1(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Lf]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[Lf]=!0,a.onload=a.onerror=bm.bind(null,a),Ve(a,"link",t),Ee(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function Xu(e){return'[src="'+Oa(e)+'"]'}function Jo(e){return"script[async]"+e}function Zp(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+Oa(t.href)+'"]');if(l)return a.instance=l,Ee(l),l;var u=ie({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ee(l),Ve(l,"style",u),rf(l,t.precedence,e),a.instance=l;case"stylesheet":u=Bu(t.href);var o=e.querySelector(Ko(u));if(o)return a.state.loading|=4,a.instance=o,Ee(o),o;l=Zg(t),(u=Ua.get(u))&&yd(l,u),o=(e.ownerDocument||e).createElement("link"),Ee(o);var n=o;return n._p=new Promise(function(f,i){n.onload=f,n.onerror=i}),Ve(o,"link",l),a.state.loading|=4,rf(o,t.precedence,e),a.instance=o;case"script":return o=Xu(t.src),(u=e.querySelector(Jo(o)))?(a.instance=u,Ee(u),u):(l=t,(u=Ua.get(o))&&(l=ie({},t),Sd(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ee(u),Ve(u,"link",l),e.head.appendChild(u),a.instance=u);case"void":return null;default:throw Error(b(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,rf(l,t.precedence,e));return a.instance}function rf(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,o=u,n=0;n<l.length;n++){var f=l[n];if(f.dataset.precedence===a)o=f;else if(o!==u)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function yd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Sd(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var df=null;function Kp(e,a,t){if(df===null){var l=new Map,u=df=new Map;u.set(t,l)}else u=df,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),u=0;u<t.length;u++){var o=t[u];if(!(o[Po]||o[He]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var n=o.getAttribute(a)||"";n=e+n;var f=l.get(n);f?f.push(o):l.set(n,[o])}}return l}function br(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function o1(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Jp(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function Kg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Jg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Wp(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=Jg(a),e.suspenseyImages.push(a)),e=i1.bind(e),a.decode().then(e,e))}function n1(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=Bu(l.href),o=a.querySelector(Ko(u));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Uo.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=o,Ee(o);return}o=a.ownerDocument||a,l=Zg(l),(u=Ua.get(u))&&yd(l,u),o=o.createElement("link"),Ee(o);var n=o;n._p=new Promise(function(f,i){n.onload=f,n.onerror=i}),Ve(o,"link",l),t.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Uo.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var cf=0;function f1(e,a){return e.stylesheets&&e.count===0&&pf(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&pf(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&cf===0&&(cf=62500*w0());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&pf(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>cf?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Wg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)pf(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function Uo(){this.count--,Wg(this)}function i1(){this.imgCount--,Wg(this)}var Ff=null;function pf(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ff=new Map,a.forEach(s1,e),Ff=null,Uo.call(e))}function s1(e,a){if(!(a.state.loading&4)){var t=Ff.get(e);if(t)var l=t.get(null);else{t=new Map,Ff.set(e,t);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<u.length;o++){var n=u[o];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(t.set(n.dataset.precedence,n),l=n)}l&&t.set(null,l)}u=a.instance,n=u.getAttribute("data-precedence"),o=t.get(n)||l,o===l&&t.set(null,u),t.set(n,u),this.count++,l=Uo.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),o?o.parentNode.insertBefore(u,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),a.state.loading|=4}}var Nu={$$typeof:lt,Provider:null,Consumer:null,_currentValue:Ll,_currentValue2:Ll,_threadCount:0};function r1(e,a,t,l,u,o,n,f,i){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Fi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fi(0),this.hiddenUpdates=Fi(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=o,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.transitionTypes=null,this.incompleteTransitions=new Map}function $g(e,a,t,l,u,o,n,f,i,d,m,L){return e=new r1(e,a,t,n,i,d,m,L,f),a=1,o===!0&&(a|=24),o=sa(3,null,null,a),e.current=o,o.stateNode=e,a=Gr(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:l,isDehydrated:t,cache:a},Pr(o),e}function eh(e){return e?(e=cu,e):cu}function ah(e,a,t,l,u,o){u=eh(u),l.context===null?l.context=u:l.pendingContext=u,l=jt(a),l.payload={element:t},o=o===void 0?null:o,o!==null&&(l.callback=o),t=Qt(e,l,a),t!==null&&(ra(t,e,a),vo(t,e,a))}function $p(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Cd(e,a){$p(e,a),(e=e.alternate)&&$p(e,a)}function th(e){if(e.tag===13||e.tag===31){var a=Bl(e,67108864);a!==null&&ra(a,e,67108864),Cd(e,67108864)}}function em(e){if(e.tag===13||e.tag===31){var a=ba();a=Mr(a);var t=Bl(e,a);t!==null&&ra(t,e,a),Cd(e,a)}}var Uu=!0;function d1(e,a,t,l){var u=O.T;O.T=null;var o=Z.p;try{Z.p=2,bd(e,a,t,l)}finally{Z.p=o,O.T=u}}function c1(e,a,t,l){var u=O.T;O.T=null;var o=Z.p;try{Z.p=8,bd(e,a,t,l)}finally{Z.p=o,O.T=u}}function bd(e,a,t,l){if(Uu){var u=Ir(l);if(u===null)ds(e,a,l,Vf,t),am(e,l);else if(m1(u,e,a,t,l))l.stopPropagation();else if(am(e,l),a&4&&-1<p1.indexOf(e)){for(;u!==null;){var o=_u(u);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var n=ml(o.pendingLanes);if(n!==0){var f=o;for(f.pendingLanes|=2,f.entangledLanes|=2;n;){var i=1<<31-Ca(n);f.entanglements[1]|=i,n&=~i}dt(o),(Q&6)===0&&(Uf=ya()+500,Zo(0,!1))}}break;case 31:case 13:f=Bl(o,2),f!==null&&ra(f,o,2),oi(),Cd(o,2)}if(o=Ir(l),o===null&&ds(e,a,l,Vf,t),o===u)break;u=o}u!==null&&l.stopPropagation()}else ds(e,a,l,null,t)}}function Ir(e){return e=Rr(e),Id(e)}var Vf=null;function Id(e){if(Vf=null,e=hl(e),e!==null){var a=_o(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=fm(a),e!==null)return e;e=null}else if(t===31){if(e=im(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Vf=e,null}function lh(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ax()){case mm:return 2;case vm:return 8;case xf:case kx:return 32;case gm:return 268435456;default:return 32}default:return 32}}var wr=!1,Wt=null,$t=null,el=null,qo=new Map,Ho=new Map,qt=[],p1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function am(e,a){switch(e){case"focusin":case"focusout":Wt=null;break;case"dragenter":case"dragleave":$t=null;break;case"mouseover":case"mouseout":el=null;break;case"pointerover":case"pointerout":qo.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(a.pointerId)}}function lo(e,a,t,l,u,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:o,targetContainers:[u]},a!==null&&(a=_u(a),a!==null&&th(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,u!==null&&a.indexOf(u)===-1&&a.push(u),e)}function m1(e,a,t,l,u){switch(a){case"focusin":return Wt=lo(Wt,e,a,t,l,u),!0;case"dragenter":return $t=lo($t,e,a,t,l,u),!0;case"mouseover":return el=lo(el,e,a,t,l,u),!0;case"pointerover":var o=u.pointerId;return qo.set(o,lo(qo.get(o)||null,e,a,t,l,u)),!0;case"gotpointercapture":return o=u.pointerId,Ho.set(o,lo(Ho.get(o)||null,e,a,t,l,u)),!0}return!1}function uh(e){var a=hl(e.target);if(a!==null){var t=_o(a);if(t!==null){if(a=t.tag,a===13){if(a=fm(t),a!==null){e.blockedOn=a,Ac(e.priority,function(){em(t)});return}}else if(a===31){if(a=im(t),a!==null){e.blockedOn=a,Ac(e.priority,function(){em(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function mf(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Ir(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);ks=l,t.target.dispatchEvent(l),ks=null}else return a=_u(t),a!==null&&th(a),e.blockedOn=t,!1;a.shift()}return!0}function tm(e,a,t){mf(e)&&t.delete(a)}function v1(){wr=!1,Wt!==null&&mf(Wt)&&(Wt=null),$t!==null&&mf($t)&&($t=null),el!==null&&mf(el)&&(el=null),qo.forEach(tm),Ho.forEach(tm)}function jn(e,a){e.blockedOn===a&&(e.blockedOn=null,wr||(wr=!0,ze.unstable_scheduleCallback(ze.unstable_NormalPriority,v1)))}var Qn=null;function lm(e){Qn!==e&&(Qn=e,ze.unstable_scheduleCallback(ze.unstable_NormalPriority,function(){Qn===e&&(Qn=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],u=e[a+2];if(typeof l!="function"){if(Id(l||t)===null)continue;break}var o=_u(t);o!==null&&(e.splice(a,3),a-=3,Ps(o,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function qu(e){function a(i){return jn(i,e)}Wt!==null&&jn(Wt,e),$t!==null&&jn($t,e),el!==null&&jn(el,e),qo.forEach(a),Ho.forEach(a);for(var t=0;t<qt.length;t++){var l=qt[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<qt.length&&(t=qt[0],t.blockedOn===null);)uh(t),t.blockedOn===null&&qt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],o=t[l+1],n=u[ca]||null;if(typeof o=="function")n||lm(t);else if(n){var f=null;if(o&&o.hasAttribute("formAction")){if(u=o,n=o[ca]||null)f=n.formAction;else if(Id(u)!==null)continue}else f=n.action;typeof f=="function"?t[l+1]=f:(t.splice(l,3),l-=3),lm(t)}}}function oh(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(n){return u=n})},focusReset:"manual",scroll:"manual"})}function a(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),u!==null&&(u(),u=null)}}}function wd(e){this._internalRoot=e}ii.prototype.render=wd.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(b(409));var t=a.current,l=ba();ah(t,l,e,a,null,null)};ii.prototype.unmount=wd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;ah(e.current,2,null,e,null,null),oi(),a[Hu]=null}};function ii(e){this._internalRoot=e}ii.prototype.unstable_scheduleHydration=function(e){if(e){var a=Cm();e={blockedOn:null,target:e,priority:a};for(var t=0;t<qt.length&&a!==0&&a<qt[t].priority;t++);qt.splice(t,0,e),t===0&&uh(e)}};var um=om.version;if(um!=="19.3.1")throw Error(b(527,um,"19.3.1"));Z.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(b(188)):(e=Object.keys(e).join(","),Error(b(268,e)));return e=gx(a),e=e!==null?sm(e):null,e=e===null?null:e.stateNode,e};var g1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(uo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!uo.isDisabled&&uo.supportsFiber))try{Go=uo.inject(g1),Sa=uo}catch{}var uo;si.createRoot=function(e,a){if(!nm(e))throw Error(b(299));var t=!1,l="",u=Hv,o=_v,n=Gv;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError)),a=$g(e,1,!1,null,null,t,l,null,u,o,n,oh),e[Hu]=a.current,gd(e),new wd(a)};si.hydrateRoot=function(e,a,t){if(!nm(e))throw Error(b(299));var l=!1,u="",o=Hv,n=_v,f=Gv,i=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(i=t.formState)),a=$g(e,1,!0,a,t??null,l,u,i,o,n,f,oh),a.context=eh(null),t=a.current,l=ba(),l=Mr(l),u=jt(l),u.callback=null,Qt(t,u,l),t=l,a.current.lanes=t,Vo(a,t),dt(a),e[Hu]=a.current,gd(e),new ii(a)};si.version="19.3.1"});var sh=Ka((N1,ih)=>{"use strict";function fh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fh)}catch(e){console.error(e)}}fh(),ih.exports=nh()});var mh=Ka(ci=>{"use strict";var h1=Symbol.for("react.transitional.element"),x1=Symbol.for("react.fragment");function ph(e,a,t){var l=null;if(t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),"key"in a){t={};for(var u in a)u!=="key"&&(t[u]=a[u])}else t=a;return a=t.ref,{$$typeof:h1,type:e,key:l,ref:a!==void 0?a:null,props:t}}ci.Fragment=x1;ci.jsx=ph;ci.jsxs=ph});var xe=Ka((KS,vh)=>{"use strict";vh.exports=mh()});var Eh=G($e(),1),Bh=G(sh(),1);var z=G($e(),1);var dl=G($e(),1);var di=G($e());var rh=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ri=(...e)=>e.filter((a,t,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===t).join(" ").trim();var Wo=G($e());var dh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var ch=(0,Wo.forwardRef)(({color:e="currentColor",size:a=24,strokeWidth:t=2,absoluteStrokeWidth:l,className:u="",children:o,iconNode:n,...f},i)=>(0,Wo.createElement)("svg",{ref:i,...dh,width:a,height:a,stroke:e,strokeWidth:l?Number(t)*24/Number(a):t,className:ri("lucide",u),...f},[...n.map(([d,m])=>(0,Wo.createElement)(d,m)),...Array.isArray(o)?o:[o]]));var M=(e,a)=>{let t=(0,di.forwardRef)(({className:l,...u},o)=>(0,di.createElement)(ch,{ref:o,iconNode:a,className:ri(`lucide-${rh(e)}`,l),...u}));return t.displayName=`${e}`,t};var $o=M("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var Ul=M("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var en=M("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var ql=M("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var an=M("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Yu=M("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var Hl=M("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var tn=M("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var ln=M("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var un=M("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var on=M("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var il=M("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var _l=M("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var Gl=M("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var nn=M("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);var qa=M("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var fn=M("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var Xe=M("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var sn=M("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var rn=M("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var dn=M("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Fl=M("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var cn=M("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var Vl=M("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var Pl=M("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var pn=M("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var mn=M("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var Ha=M("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var vn=M("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var sl=M("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var rl=M("SquareActivity",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7",key:"15hlnc"}]]);var gn=M("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var hn=M("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var xn=M("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var Xl=M("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var Yl=M("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var _a=M("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var Ta=G(xe(),1);function gh({task:e,busy:a,error:t,onConfirm:l,onClose:u}){let o=(0,dl.useId)(),n=(0,dl.useId)(),f=(0,dl.useRef)(null),i=(0,dl.useRef)(null);return(0,dl.useEffect)(()=>{let d=document.activeElement;return i.current?.focus(),()=>{d?.isConnected&&d.focus()}},[]),(0,Ta.jsx)("div",{className:"vf-dialog-backdrop",onClick:d=>{d.target===d.currentTarget&&!a&&u()},children:(0,Ta.jsxs)("div",{ref:f,className:"vf-delete-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":o,"aria-describedby":n,"aria-busy":a,onKeyDown:d=>{if(d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),a||u()),d.key==="Tab"){let m=[...f.current?.querySelectorAll("button:not(:disabled)")??[]];if(!m.length){d.preventDefault();return}let L=m[0],c=m[m.length-1];d.shiftKey&&document.activeElement===L?(d.preventDefault(),c.focus()):!d.shiftKey&&document.activeElement===c&&(d.preventDefault(),L.focus())}},children:[(0,Ta.jsx)("h3",{id:o,children:"\u5220\u9664\u4EFB\u52A1\uFF1F"}),(0,Ta.jsx)("p",{className:"vf-delete-task-name",children:e.title||e.goal||"\u672A\u547D\u540D\u4EFB\u52A1"}),(0,Ta.jsx)("p",{id:n,children:"\u5C06\u5148\u7EC8\u6B62\u6B64\u4EFB\u52A1\u53CA\u5176\u5173\u8054 Agent \u4F1A\u8BDD\uFF0C\u518D\u4ECE\u4EFB\u52A1\u5217\u8868\u79FB\u9664\u3002\u62A5\u544A\u548C\u8BC1\u636E\u4FDD\u7559\u5728\u4EFB\u52A1\u6839\u76EE\u5F55\u7684 .trash \u56DE\u6536\u76EE\u5F55\u4E2D\u3002\u76EE\u6807\u5DE5\u4F5C\u533A\u548C\u4F1A\u8BDD\u5386\u53F2\u4F1A\u4FDD\u7559\u3002"}),t&&(0,Ta.jsx)("p",{className:"vf-delete-error",role:"alert",children:t}),(0,Ta.jsxs)("div",{className:"vf-dialog-actions",children:[(0,Ta.jsx)("button",{ref:i,disabled:a,onClick:u,children:"\u53D6\u6D88"}),(0,Ta.jsxs)("button",{className:"vf-danger-button",disabled:a,onClick:l,children:[a?(0,Ta.jsx)(Xe,{size:13,className:"vf-spin"}):(0,Ta.jsx)(Xl,{size:13}),a?"\u6B63\u5728\u7EC8\u6B62\u5E76\u5220\u9664\u2026":t?"\u91CD\u8BD5\u5220\u9664":"\u5220\u9664\u4EFB\u52A1"]})]})]})})}function Td(e){let a=`task:${e.taskId}`,t=[{id:a,kind:"goal",title:e.title||e.goal,status:e.status,raw:null,x:0,y:0},...e.intents.map(x=>({id:x.id,kind:"intent",title:x.summary,status:x.status,raw:x,x:0,y:0})),...e.facts.map(x=>({id:x.id,kind:"fact",title:x.summary,status:x.confidence||"observed",raw:x,x:0,y:0})),...e.findings.map(x=>({id:x.id,kind:"finding",title:x.title,status:x.status,raw:x,x:0,y:0}))],l=new Set(t.map(x=>x.id)),u=[],o=(x,w,p)=>{x!==w&&l.has(x)&&l.has(w)&&!u.some(s=>s.source===x&&s.target===w)&&u.push({source:x,target:w,label:p})};for(let x of e.intents){x.parentIds?.length||o(a,x.id,"\u89C4\u5212");for(let w of x.parentIds??[])o(w,x.id,"\u6D3E\u751F")}for(let x of e.facts)x.intentId&&o(x.intentId,x.id,"\u4EA7\u51FA");for(let x of e.findings)x.intentId&&o(x.intentId,x.id,"\u53D1\u73B0");let n=new Set(e.facts.map(x=>x.id));for(let x of e.findings)for(let w of x.factIds??[])n.has(w)&&o(w,x.id,"\u652F\u6491");for(let x of e.edges??[])o(x.src??x.source??"",x.dst??x.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[x.rel??""]??x.rel??"\u5173\u8054");let f=new Map,i=(x,w)=>{if(f.has(x))return f.get(x);if(w.has(x))return 0;let p=new Set(w).add(x),s=u.filter(y=>y.target===x&&!p.has(y.source)),g=s.length?Math.max(...s.map(y=>i(y.source,p)))+1:0;return f.set(x,g),g};t.forEach(x=>i(x.id,new Set));let d=Math.max(0,...f.values());t.filter(x=>x.kind==="finding"&&!u.some(w=>w.source===x.id||w.target===x.id)).forEach(x=>f.set(x.id,d+1));let m=new Map;t.forEach(x=>{let w=f.get(x.id)??0;m.set(w,[...m.get(w)??[],x])});let c=140+(Math.max(1,...[...m.values()].map(x=>x.length))-1)*120,v=new Map(t.map(x=>[x.id,x])),S=x=>{let w=u.filter(p=>p.target===x.id).map(p=>v.get(p.source));return w.length?w.reduce((p,s)=>p+s.y+92/2,0)/w.length:c/2};return[...m].sort(([x],[w])=>x-w).forEach(([x,w])=>{w.sort((p,s)=>S(p)-S(s)),w.forEach((p,s)=>{p.x=24+x*232,p.y=(c-(92+(w.length-1)*120))/2+s*120})}),{nodes:t,edges:u,width:216+Math.max(0,...m.keys())*232,height:c}}function hh(e,a){let t=new Set,l=(u,o)=>{let n=new Set([u]),f=[u];for(;f.length;){let i=f.shift();for(let d of a){if(d[o]!==i)continue;let m=d[o==="source"?"target":"source"];n.has(m)||(n.add(m),t.add(m),f.push(m))}}};return e&&(t.add(e),l(e,"source"),l(e,"target")),t}var Qa=G($e(),1);var ct=G($e(),1);var ae=G(xe(),1);function xh({source:e,artifactDir:a,onSaved:t}){let[l,u]=(0,ct.useState)(null),[o,n]=(0,ct.useState)(""),[f,i]=(0,ct.useState)(!0),[d,m]=(0,ct.useState)(!1),[L,c]=(0,ct.useState)(""),[v,S]=(0,ct.useState)(""),[x,w]=(0,ct.useState)(0);(0,ct.useEffect)(()=>{let y=new AbortController,h=!0;return i(!0),c(""),e.settings(y.signal).then(I=>{h&&(u(I),n(I.storageDir))}).catch(I=>{h&&c(I.message)}).finally(()=>{h&&i(!1)}),()=>{h=!1,y.abort()}},[e,x]);let p=async()=>{m(!0),c(""),S("");try{let y=await e.saveSettings(o.trim());u(y),n(y.storageDir),S(e.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),t()}catch(y){c(y.message)}finally{m(!1)}},s=o.includes("\\")?"\\":"/",g=o.trim()?`${o.trim().replace(/[\\/]+$/,"")}${s}tasks${s}<task-id>`:"\u2014";return(0,ae.jsxs)("div",{className:"vf-settings-form",children:[(0,ae.jsx)("div",{className:"vf-settings-section-head",children:(0,ae.jsx)("h3",{children:"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E"})}),f?(0,ae.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"}):l&&(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("label",{className:"vf-settings-label",children:["\u5B58\u50A8\u6839\u76EE\u5F55",(0,ae.jsxs)("span",{className:"vf-settings-path-field",children:[(0,ae.jsx)(Gl,{size:15,"aria-hidden":"true"}),(0,ae.jsx)("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:o,disabled:d,onChange:y=>{n(y.target.value),S(""),c("")}})]})]}),(0,ae.jsxs)("dl",{className:"vf-settings-paths",children:[(0,ae.jsxs)("div",{children:[(0,ae.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u76EE\u5F55"}),(0,ae.jsx)("dd",{children:(0,ae.jsx)("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84",children:g})})]}),a&&(0,ae.jsxs)("div",{children:[(0,ae.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"}),(0,ae.jsx)("dd",{children:(0,ae.jsx)("code",{children:a})})]})]}),(0,ae.jsx)("p",{className:"vf-settings-hint",children:"\u4FDD\u5B58\u65F6\u68C0\u67E5\u76EE\u5F55\u5199\u5165\u6743\u9650\uFF0C\u53D8\u66F4\u4EC5\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,ae.jsxs)("div",{className:"vf-settings-actions",children:[(0,ae.jsx)("button",{type:"button",className:"vf-settings-button",disabled:d||o===l.defaultDir,onClick:()=>{n(l.defaultDir),S(""),c("")},children:"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"}),(0,ae.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:p,disabled:d||!o.trim()||o.trim()===l.storageDir,children:d?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"})]})]}),L&&(0,ae.jsxs)("div",{role:"alert",className:"vf-settings-error",children:[L,!l&&(0,ae.jsx)("button",{type:"button",className:"vf-settings-link",onClick:()=>w(y=>y+1),children:"\u91CD\u65B0\u8BFB\u53D6"})]}),v&&(0,ae.jsx)("p",{role:"status",className:"vf-settings-success",children:v})]})}var Ne=G($e(),1),ue=G(xe(),1),Lh=e=>e===null?"\u4E0D\u8BBE\u4E0A\u9650":e===void 0?"\u2014":String(e);function yh({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,Ne.useState)(!0),[n,f]=(0,Ne.useState)(3),[i,d]=(0,Ne.useState)(!1),[m,L]=(0,Ne.useState)("3"),[c,v]=(0,Ne.useState)(!1),[S,x]=(0,Ne.useState)(!1),w=(0,Ne.useRef)(!1),[p,s]=(0,Ne.useState)(""),[g,y]=(0,Ne.useState)(""),[h,I]=(0,Ne.useState)(0),[C,A]=(0,Ne.useState)(!1),k=(0,Ne.useRef)(null),D=(0,Ne.useRef)(!1);k.current?.taskId!==a&&(k.current=null),t?.taskId===a&&(k.current=t);let R=k.current,J=!!R&&!["done","cancelled"].includes(R.status),Ie=V=>{d(V===null),L(String(V===null?3:V))};(0,Ne.useEffect)(()=>{let V=!0,Le=new AbortController;return o(!0),A(!1),s(""),y(""),v(!1),D.current=!1,e.settings(Le.signal).then(oa=>{if(!V)return;let B=oa.defaultWorkerLimit===void 0?3:oa.defaultWorkerLimit;f(B);let se=k.current,Ue=se&&!["done","cancelled"].includes(se.status)&&se.workerLimit!==void 0?se.workerLimit:B;Ie(Ue),D.current=!!se,A(!0)}).catch(oa=>{V&&s(oa.message)}).finally(()=>{V&&o(!1)}),()=>{V=!1,Le.abort()}},[e,a,h]),(0,Ne.useEffect)(()=>{!C||c||D.current||!R||(J&&R.workerLimit!==void 0&&Ie(R.workerLimit),D.current=!0)},[C,c,R,J]);let je=i||/^[1-9]\d*$/.test(m)&&Number.isSafeInteger(Number(m)),Qe=i?null:Number(m),pa=Qe!==n||J&&R?.workerLimit!==Qe,ke=()=>{v(!0),y(""),s("")},Y=async()=>{if(!(!je||w.current)){w.current=!0,x(!0),s(""),y("");try{let V=await e.configureWorkers(J?R.taskId:null,Qe);f(V.defaultWorkerLimit),v(!1),y(e.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":V.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),l()}catch(V){s(V.message)}finally{w.current=!1,x(!1)}}};return(0,ue.jsxs)("div",{className:"vf-settings-form",children:[(0,ue.jsx)("div",{className:"vf-settings-section-head",children:(0,ue.jsx)("h3",{children:"Worker \u5E76\u53D1\u4E0A\u9650"})}),u?(0,ue.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"}):C?(0,ue.jsxs)(ue.Fragment,{children:[(0,ue.jsxs)("dl",{className:"vf-settings-values",children:[R&&(0,ue.jsxs)("div",{children:[(0,ue.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,ue.jsx)("dd",{children:Lh(R.workerLimit)})]}),(0,ue.jsxs)("div",{children:[(0,ue.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,ue.jsx)("dd",{children:Lh(n)})]})]}),(0,ue.jsxs)("div",{className:"vf-settings-worker-controls",children:[(0,ue.jsxs)("label",{className:"vf-settings-label",children:["\u5E76\u53D1\u6570\u91CF",(0,ue.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:i?"":m,placeholder:"\u2014",disabled:S||i,onChange:V=>{L(V.target.value),ke()}})]}),(0,ue.jsxs)("label",{className:"vf-settings-switch",children:[(0,ue.jsx)("input",{type:"checkbox",role:"switch",checked:i,disabled:S,onChange:V=>{d(V.target.checked),ke()}}),"\u4E0D\u8BBE\u4E0A\u9650"]})]}),(0,ue.jsx)("p",{className:"vf-settings-hint",children:J?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),c&&!je&&(0,ue.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"}),(0,ue.jsx)("div",{className:"vf-settings-actions",children:(0,ue.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:Y,disabled:S||!je||!pa,children:S?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"})})]}):null,p&&(0,ue.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[p,(0,ue.jsx)("button",{type:"button",className:"vf-settings-link",onClick:C?Y:()=>I(V=>V+1),disabled:S||C&&!je,children:C?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),g&&(0,ue.jsx)("p",{className:"vf-settings-success",role:"status",children:g})]})}var be=G($e(),1);var oe=G(xe(),1),pi={planner:null,worker:null,verifier:null,builder:null},Sh=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function ju(e){return{planner:e?.planner||null,worker:e?.worker||null,verifier:e?.verifier||null,builder:e?.builder||null}}function Ch(e,a){return e.planner===a.planner&&e.worker===a.worker&&e.verifier===a.verifier&&e.builder===a.builder}function bh({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,be.useState)(!0),[n,f]=(0,be.useState)(!1),[i,d]=(0,be.useState)({available:!1,defaultModel:null,models:[]}),[m,L]=(0,be.useState)(pi),[c,v]=(0,be.useState)(pi),[S,x]=(0,be.useState)(!1),[w,p]=(0,be.useState)(!1),[s,g]=(0,be.useState)(""),[y,h]=(0,be.useState)(""),[I,C]=(0,be.useState)(0),A=(0,be.useRef)(!1),k=(0,be.useRef)(null),D=(0,be.useRef)(!1);k.current?.taskId!==a&&(k.current=null),t?.taskId===a&&(k.current=t);let R=k.current,J=!!R&&!["done","cancelled"].includes(R.status);(0,be.useEffect)(()=>{let B=!0,se=new AbortController;return o(!0),f(!1),g(""),h(""),x(!1),D.current=!1,Promise.all([e.settings(se.signal),e.models(se.signal)]).then(([Ue,Ze])=>{if(!B)return;let Za=ju(Ue.defaultRoleModels);d(Ze),L(Za);let Ga=k.current,Dt=Ga&&!["done","cancelled"].includes(Ga.status)&&Ga.roleModels?ju(Ga.roleModels):Za;v(Dt),D.current=!!Ga,f(!0)}).catch(Ue=>{B&&g(Ue.message)}).finally(()=>{B&&o(!1)}),()=>{B=!1,se.abort()}},[e,a,I]),(0,be.useEffect)(()=>{!n||S||D.current||!R||(J&&R.roleModels&&v(ju(R.roleModels)),D.current=!0)},[n,S,R,J]);let Ie=(0,be.useMemo)(()=>{let B=new Map;for(let se of i.models){let Ue=se.provider,Ze=B.get(Ue);Ze||(Ze={label:se.providerName||se.provider,items:[]},B.set(Ue,Ze)),Ze.items.push(se)}return[...B.entries()]},[i.models]),je=(0,be.useMemo)(()=>new Set(i.models.map(B=>B.value)),[i.models]),Qe=R?.roleModels?ju(R.roleModels):pi,pa=!Ch(c,m)||J&&!Ch(c,Qe),ke=Sh.some(B=>c[B.key]!==null),Y=(B,se)=>{v(Ue=>({...Ue,[B]:se||null})),x(!0),h(""),g("")},V=()=>{v(pi),x(!0),h(""),g("")},Le=async()=>{if(!A.current){A.current=!0,p(!0),g(""),h("");try{let B=await e.configureRoleModels(J?R.taskId:null,c);L(ju(B.defaultRoleModels)),v(ju(B.roleModels)),x(!1),h(e.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":B.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),l()}catch(B){g(B.message)}finally{A.current=!1,p(!1)}}},oa=i.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${i.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return(0,oe.jsxs)("div",{className:"vf-settings-form",children:[(0,oe.jsxs)("div",{className:"vf-settings-section-head",children:[(0,oe.jsx)("h3",{children:"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"}),(0,oe.jsxs)("button",{className:"vf-settings-button",type:"button",disabled:u||w,onClick:()=>C(B=>B+1),children:[(0,oe.jsx)(Vl,{size:13,className:u?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868"]})]}),u?(0,oe.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"}):n?(0,oe.jsxs)(oe.Fragment,{children:[i.available?i.models.length===0?(0,oe.jsx)("p",{className:"vf-settings-hint",children:"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"}):null:(0,oe.jsx)("p",{className:"vf-settings-hint",children:"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"}),(0,oe.jsx)("div",{className:"vf-settings-models",children:Sh.map(({key:B,label:se,hint:Ue})=>{let Ze=c[B]??"",Za=!!(Ze&&!je.has(Ze));return(0,oe.jsxs)("label",{className:"vf-settings-model-row",title:Ue,children:[(0,oe.jsx)("span",{children:se}),(0,oe.jsxs)("select",{className:"vf-settings-input","aria-label":`${se}\u6A21\u578B`,value:Ze,disabled:w||!i.available&&!Ze,onChange:Ga=>Y(B,Ga.target.value),children:[(0,oe.jsx)("option",{value:"",children:oa}),Za&&(0,oe.jsxs)("option",{value:Ze,children:[Ze,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"]}),Ie.map(([Ga,Dt])=>(0,oe.jsx)("optgroup",{label:Dt.label,children:Dt.items.map(ma=>(0,oe.jsx)("option",{value:ma.value,children:ma.name===ma.id?ma.id:`${ma.name} (${ma.id})`},ma.value))},Ga))]})]},B)})}),(0,oe.jsx)("p",{className:"vf-settings-hint",children:J?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"}),(0,oe.jsxs)("div",{className:"vf-settings-actions",children:[ke&&(0,oe.jsx)("button",{type:"button",className:"vf-settings-button",onClick:V,disabled:w,children:"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"}),(0,oe.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:Le,disabled:w||!pa,children:w?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"})]})]}):null,s&&(0,oe.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[s,(0,oe.jsx)("button",{type:"button",className:"vf-settings-link",onClick:n?Le:()=>C(B=>B+1),disabled:w,children:n?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),y&&(0,oe.jsx)("p",{className:"vf-settings-success",role:"status",children:y})]})}var Ye=G($e(),1),te=G(xe(),1),mi=4,L1=[{value:0,label:"\u4E0D\u9650\uFF08\u5168\u90E8\u590D\u6838\uFF09",desc:"\u6240\u6709\u53D1\u73B0\u5747\u81EA\u52A8\u9001 Verifier \u590D\u6D4B"},{value:.1,label:"\u4F4E\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 0.1\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30 0.0 \u5206\u6761\u76EE"},{value:4,label:"\u4E2D\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 4.0\uFF0C\u9ED8\u8BA4\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30\u4F4E\u5371\u6761\u76EE\uFF0C\u8282\u7701 Verifier \u5F00\u9500"},{value:7,label:"\u9AD8\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 7.0\uFF09",desc:"\u4EC5\u81EA\u52A8\u590D\u6838\u9884\u4F30\u9AD8\u5371\u4E0E\u5371\u6025\u6761\u76EE"}];function vi(e){return e===void 0?"\u2014":e<=0?"\u4E0D\u9650\uFF08\u5168\u90E8\uFF09":e===.1?"\u4F4E\u5371 \u2265 0.1":e===4?"\u4E2D\u5371 \u2265 4.0":e===7?"\u9AD8\u5371 \u2265 7.0":`CVSS \u2265 ${e.toFixed(1)}`}function Ih({source:e,taskId:a,task:t,onSaved:l}){let[u,o]=(0,Ye.useState)(!0),[n,f]=(0,Ye.useState)(!1),[i,d]=(0,Ye.useState)(mi),[m,L]=(0,Ye.useState)(mi.toFixed(1)),[c,v]=(0,Ye.useState)(!1),[S,x]=(0,Ye.useState)(!1),[w,p]=(0,Ye.useState)(""),[s,g]=(0,Ye.useState)(""),[y,h]=(0,Ye.useState)(0),I=(0,Ye.useRef)(!1),C=(0,Ye.useRef)(null),A=(0,Ye.useRef)(!1);C.current?.taskId!==a&&(C.current=null),t?.taskId===a&&(C.current=t);let k=C.current,D=!!k&&!["done","cancelled"].includes(k.status);(0,Ye.useEffect)(()=>{let Y=!0,V=new AbortController;return o(!0),f(!1),p(""),g(""),v(!1),A.current=!1,e.settings(V.signal).then(Le=>{if(!Y)return;let oa=typeof Le.defaultVerifyMinScore=="number"?Le.defaultVerifyMinScore:mi;d(oa);let B=C.current,se=B&&!["done","cancelled"].includes(B.status)&&typeof B.verifyMinScore=="number"?B.verifyMinScore:oa;L(String(se)),A.current=!!B,f(!0)}).catch(Le=>{Y&&p(Le.message)}).finally(()=>{Y&&o(!1)}),()=>{Y=!1,V.abort()}},[e,a,y]),(0,Ye.useEffect)(()=>{!n||c||A.current||!k||(D&&typeof k.verifyMinScore=="number"&&L(String(k.verifyMinScore)),A.current=!0)},[n,c,k,D]);let R=Number(m),J=m.trim()!==""&&Number.isFinite(R)&&R>=0&&R<=10,Ie=J?Math.round(R*10)/10:mi,je=typeof k?.verifyMinScore=="number"?k.verifyMinScore:i,Qe=Ie!==i||D&&je!==Ie,pa=Y=>{L(String(Y)),v(!0),g(""),p("")},ke=async()=>{if(!(!J||I.current)){I.current=!0,x(!0),p(""),g("");try{let Y=await e.configureVerifyThreshold(D?k.taskId:null,Ie);d(Y.defaultVerifyMinScore??Ie),L(String(Y.verifyMinScore)),v(!1),g(e.kind==="demo"?"\u6F14\u793A\u590D\u6838\u9608\u503C\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":Y.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u53D1\u73B0\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u9608\u503C\u5206\u6D41\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u590D\u6838\u9608\u503C\u3002"),l()}catch(Y){p(Y.message)}finally{I.current=!1,x(!1)}}};return(0,te.jsxs)("div",{className:"vf-settings-form",children:[(0,te.jsx)("div",{className:"vf-settings-section-head",children:(0,te.jsx)("h3",{children:"\u81EA\u52A8\u590D\u6838\u6700\u4F4E\u6863\u4F4D"})}),u?(0,te.jsx)("p",{className:"vf-settings-hint",role:"status",children:"\u6B63\u5728\u8BFB\u53D6\u590D\u6838\u9608\u503C\u2026"}):n?(0,te.jsxs)(te.Fragment,{children:[(0,te.jsxs)("dl",{className:"vf-settings-values",children:[k&&(0,te.jsxs)("div",{children:[(0,te.jsx)("dt",{children:"\u5F53\u524D\u4EFB\u52A1"}),(0,te.jsx)("dd",{children:vi(k.verifyMinScore)})]}),(0,te.jsxs)("div",{children:[(0,te.jsx)("dt",{children:"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"}),(0,te.jsx)("dd",{children:vi(i)})]})]}),(0,te.jsx)("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u5FEB\u6377\u590D\u6838\u6863\u4F4D",children:L1.map(Y=>{let V=J&&Ie===Y.value;return(0,te.jsxs)("button",{type:"button",role:"radio","aria-checked":V,className:`vf-settings-preset ${V?"is-active":""}`,disabled:S,onClick:()=>pa(Y.value),children:[(0,te.jsx)("strong",{children:Y.label}),(0,te.jsx)("span",{children:Y.desc})]},Y.value)})}),(0,te.jsxs)("label",{className:"vf-settings-label",children:["\u81EA\u5B9A\u4E49\u6700\u4F4E CVSS \u5206\u6570\uFF080.0 \u2013 10.0\uFF09",(0,te.jsx)("input",{className:"vf-settings-input",type:"number","aria-label":"\u81EA\u5B9A\u4E49\u6700\u4F4E\u590D\u6838 CVSS \u5206\u6570",min:"0",max:"10",step:"0.1",value:m,disabled:S,onChange:Y=>{L(Y.target.value),v(!0),g(""),p("")}})]}),(0,te.jsx)("p",{className:"vf-settings-hint",children:"\u4F4E\u4E8E\u9608\u503C\u7684\u53D1\u73B0\u4F1A\u6807\u4E3A\u300C\u4F4E\u4EF7\u503C\xB7\u672A\u590D\u6838\u300D\u5E76\u9ED8\u8BA4\u6298\u53E0\uFF1B\u82E5\u8BE5\u6761\u76EE\u662F\u653B\u51FB\u94FE\u73AF\u8282\uFF0C\u4ECD\u53EF\u5728\u53D1\u73B0\u5217\u8868\u70B9\u51FB\u300C\u4ECD\u8981\u590D\u6838\u300D\u6216\u7531 Planner \u5F3A\u5236\u9001\u9A8C\u3002"}),c&&!J&&(0,te.jsx)("p",{className:"vf-settings-error",role:"alert",children:"\u8BF7\u8F93\u5165 0 \u5230 10 \u4E4B\u95F4\u7684\u6570\u5B57\uFF080 \u8868\u793A\u4E0D\u8BBE\u9608\u503C\u3001\u5168\u90E8\u590D\u6838\uFF09\u3002"}),(0,te.jsx)("div",{className:"vf-settings-actions",children:(0,te.jsx)("button",{type:"button",className:"vf-settings-button is-primary",onClick:ke,disabled:S||!J||!Qe,children:S?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u590D\u6838\u9608\u503C"})})]}):null,w&&(0,te.jsxs)("div",{className:"vf-settings-error",role:"alert",children:[w,(0,te.jsx)("button",{type:"button",className:"vf-settings-link",onClick:n?ke:()=>h(Y=>Y+1),disabled:S||n&&!J,children:n?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6"})]}),s&&(0,te.jsx)("p",{className:"vf-settings-success",role:"status",children:s})]})}var F=G(xe(),1),Ad=[{key:"storage",label:"\u5B58\u50A8",Icon:Gl},{key:"workers",label:"\u5E76\u53D1",Icon:qa},{key:"models",label:"\u6A21\u578B",Icon:ln},{key:"verify",label:"\u590D\u6838",Icon:mn},{key:"task",label:"\u4EFB\u52A1",Icon:rl}];function y1({task:e}){let[a,t]=(0,Qa.useState)(!1),[l,u]=(0,Qa.useState)("");if((0,Qa.useEffect)(()=>{if(!a)return;let f=setTimeout(()=>t(!1),1800);return()=>clearTimeout(f)},[a]),!e)return(0,F.jsx)("p",{className:"vf-settings-hint",children:"\u9009\u4E2D\u4EFB\u52A1\u540E\u53EF\u67E5\u770B\u8FD0\u884C\u6570\u636E\u548C\u590D\u5236\u5FEB\u7167\u3002"});let o=[["Worker \u4E0A\u9650",e.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":e.workerLimit??"\u2014"],["\u590D\u6838\u9608\u503C",vi(e.verifyMinScore)],["\u6392\u961F Worker",e.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",e.usage?.calls??0],["\u5DE5\u5177\u8C03\u7528",Number(e.stats?.toolCalls??0)]],n=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(e,null,2)),t(!0),u("")}catch{t(!1),u("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}};return(0,F.jsxs)("div",{className:"vf-settings-form",children:[(0,F.jsx)("div",{className:"vf-settings-section-head",children:(0,F.jsx)("h3",{children:"\u4EFB\u52A1\u4FE1\u606F"})}),(0,F.jsxs)("div",{className:"vf-settings-task-id",children:[(0,F.jsx)("span",{children:"\u4EFB\u52A1 ID"}),(0,F.jsx)("code",{title:e.taskId,children:e.taskId})]}),(0,F.jsx)("dl",{className:"vf-settings-values",children:o.map(([f,i])=>(0,F.jsxs)("div",{children:[(0,F.jsx)("dt",{children:f}),(0,F.jsx)("dd",{children:i})]},f))}),(0,F.jsx)("div",{className:"vf-settings-actions",children:(0,F.jsxs)("button",{type:"button",className:"vf-settings-button",onClick:n,children:[a?(0,F.jsx)(en,{size:14}):(0,F.jsx)(tn,{size:14}),a?"\u5DF2\u590D\u5236\u5FEB\u7167":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167"]})}),l&&(0,F.jsx)("p",{className:"vf-settings-error",role:"alert",children:l})]})}function wh({id:e,source:a,taskId:t,task:l,onSaved:u,onClose:o}){let[n,f]=(0,Qa.useState)(0),i=(0,Qa.useRef)([]),d=(0,Qa.useRef)(null);(0,Qa.useEffect)(()=>{i.current[0]?.focus()},[]),(0,Qa.useEffect)(()=>{d.current?.scrollTo(0,0)},[n]);function m(c,v){let S=Ad.length-1,x;switch(c.key){case"ArrowLeft":x=v===0?S:v-1;break;case"ArrowRight":x=v===S?0:v+1;break;case"Home":x=0;break;case"End":x=S;break;default:return}c.preventDefault(),f(x),i.current[x]?.focus()}let L=[(0,F.jsx)(xh,{source:a,artifactDir:l?.artifactDir,onSaved:u}),(0,F.jsx)(yh,{source:a,taskId:t,task:l,onSaved:u},t),(0,F.jsx)(bh,{source:a,taskId:t,task:l,onSaved:u},t),(0,F.jsx)(Ih,{source:a,taskId:t,task:l,onSaved:u},t),(0,F.jsx)(y1,{task:l},t)];return(0,F.jsxs)("section",{className:"vf-settings",id:e,"aria-labelledby":`${e}-title`,onKeyDown:c=>{c.key!=="Escape"||c.defaultPrevented||(c.stopPropagation(),o())},children:[(0,F.jsxs)("header",{className:"vf-settings-header",children:[(0,F.jsx)("span",{className:"vf-settings-icon",children:(0,F.jsx)(pn,{size:16})}),(0,F.jsx)("h2",{id:`${e}-title`,children:"\u63A7\u5236\u53F0\u8BBE\u7F6E"}),(0,F.jsx)("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:o,children:(0,F.jsx)(_a,{size:16})})]}),(0,F.jsx)("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B",children:Ad.map(({key:c,label:v,Icon:S},x)=>(0,F.jsxs)("button",{type:"button",role:"tab",id:`${e}-tab-${c}`,"aria-controls":`${e}-panel-${c}`,"aria-selected":n===x,tabIndex:n===x?0:-1,ref:w=>{i.current[x]=w},onClick:()=>f(x),onKeyDown:w=>m(w,x),children:[(0,F.jsx)(S,{size:14}),v]},c))}),(0,F.jsx)("div",{className:"vf-settings-content",ref:d,children:Ad.map(({key:c},v)=>(0,F.jsx)("div",{role:"tabpanel",className:"vf-settings-pane",id:`${e}-panel-${c}`,"aria-labelledby":`${e}-tab-${c}`,hidden:n!==v,children:L[v]},c))})]})}var Aa=G($e(),1);var me=G(xe(),1);function kd(e){if(!e)return"";let a=e.title?.replace(/\s+/g," ").trim();if(a)return a;let t=(e.goal||"").replace(/\s+/g," ").trim();if(!t)return"\u672A\u547D\u540D\u4EFB\u52A1";let l=t.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||t,u=l.length>=6?l:t;return u.length<=32?u:`${u.slice(0,31).trimEnd()}\u2026`}function Th(e){return!e||Number.isNaN(Date.parse(e))?"":new Date(e).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ah({tasks:e,taskId:a,onChange:t,onDelete:l,renderStatus:u,disabled:o=!1}){let[n,f]=(0,Aa.useState)(!1),[i,d]=(0,Aa.useState)(""),m=(0,Aa.useRef)(null),L=(0,Aa.useRef)(null),c=(0,Aa.useRef)(null),v=(0,Aa.useRef)(null),S=(0,Aa.useId)(),x=e.find(s=>s.taskId===a),w=e.filter(s=>`${s.title??""} ${s.goal} ${s.taskId}`.toLowerCase().includes(i.trim().toLowerCase())),p=()=>{f(!1),L.current?.focus()};return(0,Aa.useEffect)(()=>{if(!n)return;d(""),c.current?.focus();let s=g=>{m.current?.contains(g.target)||f(!1)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[n]),(0,Aa.useEffect)(()=>{f(!1)},[a,o]),(0,me.jsxs)("div",{className:"vf-task-switcher",ref:m,onBlur:s=>{s.relatedTarget&&!s.currentTarget.contains(s.relatedTarget)&&f(!1)},children:[(0,me.jsxs)("button",{ref:L,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":n,"aria-controls":S,disabled:o||!e.length,title:x?.goal,onClick:()=>f(!n),onKeyDown:s=>{(s.key==="ArrowDown"||s.key==="ArrowUp")&&(s.preventDefault(),f(!0))},children:[(0,me.jsx)("span",{className:"vf-task-title",children:kd(x)||(e.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")}),x&&u(x.status),(0,me.jsx)(an,{size:14,className:n?"is-open":""})]}),n&&(0,me.jsxs)("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:S,onKeyDown:s=>{if(s.nativeEvent.isComposing)return;if(s.key==="Escape"){s.preventDefault(),s.stopPropagation(),p();return}let g=[...v.current?.querySelectorAll(".vf-task-option")??[]];if(!g.length)return;let y=g.indexOf(document.activeElement);if(s.key==="ArrowDown"||s.key==="ArrowUp"){s.preventDefault();let h=y<0?s.key==="ArrowDown"?0:g.length-1:(y+(s.key==="ArrowDown"?1:-1)+g.length)%g.length;g[h].focus()}else y>=0&&(s.key==="Home"||s.key==="End")&&(s.preventDefault(),g[s.key==="Home"?0:g.length-1].focus())},children:[(0,me.jsxs)("div",{className:"vf-task-search",children:[(0,me.jsx)(Pl,{size:14}),(0,me.jsx)("input",{ref:c,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:i,onChange:s=>d(s.target.value)}),i&&(0,me.jsx)("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{d(""),c.current?.focus()},children:(0,me.jsx)(_a,{size:13})}),(0,me.jsxs)("span",{children:[w.length," / ",e.length]})]}),(0,me.jsxs)("div",{ref:v,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868",children:[w.map(s=>(0,me.jsxs)("div",{className:`vf-task-row ${s.taskId===a?"is-selected":""}`,children:[(0,me.jsxs)("button",{className:`vf-task-option ${s.taskId===a?"is-selected":""}`,"data-task-id":s.taskId,"aria-current":s.taskId===a?"true":void 0,title:s.goal,onClick:()=>{t(s.taskId),p()},children:[(0,me.jsxs)("span",{className:"vf-task-option-heading",children:[(0,me.jsx)("span",{children:kd(s)}),s.taskId===a&&(0,me.jsx)(ql,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})]}),(0,me.jsxs)("span",{className:"vf-task-option-meta",children:[u(s.status),(0,me.jsx)("code",{title:s.taskId,children:s.taskId}),Th(s.updatedAt)&&(0,me.jsx)("time",{dateTime:s.updatedAt,children:Th(s.updatedAt)})]})]}),(0,me.jsx)("button",{className:"vf-task-delete","aria-label":`\u5220\u9664\u4EFB\u52A1\uFF1A${kd(s)}`,title:"\u5220\u9664\u4EFB\u52A1",onClick:()=>{p(),l(s)},children:(0,me.jsx)(Xl,{size:14})})]},s.taskId)),!w.length&&(0,me.jsx)("div",{className:"vf-task-no-results",role:"status",children:"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"})]})]})]})}var pt=G($e(),1);var jl=G(xe(),1),kh={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},S1={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function Ln({finding:e}){let{rating:a,severity:t,estimate:l,verification:u}=e;if(a&&"score"in a)return(0,jl.jsxs)("span",{className:`vf-severity sev-${t}`,title:a.vector,children:[kh[t??""]," \xB7 CVSS 3.1 ",a.score.toFixed(1)]});if(a&&"exclusion"in a)return(0,jl.jsxs)("span",{className:"vf-severity sev-neutral",children:["\u4E0D\u8BA1 \xB7 ",S1[a.exclusion]??"\u5DF2\u6392\u9664"]});if(u?.status==="skipped")return(0,jl.jsx)("span",{className:"vf-severity sev-neutral",title:l?.vector??u.notes??void 0,children:l?`\u9884\u4F30 ${l.score.toFixed(1)} \xB7 \u672A\u590D\u6838`:"\u4F4E\u4EF7\u503C \xB7 \u672A\u590D\u6838"});if(l)return(0,jl.jsxs)("span",{className:"vf-severity sev-neutral",title:l.vector,children:["\u672A\u8BC4\u7EA7 \xB7 \u9884\u4F30 ",l.score.toFixed(1)]});let o=kh[t??""];return(0,jl.jsx)("span",{className:"vf-severity sev-neutral",children:o?`\u65E7\u8BC4\u7EA7 \xB7 ${o}`:"\u672A\u8BC4\u7EA7"})}var X=G(xe(),1);function gi(e){let a=e?.verification?.status;return a==="verified"||a==="rejected"||a==="inconclusive"}function C1(e){let a=e.split(`
`),t=[],l=0;for(;l<a.length;){let u=a[l],o=l;if(!u.trim()){l++;continue}let n=u.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);if(n){let f=[];for(l++;l<a.length&&a[l]!==n[1];)f.push(a[l++]);l++,t.push((0,X.jsx)("pre",{children:f.join(`
`)},o))}else if(u.startsWith("# "))t.push((0,X.jsx)("h1",{children:u.slice(2)},o)),l++;else if(u.startsWith("## "))t.push((0,X.jsx)("h2",{children:u.slice(3)},o)),l++;else if(u.startsWith("### "))t.push((0,X.jsx)("h3",{children:u.slice(4)},o)),l++;else if(u.startsWith("> "))t.push((0,X.jsx)("blockquote",{children:u.slice(2)},o)),l++;else if(u.startsWith("- ")){let f=[];for(;l<a.length&&a[l].startsWith("- ");)f.push(a[l++].slice(2));t.push((0,X.jsx)("ul",{children:f.map((i,d)=>(0,X.jsx)("li",{children:i},d))},o))}else if(/^\d+\.\s+/.test(u)){let f=[];for(;l<a.length&&/^\d+\.\s+/.test(a[l]);)f.push(a[l++].replace(/^\d+\.\s+/,""));t.push((0,X.jsx)("ol",{children:f.map((i,d)=>(0,X.jsx)("li",{children:i},d))},o))}else t.push((0,X.jsx)("p",{children:u},o)),l++}return t}function Mh({source:e,taskId:a,finding:t,kind:l="vulnerability",onChangeKind:u,onClose:o}){let[n,f]=(0,pt.useState)(""),[i,d]=(0,pt.useState)(""),[m,L]=(0,pt.useState)(!0),[c,v]=(0,pt.useState)(0),S=t.rating,x=S&&("vector"in S?S.vector:S.exclusion),w=`${t.verification?.status??"unverified"}:${t.verification?.verifiedAt??""}`,p=gi(t),s=l==="verification"&&p?"verification":"vulnerability",g=(0,pt.useRef)(null);(0,pt.useEffect)(()=>{let I=document.activeElement;return g.current?.focus(),()=>{I?.isConnected&&I.focus()}},[]),(0,pt.useEffect)(()=>{let I=new AbortController,C=!0;return f(""),d(""),L(!0),(s==="verification"?e.verificationReport(a,t.id,I.signal):e.report(a,t.id,I.signal)).then(k=>{C&&f(k)}).catch(k=>{C&&d(k.message)}).finally(()=>{C&&L(!1)}),()=>{C=!1,I.abort()}},[e,a,t.id,s,c,x,w]);let y=()=>{let I=URL.createObjectURL(new Blob([n],{type:"text/markdown;charset=utf-8"})),C=document.createElement("a");C.href=I,C.download=s==="verification"?`${t.id}-verification.md`:`${t.id}.md`,document.body.appendChild(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(I),0)},h=s==="verification"?t.report?.verificationReportPath??`artifacts/verifications/${t.id}.md`:t.report?.path??`${t.id}.md`;return(0,X.jsxs)("section",{className:"vf-report-panel","aria-label":s==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:g,onKeyDown:I=>{I.key==="Escape"&&(I.stopPropagation(),o())},children:[(0,X.jsxs)("div",{className:"vf-section-heading",children:[(0,X.jsxs)("span",{children:[s==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A"," ",(0,X.jsx)("small",{children:s==="verification"?t.verification?.status==="verified"?"Verifier \u72EC\u7ACB\u590D\u73B0\u6B65\u9AA4":t.verification?.status==="rejected"?"Verifier \u672A\u901A\u8FC7\u7406\u7531":"Verifier \u590D\u6D4B\u8BB0\u5F55":`${t.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":t.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":t.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":t.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":""}\u6807\u51C6\u683C\u5F0F`})]}),(0,X.jsxs)("div",{className:"vf-report-actions",children:[p&&u&&(0,X.jsxs)("div",{className:"vf-report-switch",role:"tablist","aria-label":"\u5207\u6362\u62A5\u544A\u7C7B\u578B",children:[(0,X.jsx)("button",{type:"button",role:"tab","aria-selected":s==="vulnerability",className:s==="vulnerability"?"is-active":"",onClick:()=>u("vulnerability"),children:"\u6F0F\u6D1E\u62A5\u544A"}),(0,X.jsx)("button",{type:"button",role:"tab","aria-selected":s==="verification",className:s==="verification"?"is-active":"",onClick:()=>u("verification"),children:"\u9A8C\u8BC1\u62A5\u544A"})]}),(0,X.jsxs)("button",{className:"vf-text-button",disabled:m||!!i||!n,onClick:y,children:[(0,X.jsx)(on,{size:13})," \u4E0B\u8F7D Markdown"]}),(0,X.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u62A5\u544A\u9762\u677F",onClick:o,children:(0,X.jsx)(_a,{size:15})})]})]}),(0,X.jsx)("p",{className:"vf-report-path",title:h,children:h}),!/^> 漏洞评级：/m.test(n)&&(0,X.jsx)(Ln,{finding:t}),e.kind==="demo"&&(0,X.jsx)("p",{className:"vf-muted",children:"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"}),m?(0,X.jsxs)("p",{role:"status",children:[(0,X.jsx)(Xe,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"]}):i?(0,X.jsxs)("div",{role:"alert",children:[(0,X.jsx)("p",{children:i}),(0,X.jsx)("button",{className:"vf-text-button",onClick:()=>v(I=>I+1),children:"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A"})]}):(0,X.jsx)("article",{className:"vf-report-content",children:C1(n)})]})}var r=G(xe(),1),Ed={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u9A8C\u8BC1",confirmed:"\u5DF2\u786E\u8BA4",rejected:"\u672A\u901A\u8FC7",skipped:"\u4F4E\u4EF7\u503C\xB7\u672A\u590D\u6838",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},zd={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:xn},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:Hl},fact:{text:"\u4E8B\u5B9E",icon:_l},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:Ha}},hi=e=>typeof e=="string"?e:e==null?"":JSON.stringify(e,null,2),Rd=e=>e.length>26?`${e.slice(0,12)}\u2026${e.slice(-6)}`:e,Od=e=>e&&!Number.isNaN(Date.parse(e))?new Date(e).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function xi({status:e}){return(0,r.jsxs)("span",{className:`vf-badge s-${e}`,children:[(0,r.jsx)("i",{}),Ed[e]??e]})}function Qu({title:e,detail:a}){return(0,r.jsxs)("div",{className:"vf-empty",children:[(0,r.jsx)(Fl,{size:28}),(0,r.jsx)("strong",{children:e}),(0,r.jsx)("p",{children:a})]})}function b1(e,a){let[t,l]=(0,z.useState)([]),[u,o]=(0,z.useState)(()=>new URLSearchParams(window.location.search).get("taskId")??""),[n,f]=(0,z.useState)(null),[i,d]=(0,z.useState)(""),[m,L]=(0,z.useState)(""),[c,v]=(0,z.useState)(!0),[S,x]=(0,z.useState)(0),[w,p]=(0,z.useState)(),s=(0,z.useRef)(new Set),g=(0,z.useCallback)(()=>x(h=>h+1),[]),y=h=>{s.current.add(h),l(I=>I.filter(C=>C.taskId!==h)),o(I=>I===h?t.find(C=>C.taskId!==h)?.taskId??"":I),f(I=>I?.taskId===h?null:I),g()};return(0,z.useEffect)(()=>{if(!a)return;let h=!1,I,C=new AbortController,A=async()=>{try{let k=(await e.tasks(C.signal)).filter(D=>!s.current.has(D.taskId));if(h)return;l(k),o(D=>k.some(R=>R.taskId===D)?D:k[0]?.taskId??""),d(""),k.length||(f(null),v(!1))}catch(k){h||(d(k.message),v(!1))}finally{!h&&e.kind==="live"&&(I=setTimeout(A,5e3))}};return A(),()=>{h=!0,C.abort(),clearTimeout(I)}},[e,a,S]),(0,z.useEffect)(()=>{if(f(null),v(!!u),p(void 0),L(""),!a||!u)return;let h=!1,I,C=new AbortController,A=async()=>{try{let k=await e.state(u,C.signal);if(h||s.current.has(u))return;f(k),p(new Date().toISOString()),L("")}catch(k){h||L(k.message)}finally{h||(v(!1),e.kind==="live"&&(I=setTimeout(A,2e3)))}};return A(),()=>{h=!0,C.abort(),clearTimeout(I)}},[u,e,a,S]),{tasks:t,taskId:u,setTaskId:o,snapshot:n,error:i||m,loading:c,refresh:g,synced:w,forgetTask:y}}function I1({snapshot:e,selected:a,onSelect:t,query:l,filter:u}){let o=(0,z.useMemo)(()=>Td(e),[e]),n=(0,z.useMemo)(()=>hh(a,o.edges),[a,o.edges]),f=(0,z.useRef)(null),i=(0,z.useRef)(null),d=(0,z.useRef)(!1),[m,L]=(0,z.useState)({x:0,y:20,scale:1}),c=(0,z.useId)().replace(/:/g,""),v=(0,z.useCallback)(()=>{let h=f.current?.clientWidth??420,I=f.current?.clientHeight??440,C=Math.max(.65,Math.min(1,(h-48)/400,(I-64)/o.height));L({x:8,y:Math.max(16,(I-o.height*C)/2),scale:C})},[o.height]),S=()=>{let h=o.nodes.find(A=>A.id===a);if(!h||!f.current)return;let{clientWidth:I,clientHeight:C}=f.current;L(A=>({...A,x:I/2-(h.x+168/2)*A.scale,y:C/2-(h.y+92/2)*A.scale}))},x=(0,z.useRef)(v);x.current=()=>{v(),S()},(0,z.useEffect)(()=>{let h=new ResizeObserver(()=>x.current());return f.current&&h.observe(f.current),x.current(),()=>h.disconnect()},[e.taskId]),(0,z.useEffect)(()=>{S()},[a]);let w=()=>{let h=f.current?.clientWidth??420,I=f.current?.clientHeight??440,C=Math.min(1,(h-32)/o.width,(I-64)/o.height);L({x:(h-o.width*C)/2,y:(I-o.height*C)/2,scale:C})},p=(0,z.useCallback)((h,I,C)=>L(A=>{let k=Math.max(.05,Math.min(1.6,A.scale*h));return{scale:k,x:I-(I-A.x)*k/A.scale,y:C-(C-A.y)*k/A.scale}}),[]),s=h=>p(h,(f.current?.clientWidth??420)/2,(f.current?.clientHeight??420)/2);(0,z.useEffect)(()=>{let h=f.current;if(!h)return;let I=C=>{C.preventDefault();let{deltaX:A,deltaY:k,deltaMode:D,shiftKey:R,ctrlKey:J,metaKey:Ie,clientX:je,clientY:Qe}=C,pa=h.getBoundingClientRect(),ke=D===1?16:D===2?pa.height:1;if(J||Ie){let Le=Math.max(-400,Math.min(400,(k||A)*ke));p(Math.exp(-Le*.002),je-pa.left,Qe-pa.top);return}let Y=(A||(R?0:k))*ke,V=(R?k:0)*ke;L(Le=>({...Le,x:Le.x-Y,y:Le.y-V}))};return h.addEventListener("wheel",I,{passive:!1}),()=>h.removeEventListener("wheel",I)},[p]);let g=new Map(o.nodes.map(h=>[h.id,h])),y=h=>(!l||`${h.title} ${h.id}`.toLowerCase().includes(l.toLowerCase()))&&(u==="all"||h.status===u||u==="running"&&h.kind==="goal");return(0,r.jsxs)("div",{className:"vf-graph-wrap",children:[(0,r.jsx)("div",{className:"vf-graph",ref:f,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:h=>h.preventDefault(),onClickCapture:h=>{d.current&&h.detail!==0&&(h.preventDefault(),h.stopPropagation()),d.current=!1},onPointerDown:h=>{if(h.button!==0)return;h.preventDefault();let I=h.target.closest("button");I?.focus({preventScroll:!0});let C=window.getSelection();C?.anchorNode&&h.currentTarget.contains(C.anchorNode)&&C.removeAllRanges(),d.current=!1,i.current={x:h.clientX,y:h.clientY,ox:m.x,oy:m.y,pointerId:h.pointerId,moved:!1},I||h.currentTarget.setPointerCapture(h.pointerId)},onPointerMove:h=>{let I=i.current;if(!I||I.pointerId!==h.pointerId||!I.moved&&Math.hypot(h.clientX-I.x,h.clientY-I.y)<4)return;I.moved=!0,d.current=!0,h.currentTarget.setPointerCapture(h.pointerId);let C=I.ox+h.clientX-I.x,A=I.oy+h.clientY-I.y;L(k=>({...k,x:C,y:A}))},onPointerUp:()=>{i.current=null},onPointerCancel:()=>{i.current=null},onLostPointerCapture:()=>{i.current=null},children:(0,r.jsxs)("div",{className:"vf-stage",style:{width:o.width,height:o.height,transform:`translate(${m.x}px, ${m.y}px) scale(${m.scale})`},children:[(0,r.jsxs)("svg",{className:"vf-edges",width:o.width,height:o.height,"aria-hidden":"true",children:[(0,r.jsx)("defs",{children:(0,r.jsx)("marker",{id:c,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto",children:(0,r.jsx)("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"})})}),o.edges.map(h=>{let I=g.get(h.source),C=g.get(h.target),A=I.x+168,k=C.x,D=I.y+92/2,R=C.y+92/2,J=a&&n.has(h.source)&&n.has(h.target),Ie=C.kind==="finding"&&I.kind==="intent",je=C.kind==="finding"&&I.kind==="fact",Qe=Ie&&k-A>100,pa=Qe?`M${A},${D} C${A+24},${D} ${A+24},14 ${A+48},14 L${k-48},14 C${k-24},14 ${k-24},${R} ${k-3},${R}`:`M${A},${D} C${A+32},${D} ${k-32},${R} ${k-3},${R}`;return(0,r.jsxs)("g",{"data-source":h.source,"data-target":h.target,className:`${C.kind==="finding"?"vf-finding-edge":""} ${Ie?"vf-origin-edge":""} ${je?"vf-support-edge":""} ${a&&!J?"dim":""}`,children:[(0,r.jsx)("path",{className:J?"traced":"",d:pa,markerEnd:`url(#${c})`}),(0,r.jsx)("text",{x:(A+k)/2,y:Qe?10:(D+R)/2-7,textAnchor:"middle",children:h.label})]},`${h.source}-${h.target}`)})]}),o.nodes.map(h=>{let I=zd[h.kind].icon,C=!y(h)||a&&!n.has(h.id);return(0,r.jsxs)("button",{type:"button",className:`vf-node k-${h.kind} ${h.status==="running"?"is-running":""} ${a===h.id?"is-selected":""} ${C?"is-dim":""}`,style:{left:h.x,top:h.y},onClick:()=>t(h.id),"aria-pressed":a===h.id,title:h.title,children:[(0,r.jsxs)("span",{className:"vf-node-top",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(I,{size:12}),zd[h.kind].text]}),(0,r.jsx)("span",{className:`vf-node-status s-${h.status}`,children:Ed[h.status]??h.status})]}),(0,r.jsx)("strong",{children:h.title}),(0,r.jsxs)("span",{className:"vf-node-bottom",children:[h.kind==="intent"?`P${h.raw.priority??5} \xB7 ${h.raw.attempts??0} \u6B21\u5C1D\u8BD5`:h.kind==="finding"&&!o.edges.some(A=>A.target===h.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":h.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":h.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":Rd(h.id),(0,r.jsx)(Ul,{size:11})]})]},h.id)})]})}),(0,r.jsxs)("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E",children:[(0,r.jsx)("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"]}),(0,r.jsxs)("div",{className:"vf-zoom",children:[(0,r.jsx)("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>s(1/1.2),children:(0,r.jsx)(rn,{size:14})}),(0,r.jsxs)("span",{children:[Math.round(m.scale*100),"%"]}),(0,r.jsx)("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>s(1.2),children:(0,r.jsx)(cn,{size:14})}),(0,r.jsx)("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:v,children:(0,r.jsx)(sn,{size:13})}),(0,r.jsx)("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:w,children:(0,r.jsx)(un,{size:13})})]}),!o.nodes.some(y)&&(0,r.jsx)("div",{className:"vf-graph-no-match",children:"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"})]})}function w1({snapshot:e,nodeId:a,onClose:t,onSelect:l,onReport:u,onVerify:o,verifyingId:n}){let{nodes:f,edges:i}=Td(e),d=f.find(S=>S.id===a);if(!d)return null;let m=d.kind==="intent"?d.raw:null,L=d.kind==="finding"?d.raw:null,c=d.kind==="fact"?d.raw:null,v=i.filter(S=>(S.target===a||S.source===a)&&!(L&&S.target===a&&f.find(x=>x.id===S.source)?.kind==="fact"));return(0,r.jsxs)("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5",children:[(0,r.jsxs)("div",{className:"vf-section-heading",children:[(0,r.jsxs)("span",{children:[zd[d.kind].text,"\u8BE6\u60C5"]}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:t,children:(0,r.jsx)(_a,{size:14})})]}),(0,r.jsx)("h3",{children:d.title}),(0,r.jsxs)("div",{className:"vf-detail-meta",children:[(0,r.jsx)(xi,{status:d.status}),L&&(0,r.jsx)(Ln,{finding:L}),L?.report?.impactCategory&&(0,r.jsx)("span",{className:"vf-impact-category",children:L.report.impactCategory}),(0,r.jsx)("code",{children:Rd(d.id)})]}),m&&(0,r.jsxs)("div",{className:"vf-detail-grid",children:[(0,r.jsxs)("span",{children:["\u4F18\u5148\u7EA7 ",(0,r.jsxs)("b",{children:["P",m.priority??5]})]}),(0,r.jsxs)("span",{children:["\u6267\u884C\u5C1D\u8BD5 ",(0,r.jsxs)("b",{children:[m.attempts??0," \u6B21"]})]}),(0,r.jsxs)("span",{children:["\u6765\u6E90 ",(0,r.jsx)("b",{children:m.origin??"\u672A\u63D0\u4F9B"})]}),(0,r.jsxs)("span",{children:["\u66F4\u65B0\u65F6\u95F4 ",(0,r.jsx)("b",{children:Od(m.updatedAt)})]})]}),m?.checkpoint?(0,r.jsxs)("div",{className:"vf-detail-text",children:[(0,r.jsx)("span",{children:"\u6267\u884C\u68C0\u67E5\u70B9"}),(0,r.jsx)("pre",{children:hi(m.checkpoint)})]}):null,m?.result?(0,r.jsxs)("div",{className:"vf-detail-text",children:[(0,r.jsx)("span",{children:"\u6267\u884C\u7ED3\u679C"}),(0,r.jsx)("pre",{children:hi(m.result)})]}):null,d.kind==="goal"&&(0,r.jsxs)("div",{className:"vf-detail-text",children:[(0,r.jsx)("span",{children:"\u6388\u6743\u8303\u56F4"}),(0,r.jsx)("pre",{children:hi(e.scope)}),e.constraints?.map(S=>(0,r.jsx)("p",{children:S},S))]}),d.kind==="finding"&&(0,r.jsxs)("p",{className:"vf-muted",children:["\u8BC1\u636E ID\uFF1A",e.findings.find(S=>S.id===d.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"]}),c&&(0,r.jsxs)("p",{className:"vf-muted",children:["\u5173\u8054\u8BC1\u636E\uFF1A",c.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"]}),L&&(0,r.jsxs)("div",{className:"vf-support-facts",children:[L.verification?.status==="rejected"&&L.verification.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary is-rejected",children:[(0,r.jsx)("b",{children:"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"}),L.verification.notes]}),L.verification?.status==="skipped"&&L.verification.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary",children:[(0,r.jsx)("b",{children:"\u5DF2\u8DF3\u8FC7\u590D\u6838\uFF1A"}),L.verification.notes]}),(0,r.jsxs)("div",{className:"vf-finding-actions",children:[(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>u(L.id,"vulnerability"),children:[(0,r.jsx)(il,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"]}),gi(L)&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>u(L.id,"verification"),children:[(0,r.jsx)(Ha,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A"]}),L.verification?.status==="skipped"&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",disabled:e.status!=="running"||n===L.id,title:e.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>o(L.id),children:[n===L.id?(0,r.jsx)(Xe,{size:12,className:"vf-spin"}):(0,r.jsx)(Ha,{size:13}),n===L.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"]}),L.verification?.status==="verifying"&&(0,r.jsxs)("span",{className:"vf-muted",children:[(0,r.jsx)(Xe,{size:11,className:"vf-spin"})," Verifier \u590D\u6D4B\u4E2D\u2026"]})]}),(0,r.jsxs)("div",{className:"vf-section-heading",children:["\u652F\u6491\u4E8B\u5B9E ",(0,r.jsxs)("span",{children:[L.factIds?.length??0," \u6761"]})]}),(L.factIds??[]).map(S=>{let x=e.facts.find(w=>w.id===S);return x?(0,r.jsxs)("button",{className:"vf-support-fact",onClick:()=>l(S),children:[(0,r.jsx)(_l,{size:12}),(0,r.jsx)("span",{children:x.summary}),(0,r.jsx)(Yu,{size:12})]},S):(0,r.jsxs)("p",{className:"vf-muted",children:["\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",Rd(S)]},S)}),!L.factIds?.length&&(0,r.jsx)("p",{className:"vf-muted",children:"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002"})]}),(0,r.jsxs)("div",{className:"vf-relations",children:[v.map(S=>{let x=f.find(w=>w.id===(S.source===a?S.target:S.source));return x&&(0,r.jsxs)("button",{onClick:()=>l(x.id),children:[(0,r.jsx)("span",{children:S.source===a?S.label:`\u4E0A\u6E38 \xB7 ${S.label}`}),(0,r.jsx)("b",{children:x.title}),(0,r.jsx)(Yu,{size:13})]},`${S.source}-${S.target}`)}),!v.length&&!L?.factIds?.length&&(0,r.jsx)("p",{className:"vf-muted",children:"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002"})]})]})}function Dh({source:e,visible:a=!0,renderAgentSessions:t}){let{tasks:l,taskId:u,setTaskId:o,snapshot:n,error:f,loading:i,refresh:d,synced:m,forgetTask:L}=b1(e,a),[c,v]=(0,z.useState)("chain"),[S,x]=(0,z.useState)(!1),[w,p]=(0,z.useState)("graph"),[s,g]=(0,z.useState)("all"),[y,h]=(0,z.useState)(""),[I,C]=(0,z.useState)(null),[A,k]=(0,z.useState)(!1),D=(0,z.useId)(),R=(0,z.useRef)(null),[J,Ie]=(0,z.useState)(null),je=(T,ne="vulnerability")=>Ie({id:T,kind:ne}),[Qe,pa]=(0,z.useState)("light"),[ke,Y]=(0,z.useState)(!1),V=(0,z.useRef)(!1),[Le,oa]=(0,z.useState)(null),[B,se]=(0,z.useState)(null),[Ue,Ze]=(0,z.useState)(!1),Za=(0,z.useRef)(!1),[Ga,Dt]=(0,z.useState)(""),[ma,Nd]=(0,z.useState)(null),[yi,Si]=(0,z.useState)(null),Ud=async T=>{if(!(!n||n.status!=="running"||ma)){Nd(T),Si(null);try{await e.verifyFinding(u,T),d()}catch(ne){Si({taskId:u,error:ne.message})}finally{Nd(null)}}},Uh=T=>{Dt(""),se(T)},qh=async()=>{if(!B||Za.current||V.current)return;let T=B.taskId;Za.current=!0,Ze(!0),Dt("");try{let ne=await e.deleteTask(T);if(ne.taskId!==T||!ne.deleted)throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5DF2\u5220\u9664\uFF0C\u8BF7\u91CD\u8BD5\u3002");L(T),se(null)}catch(ne){Dt(ne.message),d()}finally{Za.current=!1,Ze(!1)}};(0,z.useEffect)(()=>{C(null),Ie(null),h(""),g("all"),oa(null),Si(null)},[u]);let qd=T=>{C(ne=>ne===T?null:T)},Hh=n?.intents.filter(T=>T.status==="running").length??0,yn=n?.findings.find(T=>T.id===J?.id),Sn=Le?.taskId===u&&Le.error||n?.terminationError,Ci=n?.status==="done"||n?.status==="cancelled"&&n.terminationStatus==="complete"&&!Sn,Hd=async()=>{if(!(!n||V.current||Za.current||Ci)){V.current=!0,Y(!0),oa(null);try{let T=await e.cancel(u);if(T.taskId!==u||!["cancelled","done"].includes(T.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");oa({taskId:u,message:T.status==="cancelled"?e.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),d()}catch(T){oa({taskId:u,error:T.message})}finally{V.current=!1,Y(!1)}}},_h=()=>{k(!1),R.current?.focus()};return a?(0,r.jsxs)("div",{className:"vf-console","data-vf-theme":Qe,children:[(0,r.jsxs)("header",{className:"vf-header",children:[(0,r.jsxs)("div",{className:"vf-brand",children:[(0,r.jsx)(nn,{size:15}),(0,r.jsx)("span",{children:"\u6F0F\u6D1E\u63A7\u5236\u53F0"})]}),(0,r.jsxs)("div",{className:"vf-header-actions",children:[(0,r.jsxs)("span",{className:`vf-connection ${f?"offline":""}`,children:[(0,r.jsx)("i",{}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E":f?"\u8FDE\u63A5\u5F02\u5E38":m?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"]}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>pa(Qe==="dark"?"light":"dark"),children:Qe==="dark"?(0,r.jsx)(hn,{size:14}):(0,r.jsx)(dn,{size:14})}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let T=n?.taskId??u;T&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(T)}`,`vulfinder-${T}`,"popup=yes,width=1440,height=960")},children:(0,r.jsx)(Ul,{size:15})}),(0,r.jsx)("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:d,children:(0,r.jsx)(Vl,{size:15,className:i?"vf-spin":""})}),(0,r.jsx)("button",{ref:R,className:`vf-icon-button ${A?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":A,"aria-controls":A?D:void 0,onClick:()=>k(T=>!T),children:(0,r.jsx)(vn,{size:15})})]})]}),(0,r.jsxs)("div",{className:"vf-body",children:[(0,r.jsxs)("section",{className:"vf-task",children:[(0,r.jsx)(Ah,{tasks:l,taskId:u,onChange:o,onDelete:Uh,disabled:ke||Ue,renderStatus:T=>(0,r.jsx)(xi,{status:T})}),(0,r.jsxs)("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!n||ke||Ue||Ci,onClick:Hd,children:[ke?(0,r.jsx)(Xe,{size:13,className:"vf-spin"}):(0,r.jsx)(gn,{size:12}),ke?"\u7EC8\u6B62\u4E2D":Ci&&n?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":Sn?"\u91CD\u8BD5\u7EC8\u6B62":"\u7EC8\u6B62"]})]}),ke&&(0,r.jsx)("p",{className:"vf-termination-feedback",role:"status",children:"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"}),Sn&&!ke?(0,r.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,r.jsx)(Yl,{size:14}),(0,r.jsxs)("span",{children:[(0,r.jsx)("b",{children:"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"}),Sn]}),(0,r.jsx)("button",{onClick:Hd,disabled:ke||Ue,children:"\u91CD\u8BD5\u7EC8\u6B62"})]}):Le?.taskId===u&&Le.message&&(0,r.jsx)("p",{className:"vf-termination-feedback",role:"status",children:Le.message}),f&&(0,r.jsxs)("div",{role:"alert",className:"vf-alert",children:[(0,r.jsx)(Yl,{size:15}),(0,r.jsxs)("span",{children:[(0,r.jsx)("b",{children:"\u6570\u636E\u540C\u6B65\u5931\u8D25"}),f,n?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""]}),(0,r.jsx)("button",{onClick:d,children:"\u91CD\u8BD5"})]}),A&&(0,r.jsx)(wh,{id:D,source:e,taskId:u,task:n,onSaved:d,onClose:_h}),(0,r.jsxs)("div",{className:"vf-metrics",children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(Hl,{size:13}),"\u63A2\u7D22\u4E2D"]}),(0,r.jsx)("strong",{children:Hh.toString().padStart(2,"0")})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(_l,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"]}),(0,r.jsx)("strong",{children:(n?.totals?.facts??n?.facts.length??0).toString().padStart(2,"0")})]}),(0,r.jsxs)("div",{className:"vf-metric-findings",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(Ha,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"]}),(0,r.jsxs)("strong",{children:[(n?.findings.length??0).toString().padStart(2,"0"),(0,r.jsxs)("small",{children:[n?.findings.filter(T=>T.status==="confirmed"&&T.severity!=="not_counted"&&T.verification?.status!=="skipped").length??0," ","\u5DF2\u786E\u8BA4"]})]})]})]}),(0,r.jsx)("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE",children:[{id:"chain",label:"\u610F\u56FE\u94FE",icon:Fl,count:n?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:Ha,count:n?.findings.length},{id:"activity",label:"\u6D3B\u52A8",icon:$o},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:qa}].map(T=>(0,r.jsxs)("button",{onClick:()=>{v(T.id),T.id==="sessions"&&x(!0)},"aria-current":c===T.id?"page":void 0,className:c===T.id?"is-active":"",children:[(0,r.jsx)(T.icon,{size:14}),T.label,T.count!=null&&(0,r.jsx)("span",{children:T.count})]},T.id))}),S&&(0,r.jsx)("div",{className:"vf-sessions-panel",hidden:c!=="sessions","aria-label":"Agent\u4F1A\u8BDD",children:t?t(a&&c==="sessions"):(0,r.jsx)(Qu,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})}),c==="sessions"?null:i&&!n?(0,r.jsxs)("div",{className:"vf-empty",role:"status",children:[(0,r.jsx)(Xe,{className:"vf-spin",size:24}),(0,r.jsx)("p",{children:"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026"})]}):n?(0,r.jsxs)(r.Fragment,{children:[c==="chain"&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{className:"vf-chain-toolbar",children:[(0,r.jsxs)("div",{className:"vf-mode",children:[(0,r.jsx)("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":w==="graph",className:w==="graph"?"is-active":"",onClick:()=>p("graph"),children:(0,r.jsx)(Fl,{size:14})}),(0,r.jsx)("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":w==="list",className:w==="list"?"is-active":"",onClick:()=>p("list"),children:(0,r.jsx)(fn,{size:14})})]}),(0,r.jsxs)("label",{className:"vf-search",children:[(0,r.jsx)(Pl,{size:13}),(0,r.jsx)("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:y,onChange:T=>h(T.target.value)}),y&&(0,r.jsx)("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>h(""),children:(0,r.jsx)(_a,{size:12})})]}),(0,r.jsxs)("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:s,onChange:T=>g(T.target.value),children:[(0,r.jsx)("option",{value:"all",children:"\u5168\u90E8\u72B6\u6001"}),(0,r.jsx)("option",{value:"running",children:"\u8FDB\u884C\u4E2D"}),(0,r.jsx)("option",{value:"done",children:"\u5DF2\u5B8C\u6210"}),(0,r.jsx)("option",{value:"pending",children:"\u5F85\u6267\u884C"}),(0,r.jsx)("option",{value:"failed",children:"\u5931\u8D25"}),(0,r.jsx)("option",{value:"cancelled",children:"\u5DF2\u7EC8\u6B62"})]})]}),n.intents.length===0&&n.facts.length===0&&n.findings.length===0?(0,r.jsx)(Qu,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):w==="graph"?(0,r.jsx)(I1,{snapshot:n,selected:I,onSelect:qd,query:y,filter:s}):(0,r.jsxs)("div",{className:"vf-intent-list",children:[n.intents.filter(T=>(s==="all"||T.status===s)&&`${T.summary} ${T.id}`.toLowerCase().includes(y.toLowerCase())).map((T,ne)=>(0,r.jsxs)("button",{className:`vf-intent-row ${I===T.id?"is-selected":""}`,onClick:()=>qd(T.id),children:[(0,r.jsx)("span",{className:`vf-step s-${T.status}`,children:T.status==="done"?(0,r.jsx)(ql,{size:13}):String(ne+1).padStart(2,"0")}),(0,r.jsxs)("span",{children:[(0,r.jsx)("strong",{children:T.summary}),(0,r.jsxs)("small",{children:[T.parentIds?.length?`\u4F9D\u636E ${T.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",T.priority??5]})]}),(0,r.jsx)(xi,{status:T.status})]},T.id)),!n.intents.some(T=>(s==="all"||T.status===s)&&`${T.summary} ${T.id}`.toLowerCase().includes(y.toLowerCase()))&&(0,r.jsx)(Qu,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})]}),(0,r.jsxs)("div",{className:"vf-legend",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:"intent"}),"\u610F\u56FE"]}),(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:"fact"}),"\u4E8B\u5B9E"]}),(0,r.jsxs)("span",{children:[(0,r.jsx)("i",{className:"finding"}),"\u53D1\u73B0"]}),(0,r.jsx)("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF",children:"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90"})]}),I&&(0,r.jsx)(w1,{snapshot:n,nodeId:I,onClose:()=>C(null),onSelect:C,onReport:je,onVerify:Ud,verifyingId:ma})]}),c==="findings"&&(()=>{let T=n.findings.filter(P=>P.verification?.status!=="skipped"),ne=n.findings.filter(P=>P.verification?.status==="skipped"),_d=P=>{let Cn=P.verification?.status==="skipped";return(0,r.jsxs)("article",{className:`vf-finding-card ${Cn?"is-skipped":""}`,children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("span",{className:"vf-finding-tags",children:[(0,r.jsx)(Ln,{finding:P}),P.report?.impactCategory&&(0,r.jsx)("span",{className:"vf-impact-category",children:P.report.impactCategory})]}),(0,r.jsx)(xi,{status:Cn?"skipped":P.status})]}),(0,r.jsx)("h3",{children:P.title}),P.verification?.status==="rejected"&&P.verification.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary is-rejected",children:[(0,r.jsx)("b",{children:"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"}),P.verification.notes]}),Cn&&P.verification?.notes&&(0,r.jsxs)("p",{className:"vf-verification-summary",children:[(0,r.jsx)("b",{children:"\u8DF3\u8FC7\u8BF4\u660E\uFF1A"}),P.verification.notes]}),(0,r.jsxs)("p",{children:[(0,r.jsx)(il,{size:13}),P.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E"]}),(0,r.jsxs)("div",{className:"vf-finding-actions",children:[(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>je(P.id,"vulnerability"),children:[(0,r.jsx)(il,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",P.report?.origin==="worker"?(0,r.jsx)("small",{children:"Worker \u64B0\u5199"}):P.report?.origin==="legacy-template"?(0,r.jsx)("small",{children:"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"}):P.report?.missingFields.length?(0,r.jsxs)("small",{children:["\u5F85\u8865\u5145 ",P.report.missingFields.length," \u9879"]}):null]}),gi(P)&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",onClick:()=>je(P.id,"verification"),children:[(0,r.jsx)(Ha,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A",(0,r.jsx)("small",{children:P.verification?.status==="verified"?"\u542B\u590D\u73B0\u6B65\u9AA4":P.verification?.status==="rejected"?"\u542B\u672A\u901A\u8FC7\u7406\u7531":"\u590D\u6D4B\u53D7\u963B"})]}),Cn&&(0,r.jsxs)("button",{className:"vf-text-button vf-report-entry",disabled:n.status!=="running"||ma===P.id,title:n.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>Ud(P.id),children:[ma===P.id?(0,r.jsx)(Xe,{size:12,className:"vf-spin"}):(0,r.jsx)(Ha,{size:13}),ma===P.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"]}),P.verification?.status==="verifying"&&(0,r.jsxs)("span",{className:"vf-muted vf-verifying-pill",children:[(0,r.jsx)(Xe,{size:11,className:"vf-spin"})," \u590D\u6D4B\u8BC4\u7EA7\u4E2D\u2026"]}),(0,r.jsxs)("button",{className:"vf-text-button",onClick:()=>{C(P.id),v("chain"),p("graph")},children:["\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",(0,r.jsx)(Ul,{size:13})]})]}),(0,r.jsxs)("details",{children:[(0,r.jsx)("summary",{children:"\u8BC1\u636E\u7D22\u5F15"}),P.evidenceIds?.map(Gd=>(0,r.jsx)("code",{children:Gd},Gd)),(0,r.jsx)("p",{className:"vf-muted",children:"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002"})]})]},P.id)};return(0,r.jsxs)("div",{className:"vf-findings",children:[(0,r.jsxs)("div",{className:"vf-list-heading",children:[(0,r.jsx)("span",{children:"\u8BB0\u5F55\u53D1\u73B0\uFF0C\u8FFD\u6EAF\u8BC1\u636E"}),(0,r.jsxs)("span",{children:[n.totals?.evidence??0," \u4EFD\u8BC1\u636E"]})]}),yi?.taskId===u&&yi.error&&(0,r.jsxs)("div",{className:"vf-alert",role:"alert",children:[(0,r.jsx)(Yl,{size:14}),(0,r.jsxs)("span",{children:[(0,r.jsx)("b",{children:"\u65E0\u6CD5\u53D1\u8D77\u590D\u6838"}),yi.error]})]}),!n.findings.length&&(0,r.jsx)(Qu,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"Worker \u62A5\u544A\u7684\u53D1\u73B0\u5C06\u663E\u793A\u5728\u8FD9\u91CC\uFF0C\u5F85\u9A8C\u8BC1\u4E0E\u5DF2\u786E\u8BA4\u72B6\u6001\u5206\u5F00\u6807\u6CE8\u3002"}),n.findings.length>0&&!T.length&&(0,r.jsxs)("p",{className:"vf-muted vf-skipped-empty-note",children:["\u5F53\u524D\u6CA1\u6709\u8FBE\u5230\u590D\u6838\u9608\u503C\u7684\u6F0F\u6D1E\u53D1\u73B0\uFF0C\u4EE5\u4E0B ",ne.length," \u6761\u4F4E\u4EF7\u503C\u6761\u76EE\u5DF2\u9ED8\u8BA4\u6298\u53E0\u3002"]}),T.map(_d),ne.length>0&&(0,r.jsxs)("details",{className:"vf-skipped-group",children:[(0,r.jsxs)("summary",{children:["\u4F4E\u4EF7\u503C\u5DF2\u8DF3\u8FC7\uFF08",ne.length," \u6761 \xB7 \u4F4E\u4E8E\u590D\u6838\u9608\u503C\uFF09"]}),(0,r.jsx)("div",{className:"vf-skipped-list",children:ne.map(_d)})]})]})})(),c==="activity"&&(0,r.jsxs)("div",{className:"vf-activity",children:[(0,r.jsxs)("div",{className:"vf-list-heading",children:[(0,r.jsx)("span",{children:"\u6700\u8FD1\u91CC\u7A0B\u7891"}),(0,r.jsx)("span",{children:"\u6700\u591A 40 \u6761"})]}),!n.milestones?.length&&(0,r.jsx)(Qu,{title:"\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55",detail:"\u4EFB\u52A1\u91CC\u7A0B\u7891\u5C06\u6309\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u3002"}),[...n.milestones??[]].sort((T,ne)=>ne.seq-T.seq).map(T=>(0,r.jsxs)("div",{className:"vf-event",children:[(0,r.jsx)("span",{className:"vf-event-dot"}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("strong",{children:{finding_reported:"\u8BB0\u5F55\u6F0F\u6D1E\u53D1\u73B0",worker_started:"Worker \u5F00\u59CB\u63A2\u7D22",intent_done:"\u610F\u56FE\u6267\u884C\u5B8C\u6210",task_done:"\u4EFB\u52A1\u5B8C\u6210"}[T.name]??T.name}),(0,r.jsx)("time",{children:Od(T.at)})]}),(0,r.jsx)("p",{children:hi(T.detail||T.data)||"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0"})]})]},T.seq))]}),(0,r.jsxs)("details",{className:"vf-agents",children:[(0,r.jsxs)("summary",{className:"vf-section-heading",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)(qa,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",(0,r.jsx)("b",{children:n.activeAgents?.length??0})]}),(0,r.jsxs)("span",{className:"vf-muted",children:[n.environment&&n.environment.status!=="idle"?`Docker: ${n.environment.status==="ready"?n.environment.endpoints?.[0]??"\u5C31\u7EEA":Ed[n.environment.status]??n.environment.status} \xB7 `:"","Workers"," ",n.activeAgents?.filter(T=>T.role==="worker").length??0," ","/ ",n.workerLimit===null?"\u221E":n.workerLimit??3]})]}),(0,r.jsxs)("div",{className:"vf-agent-items",children:[n.activeAgents?.map(T=>(0,r.jsxs)("button",{disabled:!T.intentId,title:T.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":T.role==="verifier"?n.findings.find(ne=>ne.id===T.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":T.intentId?n.intents.find(ne=>ne.id===T.intentId)?.summary??T.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{T.intentId&&(C(T.intentId),v("chain"))},children:[(0,r.jsx)("span",{className:`vf-agent-icon ${T.role}`,children:T.role==="planner"?(0,r.jsx)(sl,{size:13}):T.role==="builder"?(0,r.jsx)(qa,{size:13}):T.role==="verifier"?(0,r.jsx)(Ha,{size:13}):(0,r.jsx)(Hl,{size:13})}),(0,r.jsxs)("span",{children:[(0,r.jsx)("strong",{children:T.label||T.role}),(0,r.jsx)("small",{children:T.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":T.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":T.role==="verifier"?n.findings.find(ne=>ne.id===T.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":n.intents.find(ne=>ne.id===T.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE"})]}),(0,r.jsx)("span",{className:"vf-live-dot"})]},T.key)),!n.activeAgents?.length&&(0,r.jsx)("p",{className:"vf-muted",children:"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent"})]})]})]}):(0,r.jsx)(Qu,{title:f?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:f?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})]}),yn&&J&&(0,r.jsx)(Mh,{source:e,taskId:u,finding:yn,kind:J.kind,onChangeKind:T=>Ie({id:yn.id,kind:T}),onClose:()=>Ie(null)},`${u}:${yn.id}`),B&&(0,r.jsx)(gh,{task:B,busy:Ue,error:Ga,onConfirm:qh,onClose:()=>{Za.current||se(null)}}),(0,r.jsxs)("footer",{className:"vf-footer",children:[(0,r.jsxs)("span",{children:[(0,r.jsx)("span",{className:`vf-live-dot ${f?"offline":""}`}),e.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":f?"\u540C\u6B65\u4E2D\u65AD":`\u6700\u540E\u540C\u6B65 ${Od(m)}`]}),(0,r.jsxs)("span",{children:[n?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",(0,r.jsx)(il,{size:11})]})]})]}):null}async function Li(e,a){let t=await fetch(e,{signal:a,cache:"no-store"}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l}var zh={kind:"live",async models(e){return Li("/vulfinder/api/models",e)},async configureRoleModels(e,a){let t=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},roleModels:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.defaultRoleModels!="object"||typeof l.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async configureVerifyThreshold(e,a){let t=await fetch("/vulfinder/api/verify-threshold",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},verifyMinScore:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!l||typeof l.verifyMinScore!="number")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u590D\u6838\u9608\u503C\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async verifyFinding(e,a){let t=await fetch("/vulfinder/api/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e,findingId:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async configureWorkers(e,a){let t=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...e?{taskId:e}:{},workerLimit:a,saveDefault:!0})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);if(!Object.hasOwn(l,"defaultWorkerLimit")||l.defaultWorkerLimit!==a||l.workerLimit!==a)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return l},async cancel(e){let a=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async deleteTask(e){let a=await fetch("/vulfinder/api/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t},async report(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),u=await fetch(`/vulfinder/api/report?${l}`,{signal:t,cache:"no-store"});if(!u.ok){let o=await u.json();throw new Error(o.error||`HTTP ${u.status}`)}return u.text()},async verificationReport(e,a,t){let l=new URLSearchParams({taskId:e,findingId:a}),u=await fetch(`/vulfinder/api/verification-report?${l}`,{signal:t,cache:"no-store"});if(!u.ok){let o=await u.json();throw new Error(o.error||`HTTP ${u.status}`)}return u.text()},async tasks(e){return(await Li("/vulfinder/api/tasks",e)).tasks??[]},state(e,a){return Li(`/vulfinder/api/state?taskId=${encodeURIComponent(e)}`,a)},settings(e){return Li("/vulfinder/api/settings",e)},async saveSettings(e){let a=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:e})}),t=await a.json();if(!a.ok)throw new Error(t.error||`HTTP ${a.status}`);return t}};var Rh=`.vf-console {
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
`;var Oh=`/* Compact sidebar: the canvas consumes the remaining space. */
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
  grid-template-columns: repeat(5, minmax(0, 1fr));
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
  gap: 4px;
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
`;var Bd=G(xe(),1),Nh=document.createElement("style");Nh.textContent=Rh+Oh;document.head.append(Nh);document.body.style.margin="0";document.body.style.background="#101713";(0,Bh.createRoot)(document.getElementById("root")).render((0,Bd.jsx)(Eh.default.StrictMode,{children:(0,Bd.jsx)(Dh,{source:zh,visible:!0})}));})();
