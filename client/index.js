/* Vulfinder sidebar. Source: frontend/src. AGPL-3.0-only. */
window.__ModuleLoader__.load({id:'dsh-vulfinder',factory:(require)=>{var module={exports:{}};var exports=module.exports;var Ot=Object.create;var ha=Object.defineProperty;var Ut=Object.getOwnPropertyDescriptor;var zt=Object.getOwnPropertyNames;var Et=Object.getPrototypeOf,Wt=Object.prototype.hasOwnProperty;var Vt=(a,t)=>{for(var o in t)ha(a,o,{get:t[o],enumerable:!0})},Ra=(a,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let d of zt(t))!Wt.call(a,d)&&d!==o&&ha(a,d,{get:()=>t[d],enumerable:!(s=Ut(t,d))||s.enumerable});return a};var de=(a,t,o)=>(o=a!=null?Ot(Et(a)):{},Ra(t||!a||!a.__esModule?ha(o,"default",{value:a,enumerable:!0}):o,a)),Gt=a=>Ra(ha({},"__esModule",{value:!0}),a);var so={};Vt(so,{apply:()=>ro,inject:()=>oo,name:()=>to});module.exports=Gt(so);var Oe=de(require("react"),1);var Ya=de(require("react"),1);var Qa="data:image/png;base64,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";function La({size:a=20}){return Ya.default.createElement("img",{src:Qa,alt:"",width:a,height:a,draggable:!1,style:{display:"block",flexShrink:0}})}var e=de(require("react"),1);var re=de(require("react"),1);var Ca=require("react");var et=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ia=(...a)=>a.filter((t,o,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===o).join(" ").trim();var Xe=require("react");var at={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var tt=(0,Xe.forwardRef)(({color:a="currentColor",size:t=24,strokeWidth:o=2,absoluteStrokeWidth:s,className:d="",children:u,iconNode:r,...p},v)=>(0,Xe.createElement)("svg",{ref:v,...at,width:t,height:t,stroke:a,strokeWidth:s?Number(o)*24/Number(t):o,className:Ia("lucide",d),...p},[...r.map(([c,m])=>(0,Xe.createElement)(c,m)),...Array.isArray(u)?u:[u]]));var x=(a,t)=>{let o=(0,Ca.forwardRef)(({className:s,...d},u)=>(0,Ca.createElement)(tt,{ref:u,iconNode:t,className:Ia(`lucide-${et(a)}`,s),...d}));return o.displayName=`${a}`,o};var $e=x("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var Ke=x("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);var we=x("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var je=x("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var Pe=x("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var Ze=x("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Ue=x("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var De=x("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var _e=x("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Je=x("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var Re=x("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var Qe=x("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var ke=x("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var Me=x("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var Ae=x("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var Ye=x("HardDrive",[["line",{x1:"22",x2:"2",y1:"12",y2:"12",key:"1y58io"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16",key:"sgf278"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16",key:"1l4acy"}]]);var me=x("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var ea=x("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var le=x("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var aa=x("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var ta=x("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var oa=x("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Te=x("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var ra=x("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);var sa=x("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);var la=x("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var Be=x("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var Fe=x("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var da=x("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var ua=x("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var ge=x("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var qe=x("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var Se=x("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var ye=x("SquareActivity",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7",key:"15hlnc"}]]);var na=x("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var ia=x("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var fa=x("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var Ne=x("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var He=x("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var pe=x("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function ot({task:a,demo:t,busy:o,error:s,onConfirm:d,onClose:u}){let r=(0,re.useId)(),p=(0,re.useId)(),v=(0,re.useRef)(null),c=(0,re.useRef)(null);return(0,re.useEffect)(()=>{let m=document.activeElement;return c.current?.focus(),()=>{m?.isConnected&&m.focus()}},[]),re.default.createElement("div",{className:"vf-dialog-backdrop",onClick:m=>{m.target===m.currentTarget&&!o&&u()}},re.default.createElement("div",{ref:v,className:"vf-delete-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":r,"aria-describedby":p,"aria-busy":o,onKeyDown:m=>{if(m.key==="Escape"&&(m.preventDefault(),m.stopPropagation(),o||u()),m.key==="Tab"){let L=[...v.current?.querySelectorAll("button:not(:disabled)")??[]];if(!L.length){m.preventDefault();return}let b=L[0],D=L[L.length-1];m.shiftKey&&document.activeElement===b?(m.preventDefault(),D.focus()):!m.shiftKey&&document.activeElement===D&&(m.preventDefault(),b.focus())}}},re.default.createElement("h3",{id:r},"\u79FB\u5165\u56DE\u6536\u7AD9\uFF1F"),re.default.createElement("p",{className:"vf-delete-task-name"},a.title||a.goal||"\u672A\u547D\u540D\u4EFB\u52A1"),re.default.createElement("p",{id:p},t?"\u53EA\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u4E0D\u66F4\u6539\u78C1\u76D8\u6587\u4EF6\u3002":"\u5C06\u7EC8\u6B62\u8BE5\u4EFB\u52A1\u53CA\u5176\u5173\u8054\u4F1A\u8BDD\uFF0C\u5E76\u4ECE\u5217\u8868\u79FB\u9664\u3002\u6574\u4E2A\u4EFB\u52A1\u76EE\u5F55\u4F1A\u79FB\u5165\u539F\u5B58\u50A8\u4F4D\u7F6E\u7684 .trash\uFF0C\u6587\u4EF6\u4ECD\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\u3002\u5916\u90E8\u5DE5\u4F5C\u533A\u548C\u4F1A\u8BDD\u5386\u53F2\u4F1A\u4FDD\u7559\u3002"),s&&re.default.createElement("p",{className:"vf-delete-error",role:"alert"},s),re.default.createElement("div",{className:"vf-dialog-actions"},re.default.createElement("button",{ref:c,disabled:o,onClick:u},"\u53D6\u6D88"),re.default.createElement("button",{className:"vf-danger-button",disabled:o,onClick:d},o?re.default.createElement(le,{size:13,className:"vf-spin"}):re.default.createElement(Ne,{size:13}),o?"\u6B63\u5728\u79FB\u5165\u2026":s?"\u91CD\u8BD5\u79FB\u5165":"\u79FB\u5165\u56DE\u6536\u7AD9"))))}function Na(a){let t=`task:${a.taskId}`,o=[{id:t,kind:"goal",title:a.title||a.goal,status:a.status,raw:null,x:0,y:0},...a.intents.map(l=>({id:l.id,kind:"intent",title:l.summary,status:l.status,raw:l,x:0,y:0})),...a.facts.map(l=>({id:l.id,kind:"fact",title:l.summary,status:l.confidence||"observed",raw:l,x:0,y:0})),...a.findings.map(l=>({id:l.id,kind:"finding",title:l.title,status:l.status,raw:l,x:0,y:0}))],s=new Set(o.map(l=>l.id)),d=[],u=(l,h,A)=>{l!==h&&s.has(l)&&s.has(h)&&!d.some(f=>f.source===l&&f.target===h)&&d.push({source:l,target:h,label:A})};for(let l of a.intents){l.parentIds?.length||u(t,l.id,"\u89C4\u5212");for(let h of l.parentIds??[])u(h,l.id,"\u6D3E\u751F")}for(let l of a.facts)l.intentId&&u(l.intentId,l.id,"\u4EA7\u51FA");for(let l of a.findings)l.intentId&&u(l.intentId,l.id,"\u53D1\u73B0");let r=new Set(a.facts.map(l=>l.id));for(let l of a.findings)for(let h of l.factIds??[])r.has(h)&&u(h,l.id,"\u652F\u6491");for(let l of a.edges??[])u(l.src??l.source??"",l.dst??l.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[l.rel??""]??l.rel??"\u5173\u8054");let p=new Map,v=(l,h)=>{if(p.has(l))return p.get(l);if(h.has(l))return 0;let A=new Set(h).add(l),f=d.filter(T=>T.target===l&&!A.has(T.source)),B=f.length?Math.max(...f.map(T=>v(T.source,A)))+1:0;return p.set(l,B),B};o.forEach(l=>v(l.id,new Set));let c=Math.max(0,...p.values());o.filter(l=>l.kind==="finding"&&!d.some(h=>h.source===l.id||h.target===l.id)).forEach(l=>p.set(l.id,c+1));let m=new Map;o.forEach(l=>{let h=p.get(l.id)??0;m.set(h,[...m.get(h)??[],l])});let b=140+(Math.max(1,...[...m.values()].map(l=>l.length))-1)*120,D=new Map(o.map(l=>[l.id,l])),I=l=>{let h=d.filter(A=>A.target===l.id).map(A=>D.get(A.source));return h.length?h.reduce((A,f)=>A+f.y+92/2,0)/h.length:b/2};return[...m].sort(([l],[h])=>l-h).forEach(([l,h])=>{h.sort((A,f)=>I(A)-I(f)),h.forEach((A,f)=>{A.x=24+l*232,A.y=(b-(92+(h.length-1)*120))/2+f*120})}),{nodes:o,edges:d,width:216+Math.max(0,...m.keys())*232,height:b}}function rt(a,t){let o=new Set,s=(d,u)=>{let r=new Set([d]),p=[d];for(;p.length;){let v=p.shift();for(let c of t){if(c[u]!==v)continue;let m=c[u==="source"?"target":"source"];r.has(m)||(r.add(m),o.add(m),p.push(m))}}};return a&&(o.add(a),s(a,"source"),s(a,"target")),o}var J=de(require("react"),1);var z=de(require("react"),1);var y=de(require("react"),1);var st="vulfinder.storage.reminderDays",lt=[0,7,30,90,180],Ha=(a,t)=>{if(t&&!a)return"\u672A\u80FD\u7EDF\u8BA1";let o=a>0?Math.min(4,Math.floor(Math.log(a)/Math.log(1024))):0,s=(a/1024**o).toLocaleString("zh-CN",{maximumFractionDigits:1});return(t?"\u81F3\u5C11 ":"")+s+" "+["B","KiB","MiB","GiB","TiB"][o]};function $t({usage:a,demo:t}){let[o,s]=(0,y.useState)(()=>{if(t)return 30;try{let c=Number(localStorage.getItem(st)??30);if(lt.includes(c))return c}catch{}return 30}),[d,u]=(0,y.useState)(!1),{trash:r}=a,p=a.measuredAt-o*864e5,v=c=>{if(s(c),!t)try{localStorage.setItem(st,String(c)),u(!1)}catch{u(!0)}};return y.default.createElement("div",{className:"vf-retention"},y.default.createElement("label",null,"\u4FDD\u7559\u63D0\u9192",y.default.createElement("select",{className:"vf-settings-input",value:o,onChange:c=>v(Number(c.target.value))},lt.map(c=>y.default.createElement("option",{key:c,value:c},c?c+" \u5929":"\u5173\u95ED")))),y.default.createElement("p",{className:"vf-settings-hint"},"\u6309\u56DE\u6536\u76EE\u5F55\u7684\u6700\u540E\u4FEE\u6539\u65F6\u95F4\u6807\u8BB0\uFF0C\u5B9E\u9645\u79FB\u5165\u65F6\u95F4\u53EF\u80FD\u4E0D\u540C\u3002",t||d?"\u8BBE\u7F6E\u4EC5\u5728\u6B64\u9875\u9762\u751F\u6548\u3002":"\u504F\u597D\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668\u3002","\u4E0D\u4F1A\u81EA\u52A8\u6E05\u7406\u6587\u4EF6\u3002"),r.records.length>0&&y.default.createElement("details",null,y.default.createElement("summary",null,"\u67E5\u770B\u56DE\u6536\u8BB0\u5F55\uFF08",r.records.length,r.count>r.records.length?" \u6761\uFF0C\u6309\u4FEE\u6539\u65F6\u95F4\u622A\u53D6":" \u6761","\uFF09"),y.default.createElement("ul",{"aria-label":"\u56DE\u6536\u8BB0\u5F55"},r.records.map((c,m)=>y.default.createElement("li",{key:m},y.default.createElement("code",null,c.taskId),y.default.createElement("span",null,Ha(c.bytes,c.partial)),y.default.createElement("small",null,"\u4FEE\u6539\u4E8E ",new Date(c.modifiedAt).toLocaleDateString("zh-CN")),o>0&&c.modifiedAt<=p&&y.default.createElement("strong",null,"\u5DF2\u6EE1 ",o," \u5929"))))))}function dt({source:a,value:t}){let o=t.storageRoots?.length?t.storageRoots:[t.storageDir],[s,d]=(0,y.useState)(Math.max(0,o.indexOf(t.storageDir))),[u,r]=(0,y.useState)(null),[p,v]=(0,y.useState)(!1),[c,m]=(0,y.useState)(""),L=(0,y.useRef)(null);(0,y.useEffect)(()=>()=>L.current?.abort(),[]);let b=o[s],D=b.includes("\\")?"\\":"/";async function I(){if(L.current)return;let l=new AbortController;L.current=l,v(!0),r(null),m("");try{let h=await a.storageUsage(s,l.signal);if(h.root!==b)throw new Error("\u76EE\u5F55\u5217\u8868\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u8BBE\u7F6E\u3002");l.signal.aborted||r(h)}catch(h){l.signal.aborted||m(h.message)}finally{L.current=null,l.signal.aborted||v(!1)}}return y.default.createElement("section",{className:"vf-storage-overview","aria-label":"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9"},y.default.createElement("h3",null,y.default.createElement(Ye,{size:15,"aria-hidden":"true"}),"\u5B58\u50A8\u5360\u7528\u4E0E\u56DE\u6536\u7AD9"),y.default.createElement("p",{className:"vf-settings-hint"},"\u66F4\u6539\u8DEF\u5F84\u4E0D\u4F1A\u642C\u8FC1\u5386\u53F2\u6570\u636E\u3002\u79FB\u5165\u56DE\u6536\u7AD9\u540E\u6587\u4EF6\u4ECD\u5360\u7528\u78C1\u76D8\u7A7A\u95F4\u3002"),y.default.createElement("details",null,y.default.createElement("summary",null,"\u67E5\u770B\u4FDD\u5B58\u4F4D\u7F6E\uFF08",o.length," \u4E2A\u76EE\u5F55\uFF09"),y.default.createElement("dl",{className:"vf-settings-paths"},o.map(l=>y.default.createElement("div",{key:l},y.default.createElement("dt",null,l===t.storageDir?"\u65B0\u4EFB\u52A1\u5F53\u524D\u4F7F\u7528":"\u5176\u4ED6\u5DF2\u767B\u8BB0\u76EE\u5F55"),y.default.createElement("dd",null,y.default.createElement("code",null,l)))),y.default.createElement("div",null,y.default.createElement("dt",null,"\u8BBE\u7F6E\u6587\u4EF6"),y.default.createElement("dd",null,y.default.createElement("code",null,t.settingsFile))))),y.default.createElement("label",{className:"vf-settings-label"},"\u7EDF\u8BA1\u76EE\u5F55",y.default.createElement("select",{className:"vf-settings-input",disabled:p,value:s,onChange:l=>{r(null),m(""),d(Number(l.target.value))}},o.map((l,h)=>y.default.createElement("option",{key:l,value:h},l===t.storageDir?"\u5F53\u524D":"\u5DF2\u767B\u8BB0"," \xB7 ",l)))),y.default.createElement("div",{className:"vf-trash-location"},y.default.createElement(Ke,{size:14,"aria-hidden":"true"}),y.default.createElement("code",null,b.replace(/[\\/]+$/,""),D,".trash")),y.default.createElement("p",{className:"vf-settings-hint"},a.kind==="demo"?"\u6F14\u793A\u7EDF\u8BA1\u4F7F\u7528\u793A\u4F8B\u6570\u636E\u3002":"\u4EC5\u5728\u70B9\u51FB\u540E\u7EDF\u8BA1\u4EFB\u52A1\u548C\u56DE\u6536\u7AD9\u7684\u6587\u4EF6\u5927\u5C0F\uFF0C\u4E0D\u8BFB\u53D6\u6587\u4EF6\u6B63\u6587\u3002"),y.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:p,onClick:I},p?"\u7EDF\u8BA1\u4E2D\u2026":u?"\u91CD\u65B0\u7EDF\u8BA1":"\u7EDF\u8BA1\u5B58\u50A8\u5360\u7528"),c&&y.default.createElement("p",{role:"alert",className:"vf-settings-error"},c),u&&y.default.createElement(y.default.Fragment,null,y.default.createElement("dl",{className:"vf-settings-values"},y.default.createElement("div",null,y.default.createElement("dt",null,"\u4EFB\u52A1\u76EE\u5F55 \xB7 ",u.tasks.partial?"\u90E8\u5206\u7EDF\u8BA1":u.tasks.count+" \u9879"),y.default.createElement("dd",null,Ha(u.tasks.bytes,u.tasks.partial))),y.default.createElement("div",null,y.default.createElement("dt",null,"\u56DE\u6536\u7AD9 \xB7 ",u.trash.partial?"\u90E8\u5206\u7EDF\u8BA1":u.trash.count+" \u9879"),y.default.createElement("dd",null,Ha(u.trash.bytes,u.trash.partial)))),y.default.createElement("p",{role:"status",className:"vf-settings-hint"},u.tasks.partial||u.trash.partial?"\u90E8\u5206\u7EDF\u8BA1\u3002\u5DF2\u8DF3\u8FC7\u94FE\u63A5\u3001\u4E0D\u53EF\u8BFB\u9879\u6216\u8D85\u51FA\u7EDF\u8BA1\u4E0A\u9650\u7684\u6587\u4EF6\u3002":"\u7EDF\u8BA1\u5B8C\u6210\u3002","\u663E\u793A\u6587\u4EF6\u5927\u5C0F\u4E4B\u548C\uFF0C\u5B9E\u9645\u78C1\u76D8\u5360\u7528\u53EF\u80FD\u4E0D\u540C\u3002"),y.default.createElement($t,{usage:u,demo:a.kind==="demo"})))}function ut({source:a,artifactDir:t,onSaved:o}){let[s,d]=(0,z.useState)(null),[u,r]=(0,z.useState)(""),[p,v]=(0,z.useState)(!0),[c,m]=(0,z.useState)(!1),[L,b]=(0,z.useState)(""),[D,I]=(0,z.useState)(""),[l,h]=(0,z.useState)(0);(0,z.useEffect)(()=>{let T=new AbortController,n=!0;return v(!0),b(""),a.settings(T.signal).then(C=>{n&&(d(C),r(C.storageDir))}).catch(C=>{n&&b(C.message)}).finally(()=>{n&&v(!1)}),()=>{n=!1,T.abort()}},[a,l]);let A=async()=>{m(!0),b(""),I("");try{let T=await a.saveSettings(u.trim());d(T),r(T.storageDir),I(a.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),o()}catch(T){b(T.message)}finally{m(!1)}},f=u.includes("\\")?"\\":"/",B=u.trim()?`${u.trim().replace(/[\\/]+$/,"")}${f}tasks${f}<task-id>`:"\u2014";return z.default.createElement("div",{className:"vf-settings-form"},z.default.createElement("div",{className:"vf-settings-section-head"},z.default.createElement("h3",null,"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E")),p?z.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"):s&&z.default.createElement(z.default.Fragment,null,z.default.createElement("label",{className:"vf-settings-label"},"\u5B58\u50A8\u6839\u76EE\u5F55",z.default.createElement("span",{className:"vf-settings-path-field"},z.default.createElement(Ae,{size:15,"aria-hidden":"true"}),z.default.createElement("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:u,disabled:c,onChange:T=>{r(T.target.value),I(""),b("")}}))),z.default.createElement("dl",{className:"vf-settings-paths"},z.default.createElement("div",null,z.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u76EE\u5F55"),z.default.createElement("dd",null,z.default.createElement("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84"},B))),t&&z.default.createElement("div",null,z.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"),z.default.createElement("dd",null,z.default.createElement("code",{"aria-label":"\u5F53\u524D\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84"},t)))),z.default.createElement("p",{className:"vf-settings-hint"},"\u4FDD\u5B58\u65F6\u68C0\u67E5\u76EE\u5F55\u5199\u5165\u6743\u9650\uFF0C\u53D8\u66F4\u4EC5\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),z.default.createElement("div",{className:"vf-settings-actions"},z.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:c||u===s.defaultDir,onClick:()=>{r(s.defaultDir),I(""),b("")}},"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"),z.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:A,disabled:c||!u.trim()||u.trim()===s.storageDir},c?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"))),L&&z.default.createElement("div",{role:"alert",className:"vf-settings-error"},L,!s&&z.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:()=>h(T=>T+1)},"\u91CD\u65B0\u8BFB\u53D6")),D&&z.default.createElement("p",{role:"status",className:"vf-settings-success"},D),s&&!p&&z.default.createElement(dt,{key:s.storageDir,source:a,value:s}))}var q=de(require("react"),1),nt=a=>a===null?"\u4E0D\u8BBE\u4E0A\u9650":a===void 0?"\u2014":String(a);function it({source:a,taskId:t,task:o,onSaved:s}){let[d,u]=(0,q.useState)(!0),[r,p]=(0,q.useState)(3),[v,c]=(0,q.useState)(!1),[m,L]=(0,q.useState)("3"),[b,D]=(0,q.useState)(!1),[I,l]=(0,q.useState)(!1),h=(0,q.useRef)(!1),[A,f]=(0,q.useState)(""),[B,T]=(0,q.useState)(""),[n,C]=(0,q.useState)(0),[g,S]=(0,q.useState)(!1),k=(0,q.useRef)(null),O=(0,q.useRef)(!1);k.current?.taskId!==t&&(k.current=null),o?.taskId===t&&(k.current=o);let w=k.current,X=!!w&&!["done","cancelled"].includes(w.status),ae=W=>{c(W===null),L(String(W===null?3:W))};(0,q.useEffect)(()=>{let W=!0,$=new AbortController;return u(!0),S(!1),f(""),T(""),D(!1),O.current=!1,a.settings($.signal).then(ue=>{if(!W)return;let M=ue.defaultWorkerLimit===void 0?3:ue.defaultWorkerLimit;p(M);let K=k.current,ee=K&&!["done","cancelled"].includes(K.status)&&K.workerLimit!==void 0?K.workerLimit:M;ae(ee),O.current=!!K,S(!0)}).catch(ue=>{W&&f(ue.message)}).finally(()=>{W&&u(!1)}),()=>{W=!1,$.abort()}},[a,t,n]),(0,q.useEffect)(()=>{!g||b||O.current||!w||(X&&w.workerLimit!==void 0&&ae(w.workerLimit),O.current=!0)},[g,b,w,X]);let se=v||/^[1-9]\d*$/.test(m)&&Number.isSafeInteger(Number(m)),te=v?null:Number(m),oe=te!==r||X&&w?.workerLimit!==te,_=()=>{D(!0),T(""),f("")},U=async()=>{if(!(!se||h.current)){h.current=!0,l(!0),f(""),T("");try{let W=await a.configureWorkers(X?w.taskId:null,te);p(W.defaultWorkerLimit),D(!1),T(a.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":W.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),s()}catch(W){f(W.message)}finally{h.current=!1,l(!1)}}};return q.default.createElement("div",{className:"vf-settings-form"},q.default.createElement("div",{className:"vf-settings-section-head"},q.default.createElement("h3",null,"Worker \u5E76\u53D1\u4E0A\u9650")),d?q.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"):g?q.default.createElement(q.default.Fragment,null,q.default.createElement("dl",{className:"vf-settings-values"},w&&q.default.createElement("div",null,q.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),q.default.createElement("dd",null,nt(w.workerLimit))),q.default.createElement("div",null,q.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),q.default.createElement("dd",null,nt(r)))),q.default.createElement("div",{className:"vf-settings-worker-controls"},q.default.createElement("label",{className:"vf-settings-label"},"\u5E76\u53D1\u6570\u91CF",q.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:v?"":m,placeholder:"\u2014",disabled:I||v,onChange:W=>{L(W.target.value),_()}})),q.default.createElement("label",{className:"vf-settings-switch"},q.default.createElement("input",{type:"checkbox",role:"switch",checked:v,disabled:I,onChange:W=>{c(W.target.checked),_()}}),"\u4E0D\u8BBE\u4E0A\u9650")),q.default.createElement("p",{className:"vf-settings-hint"},X?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),b&&!se&&q.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"),q.default.createElement("div",{className:"vf-settings-actions"},q.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:U,disabled:I||!se||!oe},I?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"))):null,A&&q.default.createElement("div",{className:"vf-settings-error",role:"alert"},A,q.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:g?U:()=>C(W=>W+1),disabled:I||g&&!se},g?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),B&&q.default.createElement("p",{className:"vf-settings-success",role:"status"},B))}var F=de(require("react"),1);var ba={planner:null,worker:null,verifier:null,builder:null},ft=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function ze(a){return{planner:a?.planner||null,worker:a?.worker||null,verifier:a?.verifier||null,builder:a?.builder||null}}function ct(a,t){return a.planner===t.planner&&a.worker===t.worker&&a.verifier===t.verifier&&a.builder===t.builder}function pt({source:a,taskId:t,task:o,onSaved:s}){let[d,u]=(0,F.useState)(!0),[r,p]=(0,F.useState)(!1),[v,c]=(0,F.useState)({available:!1,defaultModel:null,models:[]}),[m,L]=(0,F.useState)(ba),[b,D]=(0,F.useState)(ba),[I,l]=(0,F.useState)(!1),[h,A]=(0,F.useState)(!1),[f,B]=(0,F.useState)(""),[T,n]=(0,F.useState)(""),[C,g]=(0,F.useState)(0),S=(0,F.useRef)(!1),k=(0,F.useRef)(null),O=(0,F.useRef)(!1);k.current?.taskId!==t&&(k.current=null),o?.taskId===t&&(k.current=o);let w=k.current,X=!!w&&!["done","cancelled"].includes(w.status);(0,F.useEffect)(()=>{let M=!0,K=new AbortController;return u(!0),p(!1),B(""),n(""),l(!1),O.current=!1,Promise.all([a.settings(K.signal),a.models(K.signal)]).then(([ee,R])=>{if(!M)return;let ne=ze(ee.defaultRoleModels);c(R),L(ne);let Y=k.current,xe=Y&&!["done","cancelled"].includes(Y.status)&&Y.roleModels?ze(Y.roleModels):ne;D(xe),O.current=!!Y,p(!0)}).catch(ee=>{M&&B(ee.message)}).finally(()=>{M&&u(!1)}),()=>{M=!1,K.abort()}},[a,t,C]),(0,F.useEffect)(()=>{!r||I||O.current||!w||(X&&w.roleModels&&D(ze(w.roleModels)),O.current=!0)},[r,I,w,X]);let ae=(0,F.useMemo)(()=>{let M=new Map;for(let K of v.models){let ee=K.provider,R=M.get(ee);R||(R={label:K.providerName||K.provider,items:[]},M.set(ee,R)),R.items.push(K)}return[...M.entries()]},[v.models]),se=(0,F.useMemo)(()=>new Set(v.models.map(M=>M.value)),[v.models]),te=w?.roleModels?ze(w.roleModels):ba,oe=!ct(b,m)||X&&!ct(b,te),_=ft.some(M=>b[M.key]!==null),U=(M,K)=>{D(ee=>({...ee,[M]:K||null})),l(!0),n(""),B("")},W=()=>{D(ba),l(!0),n(""),B("")},$=async()=>{if(!S.current){S.current=!0,A(!0),B(""),n("");try{let M=await a.configureRoleModels(X?w.taskId:null,b);L(ze(M.defaultRoleModels)),D(ze(M.roleModels)),l(!1),n(a.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":M.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),s()}catch(M){B(M.message)}finally{S.current=!1,A(!1)}}},ue=v.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${v.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return F.default.createElement("div",{className:"vf-settings-form"},F.default.createElement("div",{className:"vf-settings-section-head"},F.default.createElement("h3",null,"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"),F.default.createElement("button",{className:"vf-settings-button",type:"button",disabled:d||h,onClick:()=>g(M=>M+1)},F.default.createElement(Be,{size:13,className:d?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868")),d?F.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"):r?F.default.createElement(F.default.Fragment,null,v.available?v.models.length===0?F.default.createElement("p",{className:"vf-settings-hint"},"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"):null:F.default.createElement("p",{className:"vf-settings-hint"},"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"),F.default.createElement("div",{className:"vf-settings-models"},ft.map(({key:M,label:K,hint:ee})=>{let R=b[M]??"",ne=!!(R&&!se.has(R));return F.default.createElement("label",{className:"vf-settings-model-row",key:M,title:ee},F.default.createElement("span",null,K),F.default.createElement("select",{className:"vf-settings-input","aria-label":`${K}\u6A21\u578B`,value:R,disabled:h||!v.available&&!R,onChange:Y=>U(M,Y.target.value)},F.default.createElement("option",{value:""},ue),ne&&F.default.createElement("option",{value:R},R,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"),ae.map(([Y,xe])=>F.default.createElement("optgroup",{key:Y,label:xe.label},xe.items.map(fe=>F.default.createElement("option",{key:fe.value,value:fe.value},fe.name===fe.id?fe.id:`${fe.name} (${fe.id})`))))))})),F.default.createElement("p",{className:"vf-settings-hint"},X?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),F.default.createElement("div",{className:"vf-settings-actions"},_&&F.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:W,disabled:h},"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"),F.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:$,disabled:h||!oe},h?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"))):null,f&&F.default.createElement("div",{className:"vf-settings-error",role:"alert"},f,F.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:r?$:()=>g(M=>M+1),disabled:h},r?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),T&&F.default.createElement("p",{className:"vf-settings-success",role:"status"},T))}var N=de(require("react"),1),ka=4,Kt=[{value:0,label:"\u4E0D\u9650\uFF08\u5168\u90E8\u590D\u6838\uFF09",desc:"\u6240\u6709\u53D1\u73B0\u5747\u81EA\u52A8\u9001 Verifier \u590D\u6D4B"},{value:.1,label:"\u4F4E\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 0.1\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30 0.0 \u5206\u6761\u76EE"},{value:4,label:"\u4E2D\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 4.0\uFF0C\u9ED8\u8BA4\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30\u4F4E\u5371\u6761\u76EE\uFF0C\u8282\u7701 Verifier \u5F00\u9500"},{value:7,label:"\u9AD8\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 7.0\uFF09",desc:"\u4EC5\u81EA\u52A8\u590D\u6838\u9884\u4F30\u9AD8\u5371\u4E0E\u5371\u6025\u6761\u76EE"}];function Sa(a){return a===void 0?"\u2014":a<=0?"\u4E0D\u9650\uFF08\u5168\u90E8\uFF09":a===.1?"\u4F4E\u5371 \u2265 0.1":a===4?"\u4E2D\u5371 \u2265 4.0":a===7?"\u9AD8\u5371 \u2265 7.0":`CVSS \u2265 ${a.toFixed(1)}`}function mt({source:a,taskId:t,task:o,onSaved:s}){let[d,u]=(0,N.useState)(!0),[r,p]=(0,N.useState)(!1),[v,c]=(0,N.useState)(ka),[m,L]=(0,N.useState)(ka.toFixed(1)),[b,D]=(0,N.useState)(!1),[I,l]=(0,N.useState)(!1),[h,A]=(0,N.useState)(""),[f,B]=(0,N.useState)(""),[T,n]=(0,N.useState)(0),C=(0,N.useRef)(!1),g=(0,N.useRef)(null),S=(0,N.useRef)(!1);g.current?.taskId!==t&&(g.current=null),o?.taskId===t&&(g.current=o);let k=g.current,O=!!k&&!["done","cancelled"].includes(k.status);(0,N.useEffect)(()=>{let U=!0,W=new AbortController;return u(!0),p(!1),A(""),B(""),D(!1),S.current=!1,a.settings(W.signal).then($=>{if(!U)return;let ue=typeof $.defaultVerifyMinScore=="number"?$.defaultVerifyMinScore:ka;c(ue);let M=g.current,K=M&&!["done","cancelled"].includes(M.status)&&typeof M.verifyMinScore=="number"?M.verifyMinScore:ue;L(String(K)),S.current=!!M,p(!0)}).catch($=>{U&&A($.message)}).finally(()=>{U&&u(!1)}),()=>{U=!1,W.abort()}},[a,t,T]),(0,N.useEffect)(()=>{!r||b||S.current||!k||(O&&typeof k.verifyMinScore=="number"&&L(String(k.verifyMinScore)),S.current=!0)},[r,b,k,O]);let w=Number(m),X=m.trim()!==""&&Number.isFinite(w)&&w>=0&&w<=10,ae=X?Math.round(w*10)/10:ka,se=typeof k?.verifyMinScore=="number"?k.verifyMinScore:v,te=ae!==v||O&&se!==ae,oe=U=>{L(String(U)),D(!0),B(""),A("")},_=async()=>{if(!(!X||C.current)){C.current=!0,l(!0),A(""),B("");try{let U=await a.configureVerifyThreshold(O?k.taskId:null,ae);c(U.defaultVerifyMinScore??ae),L(String(U.verifyMinScore)),D(!1),B(a.kind==="demo"?"\u6F14\u793A\u590D\u6838\u9608\u503C\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":U.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u53D1\u73B0\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u9608\u503C\u5206\u6D41\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u590D\u6838\u9608\u503C\u3002"),s()}catch(U){A(U.message)}finally{C.current=!1,l(!1)}}};return N.default.createElement("div",{className:"vf-settings-form"},N.default.createElement("div",{className:"vf-settings-section-head"},N.default.createElement("h3",null,"\u81EA\u52A8\u590D\u6838\u6700\u4F4E\u6863\u4F4D")),d?N.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u590D\u6838\u9608\u503C\u2026"):r?N.default.createElement(N.default.Fragment,null,N.default.createElement("dl",{className:"vf-settings-values"},k&&N.default.createElement("div",null,N.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),N.default.createElement("dd",null,Sa(k.verifyMinScore))),N.default.createElement("div",null,N.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),N.default.createElement("dd",null,Sa(v)))),N.default.createElement("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u5FEB\u6377\u590D\u6838\u6863\u4F4D"},Kt.map(U=>{let W=X&&ae===U.value;return N.default.createElement("button",{key:U.value,type:"button",role:"radio","aria-checked":W,className:`vf-settings-preset ${W?"is-active":""}`,disabled:I,onClick:()=>oe(U.value)},N.default.createElement("strong",null,U.label),N.default.createElement("span",null,U.desc))})),N.default.createElement("label",{className:"vf-settings-label"},"\u81EA\u5B9A\u4E49\u6700\u4F4E CVSS \u5206\u6570\uFF080.0 \u2013 10.0\uFF09",N.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u81EA\u5B9A\u4E49\u6700\u4F4E\u590D\u6838 CVSS \u5206\u6570",min:"0",max:"10",step:"0.1",value:m,disabled:I,onChange:U=>{L(U.target.value),D(!0),B(""),A("")}})),N.default.createElement("p",{className:"vf-settings-hint"},"\u4F4E\u4E8E\u9608\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF08PR:H\uFF09\u7684\u53D1\u73B0\u4F1A\u9ED8\u8BA4\u6298\u53E0\u3001\u4E0D\u81EA\u52A8\u6D88\u8017 Verifier\uFF1B\u672C\u5730\u6743\u9650\uFF08AV:L\uFF09\u4E0D\u53D7\u6B64\u9650\u5236\u3002\u82E5\u8BE5\u6761\u76EE\u662F\u653B\u51FB\u94FE\u73AF\u8282\uFF0C\u4ECD\u53EF\u5728\u53D1\u73B0\u5217\u8868\u70B9\u51FB\u300C\u4ECD\u8981\u590D\u6838\u300D\u6216\u7531 Planner \u5F3A\u5236\u9001\u9A8C\u3002"),b&&!X&&N.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165 0 \u5230 10 \u4E4B\u95F4\u7684\u6570\u5B57\uFF080 \u8868\u793A\u4E0D\u8BBE\u9608\u503C\u3001\u5168\u90E8\u590D\u6838\uFF09\u3002"),N.default.createElement("div",{className:"vf-settings-actions"},N.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:_,disabled:I||!X||!te},I?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u590D\u6838\u9608\u503C"))):null,h&&N.default.createElement("div",{className:"vf-settings-error",role:"alert"},h,N.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:r?_:()=>n(U=>U+1),disabled:I||r&&!X},r?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),f&&N.default.createElement("p",{className:"vf-settings-success",role:"status"},f))}var P=de(require("react"),1),he={maxWorkerExploreSteps:200,workerWrapupGraceSeconds:120,coldDebounceRounds:3};function Ie(a){return{maxWorkerExploreSteps:a&&Object.hasOwn(a,"maxWorkerExploreSteps")?a.maxWorkerExploreSteps??null:he.maxWorkerExploreSteps,workerWrapupGraceSeconds:typeof a?.workerWrapupGraceSeconds=="number"?a.workerWrapupGraceSeconds:he.workerWrapupGraceSeconds,coldDebounceRounds:a&&Object.hasOwn(a,"coldDebounceRounds")?a.coldDebounceRounds??null:he.coldDebounceRounds}}function gt(a){let t=Ie(a),o=t.maxWorkerExploreSteps===null?"\u6B65\u6570\u4E0D\u9650":`${t.maxWorkerExploreSteps}\u6B65/${t.workerWrapupGraceSeconds}\u79D2\u62A2\u6551`,s=t.coldDebounceRounds===null?"\u4E0D\u6298\u53E0":`${t.coldDebounceRounds}\u8F6E\u51B7\u6298\u53E0`;return`${o} \xB7 ${s}`}function xt(a){if(!a)return"\u2014";let t=Ie(a);return t.maxWorkerExploreSteps===null?"\u4E0D\u8BBE\u4E0A\u9650":`${t.maxWorkerExploreSteps} \u6B65\uFF08\u5BBD\u9650 ${t.workerWrapupGraceSeconds} \u79D2\uFF09`}function vt(a){if(!a)return"\u2014";let t=Ie(a);return t.coldDebounceRounds===null?"\u4E0D\u81EA\u52A8\u6298\u53E0":`\u9759\u9ED8 \u2265 ${t.coldDebounceRounds} \u8F6E`}function Oa(a,t){return a.maxWorkerExploreSteps===t.maxWorkerExploreSteps&&a.workerWrapupGraceSeconds===t.workerWrapupGraceSeconds&&a.coldDebounceRounds===t.coldDebounceRounds}function ht({source:a,taskId:t,task:o,onSaved:s}){let[d,u]=(0,P.useState)(!0),[r,p]=(0,P.useState)(!1),[v,c]=(0,P.useState)(he),[m,L]=(0,P.useState)(!1),[b,D]=(0,P.useState)(String(he.maxWorkerExploreSteps)),[I,l]=(0,P.useState)(String(he.workerWrapupGraceSeconds)),[h,A]=(0,P.useState)(!1),[f,B]=(0,P.useState)(String(he.coldDebounceRounds)),[T,n]=(0,P.useState)(!1),[C,g]=(0,P.useState)(!1),[S,k]=(0,P.useState)(""),[O,w]=(0,P.useState)(""),[X,ae]=(0,P.useState)(0),se=(0,P.useRef)(!1),te=(0,P.useRef)(null),oe=(0,P.useRef)(!1);te.current?.taskId!==t&&(te.current=null),o?.taskId===t&&(te.current=o);let _=te.current,U=!!_&&!["done","cancelled"].includes(_.status),W=j=>{L(j.maxWorkerExploreSteps===null),D(String(j.maxWorkerExploreSteps??he.maxWorkerExploreSteps)),l(String(j.workerWrapupGraceSeconds)),A(j.coldDebounceRounds===null),B(String(j.coldDebounceRounds??he.coldDebounceRounds))};(0,P.useEffect)(()=>{let j=!0,Ce=new AbortController;return u(!0),p(!1),k(""),w(""),n(!1),oe.current=!1,a.settings(Ce.signal).then(be=>{if(!j)return;let Ge=Ie(be.defaultRuntimePolicy);c(Ge);let ve=te.current,ga=ve&&!["done","cancelled"].includes(ve.status)&&ve.runtimePolicy?Ie(ve.runtimePolicy):Ge;W(ga),oe.current=!!ve,p(!0)}).catch(be=>{j&&k(be.message)}).finally(()=>{j&&u(!1)}),()=>{j=!1,Ce.abort()}},[a,t,X]),(0,P.useEffect)(()=>{!r||T||oe.current||!_||(U&&_.runtimePolicy&&W(Ie(_.runtimePolicy)),oe.current=!0)},[r,T,_,U]);let $=Number(b),ue=m||/^[1-9]\d*$/.test(b.trim())&&Number.isInteger($)&&$>=1&&$<=1e5,M=Number(I),K=/^[1-9]\d*$/.test(I.trim())&&Number.isInteger(M)&&M>=5&&M<=3600,ee=Number(f),R=h||/^[1-9]\d*$/.test(f.trim())&&Number.isInteger(ee)&&ee>=1&&ee<=100,ne=ue&&K&&R,Y={maxWorkerExploreSteps:m?null:ue?$:200,workerWrapupGraceSeconds:K?M:120,coldDebounceRounds:h?null:R?ee:3},xe=_?.runtimePolicy?Ie(_.runtimePolicy):v,fe=!Oa(Y,v)||U&&!Oa(Y,xe),ce=()=>{n(!0),w(""),k("")},ma=()=>{W(he),ce()},Le=async()=>{if(!(!ne||se.current)){se.current=!0,g(!0),k(""),w("");try{let j=await a.configureRuntimePolicy(U?_.taskId:null,Y),Ce=Ie(j.defaultRuntimePolicy??j.runtimePolicy);c(Ce),W(Ie(j.runtimePolicy)),n(!1),w(a.kind==="demo"?"\u6F14\u793A\u8FD0\u884C\u7B56\u7565\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":j.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u8FD0\u884C\u7B56\u7565\u6267\u884C\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u8FD0\u884C\u7B56\u7565\u3002"),s()}catch(j){k(j.message)}finally{se.current=!1,g(!1)}}};return P.default.createElement("div",{className:"vf-settings-form"},P.default.createElement("div",{className:"vf-settings-section-head"},P.default.createElement("h3",null,"\u4E34\u7EC8\u62A2\u6551\u4E0E\u56FE\u8C31\u8BB0\u5FC6")),d?P.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u7B56\u7565\u8BBE\u7F6E\u2026"):r?P.default.createElement(P.default.Fragment,null,P.default.createElement("dl",{className:"vf-settings-values"},_&&P.default.createElement("div",null,P.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),P.default.createElement("dd",null,gt(_.runtimePolicy??v))),P.default.createElement("div",null,P.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),P.default.createElement("dd",null,gt(v)))),P.default.createElement("div",{className:"vf-settings-worker-controls"},P.default.createElement("label",{className:"vf-settings-label"},"\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\uFF081 \u2013 100000\uFF09",P.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u5355\u610F\u56FE\u63A2\u7D22\u6B65\u6570\u4E0A\u9650",min:"1",max:"100000",step:"10",value:m?"":b,placeholder:"\u2014",disabled:C||m,onChange:j=>{D(j.target.value),ce()}})),P.default.createElement("label",{className:"vf-settings-switch"},P.default.createElement("input",{type:"checkbox",role:"switch",checked:m,disabled:C,onChange:j=>{L(j.target.checked),ce()}}),"\u4E0D\u8BBE\u4E0A\u9650")),P.default.createElement("label",{className:"vf-settings-label"},"\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF0C5 \u2013 3600\uFF09",P.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u4E34\u7EC8\u62A2\u6551\u5BBD\u9650\u65F6\u957F\uFF08\u79D2\uFF09",min:"5",max:"3600",step:"10",value:I,disabled:C,onChange:j=>{l(j.target.value),ce()}})),P.default.createElement("p",{className:"vf-settings-hint"},"\u5355\u4E2A Worker \u8FBE\u5230\u63A2\u7D22\u6B65\u6570\u540E\u81EA\u52A8\u8FDB\u5165\u300C\u7981\u63A2\u6D4B\u3001\u53EA\u5199\u56DE\u300D\u9636\u6BB5\uFF0C\u5728\u5BBD\u9650\u65F6\u95F4\u5185\u628A\u5DF2\u53D1\u73B0\u7684\u4E8B\u5B9E\u4E0E\u7EBF\u7D22\u5199\u56DE\u56FE\u8C31\uFF1B\u8D85\u65F6\u4EC5\u7ED3\u7B97\u8BE5\u610F\u56FE\uFF0C\u4E0D\u4E2D\u65AD\u6574\u573A\u4EFB\u52A1\u3002"),P.default.createElement("div",{className:"vf-settings-worker-controls"},P.default.createElement("label",{className:"vf-settings-label"},"\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21\uFF081 \u2013 100\uFF09",P.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u51B7\u5206\u652F\u6298\u53E0\u9632\u6296\u8F6E\u6B21",min:"1",max:"100",step:"1",value:h?"":f,placeholder:"\u2014",disabled:C||h,onChange:j=>{B(j.target.value),ce()}})),P.default.createElement("label",{className:"vf-settings-switch"},P.default.createElement("input",{type:"checkbox",role:"switch",checked:h,disabled:C,onChange:j=>{A(j.target.checked),ce()}}),"\u4E0D\u81EA\u52A8\u6298\u53E0")),P.default.createElement("p",{className:"vf-settings-hint"},"\u5DF2\u5B8C\u7ED3\u3001\u65E0\u6D3B\u8DC3\u4E0B\u6E38\u4E14\u65E0\u6709\u6548\u6F0F\u6D1E\u7684\u5206\u652F\u9759\u9ED8\u6EE1\u8BE5\u8F6E\u6570\u540E\u81EA\u52A8\u6298\u53E0\u4E3A\u6458\u8981\uFF1B\u653B\u51FB\u9762\u4E0E\u9AD8\u5371 Sink \u70ED\u951A\u70B9\u59CB\u7EC8\u7F6E\u9876\u5E38\u9A7B\uFF0C\u5F15\u7528\u540E\u81EA\u52A8\u590D\u6D3B\u3002"),T&&!ue&&P.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u63A2\u7D22\u6B65\u6570\u4E0A\u9650\u8BF7\u8F93\u5165 1 \u2013 100000 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u8BBE\u4E0A\u9650\u3002"),T&&!K&&P.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u62A2\u6551\u5BBD\u9650\u65F6\u957F\u8BF7\u8F93\u5165 5 \u2013 3600 \u79D2\u4E4B\u95F4\u7684\u6574\u6570\u3002"),T&&!R&&P.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u51B7\u5206\u652F\u6298\u53E0\u8F6E\u6B21\u8BF7\u8F93\u5165 1 \u2013 100 \u7684\u6574\u6570\uFF0C\u6216\u5F00\u542F\u4E0D\u81EA\u52A8\u6298\u53E0\u3002"),P.default.createElement("div",{className:"vf-settings-actions"},P.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:ma,disabled:C||Oa(Y,he)},"\u6062\u590D\u9ED8\u8BA4"),P.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:Le,disabled:C||!ne||!fe},C?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u7B56\u7565\u8BBE\u7F6E"))):null,S&&P.default.createElement("div",{className:"vf-settings-error",role:"alert"},S,P.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:r?Le:()=>ae(j=>j+1),disabled:C||r&&!ne},r?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),O&&P.default.createElement("p",{className:"vf-settings-success",role:"status"},O))}var G=de(require("react"),1);function Ee(a){return typeof a=="number"&&Number.isSafeInteger(a)&&a>=0?a:null}function ca(a){return[Math.floor(a/3600),Math.floor(a/60)%60,a%60].map(t=>String(t).padStart(2,"0")).join(":")}function jt({task:a}){let t=a.timeBudget,o=Ee(t?.maxSeconds),s=Ee(t?.elapsedSeconds),d=a.status==="paused_budget";if(!t)return G.default.createElement("p",{className:"vf-settings-hint"},d?"\u5DF2\u56E0\u9884\u7B97\u6682\u505C\u3002":"","\u5F53\u524D\u5FEB\u7167\u6CA1\u6709\u672C\u8F6E\u8BA1\u65F6\u4FE1\u606F\u3002");let u=o&&s!==null?Math.floor(s/o*100):null;return G.default.createElement("div",{className:"vf-budget","data-warning":d||o===null||(u??0)>=80},G.default.createElement("div",{className:"vf-settings-section-head"},G.default.createElement("h3",null,"\u672C\u8F6E\u65F6\u95F4\u9884\u7B97"),G.default.createElement("strong",null,d?"\u9884\u7B97\u6682\u505C":t.maxSeconds===null?"\u672A\u8BBE\u7F6E\u4E0A\u9650":u!==null?u+"%":"\u2014")),u!==null&&G.default.createElement("progress",{"aria-label":"\u65F6\u95F4\u9884\u7B97\u4F7F\u7528\u7387",max:100,value:Math.min(100,u)}),G.default.createElement("div",{className:"vf-budget-time"},s!==null&&G.default.createElement("span",null,"\u5DF2\u7528 ",ca(s)),o!==null&&G.default.createElement("span",null,"\u4E0A\u9650 ",ca(o))),G.default.createElement("p",{className:"vf-settings-hint"},d?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u7B49\u5F85\u4EBA\u5DE5\u51B3\u5B9A\u3002":t.maxSeconds===null?"\u6B64\u8F6E\u6CA1\u6709\u65F6\u95F4\u4E0A\u9650\uFF0C\u8BF7\u7559\u610F\u8D44\u6E90\u6D88\u8017\u3002":"\u8BA1\u65F6\u4ECE\u672C\u8F6E\u542F\u52A8\u5F00\u59CB\u3002\u8FBE\u5230\u4E0A\u9650\u540E\uFF0C\u7CFB\u7EDF\u5728\u9884\u7B97\u68C0\u67E5\u65F6\u6682\u505C\u3002"))}function Lt({task:a}){let[t,o]=(0,G.useState)(!1),[s,d]=(0,G.useState)("");if((0,G.useEffect)(()=>{if(!t)return;let v=setTimeout(()=>o(!1),1800);return()=>clearTimeout(v)},[t]),!a)return G.default.createElement("p",{className:"vf-settings-hint"},"\u9009\u4E2D\u4EFB\u52A1\u540E\u53EF\u67E5\u770B\u8FD0\u884C\u6570\u636E\u548C\u590D\u5236\u5FEB\u7167\u3002");let u=v=>Ee(v)?.toLocaleString("zh-CN")??"\u2014",r=[["Worker \u4E0A\u9650",a.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":a.workerLimit??"\u2014"],["\u590D\u6838\u9608\u503C",Sa(a.verifyMinScore)],["\u5355\u610F\u56FE\u6B65\u6570",xt(a.runtimePolicy)],["\u51B7\u5206\u652F\u6298\u53E0",vt(a.runtimePolicy)],["\u6392\u961F Worker",a.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",u(a.usage?.calls)],["\u5DE5\u5177\u8C03\u7528",u(a.stats?.toolCalls)],["\u8F93\u5165 Token",u(a.usage?.inputTokens)],["\u8F93\u51FA Token",u(a.usage?.outputTokens)],["\u8D39\u7528","\u672A\u77E5"]],p=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(a,null,2)),o(!0),d("")}catch{o(!1),d("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}};return G.default.createElement("div",{className:"vf-settings-form"},G.default.createElement("div",{className:"vf-settings-section-head"},G.default.createElement("h3",null,"\u4EFB\u52A1\u4FE1\u606F")),G.default.createElement("div",{className:"vf-settings-task-id"},G.default.createElement("span",null,"\u4EFB\u52A1 ID"),G.default.createElement("code",{title:a.taskId},a.taskId)),G.default.createElement(jt,{task:a}),G.default.createElement("dl",{className:"vf-settings-values"},r.map(([v,c])=>G.default.createElement("div",{key:v},G.default.createElement("dt",null,v),G.default.createElement("dd",null,c)))),G.default.createElement("p",{className:"vf-settings-hint"},"\u7528\u91CF\u4E3A\u5BBF\u4E3B\u4E0A\u62A5\u7684\u7D2F\u8BA1\u503C\uFF0C\u8D39\u7528\u4EE5\u8D26\u5355\u4E3A\u51C6\u3002"),G.default.createElement("div",{className:"vf-settings-actions"},G.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:p},t?G.default.createElement(je,{size:14}):G.default.createElement(_e,{size:14}),t?"\u5DF2\u590D\u5236\u5FEB\u7167":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167")),s&&G.default.createElement("p",{className:"vf-settings-error",role:"alert"},s))}var ya=[{key:"storage",label:"\u5B58\u50A8",Icon:Ae},{key:"workers",label:"\u5E76\u53D1",Icon:me},{key:"models",label:"\u6A21\u578B",Icon:Je},{key:"verify",label:"\u590D\u6838",Icon:ua},{key:"policy",label:"\u7B56\u7565",Icon:qe},{key:"task",label:"\u4EFB\u52A1",Icon:ye}];function It({id:a,source:t,taskId:o,task:s,onSaved:d,onClose:u}){let[r,p]=(0,J.useState)(0),v=(0,J.useRef)([]),c=(0,J.useRef)(null);(0,J.useEffect)(()=>{v.current[0]?.focus()},[]),(0,J.useEffect)(()=>{c.current?.scrollTo(0,0)},[r]);function m(b,D){let I=ya.length-1,l;switch(b.key){case"ArrowLeft":l=D===0?I:D-1;break;case"ArrowRight":l=D===I?0:D+1;break;case"Home":l=0;break;case"End":l=I;break;default:return}b.preventDefault(),p(l),v.current[l]?.focus()}let L=[J.default.createElement(ut,{source:t,artifactDir:s?.artifactDir,onSaved:d}),J.default.createElement(it,{key:o,source:t,taskId:o,task:s,onSaved:d}),J.default.createElement(pt,{key:o,source:t,taskId:o,task:s,onSaved:d}),J.default.createElement(mt,{key:o,source:t,taskId:o,task:s,onSaved:d}),J.default.createElement(ht,{key:o,source:t,taskId:o,task:s,onSaved:d}),ya[r].key==="task"&&J.default.createElement(Lt,{key:o,task:s})];return J.default.createElement("section",{className:"vf-settings",id:a,"aria-labelledby":`${a}-title`,onKeyDown:b=>{b.key!=="Escape"||b.defaultPrevented||(b.stopPropagation(),u())}},J.default.createElement("header",{className:"vf-settings-header"},J.default.createElement("span",{className:"vf-settings-icon"},J.default.createElement(da,{size:16})),J.default.createElement("h2",{id:`${a}-title`},"\u63A7\u5236\u53F0\u8BBE\u7F6E"),J.default.createElement("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:u},J.default.createElement(pe,{size:16}))),J.default.createElement("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B"},ya.map(({key:b,label:D,Icon:I},l)=>J.default.createElement("button",{key:b,type:"button",role:"tab",id:`${a}-tab-${b}`,"aria-controls":`${a}-panel-${b}`,"aria-selected":r===l,tabIndex:r===l?0:-1,ref:h=>{v.current[l]=h},onClick:()=>p(l),onKeyDown:h=>m(h,l)},J.default.createElement(I,{size:14}),D))),J.default.createElement("div",{className:"vf-settings-content",ref:c},ya.map(({key:b},D)=>J.default.createElement("div",{key:b,role:"tabpanel",className:"vf-settings-pane",id:`${a}-panel-${b}`,"aria-labelledby":`${a}-tab-${b}`,hidden:r!==D},L[D]))))}var E=de(require("react"),1);function Ua(a){if(!a)return"";let t=a.title?.replace(/\s+/g," ").trim();if(t)return t;let o=(a.goal||"").replace(/\s+/g," ").trim();if(!o)return"\u672A\u547D\u540D\u4EFB\u52A1";let s=o.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||o,d=s.length>=6?s:o;return d.length<=32?d:`${d.slice(0,31).trimEnd()}\u2026`}function Ct(a){return!a||Number.isNaN(Date.parse(a))?"":new Date(a).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function bt({tasks:a,taskId:t,onChange:o,onDelete:s,renderStatus:d,disabled:u=!1}){let[r,p]=(0,E.useState)(!1),[v,c]=(0,E.useState)(""),m=(0,E.useRef)(null),L=(0,E.useRef)(null),b=(0,E.useRef)(null),D=(0,E.useRef)(null),I=(0,E.useId)(),l=a.find(f=>f.taskId===t),h=a.filter(f=>`${f.title??""} ${f.goal} ${f.taskId}`.toLowerCase().includes(v.trim().toLowerCase())),A=()=>{p(!1),L.current?.focus()};return(0,E.useEffect)(()=>{if(!r)return;c(""),b.current?.focus();let f=B=>{m.current?.contains(B.target)||p(!1)};return document.addEventListener("pointerdown",f),()=>document.removeEventListener("pointerdown",f)},[r]),(0,E.useEffect)(()=>{p(!1)},[t,u]),E.default.createElement("div",{className:"vf-task-switcher",ref:m,onBlur:f=>{f.relatedTarget&&!f.currentTarget.contains(f.relatedTarget)&&p(!1)}},E.default.createElement("button",{ref:L,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":r,"aria-controls":I,disabled:u||!a.length,title:l?.goal,onClick:()=>p(!r),onKeyDown:f=>{(f.key==="ArrowDown"||f.key==="ArrowUp")&&(f.preventDefault(),p(!0))}},E.default.createElement("span",{className:"vf-task-title"},Ua(l)||(a.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")),l&&d(l.status),E.default.createElement(Ze,{size:14,className:r?"is-open":""})),r&&E.default.createElement("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:I,onKeyDown:f=>{if(f.nativeEvent.isComposing)return;if(f.key==="Escape"){f.preventDefault(),f.stopPropagation(),A();return}let B=[...D.current?.querySelectorAll(".vf-task-option")??[]];if(!B.length)return;let T=B.indexOf(document.activeElement);if(f.key==="ArrowDown"||f.key==="ArrowUp"){f.preventDefault();let n=T<0?f.key==="ArrowDown"?0:B.length-1:(T+(f.key==="ArrowDown"?1:-1)+B.length)%B.length;B[n].focus()}else T>=0&&(f.key==="Home"||f.key==="End")&&(f.preventDefault(),B[f.key==="Home"?0:B.length-1].focus())}},E.default.createElement("div",{className:"vf-task-search"},E.default.createElement(Fe,{size:14}),E.default.createElement("input",{ref:b,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:v,onChange:f=>c(f.target.value)}),v&&E.default.createElement("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{c(""),b.current?.focus()}},E.default.createElement(pe,{size:13})),E.default.createElement("span",null,h.length," / ",a.length)),E.default.createElement("div",{ref:D,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868"},h.map(f=>E.default.createElement("div",{key:f.taskId,className:`vf-task-row ${f.taskId===t?"is-selected":""}`},E.default.createElement("button",{className:`vf-task-option ${f.taskId===t?"is-selected":""}`,"data-task-id":f.taskId,"aria-current":f.taskId===t?"true":void 0,title:f.goal,onClick:()=>{o(f.taskId),A()}},E.default.createElement("span",{className:"vf-task-option-heading"},E.default.createElement("span",null,Ua(f)),f.taskId===t&&E.default.createElement(Pe,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})),E.default.createElement("span",{className:"vf-task-option-meta"},d(f.status),E.default.createElement("code",{title:f.taskId},f.taskId),Ct(f.updatedAt)&&E.default.createElement("time",{dateTime:f.updatedAt},Ct(f.updatedAt)))),E.default.createElement("button",{className:"vf-task-delete","aria-label":`\u79FB\u5165\u56DE\u6536\u7AD9 ${Ua(f)}`,title:"\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4F1A\u4FDD\u7559",onClick:()=>{A(),s(f)}},E.default.createElement(Ne,{size:14})))),!h.length&&E.default.createElement("div",{className:"vf-task-no-results",role:"status"},"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"))))}var Q=de(require("react"),1);function kt({task:a}){let[t,o]=(0,Q.useState)(!1),s=Ee(a.timeBudget?.maxSeconds),d=Date.parse(a.createdAt??""),u=a.scope,r=!u||Array.isArray(u)&&!u.length;return Q.default.createElement("details",{className:"vf-task-overview",onToggle:p=>o(p.currentTarget.open)},Q.default.createElement("summary",null,"\u6388\u6743\u4E0E\u5B58\u50A8",a.status==="paused_budget"?Q.default.createElement("strong",null,"\u9884\u7B97\u6682\u505C"):a.timeBudget?.maxSeconds===null?Q.default.createElement("strong",null,"\u672C\u8F6E\u672A\u9650\u65F6"):s!==null&&Q.default.createElement("span",null,"\u672C\u8F6E\u4E0A\u9650 ",ca(s))),t&&Q.default.createElement("dl",{className:"vf-settings-paths"},Q.default.createElement("div",null,Q.default.createElement("dt",null,"\u8BB0\u5F55\u7684\u6388\u6743\u8303\u56F4"),Q.default.createElement("dd",null,r?"\u5F53\u524D\u8BB0\u5F55\u672A\u63D0\u4F9B\u8303\u56F4\uFF0C\u8BF7\u5148\u6838\u5BF9\u6388\u6743\u3002":Q.default.createElement("code",null,typeof u=="string"?u:JSON.stringify(u)))),a.constraints?.length?Q.default.createElement("div",null,Q.default.createElement("dt",null,"\u9650\u5236\u6761\u4EF6"),Q.default.createElement("dd",null,a.constraints.join(" \xB7 "))):null,Q.default.createElement("div",null,Q.default.createElement("dt",null,"\u521B\u5EFA\u65F6\u95F4"),Q.default.createElement("dd",null,Number.isNaN(d)?"\u672A\u77E5":new Date(d).toLocaleString("zh-CN"))),Q.default.createElement("div",null,Q.default.createElement("dt",null,"\u6570\u636E\u4F4D\u7F6E"),Q.default.createElement("dd",null,Q.default.createElement("code",null,a.artifactDir||"\u672A\u63D0\u4F9B"))),a.reason&&a.status!=="running"&&Q.default.createElement("div",null,Q.default.createElement("dt",null,"\u6682\u505C\u6216\u7ED3\u675F\u539F\u56E0"),Q.default.createElement("dd",null,a.reason))))}var H=de(require("react"),1);var We=de(require("react"),1),St={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},Zt={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function pa({finding:a}){let{rating:t,severity:o,estimate:s,verification:d}=a;if(t&&"score"in t)return We.default.createElement("span",{className:`vf-severity sev-${o}`,title:t.vector},St[o??""]," \xB7 CVSS 3.1 ",t.score.toFixed(1));if(t&&"exclusion"in t)return We.default.createElement("span",{className:"vf-severity sev-neutral"},"\u4E0D\u8BA1 \xB7 ",Zt[t.exclusion]??"\u5DF2\u6392\u9664");if(d?.status==="skipped")return We.default.createElement("span",{className:"vf-severity sev-neutral",title:s?.vector??d.notes??void 0},s?`\u9884\u4F30 ${s.score.toFixed(1)} \xB7 \u672A\u590D\u6838`:"\u4F4E\u4EF7\u503C \xB7 \u672A\u590D\u6838");if(s)return We.default.createElement("span",{className:"vf-severity sev-neutral",title:s.vector},"\u672A\u8BC4\u7EA7 \xB7 \u9884\u4F30 ",s.score.toFixed(1));let u=St[o??""];return We.default.createElement("span",{className:"vf-severity sev-neutral"},u?`\u65E7\u8BC4\u7EA7 \xB7 ${u}`:"\u672A\u8BC4\u7EA7")}function wa(a){let t=a?.verification?.status;return t==="verified"||t==="rejected"||t==="inconclusive"}function _t(a){let t=a.split(`
`),o=[],s=0;for(;s<t.length;){let d=t[s],u=s;if(!d.trim()){s++;continue}let r=d.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);if(r){let p=[];for(s++;s<t.length&&t[s]!==r[1];)p.push(t[s++]);s++,o.push(H.default.createElement("pre",{key:u},p.join(`
`)))}else if(d.startsWith("# "))o.push(H.default.createElement("h1",{key:u},d.slice(2))),s++;else if(d.startsWith("## "))o.push(H.default.createElement("h2",{key:u},d.slice(3))),s++;else if(d.startsWith("### "))o.push(H.default.createElement("h3",{key:u},d.slice(4))),s++;else if(d.startsWith("> "))o.push(H.default.createElement("blockquote",{key:u},d.slice(2))),s++;else if(d.startsWith("- ")){let p=[];for(;s<t.length&&t[s].startsWith("- ");)p.push(t[s++].slice(2));o.push(H.default.createElement("ul",{key:u},p.map((v,c)=>H.default.createElement("li",{key:c},v))))}else if(/^\d+\.\s+/.test(d)){let p=[];for(;s<t.length&&/^\d+\.\s+/.test(t[s]);)p.push(t[s++].replace(/^\d+\.\s+/,""));o.push(H.default.createElement("ol",{key:u},p.map((v,c)=>H.default.createElement("li",{key:c},v))))}else o.push(H.default.createElement("p",{key:u},d)),s++}return o}function yt({source:a,taskId:t,finding:o,kind:s="vulnerability",onChangeKind:d,onClose:u}){let[r,p]=(0,H.useState)(""),[v,c]=(0,H.useState)(""),[m,L]=(0,H.useState)(!0),[b,D]=(0,H.useState)(0),I=o.rating,l=I&&("vector"in I?I.vector:I.exclusion),h=`${o.verification?.status??"unverified"}:${o.verification?.verifiedAt??""}`,A=wa(o),f=s==="verification"&&A?"verification":"vulnerability",B=(0,H.useRef)(null);(0,H.useEffect)(()=>{let C=document.activeElement;return B.current?.focus(),()=>{C?.isConnected&&C.focus()}},[]),(0,H.useEffect)(()=>{let C=new AbortController,g=!0;return p(""),c(""),L(!0),(f==="verification"?a.verificationReport(t,o.id,C.signal):a.report(t,o.id,C.signal)).then(k=>{g&&p(k)}).catch(k=>{g&&c(k.message)}).finally(()=>{g&&L(!1)}),()=>{g=!1,C.abort()}},[a,t,o.id,f,b,l,h]);let T=()=>{let C=URL.createObjectURL(new Blob([r],{type:"text/markdown;charset=utf-8"})),g=document.createElement("a");g.href=C,g.download=f==="verification"?`${o.id}-verification.md`:`${o.id}.md`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(C),0)},n=f==="verification"?o.report?.verificationReportPath??`artifacts/verifications/${o.id}.md`:o.report?.path??`${o.id}.md`;return H.default.createElement("section",{className:"vf-report-panel","aria-label":f==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:B,onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),u())}},H.default.createElement("div",{className:"vf-section-heading"},H.default.createElement("span",null,f==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A"," ",H.default.createElement("small",null,f==="verification"?o.verification?.status==="verified"?"Verifier \u72EC\u7ACB\u590D\u73B0\u6B65\u9AA4":o.verification?.status==="rejected"?"Verifier \u672A\u901A\u8FC7\u7406\u7531":"Verifier \u590D\u6D4B\u8BB0\u5F55":`${o.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":o.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":o.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":o.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":""}\u6807\u51C6\u683C\u5F0F`)),H.default.createElement("div",{className:"vf-report-actions"},A&&d&&H.default.createElement("div",{className:"vf-report-switch",role:"tablist","aria-label":"\u5207\u6362\u62A5\u544A\u7C7B\u578B"},H.default.createElement("button",{type:"button",role:"tab","aria-selected":f==="vulnerability",className:f==="vulnerability"?"is-active":"",onClick:()=>d("vulnerability")},"\u6F0F\u6D1E\u62A5\u544A"),H.default.createElement("button",{type:"button",role:"tab","aria-selected":f==="verification",className:f==="verification"?"is-active":"",onClick:()=>d("verification")},"\u9A8C\u8BC1\u62A5\u544A")),H.default.createElement("button",{className:"vf-text-button",disabled:m||!!v||!r,onClick:T},H.default.createElement(Qe,{size:13})," \u4E0B\u8F7D Markdown"),H.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u62A5\u544A\u9762\u677F",onClick:u},H.default.createElement(pe,{size:15})))),H.default.createElement("p",{className:"vf-report-path",title:n},n),H.default.createElement("p",{className:"vf-context-note"},"\u81EA\u52A8\u751F\u6210\u7684\u5185\u5BB9\u4ECD\u9700\u4EBA\u5DE5\u6838\u5B9E\u3002"),!/^> 漏洞评级：/m.test(r)&&H.default.createElement(pa,{finding:o}),a.kind==="demo"&&H.default.createElement("p",{className:"vf-muted"},"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"),m?H.default.createElement("p",{role:"status"},H.default.createElement(le,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"):v?H.default.createElement("div",{role:"alert"},H.default.createElement("p",null,v),H.default.createElement("button",{className:"vf-text-button",onClick:()=>D(C=>C+1)},"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A")):H.default.createElement("article",{className:"vf-report-content"},_t(r)))}var Ga={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u590D\u6838",confirmed:"\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7",rejected:"\u81EA\u52A8\u590D\u6838\u672A\u901A\u8FC7",skipped:"\u672A\u81EA\u52A8\u590D\u6838",verified:"\u81EA\u52A8\u590D\u6838\u901A\u8FC7",verifying:"\u81EA\u52A8\u590D\u6838\u4E2D",unverified:"\u672A\u81EA\u52A8\u590D\u6838",inconclusive:"\u7ED3\u8BBA\u4E0D\u786E\u5B9A",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},Wa={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:fa},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:De},fact:{text:"\u4E8B\u5B9E",icon:Me},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:ge}},Pa=a=>typeof a=="string"?a:a==null?"":JSON.stringify(a,null,2),Va=a=>a.length>26?`${a.slice(0,12)}\u2026${a.slice(-6)}`:a,Da=a=>a&&!Number.isNaN(Date.parse(a))?new Date(a).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function Ma({status:a}){return e.default.createElement("span",{className:`vf-badge s-${a}`},e.default.createElement("i",null),Ga[a]??a)}function Ve({title:a,detail:t}){return e.default.createElement("div",{className:"vf-empty"},e.default.createElement(Te,{size:28}),e.default.createElement("strong",null,a),e.default.createElement("p",null,t))}function Jt(a,t){let[o,s]=(0,e.useState)([]),[d,u]=(0,e.useState)(()=>new URLSearchParams(window.location.search).get("taskId")??""),[r,p]=(0,e.useState)(null),[v,c]=(0,e.useState)(""),[m,L]=(0,e.useState)(""),[b,D]=(0,e.useState)(!0),[I,l]=(0,e.useState)(0),[h,A]=(0,e.useState)(),[f,B]=(0,e.useState)(),T=(0,e.useRef)(new Set),n=(0,e.useCallback)(()=>l(g=>g+1),[]),C=g=>{T.current.add(g),s(S=>S.filter(k=>k.taskId!==g)),u(S=>S===g?o.find(k=>k.taskId!==g)?.taskId??"":S),p(S=>S?.taskId===g?null:S),n()};return(0,e.useEffect)(()=>{if(!t)return;let g=!1,S,k=new AbortController,O=async()=>{try{let w=(await a.tasks(k.signal)).filter(X=>!T.current.has(X.taskId));if(g)return;s(w),B(new Date().toISOString()),u(X=>w.some(ae=>ae.taskId===X)?X:w[0]?.taskId??""),c(""),w.length||(p(null),D(!1))}catch(w){g||(c(w.message),D(!1))}finally{!g&&a.kind==="live"&&(S=setTimeout(O,5e3))}};return O(),()=>{g=!0,k.abort(),clearTimeout(S)}},[a,t,I]),(0,e.useEffect)(()=>{if(p(w=>w?.taskId===d?w:null),D(!!d),A(void 0),L(""),!t||!d)return;let g=!1,S,k=new AbortController,O=async()=>{try{let w=await a.state(d,k.signal);if(g||T.current.has(d))return;p(w),A(new Date().toISOString()),L("")}catch(w){g||L(w.message)}finally{g||(D(!1),a.kind==="live"&&(S=setTimeout(O,2e3)))}};return O(),()=>{g=!0,k.abort(),clearTimeout(S)}},[d,a,t,I]),{tasks:o,taskId:d,setTaskId:u,snapshot:r?.taskId===d?r:null,listSynced:f,listError:v,detailError:m,error:v||m,loading:b,refresh:n,synced:h,forgetTask:C}}function Rt({snapshot:a,selected:t,onSelect:o,query:s,filter:d}){let u=(0,e.useMemo)(()=>Na(a),[a]),r=(0,e.useMemo)(()=>rt(t,u.edges),[t,u.edges]),p=(0,e.useRef)(null),v=(0,e.useRef)(null),c=(0,e.useRef)(!1),[m,L]=(0,e.useState)({x:0,y:20,scale:1}),b=(0,e.useId)().replace(/:/g,""),D=(0,e.useCallback)(()=>{let n=p.current?.clientWidth??420,C=p.current?.clientHeight??440,g=Math.max(.65,Math.min(1,(n-48)/400,(C-64)/u.height));L({x:8,y:Math.max(16,(C-u.height*g)/2),scale:g})},[u.height]),I=()=>{let n=u.nodes.find(S=>S.id===t);if(!n||!p.current)return;let{clientWidth:C,clientHeight:g}=p.current;L(S=>({...S,x:C/2-(n.x+168/2)*S.scale,y:g/2-(n.y+92/2)*S.scale}))},l=(0,e.useRef)(D);l.current=()=>{D(),I()},(0,e.useEffect)(()=>{let n=new ResizeObserver(()=>l.current());return p.current&&n.observe(p.current),l.current(),()=>n.disconnect()},[a.taskId]),(0,e.useEffect)(()=>{I()},[t]);let h=()=>{let n=p.current?.clientWidth??420,C=p.current?.clientHeight??440,g=Math.min(1,(n-32)/u.width,(C-64)/u.height);L({x:(n-u.width*g)/2,y:(C-u.height*g)/2,scale:g})},A=(0,e.useCallback)((n,C,g)=>L(S=>{let k=Math.max(.05,Math.min(1.6,S.scale*n));return{scale:k,x:C-(C-S.x)*k/S.scale,y:g-(g-S.y)*k/S.scale}}),[]),f=n=>A(n,(p.current?.clientWidth??420)/2,(p.current?.clientHeight??420)/2);(0,e.useEffect)(()=>{let n=p.current;if(!n)return;let C=g=>{g.preventDefault();let{deltaX:S,deltaY:k,deltaMode:O,shiftKey:w,ctrlKey:X,metaKey:ae,clientX:se,clientY:te}=g,oe=n.getBoundingClientRect(),_=O===1?16:O===2?oe.height:1;if(X||ae){let $=Math.max(-400,Math.min(400,(k||S)*_));A(Math.exp(-$*.002),se-oe.left,te-oe.top);return}let U=(S||(w?0:k))*_,W=(w?k:0)*_;L($=>({...$,x:$.x-U,y:$.y-W}))};return n.addEventListener("wheel",C,{passive:!1}),()=>n.removeEventListener("wheel",C)},[A]);let B=new Map(u.nodes.map(n=>[n.id,n])),T=n=>(!s||`${n.title} ${n.id}`.toLowerCase().includes(s.toLowerCase()))&&(d==="all"||n.status===d||d==="running"&&n.kind==="goal");return e.default.createElement("div",{className:"vf-graph-wrap"},e.default.createElement("div",{className:"vf-graph",ref:p,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:n=>n.preventDefault(),onClickCapture:n=>{c.current&&n.detail!==0&&(n.preventDefault(),n.stopPropagation()),c.current=!1},onPointerDown:n=>{if(n.button!==0)return;n.preventDefault();let C=n.target.closest("button");C?.focus({preventScroll:!0});let g=window.getSelection();g?.anchorNode&&n.currentTarget.contains(g.anchorNode)&&g.removeAllRanges(),c.current=!1,v.current={x:n.clientX,y:n.clientY,ox:m.x,oy:m.y,pointerId:n.pointerId,moved:!1},C||n.currentTarget.setPointerCapture(n.pointerId)},onPointerMove:n=>{let C=v.current;if(!C||C.pointerId!==n.pointerId||!C.moved&&Math.hypot(n.clientX-C.x,n.clientY-C.y)<4)return;C.moved=!0,c.current=!0,n.currentTarget.setPointerCapture(n.pointerId);let g=C.ox+n.clientX-C.x,S=C.oy+n.clientY-C.y;L(k=>({...k,x:g,y:S}))},onPointerUp:()=>{v.current=null},onPointerCancel:()=>{v.current=null},onLostPointerCapture:()=>{v.current=null}},e.default.createElement("div",{className:"vf-stage",style:{width:u.width,height:u.height,transform:`translate(${m.x}px, ${m.y}px) scale(${m.scale})`}},e.default.createElement("svg",{className:"vf-edges",width:u.width,height:u.height,"aria-hidden":"true"},e.default.createElement("defs",null,e.default.createElement("marker",{id:b,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto"},e.default.createElement("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"}))),u.edges.map(n=>{let C=B.get(n.source),g=B.get(n.target),S=C.x+168,k=g.x,O=C.y+92/2,w=g.y+92/2,X=t&&r.has(n.source)&&r.has(n.target),ae=g.kind==="finding"&&C.kind==="intent",se=g.kind==="finding"&&C.kind==="fact",te=ae&&k-S>100,oe=te?`M${S},${O} C${S+24},${O} ${S+24},14 ${S+48},14 L${k-48},14 C${k-24},14 ${k-24},${w} ${k-3},${w}`:`M${S},${O} C${S+32},${O} ${k-32},${w} ${k-3},${w}`;return e.default.createElement("g",{key:`${n.source}-${n.target}`,"data-source":n.source,"data-target":n.target,className:`${g.kind==="finding"?"vf-finding-edge":""} ${ae?"vf-origin-edge":""} ${se?"vf-support-edge":""} ${t&&!X?"dim":""}`},e.default.createElement("path",{className:X?"traced":"",d:oe,markerEnd:`url(#${b})`}),e.default.createElement("text",{x:(S+k)/2,y:te?10:(O+w)/2-7,textAnchor:"middle"},n.label))})),u.nodes.map(n=>{let C=Wa[n.kind].icon,g=!T(n)||t&&!r.has(n.id);return e.default.createElement("button",{type:"button",key:n.id,className:`vf-node k-${n.kind} ${n.status==="running"?"is-running":""} ${t===n.id?"is-selected":""} ${g?"is-dim":""}`,style:{left:n.x,top:n.y},onClick:()=>o(n.id),"aria-pressed":t===n.id,title:n.title},e.default.createElement("span",{className:"vf-node-top"},e.default.createElement("span",null,e.default.createElement(C,{size:12}),Wa[n.kind].text),e.default.createElement("span",{className:`vf-node-status s-${n.status}`},Ga[n.status]??n.status)),e.default.createElement("strong",null,n.title),e.default.createElement("span",{className:"vf-node-bottom"},n.kind==="intent"?`P${n.raw.priority??5} \xB7 ${n.raw.attempts??0} \u6B21\u5C1D\u8BD5`:n.kind==="finding"&&!u.edges.some(S=>S.target===n.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":n.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":n.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":Va(n.id),e.default.createElement(we,{size:11})))}))),e.default.createElement("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E"},e.default.createElement("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"),e.default.createElement("div",{className:"vf-zoom"},e.default.createElement("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>f(1/1.2)},e.default.createElement(ta,{size:14})),e.default.createElement("span",null,Math.round(m.scale*100),"%"),e.default.createElement("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>f(1.2)},e.default.createElement(la,{size:14})),e.default.createElement("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:D},e.default.createElement(aa,{size:13})),e.default.createElement("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:h},e.default.createElement(Re,{size:13}))),!u.nodes.some(T)&&e.default.createElement("div",{className:"vf-graph-no-match"},"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"))}function Qt({snapshot:a,nodeId:t,onClose:o,onSelect:s,onReport:d,onVerify:u,verifyingId:r}){let{nodes:p,edges:v}=Na(a),c=p.find(I=>I.id===t);if(!c)return null;let m=c.kind==="intent"?c.raw:null,L=c.kind==="finding"?c.raw:null,b=c.kind==="fact"?c.raw:null,D=v.filter(I=>(I.target===t||I.source===t)&&!(L&&I.target===t&&p.find(l=>l.id===I.source)?.kind==="fact"));return e.default.createElement("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5"},e.default.createElement("div",{className:"vf-section-heading"},e.default.createElement("span",null,Wa[c.kind].text,"\u8BE6\u60C5"),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:o},e.default.createElement(pe,{size:14}))),e.default.createElement("h3",null,c.title),e.default.createElement("div",{className:"vf-detail-meta"},e.default.createElement(Ma,{status:c.status}),L&&e.default.createElement(pa,{finding:L}),L?.report?.impactCategory&&e.default.createElement("span",{className:"vf-impact-category"},L.report.impactCategory),e.default.createElement("code",null,Va(c.id))),m&&e.default.createElement("div",{className:"vf-detail-grid"},e.default.createElement("span",null,"\u4F18\u5148\u7EA7 ",e.default.createElement("b",null,"P",m.priority??5)),e.default.createElement("span",null,"\u6267\u884C\u5C1D\u8BD5 ",e.default.createElement("b",null,m.attempts??0," \u6B21")),e.default.createElement("span",null,"\u6765\u6E90 ",e.default.createElement("b",null,m.origin??"\u672A\u63D0\u4F9B")),e.default.createElement("span",null,"\u66F4\u65B0\u65F6\u95F4 ",e.default.createElement("b",null,Da(m.updatedAt)))),m?.checkpoint?e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6267\u884C\u68C0\u67E5\u70B9"),e.default.createElement("pre",null,Pa(m.checkpoint))):null,m?.result?e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6267\u884C\u7ED3\u679C"),e.default.createElement("pre",null,Pa(m.result))):null,c.kind==="goal"&&e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6388\u6743\u8303\u56F4"),e.default.createElement("pre",null,Pa(a.scope)),a.constraints?.map(I=>e.default.createElement("p",{key:I},I))),c.kind==="finding"&&e.default.createElement("p",{className:"vf-muted"},"\u8BC1\u636E ID\uFF1A",a.findings.find(I=>I.id===c.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"),b&&e.default.createElement("p",{className:"vf-muted"},"\u5173\u8054\u8BC1\u636E\uFF1A",b.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"),L&&e.default.createElement("div",{className:"vf-support-facts"},L.verification?.status==="rejected"&&L.verification.notes&&e.default.createElement("p",{className:"vf-verification-summary is-rejected"},e.default.createElement("b",null,"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"),L.verification.notes),L.verification?.status==="skipped"&&L.verification.notes&&e.default.createElement("p",{className:"vf-verification-summary"},e.default.createElement("b",null,"\u5DF2\u8DF3\u8FC7\u590D\u6838\uFF1A"),L.verification.notes),e.default.createElement("div",{className:"vf-finding-actions"},e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>d(L.id,"vulnerability")},e.default.createElement(ke,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"),wa(L)&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>d(L.id,"verification")},e.default.createElement(ge,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A"),L.verification?.status==="skipped"&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",disabled:a.status!=="running"||r===L.id,title:a.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>u(L.id)},r===L.id?e.default.createElement(le,{size:12,className:"vf-spin"}):e.default.createElement(ge,{size:13}),r===L.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"),L.verification?.status==="verifying"&&e.default.createElement("span",{className:"vf-muted"},e.default.createElement(le,{size:11,className:"vf-spin"})," Verifier \u590D\u6D4B\u4E2D\u2026")),e.default.createElement("div",{className:"vf-section-heading"},"\u652F\u6491\u4E8B\u5B9E ",e.default.createElement("span",null,L.factIds?.length??0," \u6761")),(L.factIds??[]).map(I=>{let l=a.facts.find(h=>h.id===I);return l?e.default.createElement("button",{className:"vf-support-fact",key:I,onClick:()=>s(I)},e.default.createElement(Me,{size:12}),e.default.createElement("span",null,l.summary),e.default.createElement(Ue,{size:12})):e.default.createElement("p",{className:"vf-muted",key:I},"\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",Va(I))}),!L.factIds?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002")),e.default.createElement("div",{className:"vf-relations"},D.map(I=>{let l=p.find(h=>h.id===(I.source===t?I.target:I.source));return l&&e.default.createElement("button",{key:`${I.source}-${I.target}`,onClick:()=>s(l.id)},e.default.createElement("span",null,I.source===t?I.label:`\u4E0A\u6E38 \xB7 ${I.label}`),e.default.createElement("b",null,l.title),e.default.createElement(Ue,{size:13}))}),!D.length&&!L?.factIds?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002")))}function wt({source:a,visible:t=!0,renderAgentSessions:o}){let{tasks:s,taskId:d,setTaskId:u,snapshot:r,error:p,loading:v,refresh:c,synced:m,listSynced:L,listError:b,detailError:D,forgetTask:I}=Jt(a,t),[l,h]=(0,e.useState)("chain"),[A,f]=(0,e.useState)(!1),[B,T]=(0,e.useState)("graph"),[n,C]=(0,e.useState)("all"),[g,S]=(0,e.useState)(""),[k,O]=(0,e.useState)(null),[w,X]=(0,e.useState)(!1),ae=(0,e.useId)(),se=(0,e.useRef)(null),[te,oe]=(0,e.useState)(null),_=(i,Z="vulnerability")=>oe({id:i,kind:Z}),[U,W]=(0,e.useState)("light"),[$,ue]=(0,e.useState)(!1),[M,K]=(0,e.useState)(null),ee=(0,e.useRef)(!1),R=(0,e.useRef)(!1),[ne,Y]=(0,e.useState)(null),[xe,fe]=(0,e.useState)(null),[ce,ma]=(0,e.useState)(!1),Le=(0,e.useRef)(!1),[j,Ce]=(0,e.useState)(""),[be,Ge]=(0,e.useState)(null),[ve,ga]=(0,e.useState)(null),[Ta,Ba]=(0,e.useState)(null),Xa=async i=>{if(!(!r||r.status!=="running"||ve)){ga(i),Ba(null);try{await a.verifyFinding(d,i),c()}catch(Z){Ba({taskId:d,error:Z.message})}finally{ga(null)}}},Tt=i=>{Ce(""),fe(i)},Bt=async()=>{if(!xe||Le.current||ee.current||R.current)return;let i=xe.taskId;Le.current=!0,ma(!0),Ce("");try{let Z=await a.deleteTask(i);if(Z.taskId!==i||!Z.deleted)throw new Error("\u672A\u80FD\u786E\u8BA4\u4EFB\u52A1\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u8BF7\u91CD\u8BD5\u3002");Ge({path:Z.trashDir}),I(i),fe(null)}catch(Z){Ce(Z.message),c()}finally{Le.current=!1,ma(!1)}};(0,e.useEffect)(()=>{O(null),oe(null),S(""),C("all"),Y(null),Ba(null)},[d]);let $a=i=>{O(Z=>Z===i?null:i)},Ft=r?.intents.filter(i=>i.status==="running").length??0,xa=r?.findings.find(i=>i.id===te?.id),va=ne?.taskId===d&&ne.error||r?.terminationError,Fa=r?.status==="done"||r?.status==="cancelled"&&r.terminationStatus==="complete"&&!va,Ka=!!(r&&r.status==="running"),ja=!!(r&&["paused","paused_model","paused_error","paused_budget","paused_env","cancelled","done"].includes(r.status)),qt=async()=>{if(!(!r||!Ka||R.current||ee.current||Le.current)){R.current=!0,K("pause"),Y(null);try{let i=await a.pause(d);Y({taskId:d,message:i.status==="paused"?"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u6062\u590D\u65F6\u5C06\u76F4\u63A5\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),c()}catch(i){Y({taskId:d,error:i.message})}finally{R.current=!1,K(null)}}},Nt=async()=>{if(!(!r||!ja||R.current||ee.current||Le.current)){R.current=!0,K("resume"),Y(null);try{let i=r.status==="done",Z=await a.resume(d);Y({taskId:d,message:Z.status==="running"?i?"\u5DF2\u91CD\u65B0\u5F00\u542F\u4EFB\u52A1\u5E76\u590D\u7528\u539F Planner \u4F1A\u8BDD\u7EE7\u7EED\u6316\u6398\u3002":"\u4EFB\u52A1\u5DF2\u6062\u590D\uFF0C\u6B63\u5728\u590D\u7528\u539F Planner \u4E0E\u672A\u5B8C\u6210 Worker \u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0\u3002"}),c()}catch(i){Y({taskId:d,error:i.message})}finally{R.current=!1,K(null)}}},Za=async()=>{if(!(!r||ee.current||R.current||Le.current||Fa)){ee.current=!0,ue(!0),Y(null);try{let i=await a.cancel(d);if(i.taskId!==d||!["cancelled","done"].includes(i.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");Y({taskId:d,message:i.status==="cancelled"?a.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),c()}catch(i){Y({taskId:d,error:i.message})}finally{ee.current=!1,ue(!1)}}},Ht=()=>{X(!1),se.current?.focus()};return t?e.default.createElement("div",{className:"vf-console","data-vf-theme":U},e.default.createElement("header",{className:"vf-header"},e.default.createElement("div",{className:"vf-brand"},e.default.createElement(La,null),e.default.createElement("span",null,"\u6F0F\u6D1E\u63A7\u5236\u53F0")),e.default.createElement("div",{className:"vf-header-actions"},e.default.createElement("span",{className:`vf-connection ${b?"offline":""}`,"aria-live":"polite",title:"\u4EFB\u52A1\u5217\u8868\u8FDE\u63A5\u72B6\u6001"},e.default.createElement("i",null),a.kind==="demo"?"\u6F14\u793A\u6570\u636E":b?"\u8FDE\u63A5\u5F02\u5E38":L?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>W(U==="dark"?"light":"dark")},U==="dark"?e.default.createElement(ia,{size:14}):e.default.createElement(oa,{size:14})),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let i=r?.taskId??d;i&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(i)}`,`vulfinder-${i}`,"popup=yes,width=1440,height=960")}},e.default.createElement(we,{size:15})),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:c},e.default.createElement(Be,{size:15,className:v?"vf-spin":""})),e.default.createElement("button",{ref:se,className:`vf-icon-button ${w?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":w,"aria-controls":w?ae:void 0,onClick:()=>X(i=>!i)},e.default.createElement(qe,{size:15})))),e.default.createElement("div",{className:"vf-body"},e.default.createElement("section",{className:"vf-task"},e.default.createElement(bt,{tasks:s,taskId:d,onChange:u,onDelete:Tt,disabled:$||ce||M!==null,renderStatus:i=>e.default.createElement(Ma,{status:i})}),Ka&&e.default.createElement("button",{className:"vf-lifecycle-button is-pause","aria-label":"\u6682\u505C\u4EFB\u52A1",title:"\u6682\u505C\u5F53\u524D\u4EFB\u52A1\uFF0C\u4FDD\u7559\u9776\u573A\u5BB9\u5668\u53CA\u6240\u6709\u672A\u5B8C\u6210\u4F1A\u8BDD\u4EE5\u4FBF\u540E\u7EED\u65E0\u7F1D\u6062\u590D",disabled:!r||$||ce||M!==null,onClick:qt},M==="pause"?e.default.createElement(le,{size:13,className:"vf-spin"}):e.default.createElement(ra,{size:12}),M==="pause"?"\u6682\u505C\u4E2D":"\u6682\u505C"),ja&&e.default.createElement("button",{className:"vf-lifecycle-button is-resume","aria-label":r?.status==="done"?"\u7EE7\u7EED\u6316\u6398":"\u6062\u590D\u4EFB\u52A1",title:"\u76F4\u63A5\u590D\u7528\u539F\u6765\u7684 Planner \u4F1A\u8BDD\u548C\u672A\u6267\u884C\u5B8C\u6BD5\u7684 Worker \u4F1A\u8BDD\u7EE7\u7EED\u8FD0\u884C",disabled:!r||$||ce||M!==null,onClick:Nt},M==="resume"?e.default.createElement(le,{size:13,className:"vf-spin"}):e.default.createElement(sa,{size:12}),M==="resume"?"\u6062\u590D\u4E2D":r?.status==="done"?"\u7EE7\u7EED":"\u6062\u590D"),e.default.createElement("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!r||$||ce||M!==null||Fa,onClick:Za},$?e.default.createElement(le,{size:13,className:"vf-spin"}):e.default.createElement(na,{size:12}),$?"\u7EC8\u6B62\u4E2D":Fa&&r?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":va?"\u91CD\u8BD5\u7EC8\u6B62":"\u7EC8\u6B62")),r&&e.default.createElement(kt,{key:r.taskId,task:r}),be&&e.default.createElement("div",{className:"vf-retention-notice"},e.default.createElement("div",null,e.default.createElement("span",{role:"status"},a.kind==="demo"?"\u5DF2\u79FB\u9664\u6F14\u793A\u8BB0\u5F55\uFF0C\u78C1\u76D8\u672A\u6539\u52A8\u3002":"\u5DF2\u79FB\u5165\u56DE\u6536\u7AD9\uFF0C\u6587\u4EF6\u4ECD\u4FDD\u7559\u5728\u78C1\u76D8\u4E0A\u3002"),be.path&&e.default.createElement("details",{key:be.path},e.default.createElement("summary",null,"\u67E5\u770B\u5B58\u653E\u4F4D\u7F6E"),e.default.createElement("code",null,be.path))),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u56DE\u6536\u63D0\u793A",onClick:()=>Ge(null)},e.default.createElement(pe,{size:14}))),$&&e.default.createElement("p",{className:"vf-termination-feedback",role:"status"},"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"),va&&!$?e.default.createElement("div",{className:"vf-alert",role:"alert"},e.default.createElement(He,{size:14}),e.default.createElement("span",null,e.default.createElement("b",null,"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"),va),e.default.createElement("button",{onClick:Za,disabled:$||ce},"\u91CD\u8BD5\u7EC8\u6B62")):ne?.taskId===d&&ne.message&&e.default.createElement("p",{className:"vf-termination-feedback",role:"status"},ne.message),p&&e.default.createElement("div",{role:"alert",className:"vf-alert"},e.default.createElement(He,{size:15}),e.default.createElement("span",null,e.default.createElement("b",null,b?"\u4EFB\u52A1\u5217\u8868\u540C\u6B65\u5931\u8D25":"\u4EFB\u52A1\u8BE6\u60C5\u540C\u6B65\u5931\u8D25"),p,r&&D?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""),e.default.createElement("button",{onClick:c},"\u91CD\u8BD5")),w&&e.default.createElement(It,{id:ae,source:a,taskId:d,task:r,onSaved:c,onClose:Ht}),e.default.createElement("div",{className:"vf-metrics"},e.default.createElement("div",null,e.default.createElement("span",null,e.default.createElement(De,{size:13}),"\u63A2\u7D22\u4E2D"),e.default.createElement("strong",null,Ft.toString().padStart(2,"0"))),e.default.createElement("div",null,e.default.createElement("span",null,e.default.createElement(Me,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"),e.default.createElement("strong",null,(r?.totals?.facts??r?.facts.length??0).toString().padStart(2,"0"))),e.default.createElement("div",{className:"vf-metric-findings"},e.default.createElement("span",null,e.default.createElement(ge,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"),e.default.createElement("strong",null,(r?.findings.length??0).toString().padStart(2,"0"),e.default.createElement("small",null,r?.findings.filter(i=>i.status==="confirmed"&&i.severity!=="not_counted"&&i.verification?.status!=="skipped").length??0," ","\u7CFB\u7EDF\u6807\u8BB0\u901A\u8FC7")))),e.default.createElement("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE"},[{id:"chain",label:"\u610F\u56FE\u94FE",icon:Te,count:r?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:ge,count:r?.findings.length},{id:"activity",label:"\u6D3B\u52A8",icon:$e},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:me}].map(i=>e.default.createElement("button",{key:i.id,onClick:()=>{h(i.id),i.id==="sessions"&&f(!0)},"aria-current":l===i.id?"page":void 0,className:l===i.id?"is-active":""},e.default.createElement(i.icon,{size:14}),i.label,i.count!=null&&e.default.createElement("span",null,i.count)))),A&&e.default.createElement("div",{className:"vf-sessions-panel",hidden:l!=="sessions","aria-label":"Agent\u4F1A\u8BDD"},o?e.default.createElement(e.default.Fragment,null,e.default.createElement("p",{className:"vf-context-note"},"\u8FD9\u91CC\u663E\u793A\u5F53\u524D Harness \u4F1A\u8BDD\u3002\u5207\u6362\u4E0A\u65B9\u4EFB\u52A1\u4E0D\u4F1A\u5207\u6362\u6B64\u5904\u7684\u4F1A\u8BDD\u3002"),o(t&&l==="sessions")):e.default.createElement(Ve,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})),l==="sessions"?null:v&&!r?e.default.createElement("div",{className:"vf-empty",role:"status"},e.default.createElement(le,{className:"vf-spin",size:24}),e.default.createElement("p",null,"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026")):r?e.default.createElement(e.default.Fragment,null,l==="chain"&&e.default.createElement(e.default.Fragment,null,e.default.createElement("div",{className:"vf-chain-toolbar"},e.default.createElement("div",{className:"vf-mode"},e.default.createElement("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":B==="graph",className:B==="graph"?"is-active":"",onClick:()=>T("graph")},e.default.createElement(Te,{size:14})),e.default.createElement("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":B==="list",className:B==="list"?"is-active":"",onClick:()=>T("list")},e.default.createElement(ea,{size:14}))),e.default.createElement("label",{className:"vf-search"},e.default.createElement(Fe,{size:13}),e.default.createElement("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:g,onChange:i=>S(i.target.value)}),g&&e.default.createElement("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>S("")},e.default.createElement(pe,{size:12}))),e.default.createElement("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:n,onChange:i=>C(i.target.value)},e.default.createElement("option",{value:"all"},"\u5168\u90E8\u72B6\u6001"),e.default.createElement("option",{value:"running"},"\u8FDB\u884C\u4E2D"),e.default.createElement("option",{value:"done"},"\u5DF2\u5B8C\u6210"),e.default.createElement("option",{value:"pending"},"\u5F85\u6267\u884C"),e.default.createElement("option",{value:"failed"},"\u5931\u8D25"),e.default.createElement("option",{value:"cancelled"},"\u5DF2\u7EC8\u6B62"))),r.intents.length===0&&r.facts.length===0&&r.findings.length===0?e.default.createElement(Ve,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):B==="graph"?e.default.createElement(Rt,{snapshot:r,selected:k,onSelect:$a,query:g,filter:n}):e.default.createElement("div",{className:"vf-intent-list"},r.intents.filter(i=>(n==="all"||i.status===n)&&`${i.summary} ${i.id}`.toLowerCase().includes(g.toLowerCase())).map((i,Z)=>e.default.createElement("button",{key:i.id,className:`vf-intent-row ${k===i.id?"is-selected":""}`,onClick:()=>$a(i.id)},e.default.createElement("span",{className:`vf-step s-${i.status}`},i.status==="done"?e.default.createElement(Pe,{size:13}):String(Z+1).padStart(2,"0")),e.default.createElement("span",null,e.default.createElement("strong",null,i.summary),e.default.createElement("small",null,i.parentIds?.length?`\u4F9D\u636E ${i.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",i.priority??5)),e.default.createElement(Ma,{status:i.status}))),!r.intents.some(i=>(n==="all"||i.status===n)&&`${i.summary} ${i.id}`.toLowerCase().includes(g.toLowerCase()))&&e.default.createElement(Ve,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})),e.default.createElement("div",{className:"vf-legend"},e.default.createElement("span",null,e.default.createElement("i",{className:"intent"}),"\u610F\u56FE"),e.default.createElement("span",null,e.default.createElement("i",{className:"fact"}),"\u4E8B\u5B9E"),e.default.createElement("span",null,e.default.createElement("i",{className:"finding"}),"\u53D1\u73B0"),e.default.createElement("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF"},"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90")),k&&e.default.createElement(Qt,{snapshot:r,nodeId:k,onClose:()=>O(null),onSelect:O,onReport:_,onVerify:Xa,verifyingId:ve})),l==="findings"&&(()=>{let i=r.findings.filter(V=>V.verification?.status!=="skipped"),Z=r.findings.filter(V=>V.verification?.status==="skipped"),_a=V=>{let qa=V.verification?.status==="skipped";return e.default.createElement("article",{className:`vf-finding-card ${qa?"is-skipped":""}`,key:V.id},e.default.createElement("div",null,e.default.createElement("span",{className:"vf-finding-tags"},e.default.createElement(pa,{finding:V}),V.report?.impactCategory&&e.default.createElement("span",{className:"vf-impact-category"},V.report.impactCategory)),e.default.createElement(Ma,{status:V.verification?.status??V.status})),e.default.createElement("h3",null,V.title),V.verification?.status==="rejected"&&V.verification.notes&&e.default.createElement("p",{className:"vf-verification-summary is-rejected"},e.default.createElement("b",null,"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"),V.verification.notes),qa&&V.verification?.notes&&e.default.createElement("p",{className:"vf-verification-summary"},e.default.createElement("b",null,"\u8DF3\u8FC7\u8BF4\u660E\uFF1A"),V.verification.notes),e.default.createElement("p",null,e.default.createElement(ke,{size:13}),V.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E"),e.default.createElement("div",{className:"vf-finding-actions"},e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>_(V.id,"vulnerability")},e.default.createElement(ke,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",V.report?.origin==="worker"?e.default.createElement("small",null,"Worker \u64B0\u5199"):V.report?.origin==="legacy-template"?e.default.createElement("small",null,"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"):V.report?.missingFields.length?e.default.createElement("small",null,"\u5F85\u8865\u5145 ",V.report.missingFields.length," \u9879"):null),wa(V)&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>_(V.id,"verification")},e.default.createElement(ge,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A",e.default.createElement("small",null,V.verification?.status==="verified"?"\u542B\u590D\u73B0\u6B65\u9AA4":V.verification?.status==="rejected"?"\u542B\u672A\u901A\u8FC7\u7406\u7531":"\u590D\u6D4B\u53D7\u963B")),qa&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",disabled:r.status!=="running"||ve===V.id,title:r.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>Xa(V.id)},ve===V.id?e.default.createElement(le,{size:12,className:"vf-spin"}):e.default.createElement(ge,{size:13}),ve===V.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"),V.verification?.status==="verifying"&&e.default.createElement("span",{className:"vf-muted vf-verifying-pill"},e.default.createElement(le,{size:11,className:"vf-spin"})," \u590D\u6D4B\u8BC4\u7EA7\u4E2D\u2026"),e.default.createElement("button",{className:"vf-text-button",onClick:()=>{O(V.id),h("chain"),T("graph")}},"\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",e.default.createElement(we,{size:13}))),e.default.createElement("details",null,e.default.createElement("summary",null,"\u8BC1\u636E\u7D22\u5F15"),V.evidenceIds?.map(Ja=>e.default.createElement("code",{key:Ja},Ja)),e.default.createElement("p",{className:"vf-muted"},"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002")))};return e.default.createElement("div",{className:"vf-findings"},e.default.createElement("div",{className:"vf-list-heading"},e.default.createElement("span",null,"\u81EA\u52A8\u5316\u7ED3\u679C\u4ECD\u9700\u4EBA\u5DE5\u6838\u5B9E"),e.default.createElement("span",null,r.totals?.evidence??0," \u4EFD\u8BC1\u636E")),Ta?.taskId===d&&Ta.error&&e.default.createElement("div",{className:"vf-alert",role:"alert"},e.default.createElement(He,{size:14}),e.default.createElement("span",null,e.default.createElement("b",null,"\u65E0\u6CD5\u53D1\u8D77\u590D\u6838"),Ta.error)),!r.findings.length&&e.default.createElement(Ve,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"\u7CFB\u7EDF\u8F93\u51FA\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002\u81EA\u52A8\u590D\u6838\u7684\u7ED3\u8BBA\u4ECD\u9700\u4EBA\u5DE5\u5224\u65AD\u3002"}),r.findings.length>0&&!i.length&&e.default.createElement("p",{className:"vf-muted vf-skipped-empty-note"},"\u4EE5\u4E0B ",Z.length," \u6761\u672A\u81EA\u52A8\u590D\u6838\u7684\u8BB0\u5F55\u5DF2\u9ED8\u8BA4\u6298\u53E0\u3002"),i.map(_a),Z.length>0&&e.default.createElement("details",{className:"vf-skipped-group"},e.default.createElement("summary",null,"\u672A\u81EA\u52A8\u590D\u6838\uFF08",Z.length," \u6761 \xB7 \u4F4E\u4EF7\u503C\u6216\u9700\u7BA1\u7406\u5458\u6743\u9650\uFF09"),e.default.createElement("div",{className:"vf-skipped-list"},Z.map(_a))))})(),l==="activity"&&e.default.createElement("div",{className:"vf-activity"},e.default.createElement("div",{className:"vf-list-heading"},e.default.createElement("span",null,"\u6700\u8FD1\u91CC\u7A0B\u7891"),e.default.createElement("span",null,"\u6700\u591A 40 \u6761")),!r.milestones?.length&&e.default.createElement(Ve,{title:"\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55",detail:"\u4EFB\u52A1\u91CC\u7A0B\u7891\u5C06\u6309\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u3002"}),[...r.milestones??[]].sort((i,Z)=>Z.seq-i.seq).map(i=>e.default.createElement("div",{className:"vf-event",key:i.seq},e.default.createElement("span",{className:"vf-event-dot"}),e.default.createElement("div",null,e.default.createElement("div",null,e.default.createElement("strong",null,{finding_reported:"\u8BB0\u5F55\u6F0F\u6D1E\u53D1\u73B0",worker_started:"Worker \u5F00\u59CB\u63A2\u7D22",agent_resumed:"\u590D\u7528\u539F\u4F1A\u8BDD\u6062\u590D Agent",intent_done:"\u610F\u56FE\u6267\u884C\u5B8C\u6210",task_done:"\u4EFB\u52A1\u5B8C\u6210",resumed:"\u4EFB\u52A1\u5DF2\u6062\u590D",reopened:"\u4EFB\u52A1\u91CD\u65B0\u5F00\u542F",pause_requested:"\u8BF7\u6C42\u6682\u505C\u4EFB\u52A1",recovered_stale_owner:"\u5F02\u5E38\u4E2D\u65AD\u72B6\u6001\u6062\u590D"}[i.name]??i.name),e.default.createElement("time",null,Da(i.at))),e.default.createElement("p",null,Pa(i.detail||i.data)||"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0"))))),e.default.createElement("details",{className:"vf-agents"},e.default.createElement("summary",{className:"vf-section-heading"},e.default.createElement("span",null,e.default.createElement(me,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",e.default.createElement("b",null,r.activeAgents?.length??0)),e.default.createElement("span",{className:"vf-muted"},r.environment&&r.environment.status!=="idle"?`Docker: ${r.environment.status==="ready"?r.environment.endpoints?.[0]??"\u5C31\u7EEA":Ga[r.environment.status]??r.environment.status} \xB7 `:"","Workers"," ",r.activeAgents?.filter(i=>i.role==="worker").length??0," ","/ ",r.workerLimit===null?"\u221E":r.workerLimit??3)),e.default.createElement("div",{className:"vf-agent-items"},r.activeAgents?.map(i=>e.default.createElement("button",{key:i.key,disabled:!i.intentId,title:i.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":i.role==="verifier"?r.findings.find(Z=>Z.id===i.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":i.intentId?r.intents.find(Z=>Z.id===i.intentId)?.summary??i.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{i.intentId&&(O(i.intentId),h("chain"))}},e.default.createElement("span",{className:`vf-agent-icon ${i.role}`},i.role==="planner"?e.default.createElement(Se,{size:13}):i.role==="builder"?e.default.createElement(me,{size:13}):i.role==="verifier"?e.default.createElement(ge,{size:13}):e.default.createElement(De,{size:13})),e.default.createElement("span",null,e.default.createElement("strong",null,i.label||i.role),e.default.createElement("small",null,i.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":i.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":i.role==="verifier"?r.findings.find(Z=>Z.id===i.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":r.intents.find(Z=>Z.id===i.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE")),e.default.createElement("span",{className:"vf-live-dot"}))),!r.activeAgents?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent")))):e.default.createElement(Ve,{title:p?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:p?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})),xa&&te&&e.default.createElement(yt,{key:`${d}:${xa.id}`,source:a,taskId:d,finding:xa,kind:te.kind,onChangeKind:i=>oe({id:xa.id,kind:i}),onClose:()=>oe(null)}),xe&&e.default.createElement(ot,{task:xe,demo:a.kind==="demo",busy:ce,error:j,onConfirm:Bt,onClose:()=>{Le.current||fe(null)}}),e.default.createElement("footer",{className:"vf-footer"},e.default.createElement("span",null,e.default.createElement("span",{className:`vf-live-dot ${p?"offline":""}`}),a.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":p?"\u540C\u6B65\u4E2D\u65AD":d?m?`\u8BE6\u60C5\u540C\u6B65 ${Da(m)}`:"\u6B63\u5728\u8BFB\u53D6\u8BE6\u60C5":L?`\u6682\u65E0\u4EFB\u52A1 \xB7 \u5217\u8868\u540C\u6B65 ${Da(L)}`:"\u6B63\u5728\u8BFB\u53D6\u5217\u8868"),e.default.createElement("span",null,r?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",e.default.createElement(ke,{size:11})))):null}async function Aa(a,t){let o=await fetch(a,{signal:t,cache:"no-store"}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);return s}var Pt={kind:"live",async models(a){return Aa("/vulfinder/api/models",a)},async configureRoleModels(a,t){let o=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},roleModels:t,saveDefault:!0})}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);if(!s||typeof s.defaultRoleModels!="object"||typeof s.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return s},async configureVerifyThreshold(a,t){let o=await fetch("/vulfinder/api/verify-threshold",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},verifyMinScore:t,saveDefault:!0})}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);if(!s||typeof s.verifyMinScore!="number")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u590D\u6838\u9608\u503C\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return s},async configureRuntimePolicy(a,t){let o=await fetch("/vulfinder/api/runtime-policy",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},runtimePolicy:t,saveDefault:!0})}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);if(!s||typeof s.runtimePolicy!="object"||s.runtimePolicy===null)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u8FD0\u884C\u7B56\u7565\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return s},async verifyFinding(a,t){let o=await fetch("/vulfinder/api/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a,findingId:t})}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);return s},async configureWorkers(a,t){let o=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},workerLimit:t,saveDefault:!0})}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);if(!Object.hasOwn(s,"defaultWorkerLimit")||s.defaultWorkerLimit!==t||s.workerLimit!==t)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return s},async pause(a){let t=await fetch("/vulfinder/api/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o},async resume(a,t){let o=await fetch("/vulfinder/api/resume",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a,...t?{hint:t}:{}})}),s=await o.json();if(!o.ok)throw new Error(s.error||`HTTP ${o.status}`);return s},async cancel(a){let t=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o},async deleteTask(a){let t=await fetch("/vulfinder/api/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o},async report(a,t,o){let s=new URLSearchParams({taskId:a,findingId:t}),d=await fetch(`/vulfinder/api/report?${s}`,{signal:o,cache:"no-store"});if(!d.ok){let u=await d.json();throw new Error(u.error||`HTTP ${d.status}`)}return d.text()},async verificationReport(a,t,o){let s=new URLSearchParams({taskId:a,findingId:t}),d=await fetch(`/vulfinder/api/verification-report?${s}`,{signal:o,cache:"no-store"});if(!d.ok){let u=await d.json();throw new Error(u.error||`HTTP ${d.status}`)}return d.text()},async tasks(a){return(await Aa("/vulfinder/api/tasks",a)).tasks??[]},state(a,t){return Aa(`/vulfinder/api/state?taskId=${encodeURIComponent(a)}`,t)},settings(a){return Aa("/vulfinder/api/settings",a)},async storageUsage(a,t){let o=await fetch("/vulfinder/api/storage-usage?index="+a,{headers:{"X-Storage-Summary":"1"},signal:t,cache:"no-store"});if(!o.headers.get("content-type")?.includes("application/json"))throw new Error("\u5F53\u524D\u670D\u52A1\u672A\u63D0\u4F9B\u5B58\u50A8\u7EDF\u8BA1\u3002");let s=await o.json();if(!o.ok)throw new Error(s.error||"\u6682\u65F6\u65E0\u6CD5\u7EDF\u8BA1\u5B58\u50A8\u7528\u91CF\u3002");return s},async saveSettings(a){let t=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o}};var ie=de(require("react"),1),Yt=()=>{};function Dt({service:a,hostProps:t,active:o}){let s=(0,ie.useCallback)(r=>a.subscribe?.(r)??(()=>{}),[a]),d=(0,ie.useCallback)(()=>a.getTab?.("subagent"),[a]),u=(0,ie.useSyncExternalStore)(s,d,Yt);return u?.component?!t.ctx||!t.store||!t.scope?.sessionId?ie.default.createElement("div",{className:"vf-empty"},ie.default.createElement("strong",null,"\u5F53\u524D\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5C1A\u672A\u5C31\u7EEA"),ie.default.createElement("p",null,"Agent\u4F1A\u8BDD\u6CBF\u7528 Harness \u5F53\u524D\u4F1A\u8BDD\u7684\u4EFB\u52A1\u7BA1\u7406\u89C6\u56FE\u3002")):ie.default.createElement("div",{className:"vf-native-surface"},ie.default.createElement(u.component,{...t,visible:o})):ie.default.createElement("div",{className:"vf-empty"},ie.default.createElement("strong",null,"\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u5C1A\u672A\u5C31\u7EEA"),ie.default.createElement("p",null,"\u8BF7\u786E\u8BA4 Harness \u7684 Better Sidebar \u5DF2\u52A0\u8F7D\u201C\u4EFB\u52A1\u7BA1\u7406\u201D\u529F\u80FD\u3002"))}var Mt=`.vf-console {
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
`;var At=`/* Compact sidebar: the canvas consumes the remaining space. */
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
`;var to="dsh-vulfinder-client",oo=["slots"];function ro(a){let t=o=>{let s=o?.betterSidebar??a.get?.("betterSidebar");if(!s?.registerTab)return;let d=s.registerTab({id:"vulfinder:console",title:"\u6F0F\u6D1E\u63A7\u5236\u53F0",description:"\u8FFD\u8E2A\u610F\u56FE\u3001\u4E8B\u5B9E\u4E0E\u6F0F\u6D1E\u53D1\u73B0\u7684\u63A2\u7D22\u94FE\u8DEF",order:35,single:!0,icon:u=>Oe.default.createElement(La,{size:u}),component:u=>Oe.default.createElement(Oe.default.Fragment,null,Oe.default.createElement("style",null,Mt+At),Oe.default.createElement(wt,{source:Pt,visible:u?.visible!==!1,renderAgentSessions:r=>Oe.default.createElement(Dt,{service:s,hostProps:u,active:r})}))});a.effect&&d&&a.effect(()=>d,"vulfinder console tab")};a.inject?a.inject(["betterSidebar"],t):t(a)}
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/activity.js:
lucide-react/dist/esm/icons/archive.js:
lucide-react/dist/esm/icons/arrow-up-right.js:
lucide-react/dist/esm/icons/check-check.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/compass.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/cpu.js:
lucide-react/dist/esm/icons/crosshair.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/file-check-2.js:
lucide-react/dist/esm/icons/flask-conical.js:
lucide-react/dist/esm/icons/folder-open.js:
lucide-react/dist/esm/icons/hard-drive.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/list.js:
lucide-react/dist/esm/icons/loader-circle.js:
lucide-react/dist/esm/icons/maximize-2.js:
lucide-react/dist/esm/icons/minus.js:
lucide-react/dist/esm/icons/moon.js:
lucide-react/dist/esm/icons/network.js:
lucide-react/dist/esm/icons/pause.js:
lucide-react/dist/esm/icons/play.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/refresh-cw.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/settings-2.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/shield.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/square-activity.js:
lucide-react/dist/esm/icons/square.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/target.js:
lucide-react/dist/esm/icons/trash-2.js:
lucide-react/dist/esm/icons/unplug.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

return module.exports;}});
