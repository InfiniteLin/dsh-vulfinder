/* Vulfinder sidebar. Source: frontend/src. AGPL-3.0-only. */
window.__ModuleLoader__.load({id:'dsh-vulfinder',factory:(require)=>{var module={exports:{}};var exports=module.exports;var et=Object.create;var Ye=Object.defineProperty;var at=Object.getOwnPropertyDescriptor;var tt=Object.getOwnPropertyNames;var ot=Object.getPrototypeOf,rt=Object.prototype.hasOwnProperty;var st=(a,t)=>{for(var o in t)Ye(a,o,{get:t[o],enumerable:!0})},Pa=(a,t,o,d)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of tt(t))!rt.call(a,u)&&u!==o&&Ye(a,u,{get:()=>t[u],enumerable:!(d=at(t,u))||d.enumerable});return a};var re=(a,t,o)=>(o=a!=null?et(ot(a)):{},Pa(t||!a||!a.__esModule?Ye(o,"default",{value:a,enumerable:!0}):o,a)),lt=a=>Pa(Ye({},"__esModule",{value:!0}),a);var It={};st(It,{apply:()=>ht,inject:()=>Lt,name:()=>vt});module.exports=lt(It);var we=re(require("react"),1);var aa=require("react");var Ma=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ea=(...a)=>a.filter((t,o,d)=>!!t&&t.trim()!==""&&d.indexOf(t)===o).join(" ").trim();var De=require("react");var Aa={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Da=(0,De.forwardRef)(({color:a="currentColor",size:t=24,strokeWidth:o=2,absoluteStrokeWidth:d,className:u="",children:n,iconNode:l,...c},C)=>(0,De.createElement)("svg",{ref:C,...Aa,width:t,height:t,stroke:a,strokeWidth:d?Number(o)*24/Number(t):o,className:ea("lucide",u),...c},[...l.map(([m,k])=>(0,De.createElement)(m,k)),...Array.isArray(n)?n:[n]]));var x=(a,t)=>{let o=(0,aa.forwardRef)(({className:d,...u},n)=>(0,aa.createElement)(Da,{ref:n,iconNode:t,className:ea(`lucide-${Ma(a)}`,d),...u}));return o.displayName=`${a}`,o};var Be=x("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var me=x("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var Fe=x("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var xe=x("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var Te=x("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var ye=x("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var ge=x("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var qe=x("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var He=x("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var Ue=x("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var Oe=x("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var ne=x("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var ve=x("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var Le=x("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var he=x("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);var se=x("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var Ne=x("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var J=x("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var ze=x("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var Ee=x("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var Ve=x("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Ie=x("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var Ge=x("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var Ce=x("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var ke=x("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var We=x("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var Xe=x("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var le=x("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var $e=x("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var ce=x("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var pe=x("SquareActivity",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7",key:"15hlnc"}]]);var Re=x("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var Ke=x("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var je=x("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var Se=x("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);var be=x("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var de=x("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var e=re(require("react"),1);var K=re(require("react"),1);function Ba({task:a,busy:t,error:o,onConfirm:d,onClose:u}){let n=(0,K.useId)(),l=(0,K.useId)(),c=(0,K.useRef)(null),C=(0,K.useRef)(null);return(0,K.useEffect)(()=>{let m=document.activeElement;return C.current?.focus(),()=>{m?.isConnected&&m.focus()}},[]),K.default.createElement("div",{className:"vf-dialog-backdrop",onClick:m=>{m.target===m.currentTarget&&!t&&u()}},K.default.createElement("div",{ref:c,className:"vf-delete-dialog",role:"alertdialog","aria-modal":"true","aria-labelledby":n,"aria-describedby":l,"aria-busy":t,onKeyDown:m=>{if(m.key==="Escape"&&(m.preventDefault(),m.stopPropagation(),t||u()),m.key==="Tab"){let k=[...c.current?.querySelectorAll("button:not(:disabled)")??[]];if(!k.length){m.preventDefault();return}let h=k[0],I=k[k.length-1];m.shiftKey&&document.activeElement===h?(m.preventDefault(),I.focus()):!m.shiftKey&&document.activeElement===I&&(m.preventDefault(),h.focus())}}},K.default.createElement("h3",{id:n},"\u5220\u9664\u4EFB\u52A1\uFF1F"),K.default.createElement("p",{className:"vf-delete-task-name"},a.title||a.goal||"\u672A\u547D\u540D\u4EFB\u52A1"),K.default.createElement("p",{id:l},"\u5C06\u5148\u7EC8\u6B62\u6B64\u4EFB\u52A1\u53CA\u5176\u5173\u8054 Agent \u4F1A\u8BDD\uFF0C\u518D\u4ECE\u4EFB\u52A1\u5217\u8868\u79FB\u9664\u3002\u62A5\u544A\u548C\u8BC1\u636E\u4FDD\u7559\u5728\u4EFB\u52A1\u6839\u76EE\u5F55\u7684 .trash \u56DE\u6536\u76EE\u5F55\u4E2D\u3002\u76EE\u6807\u5DE5\u4F5C\u533A\u548C\u4F1A\u8BDD\u5386\u53F2\u4F1A\u4FDD\u7559\u3002"),o&&K.default.createElement("p",{className:"vf-delete-error",role:"alert"},o),K.default.createElement("div",{className:"vf-dialog-actions"},K.default.createElement("button",{ref:C,disabled:t,onClick:u},"\u53D6\u6D88"),K.default.createElement("button",{className:"vf-danger-button",disabled:t,onClick:d},t?K.default.createElement(J,{size:13,className:"vf-spin"}):K.default.createElement(Se,{size:13}),t?"\u6B63\u5728\u7EC8\u6B62\u5E76\u5220\u9664\u2026":o?"\u91CD\u8BD5\u5220\u9664":"\u5220\u9664\u4EFB\u52A1"))))}function ca(a){let t=`task:${a.taskId}`,o=[{id:t,kind:"goal",title:a.title||a.goal,status:a.status,raw:null,x:0,y:0},...a.intents.map(s=>({id:s.id,kind:"intent",title:s.summary,status:s.status,raw:s,x:0,y:0})),...a.facts.map(s=>({id:s.id,kind:"fact",title:s.summary,status:s.confidence||"observed",raw:s,x:0,y:0})),...a.findings.map(s=>({id:s.id,kind:"finding",title:s.title,status:s.status,raw:s,x:0,y:0}))],d=new Set(o.map(s=>s.id)),u=[],n=(s,L,y)=>{s!==L&&d.has(s)&&d.has(L)&&!u.some(i=>i.source===s&&i.target===L)&&u.push({source:s,target:L,label:y})};for(let s of a.intents){s.parentIds?.length||n(t,s.id,"\u89C4\u5212");for(let L of s.parentIds??[])n(L,s.id,"\u6D3E\u751F")}for(let s of a.facts)s.intentId&&n(s.intentId,s.id,"\u4EA7\u51FA");for(let s of a.findings)s.intentId&&n(s.intentId,s.id,"\u53D1\u73B0");let l=new Set(a.facts.map(s=>s.id));for(let s of a.findings)for(let L of s.factIds??[])l.has(L)&&n(L,s.id,"\u652F\u6491");for(let s of a.edges??[])n(s.src??s.source??"",s.dst??s.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[s.rel??""]??s.rel??"\u5173\u8054");let c=new Map,C=(s,L)=>{if(c.has(s))return c.get(s);if(L.has(s))return 0;let y=new Set(L).add(s),i=u.filter(F=>F.target===s&&!y.has(F.source)),B=i.length?Math.max(...i.map(F=>C(F.source,y)))+1:0;return c.set(s,B),B};o.forEach(s=>C(s.id,new Set));let m=Math.max(0,...c.values());o.filter(s=>s.kind==="finding"&&!u.some(L=>L.source===s.id||L.target===s.id)).forEach(s=>c.set(s.id,m+1));let k=new Map;o.forEach(s=>{let L=c.get(s.id)??0;k.set(L,[...k.get(L)??[],s])});let I=140+(Math.max(1,...[...k.values()].map(s=>s.length))-1)*120,w=new Map(o.map(s=>[s.id,s])),v=s=>{let L=u.filter(y=>y.target===s.id).map(y=>w.get(y.source));return L.length?L.reduce((y,i)=>y+i.y+92/2,0)/L.length:I/2};return[...k].sort(([s],[L])=>s-L).forEach(([s,L])=>{L.sort((y,i)=>v(y)-v(i)),L.forEach((y,i)=>{y.x=24+s*232,y.y=(I-(92+(L.length-1)*120))/2+i*120})}),{nodes:o,edges:u,width:216+Math.max(0,...k.keys())*232,height:I}}function Fa(a,t){let o=new Set,d=(u,n)=>{let l=new Set([u]),c=[u];for(;c.length;){let C=c.shift();for(let m of t){if(m[n]!==C)continue;let k=m[n==="source"?"target":"source"];l.has(k)||(l.add(k),o.add(k),c.push(k))}}};return a&&(o.add(a),d(a,"source"),d(a,"target")),o}var M=re(require("react"),1);var U=re(require("react"),1);function Ta({source:a,artifactDir:t,onSaved:o}){let[d,u]=(0,U.useState)(null),[n,l]=(0,U.useState)(""),[c,C]=(0,U.useState)(!0),[m,k]=(0,U.useState)(!1),[h,I]=(0,U.useState)(""),[w,v]=(0,U.useState)(""),[s,L]=(0,U.useState)(0);(0,U.useEffect)(()=>{let F=new AbortController,r=!0;return C(!0),I(""),a.settings(F.signal).then(p=>{r&&(u(p),l(p.storageDir))}).catch(p=>{r&&I(p.message)}).finally(()=>{r&&C(!1)}),()=>{r=!1,F.abort()}},[a,s]);let y=async()=>{k(!0),I(""),v("");try{let F=await a.saveSettings(n.trim());u(F),l(F.storageDir),v(a.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),o()}catch(F){I(F.message)}finally{k(!1)}},i=n.includes("\\")?"\\":"/",B=n.trim()?`${n.trim().replace(/[\\/]+$/,"")}${i}tasks${i}<task-id>`:"\u2014";return U.default.createElement("div",{className:"vf-settings-form"},U.default.createElement("div",{className:"vf-settings-section-head"},U.default.createElement("h3",null,"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E")),c?U.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"):d&&U.default.createElement(U.default.Fragment,null,U.default.createElement("label",{className:"vf-settings-label"},"\u5B58\u50A8\u6839\u76EE\u5F55",U.default.createElement("span",{className:"vf-settings-path-field"},U.default.createElement(Le,{size:15,"aria-hidden":"true"}),U.default.createElement("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:n,disabled:m,onChange:F=>{l(F.target.value),v(""),I("")}}))),U.default.createElement("dl",{className:"vf-settings-paths"},U.default.createElement("div",null,U.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u76EE\u5F55"),U.default.createElement("dd",null,U.default.createElement("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84"},B))),t&&U.default.createElement("div",null,U.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"),U.default.createElement("dd",null,U.default.createElement("code",null,t)))),U.default.createElement("p",{className:"vf-settings-hint"},"\u4FDD\u5B58\u65F6\u68C0\u67E5\u76EE\u5F55\u5199\u5165\u6743\u9650\uFF0C\u53D8\u66F4\u4EC5\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),U.default.createElement("div",{className:"vf-settings-actions"},U.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:m||n===d.defaultDir,onClick:()=>{l(d.defaultDir),v(""),I("")}},"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"),U.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:y,disabled:m||!n.trim()||n.trim()===d.storageDir},m?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"))),h&&U.default.createElement("div",{role:"alert",className:"vf-settings-error"},h,!d&&U.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:()=>L(F=>F+1)},"\u91CD\u65B0\u8BFB\u53D6")),w&&U.default.createElement("p",{role:"status",className:"vf-settings-success"},w))}var A=re(require("react"),1),qa=a=>a===null?"\u4E0D\u8BBE\u4E0A\u9650":a===void 0?"\u2014":String(a);function Ha({source:a,taskId:t,task:o,onSaved:d}){let[u,n]=(0,A.useState)(!0),[l,c]=(0,A.useState)(3),[C,m]=(0,A.useState)(!1),[k,h]=(0,A.useState)("3"),[I,w]=(0,A.useState)(!1),[v,s]=(0,A.useState)(!1),L=(0,A.useRef)(!1),[y,i]=(0,A.useState)(""),[B,F]=(0,A.useState)(""),[r,p]=(0,A.useState)(0),[g,b]=(0,A.useState)(!1),S=(0,A.useRef)(null),V=(0,A.useRef)(!1);S.current?.taskId!==t&&(S.current=null),o?.taskId===t&&(S.current=o);let H=S.current,G=!!H&&!["done","cancelled"].includes(H.status),R=N=>{m(N===null),h(String(N===null?3:N))};(0,A.useEffect)(()=>{let N=!0,$=new AbortController;return n(!0),b(!1),i(""),F(""),w(!1),V.current=!1,a.settings($.signal).then(ee=>{if(!N)return;let T=ee.defaultWorkerLimit===void 0?3:ee.defaultWorkerLimit;c(T);let X=S.current,Z=X&&!["done","cancelled"].includes(X.status)&&X.workerLimit!==void 0?X.workerLimit:T;R(Z),V.current=!!X,b(!0)}).catch(ee=>{N&&i(ee.message)}).finally(()=>{N&&n(!1)}),()=>{N=!1,$.abort()}},[a,t,r]),(0,A.useEffect)(()=>{!g||I||V.current||!H||(G&&H.workerLimit!==void 0&&R(H.workerLimit),V.current=!0)},[g,I,H,G]);let _=C||/^[1-9]\d*$/.test(k)&&Number.isSafeInteger(Number(k)),Q=C?null:Number(k),te=Q!==l||G&&H?.workerLimit!==Q,j=()=>{w(!0),F(""),i("")},E=async()=>{if(!(!_||L.current)){L.current=!0,s(!0),i(""),F("");try{let N=await a.configureWorkers(G?H.taskId:null,Q);c(N.defaultWorkerLimit),w(!1),F(a.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":N.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),d()}catch(N){i(N.message)}finally{L.current=!1,s(!1)}}};return A.default.createElement("div",{className:"vf-settings-form"},A.default.createElement("div",{className:"vf-settings-section-head"},A.default.createElement("h3",null,"Worker \u5E76\u53D1\u4E0A\u9650")),u?A.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"):g?A.default.createElement(A.default.Fragment,null,A.default.createElement("dl",{className:"vf-settings-values"},H&&A.default.createElement("div",null,A.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),A.default.createElement("dd",null,qa(H.workerLimit))),A.default.createElement("div",null,A.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),A.default.createElement("dd",null,qa(l)))),A.default.createElement("div",{className:"vf-settings-worker-controls"},A.default.createElement("label",{className:"vf-settings-label"},"\u5E76\u53D1\u6570\u91CF",A.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:C?"":k,placeholder:"\u2014",disabled:v||C,onChange:N=>{h(N.target.value),j()}})),A.default.createElement("label",{className:"vf-settings-switch"},A.default.createElement("input",{type:"checkbox",role:"switch",checked:C,disabled:v,onChange:N=>{m(N.target.checked),j()}}),"\u4E0D\u8BBE\u4E0A\u9650")),A.default.createElement("p",{className:"vf-settings-hint"},G?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),I&&!_&&A.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"),A.default.createElement("div",{className:"vf-settings-actions"},A.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:E,disabled:v||!_||!te},v?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"))):null,y&&A.default.createElement("div",{className:"vf-settings-error",role:"alert"},y,A.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:g?E:()=>p(N=>N+1),disabled:v||g&&!_},g?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),B&&A.default.createElement("p",{className:"vf-settings-success",role:"status"},B))}var P=re(require("react"),1);var ta={planner:null,worker:null,verifier:null,builder:null},Ua=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function Pe(a){return{planner:a?.planner||null,worker:a?.worker||null,verifier:a?.verifier||null,builder:a?.builder||null}}function Oa(a,t){return a.planner===t.planner&&a.worker===t.worker&&a.verifier===t.verifier&&a.builder===t.builder}function Na({source:a,taskId:t,task:o,onSaved:d}){let[u,n]=(0,P.useState)(!0),[l,c]=(0,P.useState)(!1),[C,m]=(0,P.useState)({available:!1,defaultModel:null,models:[]}),[k,h]=(0,P.useState)(ta),[I,w]=(0,P.useState)(ta),[v,s]=(0,P.useState)(!1),[L,y]=(0,P.useState)(!1),[i,B]=(0,P.useState)(""),[F,r]=(0,P.useState)(""),[p,g]=(0,P.useState)(0),b=(0,P.useRef)(!1),S=(0,P.useRef)(null),V=(0,P.useRef)(!1);S.current?.taskId!==t&&(S.current=null),o?.taskId===t&&(S.current=o);let H=S.current,G=!!H&&!["done","cancelled"].includes(H.status);(0,P.useEffect)(()=>{let T=!0,X=new AbortController;return n(!0),c(!1),B(""),r(""),s(!1),V.current=!1,Promise.all([a.settings(X.signal),a.models(X.signal)]).then(([Z,Y])=>{if(!T)return;let fe=Pe(Z.defaultRoleModels);m(Y),h(fe);let ue=S.current,ie=ue&&!["done","cancelled"].includes(ue.status)&&ue.roleModels?Pe(ue.roleModels):fe;w(ie),V.current=!!ue,c(!0)}).catch(Z=>{T&&B(Z.message)}).finally(()=>{T&&n(!1)}),()=>{T=!1,X.abort()}},[a,t,p]),(0,P.useEffect)(()=>{!l||v||V.current||!H||(G&&H.roleModels&&w(Pe(H.roleModels)),V.current=!0)},[l,v,H,G]);let R=(0,P.useMemo)(()=>{let T=new Map;for(let X of C.models){let Z=X.provider,Y=T.get(Z);Y||(Y={label:X.providerName||X.provider,items:[]},T.set(Z,Y)),Y.items.push(X)}return[...T.entries()]},[C.models]),_=(0,P.useMemo)(()=>new Set(C.models.map(T=>T.value)),[C.models]),Q=H?.roleModels?Pe(H.roleModels):ta,te=!Oa(I,k)||G&&!Oa(I,Q),j=Ua.some(T=>I[T.key]!==null),E=(T,X)=>{w(Z=>({...Z,[T]:X||null})),s(!0),r(""),B("")},N=()=>{w(ta),s(!0),r(""),B("")},$=async()=>{if(!b.current){b.current=!0,y(!0),B(""),r("");try{let T=await a.configureRoleModels(G?H.taskId:null,I);h(Pe(T.defaultRoleModels)),w(Pe(T.roleModels)),s(!1),r(a.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":T.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),d()}catch(T){B(T.message)}finally{b.current=!1,y(!1)}}},ee=C.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${C.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return P.default.createElement("div",{className:"vf-settings-form"},P.default.createElement("div",{className:"vf-settings-section-head"},P.default.createElement("h3",null,"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"),P.default.createElement("button",{className:"vf-settings-button",type:"button",disabled:u||L,onClick:()=>g(T=>T+1)},P.default.createElement(Ce,{size:13,className:u?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868")),u?P.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"):l?P.default.createElement(P.default.Fragment,null,C.available?C.models.length===0?P.default.createElement("p",{className:"vf-settings-hint"},"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"):null:P.default.createElement("p",{className:"vf-settings-hint"},"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"),P.default.createElement("div",{className:"vf-settings-models"},Ua.map(({key:T,label:X,hint:Z})=>{let Y=I[T]??"",fe=!!(Y&&!_.has(Y));return P.default.createElement("label",{className:"vf-settings-model-row",key:T,title:Z},P.default.createElement("span",null,X),P.default.createElement("select",{className:"vf-settings-input","aria-label":`${X}\u6A21\u578B`,value:Y,disabled:L||!C.available&&!Y,onChange:ue=>E(T,ue.target.value)},P.default.createElement("option",{value:""},ee),fe&&P.default.createElement("option",{value:Y},Y,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"),R.map(([ue,ie])=>P.default.createElement("optgroup",{key:ue,label:ie.label},ie.items.map(oe=>P.default.createElement("option",{key:oe.value,value:oe.value},oe.name===oe.id?oe.id:`${oe.name} (${oe.id})`))))))})),P.default.createElement("p",{className:"vf-settings-hint"},G?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),P.default.createElement("div",{className:"vf-settings-actions"},j&&P.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:N,disabled:L},"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"),P.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:$,disabled:L||!te},L?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"))):null,i&&P.default.createElement("div",{className:"vf-settings-error",role:"alert"},i,P.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:l?$:()=>g(T=>T+1),disabled:L},l?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),F&&P.default.createElement("p",{className:"vf-settings-success",role:"status"},F))}var D=re(require("react"),1),oa=4,dt=[{value:0,label:"\u4E0D\u9650\uFF08\u5168\u90E8\u590D\u6838\uFF09",desc:"\u6240\u6709\u53D1\u73B0\u5747\u81EA\u52A8\u9001 Verifier \u590D\u6D4B"},{value:.1,label:"\u4F4E\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 0.1\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30 0.0 \u5206\u6761\u76EE"},{value:4,label:"\u4E2D\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 4.0\uFF0C\u9ED8\u8BA4\uFF09",desc:"\u8DF3\u8FC7\u9884\u4F30\u4F4E\u5371\u6761\u76EE\uFF0C\u8282\u7701 Verifier \u5F00\u9500"},{value:7,label:"\u9AD8\u5371\u53CA\u4EE5\u4E0A\uFF08\u2265 7.0\uFF09",desc:"\u4EC5\u81EA\u52A8\u590D\u6838\u9884\u4F30\u9AD8\u5371\u4E0E\u5371\u6025\u6761\u76EE"}];function ra(a){return a===void 0?"\u2014":a<=0?"\u4E0D\u9650\uFF08\u5168\u90E8\uFF09":a===.1?"\u4F4E\u5371 \u2265 0.1":a===4?"\u4E2D\u5371 \u2265 4.0":a===7?"\u9AD8\u5371 \u2265 7.0":`CVSS \u2265 ${a.toFixed(1)}`}function za({source:a,taskId:t,task:o,onSaved:d}){let[u,n]=(0,D.useState)(!0),[l,c]=(0,D.useState)(!1),[C,m]=(0,D.useState)(oa),[k,h]=(0,D.useState)(oa.toFixed(1)),[I,w]=(0,D.useState)(!1),[v,s]=(0,D.useState)(!1),[L,y]=(0,D.useState)(""),[i,B]=(0,D.useState)(""),[F,r]=(0,D.useState)(0),p=(0,D.useRef)(!1),g=(0,D.useRef)(null),b=(0,D.useRef)(!1);g.current?.taskId!==t&&(g.current=null),o?.taskId===t&&(g.current=o);let S=g.current,V=!!S&&!["done","cancelled"].includes(S.status);(0,D.useEffect)(()=>{let E=!0,N=new AbortController;return n(!0),c(!1),y(""),B(""),w(!1),b.current=!1,a.settings(N.signal).then($=>{if(!E)return;let ee=typeof $.defaultVerifyMinScore=="number"?$.defaultVerifyMinScore:oa;m(ee);let T=g.current,X=T&&!["done","cancelled"].includes(T.status)&&typeof T.verifyMinScore=="number"?T.verifyMinScore:ee;h(String(X)),b.current=!!T,c(!0)}).catch($=>{E&&y($.message)}).finally(()=>{E&&n(!1)}),()=>{E=!1,N.abort()}},[a,t,F]),(0,D.useEffect)(()=>{!l||I||b.current||!S||(V&&typeof S.verifyMinScore=="number"&&h(String(S.verifyMinScore)),b.current=!0)},[l,I,S,V]);let H=Number(k),G=k.trim()!==""&&Number.isFinite(H)&&H>=0&&H<=10,R=G?Math.round(H*10)/10:oa,_=typeof S?.verifyMinScore=="number"?S.verifyMinScore:C,Q=R!==C||V&&_!==R,te=E=>{h(String(E)),w(!0),B(""),y("")},j=async()=>{if(!(!G||p.current)){p.current=!0,s(!0),y(""),B("");try{let E=await a.configureVerifyThreshold(V?S.taskId:null,R);m(E.defaultVerifyMinScore??R),h(String(E.verifyMinScore)),w(!1),B(a.kind==="demo"?"\u6F14\u793A\u590D\u6838\u9608\u503C\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":E.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u53D1\u73B0\u4E0E\u65B0\u4EFB\u52A1\u5747\u6309\u6B64\u9608\u503C\u5206\u6D41\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u590D\u6838\u9608\u503C\u3002"),d()}catch(E){y(E.message)}finally{p.current=!1,s(!1)}}};return D.default.createElement("div",{className:"vf-settings-form"},D.default.createElement("div",{className:"vf-settings-section-head"},D.default.createElement("h3",null,"\u81EA\u52A8\u590D\u6838\u6700\u4F4E\u6863\u4F4D")),u?D.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u590D\u6838\u9608\u503C\u2026"):l?D.default.createElement(D.default.Fragment,null,D.default.createElement("dl",{className:"vf-settings-values"},S&&D.default.createElement("div",null,D.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),D.default.createElement("dd",null,ra(S.verifyMinScore))),D.default.createElement("div",null,D.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),D.default.createElement("dd",null,ra(C)))),D.default.createElement("div",{className:"vf-settings-presets",role:"radiogroup","aria-label":"\u5FEB\u6377\u590D\u6838\u6863\u4F4D"},dt.map(E=>{let N=G&&R===E.value;return D.default.createElement("button",{key:E.value,type:"button",role:"radio","aria-checked":N,className:`vf-settings-preset ${N?"is-active":""}`,disabled:v,onClick:()=>te(E.value)},D.default.createElement("strong",null,E.label),D.default.createElement("span",null,E.desc))})),D.default.createElement("label",{className:"vf-settings-label"},"\u81EA\u5B9A\u4E49\u6700\u4F4E CVSS \u5206\u6570\uFF080.0 \u2013 10.0\uFF09",D.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"\u81EA\u5B9A\u4E49\u6700\u4F4E\u590D\u6838 CVSS \u5206\u6570",min:"0",max:"10",step:"0.1",value:k,disabled:v,onChange:E=>{h(E.target.value),w(!0),B(""),y("")}})),D.default.createElement("p",{className:"vf-settings-hint"},"\u4F4E\u4E8E\u9608\u503C\u7684\u53D1\u73B0\u4F1A\u6807\u4E3A\u300C\u4F4E\u4EF7\u503C\xB7\u672A\u590D\u6838\u300D\u5E76\u9ED8\u8BA4\u6298\u53E0\uFF1B\u82E5\u8BE5\u6761\u76EE\u662F\u653B\u51FB\u94FE\u73AF\u8282\uFF0C\u4ECD\u53EF\u5728\u53D1\u73B0\u5217\u8868\u70B9\u51FB\u300C\u4ECD\u8981\u590D\u6838\u300D\u6216\u7531 Planner \u5F3A\u5236\u9001\u9A8C\u3002"),I&&!G&&D.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165 0 \u5230 10 \u4E4B\u95F4\u7684\u6570\u5B57\uFF080 \u8868\u793A\u4E0D\u8BBE\u9608\u503C\u3001\u5168\u90E8\u590D\u6838\uFF09\u3002"),D.default.createElement("div",{className:"vf-settings-actions"},D.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:j,disabled:v||!G||!Q},v?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u590D\u6838\u9608\u503C"))):null,L&&D.default.createElement("div",{className:"vf-settings-error",role:"alert"},L,D.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:l?j:()=>r(E=>E+1),disabled:v||l&&!G},l?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),i&&D.default.createElement("p",{className:"vf-settings-success",role:"status"},i))}var pa=[{key:"storage",label:"\u5B58\u50A8",Icon:Le},{key:"workers",label:"\u5E76\u53D1",Icon:se},{key:"models",label:"\u6A21\u578B",Icon:He},{key:"verify",label:"\u590D\u6838",Icon:Xe},{key:"task",label:"\u4EFB\u52A1",Icon:pe}];function ut({task:a}){let[t,o]=(0,M.useState)(!1),[d,u]=(0,M.useState)("");if((0,M.useEffect)(()=>{if(!t)return;let c=setTimeout(()=>o(!1),1800);return()=>clearTimeout(c)},[t]),!a)return M.default.createElement("p",{className:"vf-settings-hint"},"\u9009\u4E2D\u4EFB\u52A1\u540E\u53EF\u67E5\u770B\u8FD0\u884C\u6570\u636E\u548C\u590D\u5236\u5FEB\u7167\u3002");let n=[["Worker \u4E0A\u9650",a.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":a.workerLimit??"\u2014"],["\u590D\u6838\u9608\u503C",ra(a.verifyMinScore)],["\u6392\u961F Worker",a.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",a.usage?.calls??0],["\u5DE5\u5177\u8C03\u7528",Number(a.stats?.toolCalls??0)]],l=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(a,null,2)),o(!0),u("")}catch{o(!1),u("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}};return M.default.createElement("div",{className:"vf-settings-form"},M.default.createElement("div",{className:"vf-settings-section-head"},M.default.createElement("h3",null,"\u4EFB\u52A1\u4FE1\u606F")),M.default.createElement("div",{className:"vf-settings-task-id"},M.default.createElement("span",null,"\u4EFB\u52A1 ID"),M.default.createElement("code",{title:a.taskId},a.taskId)),M.default.createElement("dl",{className:"vf-settings-values"},n.map(([c,C])=>M.default.createElement("div",{key:c},M.default.createElement("dt",null,c),M.default.createElement("dd",null,C)))),M.default.createElement("div",{className:"vf-settings-actions"},M.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:l},t?M.default.createElement(Fe,{size:14}):M.default.createElement(qe,{size:14}),t?"\u5DF2\u590D\u5236\u5FEB\u7167":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167")),d&&M.default.createElement("p",{className:"vf-settings-error",role:"alert"},d))}function Ea({id:a,source:t,taskId:o,task:d,onSaved:u,onClose:n}){let[l,c]=(0,M.useState)(0),C=(0,M.useRef)([]),m=(0,M.useRef)(null);(0,M.useEffect)(()=>{C.current[0]?.focus()},[]),(0,M.useEffect)(()=>{m.current?.scrollTo(0,0)},[l]);function k(I,w){let v=pa.length-1,s;switch(I.key){case"ArrowLeft":s=w===0?v:w-1;break;case"ArrowRight":s=w===v?0:w+1;break;case"Home":s=0;break;case"End":s=v;break;default:return}I.preventDefault(),c(s),C.current[s]?.focus()}let h=[M.default.createElement(Ta,{source:t,artifactDir:d?.artifactDir,onSaved:u}),M.default.createElement(Ha,{key:o,source:t,taskId:o,task:d,onSaved:u}),M.default.createElement(Na,{key:o,source:t,taskId:o,task:d,onSaved:u}),M.default.createElement(za,{key:o,source:t,taskId:o,task:d,onSaved:u}),M.default.createElement(ut,{key:o,task:d})];return M.default.createElement("section",{className:"vf-settings",id:a,"aria-labelledby":`${a}-title`,onKeyDown:I=>{I.key!=="Escape"||I.defaultPrevented||(I.stopPropagation(),n())}},M.default.createElement("header",{className:"vf-settings-header"},M.default.createElement("span",{className:"vf-settings-icon"},M.default.createElement(We,{size:16})),M.default.createElement("h2",{id:`${a}-title`},"\u63A7\u5236\u53F0\u8BBE\u7F6E"),M.default.createElement("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:n},M.default.createElement(de,{size:16}))),M.default.createElement("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B"},pa.map(({key:I,label:w,Icon:v},s)=>M.default.createElement("button",{key:I,type:"button",role:"tab",id:`${a}-tab-${I}`,"aria-controls":`${a}-panel-${I}`,"aria-selected":l===s,tabIndex:l===s?0:-1,ref:L=>{C.current[s]=L},onClick:()=>c(s),onKeyDown:L=>k(L,s)},M.default.createElement(v,{size:14}),w))),M.default.createElement("div",{className:"vf-settings-content",ref:m},pa.map(({key:I},w)=>M.default.createElement("div",{key:I,role:"tabpanel",className:"vf-settings-pane",id:`${a}-panel-${I}`,"aria-labelledby":`${a}-tab-${I}`,hidden:l!==w},h[w]))))}var O=re(require("react"),1);function ma(a){if(!a)return"";let t=a.title?.replace(/\s+/g," ").trim();if(t)return t;let o=(a.goal||"").replace(/\s+/g," ").trim();if(!o)return"\u672A\u547D\u540D\u4EFB\u52A1";let d=o.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||o,u=d.length>=6?d:o;return u.length<=32?u:`${u.slice(0,31).trimEnd()}\u2026`}function Va(a){return!a||Number.isNaN(Date.parse(a))?"":new Date(a).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function Ga({tasks:a,taskId:t,onChange:o,onDelete:d,renderStatus:u,disabled:n=!1}){let[l,c]=(0,O.useState)(!1),[C,m]=(0,O.useState)(""),k=(0,O.useRef)(null),h=(0,O.useRef)(null),I=(0,O.useRef)(null),w=(0,O.useRef)(null),v=(0,O.useId)(),s=a.find(i=>i.taskId===t),L=a.filter(i=>`${i.title??""} ${i.goal} ${i.taskId}`.toLowerCase().includes(C.trim().toLowerCase())),y=()=>{c(!1),h.current?.focus()};return(0,O.useEffect)(()=>{if(!l)return;m(""),I.current?.focus();let i=B=>{k.current?.contains(B.target)||c(!1)};return document.addEventListener("pointerdown",i),()=>document.removeEventListener("pointerdown",i)},[l]),(0,O.useEffect)(()=>{c(!1)},[t,n]),O.default.createElement("div",{className:"vf-task-switcher",ref:k,onBlur:i=>{i.relatedTarget&&!i.currentTarget.contains(i.relatedTarget)&&c(!1)}},O.default.createElement("button",{ref:h,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":l,"aria-controls":v,disabled:n||!a.length,title:s?.goal,onClick:()=>c(!l),onKeyDown:i=>{(i.key==="ArrowDown"||i.key==="ArrowUp")&&(i.preventDefault(),c(!0))}},O.default.createElement("span",{className:"vf-task-title"},ma(s)||(a.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")),s&&u(s.status),O.default.createElement(Te,{size:14,className:l?"is-open":""})),l&&O.default.createElement("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:v,onKeyDown:i=>{if(i.nativeEvent.isComposing)return;if(i.key==="Escape"){i.preventDefault(),i.stopPropagation(),y();return}let B=[...w.current?.querySelectorAll(".vf-task-option")??[]];if(!B.length)return;let F=B.indexOf(document.activeElement);if(i.key==="ArrowDown"||i.key==="ArrowUp"){i.preventDefault();let r=F<0?i.key==="ArrowDown"?0:B.length-1:(F+(i.key==="ArrowDown"?1:-1)+B.length)%B.length;B[r].focus()}else F>=0&&(i.key==="Home"||i.key==="End")&&(i.preventDefault(),B[i.key==="Home"?0:B.length-1].focus())}},O.default.createElement("div",{className:"vf-task-search"},O.default.createElement(ke,{size:14}),O.default.createElement("input",{ref:I,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:C,onChange:i=>m(i.target.value)}),C&&O.default.createElement("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{m(""),I.current?.focus()}},O.default.createElement(de,{size:13})),O.default.createElement("span",null,L.length," / ",a.length)),O.default.createElement("div",{ref:w,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868"},L.map(i=>O.default.createElement("div",{key:i.taskId,className:`vf-task-row ${i.taskId===t?"is-selected":""}`},O.default.createElement("button",{className:`vf-task-option ${i.taskId===t?"is-selected":""}`,"data-task-id":i.taskId,"aria-current":i.taskId===t?"true":void 0,title:i.goal,onClick:()=>{o(i.taskId),y()}},O.default.createElement("span",{className:"vf-task-option-heading"},O.default.createElement("span",null,ma(i)),i.taskId===t&&O.default.createElement(xe,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})),O.default.createElement("span",{className:"vf-task-option-meta"},u(i.status),O.default.createElement("code",{title:i.taskId},i.taskId),Va(i.updatedAt)&&O.default.createElement("time",{dateTime:i.updatedAt},Va(i.updatedAt)))),O.default.createElement("button",{className:"vf-task-delete","aria-label":`\u5220\u9664\u4EFB\u52A1\uFF1A${ma(i)}`,title:"\u5220\u9664\u4EFB\u52A1",onClick:()=>{y(),d(i)}},O.default.createElement(Se,{size:14})))),!L.length&&O.default.createElement("div",{className:"vf-task-no-results",role:"status"},"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"))))}var q=re(require("react"),1);var Me=re(require("react"),1),Wa={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},ft={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function Ze({finding:a}){let{rating:t,severity:o,estimate:d,verification:u}=a;if(t&&"score"in t)return Me.default.createElement("span",{className:`vf-severity sev-${o}`,title:t.vector},Wa[o??""]," \xB7 CVSS 3.1 ",t.score.toFixed(1));if(t&&"exclusion"in t)return Me.default.createElement("span",{className:"vf-severity sev-neutral"},"\u4E0D\u8BA1 \xB7 ",ft[t.exclusion]??"\u5DF2\u6392\u9664");if(u?.status==="skipped")return Me.default.createElement("span",{className:"vf-severity sev-neutral",title:d?.vector??u.notes??void 0},d?`\u9884\u4F30 ${d.score.toFixed(1)} \xB7 \u672A\u590D\u6838`:"\u4F4E\u4EF7\u503C \xB7 \u672A\u590D\u6838");if(d)return Me.default.createElement("span",{className:"vf-severity sev-neutral",title:d.vector},"\u672A\u8BC4\u7EA7 \xB7 \u9884\u4F30 ",d.score.toFixed(1));let n=Wa[o??""];return Me.default.createElement("span",{className:"vf-severity sev-neutral"},n?`\u65E7\u8BC4\u7EA7 \xB7 ${n}`:"\u672A\u8BC4\u7EA7")}function sa(a){let t=a?.verification?.status;return t==="verified"||t==="rejected"||t==="inconclusive"}function it(a){let t=a.split(`
`),o=[],d=0;for(;d<t.length;){let u=t[d],n=d;if(!u.trim()){d++;continue}let l=u.match(/^(`{3,})(?:[a-zA-Z0-9_-]*)\s*$/);if(l){let c=[];for(d++;d<t.length&&t[d]!==l[1];)c.push(t[d++]);d++,o.push(q.default.createElement("pre",{key:n},c.join(`
`)))}else if(u.startsWith("# "))o.push(q.default.createElement("h1",{key:n},u.slice(2))),d++;else if(u.startsWith("## "))o.push(q.default.createElement("h2",{key:n},u.slice(3))),d++;else if(u.startsWith("### "))o.push(q.default.createElement("h3",{key:n},u.slice(4))),d++;else if(u.startsWith("> "))o.push(q.default.createElement("blockquote",{key:n},u.slice(2))),d++;else if(u.startsWith("- ")){let c=[];for(;d<t.length&&t[d].startsWith("- ");)c.push(t[d++].slice(2));o.push(q.default.createElement("ul",{key:n},c.map((C,m)=>q.default.createElement("li",{key:m},C))))}else if(/^\d+\.\s+/.test(u)){let c=[];for(;d<t.length&&/^\d+\.\s+/.test(t[d]);)c.push(t[d++].replace(/^\d+\.\s+/,""));o.push(q.default.createElement("ol",{key:n},c.map((C,m)=>q.default.createElement("li",{key:m},C))))}else o.push(q.default.createElement("p",{key:n},u)),d++}return o}function Xa({source:a,taskId:t,finding:o,kind:d="vulnerability",onChangeKind:u,onClose:n}){let[l,c]=(0,q.useState)(""),[C,m]=(0,q.useState)(""),[k,h]=(0,q.useState)(!0),[I,w]=(0,q.useState)(0),v=o.rating,s=v&&("vector"in v?v.vector:v.exclusion),L=`${o.verification?.status??"unverified"}:${o.verification?.verifiedAt??""}`,y=sa(o),i=d==="verification"&&y?"verification":"vulnerability",B=(0,q.useRef)(null);(0,q.useEffect)(()=>{let p=document.activeElement;return B.current?.focus(),()=>{p?.isConnected&&p.focus()}},[]),(0,q.useEffect)(()=>{let p=new AbortController,g=!0;return c(""),m(""),h(!0),(i==="verification"?a.verificationReport(t,o.id,p.signal):a.report(t,o.id,p.signal)).then(S=>{g&&c(S)}).catch(S=>{g&&m(S.message)}).finally(()=>{g&&h(!1)}),()=>{g=!1,p.abort()}},[a,t,o.id,i,I,s,L]);let F=()=>{let p=URL.createObjectURL(new Blob([l],{type:"text/markdown;charset=utf-8"})),g=document.createElement("a");g.href=p,g.download=i==="verification"?`${o.id}-verification.md`:`${o.id}.md`,document.body.appendChild(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(p),0)},r=i==="verification"?o.report?.verificationReportPath??`artifacts/verifications/${o.id}.md`:o.report?.path??`${o.id}.md`;return q.default.createElement("section",{className:"vf-report-panel","aria-label":i==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:B,onKeyDown:p=>{p.key==="Escape"&&(p.stopPropagation(),n())}},q.default.createElement("div",{className:"vf-section-heading"},q.default.createElement("span",null,i==="verification"?"\u9A8C\u8BC1\u62A5\u544A":"\u6F0F\u6D1E\u62A5\u544A"," ",q.default.createElement("small",null,i==="verification"?o.verification?.status==="verified"?"Verifier \u72EC\u7ACB\u590D\u73B0\u6B65\u9AA4":o.verification?.status==="rejected"?"Verifier \u672A\u901A\u8FC7\u7406\u7531":"Verifier \u590D\u6D4B\u8BB0\u5F55":`${o.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":o.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":o.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":o.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":""}\u6807\u51C6\u683C\u5F0F`)),q.default.createElement("div",{className:"vf-report-actions"},y&&u&&q.default.createElement("div",{className:"vf-report-switch",role:"tablist","aria-label":"\u5207\u6362\u62A5\u544A\u7C7B\u578B"},q.default.createElement("button",{type:"button",role:"tab","aria-selected":i==="vulnerability",className:i==="vulnerability"?"is-active":"",onClick:()=>u("vulnerability")},"\u6F0F\u6D1E\u62A5\u544A"),q.default.createElement("button",{type:"button",role:"tab","aria-selected":i==="verification",className:i==="verification"?"is-active":"",onClick:()=>u("verification")},"\u9A8C\u8BC1\u62A5\u544A")),q.default.createElement("button",{className:"vf-text-button",disabled:k||!!C||!l,onClick:F},q.default.createElement(Oe,{size:13})," \u4E0B\u8F7D Markdown"),q.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u62A5\u544A\u9762\u677F",onClick:n},q.default.createElement(de,{size:15})))),q.default.createElement("p",{className:"vf-report-path",title:r},r),!/^> 漏洞评级：/m.test(l)&&q.default.createElement(Ze,{finding:o}),a.kind==="demo"&&q.default.createElement("p",{className:"vf-muted"},"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"),k?q.default.createElement("p",{role:"status"},q.default.createElement(J,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"):C?q.default.createElement("div",{role:"alert"},q.default.createElement("p",null,C),q.default.createElement("button",{className:"vf-text-button",onClick:()=>w(p=>p+1)},"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A")):q.default.createElement("article",{className:"vf-report-content"},it(l)))}var Ia={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u9A8C\u8BC1",confirmed:"\u5DF2\u786E\u8BA4",rejected:"\u672A\u901A\u8FC7",skipped:"\u4F4E\u4EF7\u503C\xB7\u672A\u590D\u6838",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},va={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:je},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:ge},fact:{text:"\u4E8B\u5B9E",icon:ve},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:le}},la=a=>typeof a=="string"?a:a==null?"":JSON.stringify(a,null,2),La=a=>a.length>26?`${a.slice(0,12)}\u2026${a.slice(-6)}`:a,ha=a=>a&&!Number.isNaN(Date.parse(a))?new Date(a).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function da({status:a}){return e.default.createElement("span",{className:`vf-badge s-${a}`},e.default.createElement("i",null),Ia[a]??a)}function Ae({title:a,detail:t}){return e.default.createElement("div",{className:"vf-empty"},e.default.createElement(Ie,{size:28}),e.default.createElement("strong",null,a),e.default.createElement("p",null,t))}function nt(a,t){let[o,d]=(0,e.useState)([]),[u,n]=(0,e.useState)(()=>new URLSearchParams(window.location.search).get("taskId")??""),[l,c]=(0,e.useState)(null),[C,m]=(0,e.useState)(""),[k,h]=(0,e.useState)(""),[I,w]=(0,e.useState)(!0),[v,s]=(0,e.useState)(0),[L,y]=(0,e.useState)(),i=(0,e.useRef)(new Set),B=(0,e.useCallback)(()=>s(r=>r+1),[]),F=r=>{i.current.add(r),d(p=>p.filter(g=>g.taskId!==r)),n(p=>p===r?o.find(g=>g.taskId!==r)?.taskId??"":p),c(p=>p?.taskId===r?null:p),B()};return(0,e.useEffect)(()=>{if(!t)return;let r=!1,p,g=new AbortController,b=async()=>{try{let S=(await a.tasks(g.signal)).filter(V=>!i.current.has(V.taskId));if(r)return;d(S),n(V=>S.some(H=>H.taskId===V)?V:S[0]?.taskId??""),m(""),S.length||(c(null),w(!1))}catch(S){r||(m(S.message),w(!1))}finally{!r&&a.kind==="live"&&(p=setTimeout(b,5e3))}};return b(),()=>{r=!0,g.abort(),clearTimeout(p)}},[a,t,v]),(0,e.useEffect)(()=>{if(c(null),w(!!u),y(void 0),h(""),!t||!u)return;let r=!1,p,g=new AbortController,b=async()=>{try{let S=await a.state(u,g.signal);if(r||i.current.has(u))return;c(S),y(new Date().toISOString()),h("")}catch(S){r||h(S.message)}finally{r||(w(!1),a.kind==="live"&&(p=setTimeout(b,2e3)))}};return b(),()=>{r=!0,g.abort(),clearTimeout(p)}},[u,a,t,v]),{tasks:o,taskId:u,setTaskId:n,snapshot:l,error:C||k,loading:I,refresh:B,synced:L,forgetTask:F}}function ct({snapshot:a,selected:t,onSelect:o,query:d,filter:u}){let n=(0,e.useMemo)(()=>ca(a),[a]),l=(0,e.useMemo)(()=>Fa(t,n.edges),[t,n.edges]),c=(0,e.useRef)(null),C=(0,e.useRef)(null),m=(0,e.useRef)(!1),[k,h]=(0,e.useState)({x:0,y:20,scale:1}),I=(0,e.useId)().replace(/:/g,""),w=(0,e.useCallback)(()=>{let r=c.current?.clientWidth??420,p=c.current?.clientHeight??440,g=Math.max(.65,Math.min(1,(r-48)/400,(p-64)/n.height));h({x:8,y:Math.max(16,(p-n.height*g)/2),scale:g})},[n.height]),v=()=>{let r=n.nodes.find(b=>b.id===t);if(!r||!c.current)return;let{clientWidth:p,clientHeight:g}=c.current;h(b=>({...b,x:p/2-(r.x+168/2)*b.scale,y:g/2-(r.y+92/2)*b.scale}))},s=(0,e.useRef)(w);s.current=()=>{w(),v()},(0,e.useEffect)(()=>{let r=new ResizeObserver(()=>s.current());return c.current&&r.observe(c.current),s.current(),()=>r.disconnect()},[a.taskId]),(0,e.useEffect)(()=>{v()},[t]);let L=()=>{let r=c.current?.clientWidth??420,p=c.current?.clientHeight??440,g=Math.min(1,(r-32)/n.width,(p-64)/n.height);h({x:(r-n.width*g)/2,y:(p-n.height*g)/2,scale:g})},y=(0,e.useCallback)((r,p,g)=>h(b=>{let S=Math.max(.05,Math.min(1.6,b.scale*r));return{scale:S,x:p-(p-b.x)*S/b.scale,y:g-(g-b.y)*S/b.scale}}),[]),i=r=>y(r,(c.current?.clientWidth??420)/2,(c.current?.clientHeight??420)/2);(0,e.useEffect)(()=>{let r=c.current;if(!r)return;let p=g=>{g.preventDefault();let{deltaX:b,deltaY:S,deltaMode:V,shiftKey:H,ctrlKey:G,metaKey:R,clientX:_,clientY:Q}=g,te=r.getBoundingClientRect(),j=V===1?16:V===2?te.height:1;if(G||R){let $=Math.max(-400,Math.min(400,(S||b)*j));y(Math.exp(-$*.002),_-te.left,Q-te.top);return}let E=(b||(H?0:S))*j,N=(H?S:0)*j;h($=>({...$,x:$.x-E,y:$.y-N}))};return r.addEventListener("wheel",p,{passive:!1}),()=>r.removeEventListener("wheel",p)},[y]);let B=new Map(n.nodes.map(r=>[r.id,r])),F=r=>(!d||`${r.title} ${r.id}`.toLowerCase().includes(d.toLowerCase()))&&(u==="all"||r.status===u||u==="running"&&r.kind==="goal");return e.default.createElement("div",{className:"vf-graph-wrap"},e.default.createElement("div",{className:"vf-graph",ref:c,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:r=>r.preventDefault(),onClickCapture:r=>{m.current&&r.detail!==0&&(r.preventDefault(),r.stopPropagation()),m.current=!1},onPointerDown:r=>{if(r.button!==0)return;r.preventDefault();let p=r.target.closest("button");p?.focus({preventScroll:!0});let g=window.getSelection();g?.anchorNode&&r.currentTarget.contains(g.anchorNode)&&g.removeAllRanges(),m.current=!1,C.current={x:r.clientX,y:r.clientY,ox:k.x,oy:k.y,pointerId:r.pointerId,moved:!1},p||r.currentTarget.setPointerCapture(r.pointerId)},onPointerMove:r=>{let p=C.current;if(!p||p.pointerId!==r.pointerId||!p.moved&&Math.hypot(r.clientX-p.x,r.clientY-p.y)<4)return;p.moved=!0,m.current=!0,r.currentTarget.setPointerCapture(r.pointerId);let g=p.ox+r.clientX-p.x,b=p.oy+r.clientY-p.y;h(S=>({...S,x:g,y:b}))},onPointerUp:()=>{C.current=null},onPointerCancel:()=>{C.current=null},onLostPointerCapture:()=>{C.current=null}},e.default.createElement("div",{className:"vf-stage",style:{width:n.width,height:n.height,transform:`translate(${k.x}px, ${k.y}px) scale(${k.scale})`}},e.default.createElement("svg",{className:"vf-edges",width:n.width,height:n.height,"aria-hidden":"true"},e.default.createElement("defs",null,e.default.createElement("marker",{id:I,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto"},e.default.createElement("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"}))),n.edges.map(r=>{let p=B.get(r.source),g=B.get(r.target),b=p.x+168,S=g.x,V=p.y+92/2,H=g.y+92/2,G=t&&l.has(r.source)&&l.has(r.target),R=g.kind==="finding"&&p.kind==="intent",_=g.kind==="finding"&&p.kind==="fact",Q=R&&S-b>100,te=Q?`M${b},${V} C${b+24},${V} ${b+24},14 ${b+48},14 L${S-48},14 C${S-24},14 ${S-24},${H} ${S-3},${H}`:`M${b},${V} C${b+32},${V} ${S-32},${H} ${S-3},${H}`;return e.default.createElement("g",{key:`${r.source}-${r.target}`,"data-source":r.source,"data-target":r.target,className:`${g.kind==="finding"?"vf-finding-edge":""} ${R?"vf-origin-edge":""} ${_?"vf-support-edge":""} ${t&&!G?"dim":""}`},e.default.createElement("path",{className:G?"traced":"",d:te,markerEnd:`url(#${I})`}),e.default.createElement("text",{x:(b+S)/2,y:Q?10:(V+H)/2-7,textAnchor:"middle"},r.label))})),n.nodes.map(r=>{let p=va[r.kind].icon,g=!F(r)||t&&!l.has(r.id);return e.default.createElement("button",{type:"button",key:r.id,className:`vf-node k-${r.kind} ${r.status==="running"?"is-running":""} ${t===r.id?"is-selected":""} ${g?"is-dim":""}`,style:{left:r.x,top:r.y},onClick:()=>o(r.id),"aria-pressed":t===r.id,title:r.title},e.default.createElement("span",{className:"vf-node-top"},e.default.createElement("span",null,e.default.createElement(p,{size:12}),va[r.kind].text),e.default.createElement("span",{className:`vf-node-status s-${r.status}`},Ia[r.status]??r.status)),e.default.createElement("strong",null,r.title),e.default.createElement("span",{className:"vf-node-bottom"},r.kind==="intent"?`P${r.raw.priority??5} \xB7 ${r.raw.attempts??0} \u6B21\u5C1D\u8BD5`:r.kind==="finding"&&!n.edges.some(b=>b.target===r.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":r.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":r.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":La(r.id),e.default.createElement(me,{size:11})))}))),e.default.createElement("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E"},e.default.createElement("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"),e.default.createElement("div",{className:"vf-zoom"},e.default.createElement("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>i(1/1.2)},e.default.createElement(Ee,{size:14})),e.default.createElement("span",null,Math.round(k.scale*100),"%"),e.default.createElement("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>i(1.2)},e.default.createElement(Ge,{size:14})),e.default.createElement("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:w},e.default.createElement(ze,{size:13})),e.default.createElement("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:L},e.default.createElement(Ue,{size:13}))),!n.nodes.some(F)&&e.default.createElement("div",{className:"vf-graph-no-match"},"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"))}function pt({snapshot:a,nodeId:t,onClose:o,onSelect:d,onReport:u,onVerify:n,verifyingId:l}){let{nodes:c,edges:C}=ca(a),m=c.find(v=>v.id===t);if(!m)return null;let k=m.kind==="intent"?m.raw:null,h=m.kind==="finding"?m.raw:null,I=m.kind==="fact"?m.raw:null,w=C.filter(v=>(v.target===t||v.source===t)&&!(h&&v.target===t&&c.find(s=>s.id===v.source)?.kind==="fact"));return e.default.createElement("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5"},e.default.createElement("div",{className:"vf-section-heading"},e.default.createElement("span",null,va[m.kind].text,"\u8BE6\u60C5"),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:o},e.default.createElement(de,{size:14}))),e.default.createElement("h3",null,m.title),e.default.createElement("div",{className:"vf-detail-meta"},e.default.createElement(da,{status:m.status}),h&&e.default.createElement(Ze,{finding:h}),h?.report?.impactCategory&&e.default.createElement("span",{className:"vf-impact-category"},h.report.impactCategory),e.default.createElement("code",null,La(m.id))),k&&e.default.createElement("div",{className:"vf-detail-grid"},e.default.createElement("span",null,"\u4F18\u5148\u7EA7 ",e.default.createElement("b",null,"P",k.priority??5)),e.default.createElement("span",null,"\u6267\u884C\u5C1D\u8BD5 ",e.default.createElement("b",null,k.attempts??0," \u6B21")),e.default.createElement("span",null,"\u6765\u6E90 ",e.default.createElement("b",null,k.origin??"\u672A\u63D0\u4F9B")),e.default.createElement("span",null,"\u66F4\u65B0\u65F6\u95F4 ",e.default.createElement("b",null,ha(k.updatedAt)))),k?.checkpoint?e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6267\u884C\u68C0\u67E5\u70B9"),e.default.createElement("pre",null,la(k.checkpoint))):null,k?.result?e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6267\u884C\u7ED3\u679C"),e.default.createElement("pre",null,la(k.result))):null,m.kind==="goal"&&e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6388\u6743\u8303\u56F4"),e.default.createElement("pre",null,la(a.scope)),a.constraints?.map(v=>e.default.createElement("p",{key:v},v))),m.kind==="finding"&&e.default.createElement("p",{className:"vf-muted"},"\u8BC1\u636E ID\uFF1A",a.findings.find(v=>v.id===m.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"),I&&e.default.createElement("p",{className:"vf-muted"},"\u5173\u8054\u8BC1\u636E\uFF1A",I.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"),h&&e.default.createElement("div",{className:"vf-support-facts"},h.verification?.status==="rejected"&&h.verification.notes&&e.default.createElement("p",{className:"vf-verification-summary is-rejected"},e.default.createElement("b",null,"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"),h.verification.notes),h.verification?.status==="skipped"&&h.verification.notes&&e.default.createElement("p",{className:"vf-verification-summary"},e.default.createElement("b",null,"\u5DF2\u8DF3\u8FC7\u590D\u6838\uFF1A"),h.verification.notes),e.default.createElement("div",{className:"vf-finding-actions"},e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>u(h.id,"vulnerability")},e.default.createElement(ne,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"),sa(h)&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>u(h.id,"verification")},e.default.createElement(le,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A"),h.verification?.status==="skipped"&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",disabled:a.status!=="running"||l===h.id,title:a.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>n(h.id)},l===h.id?e.default.createElement(J,{size:12,className:"vf-spin"}):e.default.createElement(le,{size:13}),l===h.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"),h.verification?.status==="verifying"&&e.default.createElement("span",{className:"vf-muted"},e.default.createElement(J,{size:11,className:"vf-spin"})," Verifier \u590D\u6D4B\u4E2D\u2026")),e.default.createElement("div",{className:"vf-section-heading"},"\u652F\u6491\u4E8B\u5B9E ",e.default.createElement("span",null,h.factIds?.length??0," \u6761")),(h.factIds??[]).map(v=>{let s=a.facts.find(L=>L.id===v);return s?e.default.createElement("button",{className:"vf-support-fact",key:v,onClick:()=>d(v)},e.default.createElement(ve,{size:12}),e.default.createElement("span",null,s.summary),e.default.createElement(ye,{size:12})):e.default.createElement("p",{className:"vf-muted",key:v},"\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",La(v))}),!h.factIds?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002")),e.default.createElement("div",{className:"vf-relations"},w.map(v=>{let s=c.find(L=>L.id===(v.source===t?v.target:v.source));return s&&e.default.createElement("button",{key:`${v.source}-${v.target}`,onClick:()=>d(s.id)},e.default.createElement("span",null,v.source===t?v.label:`\u4E0A\u6E38 \xB7 ${v.label}`),e.default.createElement("b",null,s.title),e.default.createElement(ye,{size:13}))}),!w.length&&!h?.factIds?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002")))}function $a({source:a,visible:t=!0,renderAgentSessions:o}){let{tasks:d,taskId:u,setTaskId:n,snapshot:l,error:c,loading:C,refresh:m,synced:k,forgetTask:h}=nt(a,t),[I,w]=(0,e.useState)("chain"),[v,s]=(0,e.useState)(!1),[L,y]=(0,e.useState)("graph"),[i,B]=(0,e.useState)("all"),[F,r]=(0,e.useState)(""),[p,g]=(0,e.useState)(null),[b,S]=(0,e.useState)(!1),V=(0,e.useId)(),H=(0,e.useRef)(null),[G,R]=(0,e.useState)(null),_=(f,W="vulnerability")=>R({id:f,kind:W}),[Q,te]=(0,e.useState)("light"),[j,E]=(0,e.useState)(!1),N=(0,e.useRef)(!1),[$,ee]=(0,e.useState)(null),[T,X]=(0,e.useState)(null),[Z,Y]=(0,e.useState)(!1),fe=(0,e.useRef)(!1),[ue,ie]=(0,e.useState)(""),[oe,Ca]=(0,e.useState)(null),[fa,ia]=(0,e.useState)(null),ka=async f=>{if(!(!l||l.status!=="running"||oe)){Ca(f),ia(null);try{await a.verifyFinding(u,f),m()}catch(W){ia({taskId:u,error:W.message})}finally{Ca(null)}}},Ja=f=>{ie(""),X(f)},_a=async()=>{if(!T||fe.current||N.current)return;let f=T.taskId;fe.current=!0,Y(!0),ie("");try{let W=await a.deleteTask(f);if(W.taskId!==f||!W.deleted)throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5DF2\u5220\u9664\uFF0C\u8BF7\u91CD\u8BD5\u3002");h(f),X(null)}catch(W){ie(W.message),m()}finally{fe.current=!1,Y(!1)}};(0,e.useEffect)(()=>{g(null),R(null),r(""),B("all"),ee(null),ia(null)},[u]);let Sa=f=>{g(W=>W===f?null:f)},Qa=l?.intents.filter(f=>f.status==="running").length??0,Je=l?.findings.find(f=>f.id===G?.id),_e=$?.taskId===u&&$.error||l?.terminationError,na=l?.status==="done"||l?.status==="cancelled"&&l.terminationStatus==="complete"&&!_e,ba=async()=>{if(!(!l||N.current||fe.current||na)){N.current=!0,E(!0),ee(null);try{let f=await a.cancel(u);if(f.taskId!==u||!["cancelled","done"].includes(f.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");ee({taskId:u,message:f.status==="cancelled"?a.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),m()}catch(f){ee({taskId:u,error:f.message})}finally{N.current=!1,E(!1)}}},Ya=()=>{S(!1),H.current?.focus()};return t?e.default.createElement("div",{className:"vf-console","data-vf-theme":Q},e.default.createElement("header",{className:"vf-header"},e.default.createElement("div",{className:"vf-brand"},e.default.createElement(he,{size:15}),e.default.createElement("span",null,"\u6F0F\u6D1E\u63A7\u5236\u53F0")),e.default.createElement("div",{className:"vf-header-actions"},e.default.createElement("span",{className:`vf-connection ${c?"offline":""}`},e.default.createElement("i",null),a.kind==="demo"?"\u6F14\u793A\u6570\u636E":c?"\u8FDE\u63A5\u5F02\u5E38":k?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>te(Q==="dark"?"light":"dark")},Q==="dark"?e.default.createElement(Ke,{size:14}):e.default.createElement(Ve,{size:14})),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let f=l?.taskId??u;f&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(f)}`,`vulfinder-${f}`,"popup=yes,width=1440,height=960")}},e.default.createElement(me,{size:15})),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:m},e.default.createElement(Ce,{size:15,className:C?"vf-spin":""})),e.default.createElement("button",{ref:H,className:`vf-icon-button ${b?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":b,"aria-controls":b?V:void 0,onClick:()=>S(f=>!f)},e.default.createElement($e,{size:15})))),e.default.createElement("div",{className:"vf-body"},e.default.createElement("section",{className:"vf-task"},e.default.createElement(Ga,{tasks:d,taskId:u,onChange:n,onDelete:Ja,disabled:j||Z,renderStatus:f=>e.default.createElement(da,{status:f})}),e.default.createElement("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!l||j||Z||na,onClick:ba},j?e.default.createElement(J,{size:13,className:"vf-spin"}):e.default.createElement(Re,{size:12}),j?"\u7EC8\u6B62\u4E2D":na&&l?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":_e?"\u91CD\u8BD5\u7EC8\u6B62":"\u7EC8\u6B62")),j&&e.default.createElement("p",{className:"vf-termination-feedback",role:"status"},"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"),_e&&!j?e.default.createElement("div",{className:"vf-alert",role:"alert"},e.default.createElement(be,{size:14}),e.default.createElement("span",null,e.default.createElement("b",null,"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"),_e),e.default.createElement("button",{onClick:ba,disabled:j||Z},"\u91CD\u8BD5\u7EC8\u6B62")):$?.taskId===u&&$.message&&e.default.createElement("p",{className:"vf-termination-feedback",role:"status"},$.message),c&&e.default.createElement("div",{role:"alert",className:"vf-alert"},e.default.createElement(be,{size:15}),e.default.createElement("span",null,e.default.createElement("b",null,"\u6570\u636E\u540C\u6B65\u5931\u8D25"),c,l?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""),e.default.createElement("button",{onClick:m},"\u91CD\u8BD5")),b&&e.default.createElement(Ea,{id:V,source:a,taskId:u,task:l,onSaved:m,onClose:Ya}),e.default.createElement("div",{className:"vf-metrics"},e.default.createElement("div",null,e.default.createElement("span",null,e.default.createElement(ge,{size:13}),"\u63A2\u7D22\u4E2D"),e.default.createElement("strong",null,Qa.toString().padStart(2,"0"))),e.default.createElement("div",null,e.default.createElement("span",null,e.default.createElement(ve,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"),e.default.createElement("strong",null,(l?.totals?.facts??l?.facts.length??0).toString().padStart(2,"0"))),e.default.createElement("div",{className:"vf-metric-findings"},e.default.createElement("span",null,e.default.createElement(le,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"),e.default.createElement("strong",null,(l?.findings.length??0).toString().padStart(2,"0"),e.default.createElement("small",null,l?.findings.filter(f=>f.status==="confirmed"&&f.severity!=="not_counted"&&f.verification?.status!=="skipped").length??0," ","\u5DF2\u786E\u8BA4")))),e.default.createElement("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE"},[{id:"chain",label:"\u610F\u56FE\u94FE",icon:Ie,count:l?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:le,count:l?.findings.length},{id:"activity",label:"\u6D3B\u52A8",icon:Be},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:se}].map(f=>e.default.createElement("button",{key:f.id,onClick:()=>{w(f.id),f.id==="sessions"&&s(!0)},"aria-current":I===f.id?"page":void 0,className:I===f.id?"is-active":""},e.default.createElement(f.icon,{size:14}),f.label,f.count!=null&&e.default.createElement("span",null,f.count)))),v&&e.default.createElement("div",{className:"vf-sessions-panel",hidden:I!=="sessions","aria-label":"Agent\u4F1A\u8BDD"},o?o(t&&I==="sessions"):e.default.createElement(Ae,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})),I==="sessions"?null:C&&!l?e.default.createElement("div",{className:"vf-empty",role:"status"},e.default.createElement(J,{className:"vf-spin",size:24}),e.default.createElement("p",null,"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026")):l?e.default.createElement(e.default.Fragment,null,I==="chain"&&e.default.createElement(e.default.Fragment,null,e.default.createElement("div",{className:"vf-chain-toolbar"},e.default.createElement("div",{className:"vf-mode"},e.default.createElement("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":L==="graph",className:L==="graph"?"is-active":"",onClick:()=>y("graph")},e.default.createElement(Ie,{size:14})),e.default.createElement("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":L==="list",className:L==="list"?"is-active":"",onClick:()=>y("list")},e.default.createElement(Ne,{size:14}))),e.default.createElement("label",{className:"vf-search"},e.default.createElement(ke,{size:13}),e.default.createElement("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:F,onChange:f=>r(f.target.value)}),F&&e.default.createElement("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>r("")},e.default.createElement(de,{size:12}))),e.default.createElement("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:i,onChange:f=>B(f.target.value)},e.default.createElement("option",{value:"all"},"\u5168\u90E8\u72B6\u6001"),e.default.createElement("option",{value:"running"},"\u8FDB\u884C\u4E2D"),e.default.createElement("option",{value:"done"},"\u5DF2\u5B8C\u6210"),e.default.createElement("option",{value:"pending"},"\u5F85\u6267\u884C"),e.default.createElement("option",{value:"failed"},"\u5931\u8D25"),e.default.createElement("option",{value:"cancelled"},"\u5DF2\u7EC8\u6B62"))),l.intents.length===0&&l.facts.length===0&&l.findings.length===0?e.default.createElement(Ae,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):L==="graph"?e.default.createElement(ct,{snapshot:l,selected:p,onSelect:Sa,query:F,filter:i}):e.default.createElement("div",{className:"vf-intent-list"},l.intents.filter(f=>(i==="all"||f.status===i)&&`${f.summary} ${f.id}`.toLowerCase().includes(F.toLowerCase())).map((f,W)=>e.default.createElement("button",{key:f.id,className:`vf-intent-row ${p===f.id?"is-selected":""}`,onClick:()=>Sa(f.id)},e.default.createElement("span",{className:`vf-step s-${f.status}`},f.status==="done"?e.default.createElement(xe,{size:13}):String(W+1).padStart(2,"0")),e.default.createElement("span",null,e.default.createElement("strong",null,f.summary),e.default.createElement("small",null,f.parentIds?.length?`\u4F9D\u636E ${f.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",f.priority??5)),e.default.createElement(da,{status:f.status}))),!l.intents.some(f=>(i==="all"||f.status===i)&&`${f.summary} ${f.id}`.toLowerCase().includes(F.toLowerCase()))&&e.default.createElement(Ae,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})),e.default.createElement("div",{className:"vf-legend"},e.default.createElement("span",null,e.default.createElement("i",{className:"intent"}),"\u610F\u56FE"),e.default.createElement("span",null,e.default.createElement("i",{className:"fact"}),"\u4E8B\u5B9E"),e.default.createElement("span",null,e.default.createElement("i",{className:"finding"}),"\u53D1\u73B0"),e.default.createElement("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF"},"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90")),p&&e.default.createElement(pt,{snapshot:l,nodeId:p,onClose:()=>g(null),onSelect:g,onReport:_,onVerify:ka,verifyingId:oe})),I==="findings"&&(()=>{let f=l.findings.filter(z=>z.verification?.status!=="skipped"),W=l.findings.filter(z=>z.verification?.status==="skipped"),wa=z=>{let Qe=z.verification?.status==="skipped";return e.default.createElement("article",{className:`vf-finding-card ${Qe?"is-skipped":""}`,key:z.id},e.default.createElement("div",null,e.default.createElement("span",{className:"vf-finding-tags"},e.default.createElement(Ze,{finding:z}),z.report?.impactCategory&&e.default.createElement("span",{className:"vf-impact-category"},z.report.impactCategory)),e.default.createElement(da,{status:Qe?"skipped":z.status})),e.default.createElement("h3",null,z.title),z.verification?.status==="rejected"&&z.verification.notes&&e.default.createElement("p",{className:"vf-verification-summary is-rejected"},e.default.createElement("b",null,"\u672A\u901A\u8FC7\u7406\u7531\uFF1A"),z.verification.notes),Qe&&z.verification?.notes&&e.default.createElement("p",{className:"vf-verification-summary"},e.default.createElement("b",null,"\u8DF3\u8FC7\u8BF4\u660E\uFF1A"),z.verification.notes),e.default.createElement("p",null,e.default.createElement(ne,{size:13}),z.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E"),e.default.createElement("div",{className:"vf-finding-actions"},e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>_(z.id,"vulnerability")},e.default.createElement(ne,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",z.report?.origin==="worker"?e.default.createElement("small",null,"Worker \u64B0\u5199"):z.report?.origin==="legacy-template"?e.default.createElement("small",null,"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"):z.report?.missingFields.length?e.default.createElement("small",null,"\u5F85\u8865\u5145 ",z.report.missingFields.length," \u9879"):null),sa(z)&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>_(z.id,"verification")},e.default.createElement(le,{size:13})," \u67E5\u770B\u9A8C\u8BC1\u62A5\u544A",e.default.createElement("small",null,z.verification?.status==="verified"?"\u542B\u590D\u73B0\u6B65\u9AA4":z.verification?.status==="rejected"?"\u542B\u672A\u901A\u8FC7\u7406\u7531":"\u590D\u6D4B\u53D7\u963B")),Qe&&e.default.createElement("button",{className:"vf-text-button vf-report-entry",disabled:l.status!=="running"||oe===z.id,title:l.status==="running"?"\u5FFD\u7565\u4F4E\u4EF7\u503C\u9608\u503C\uFF0C\u7ACB\u5373\u6D3E\u53D1 Verifier \u590D\u6D4B":"\u4EC5\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u53EF\u53D1\u8D77\u590D\u6838",onClick:()=>ka(z.id)},oe===z.id?e.default.createElement(J,{size:12,className:"vf-spin"}):e.default.createElement(le,{size:13}),oe===z.id?"\u6D3E\u53D1\u4E2D\u2026":"\u4ECD\u8981\u590D\u6838"),z.verification?.status==="verifying"&&e.default.createElement("span",{className:"vf-muted vf-verifying-pill"},e.default.createElement(J,{size:11,className:"vf-spin"})," \u590D\u6D4B\u8BC4\u7EA7\u4E2D\u2026"),e.default.createElement("button",{className:"vf-text-button",onClick:()=>{g(z.id),w("chain"),y("graph")}},"\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",e.default.createElement(me,{size:13}))),e.default.createElement("details",null,e.default.createElement("summary",null,"\u8BC1\u636E\u7D22\u5F15"),z.evidenceIds?.map(ya=>e.default.createElement("code",{key:ya},ya)),e.default.createElement("p",{className:"vf-muted"},"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002")))};return e.default.createElement("div",{className:"vf-findings"},e.default.createElement("div",{className:"vf-list-heading"},e.default.createElement("span",null,"\u8BB0\u5F55\u53D1\u73B0\uFF0C\u8FFD\u6EAF\u8BC1\u636E"),e.default.createElement("span",null,l.totals?.evidence??0," \u4EFD\u8BC1\u636E")),fa?.taskId===u&&fa.error&&e.default.createElement("div",{className:"vf-alert",role:"alert"},e.default.createElement(be,{size:14}),e.default.createElement("span",null,e.default.createElement("b",null,"\u65E0\u6CD5\u53D1\u8D77\u590D\u6838"),fa.error)),!l.findings.length&&e.default.createElement(Ae,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"Worker \u62A5\u544A\u7684\u53D1\u73B0\u5C06\u663E\u793A\u5728\u8FD9\u91CC\uFF0C\u5F85\u9A8C\u8BC1\u4E0E\u5DF2\u786E\u8BA4\u72B6\u6001\u5206\u5F00\u6807\u6CE8\u3002"}),l.findings.length>0&&!f.length&&e.default.createElement("p",{className:"vf-muted vf-skipped-empty-note"},"\u5F53\u524D\u6CA1\u6709\u8FBE\u5230\u590D\u6838\u9608\u503C\u7684\u6F0F\u6D1E\u53D1\u73B0\uFF0C\u4EE5\u4E0B ",W.length," \u6761\u4F4E\u4EF7\u503C\u6761\u76EE\u5DF2\u9ED8\u8BA4\u6298\u53E0\u3002"),f.map(wa),W.length>0&&e.default.createElement("details",{className:"vf-skipped-group"},e.default.createElement("summary",null,"\u4F4E\u4EF7\u503C\u5DF2\u8DF3\u8FC7\uFF08",W.length," \u6761 \xB7 \u4F4E\u4E8E\u590D\u6838\u9608\u503C\uFF09"),e.default.createElement("div",{className:"vf-skipped-list"},W.map(wa))))})(),I==="activity"&&e.default.createElement("div",{className:"vf-activity"},e.default.createElement("div",{className:"vf-list-heading"},e.default.createElement("span",null,"\u6700\u8FD1\u91CC\u7A0B\u7891"),e.default.createElement("span",null,"\u6700\u591A 40 \u6761")),!l.milestones?.length&&e.default.createElement(Ae,{title:"\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55",detail:"\u4EFB\u52A1\u91CC\u7A0B\u7891\u5C06\u6309\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u3002"}),[...l.milestones??[]].sort((f,W)=>W.seq-f.seq).map(f=>e.default.createElement("div",{className:"vf-event",key:f.seq},e.default.createElement("span",{className:"vf-event-dot"}),e.default.createElement("div",null,e.default.createElement("div",null,e.default.createElement("strong",null,{finding_reported:"\u8BB0\u5F55\u6F0F\u6D1E\u53D1\u73B0",worker_started:"Worker \u5F00\u59CB\u63A2\u7D22",intent_done:"\u610F\u56FE\u6267\u884C\u5B8C\u6210",task_done:"\u4EFB\u52A1\u5B8C\u6210"}[f.name]??f.name),e.default.createElement("time",null,ha(f.at))),e.default.createElement("p",null,la(f.detail||f.data)||"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0"))))),e.default.createElement("details",{className:"vf-agents"},e.default.createElement("summary",{className:"vf-section-heading"},e.default.createElement("span",null,e.default.createElement(se,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",e.default.createElement("b",null,l.activeAgents?.length??0)),e.default.createElement("span",{className:"vf-muted"},l.environment&&l.environment.status!=="idle"?`Docker: ${l.environment.status==="ready"?l.environment.endpoints?.[0]??"\u5C31\u7EEA":Ia[l.environment.status]??l.environment.status} \xB7 `:"","Workers"," ",l.activeAgents?.filter(f=>f.role==="worker").length??0," ","/ ",l.workerLimit===null?"\u221E":l.workerLimit??3)),e.default.createElement("div",{className:"vf-agent-items"},l.activeAgents?.map(f=>e.default.createElement("button",{key:f.key,disabled:!f.intentId,title:f.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":f.role==="verifier"?l.findings.find(W=>W.id===f.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":f.intentId?l.intents.find(W=>W.id===f.intentId)?.summary??f.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{f.intentId&&(g(f.intentId),w("chain"))}},e.default.createElement("span",{className:`vf-agent-icon ${f.role}`},f.role==="planner"?e.default.createElement(ce,{size:13}):f.role==="builder"?e.default.createElement(se,{size:13}):f.role==="verifier"?e.default.createElement(le,{size:13}):e.default.createElement(ge,{size:13})),e.default.createElement("span",null,e.default.createElement("strong",null,f.label||f.role),e.default.createElement("small",null,f.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":f.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":f.role==="verifier"?l.findings.find(W=>W.id===f.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":l.intents.find(W=>W.id===f.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE")),e.default.createElement("span",{className:"vf-live-dot"}))),!l.activeAgents?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent")))):e.default.createElement(Ae,{title:c?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:c?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})),Je&&G&&e.default.createElement(Xa,{key:`${u}:${Je.id}`,source:a,taskId:u,finding:Je,kind:G.kind,onChangeKind:f=>R({id:Je.id,kind:f}),onClose:()=>R(null)}),T&&e.default.createElement(Ba,{task:T,busy:Z,error:ue,onConfirm:_a,onClose:()=>{fe.current||X(null)}}),e.default.createElement("footer",{className:"vf-footer"},e.default.createElement("span",null,e.default.createElement("span",{className:`vf-live-dot ${c?"offline":""}`}),a.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":c?"\u540C\u6B65\u4E2D\u65AD":`\u6700\u540E\u540C\u6B65 ${ha(k)}`),e.default.createElement("span",null,l?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",e.default.createElement(ne,{size:11})))):null}async function ua(a,t){let o=await fetch(a,{signal:t,cache:"no-store"}),d=await o.json();if(!o.ok)throw new Error(d.error||`HTTP ${o.status}`);return d}var Ra={kind:"live",async models(a){return ua("/vulfinder/api/models",a)},async configureRoleModels(a,t){let o=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},roleModels:t,saveDefault:!0})}),d=await o.json();if(!o.ok)throw new Error(d.error||`HTTP ${o.status}`);if(!d||typeof d.defaultRoleModels!="object"||typeof d.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return d},async configureVerifyThreshold(a,t){let o=await fetch("/vulfinder/api/verify-threshold",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},verifyMinScore:t,saveDefault:!0})}),d=await o.json();if(!o.ok)throw new Error(d.error||`HTTP ${o.status}`);if(!d||typeof d.verifyMinScore!="number")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u590D\u6838\u9608\u503C\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return d},async verifyFinding(a,t){let o=await fetch("/vulfinder/api/verify",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a,findingId:t})}),d=await o.json();if(!o.ok)throw new Error(d.error||`HTTP ${o.status}`);return d},async configureWorkers(a,t){let o=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},workerLimit:t,saveDefault:!0})}),d=await o.json();if(!o.ok)throw new Error(d.error||`HTTP ${o.status}`);if(!Object.hasOwn(d,"defaultWorkerLimit")||d.defaultWorkerLimit!==t||d.workerLimit!==t)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return d},async cancel(a){let t=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o},async deleteTask(a){let t=await fetch("/vulfinder/api/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o},async report(a,t,o){let d=new URLSearchParams({taskId:a,findingId:t}),u=await fetch(`/vulfinder/api/report?${d}`,{signal:o,cache:"no-store"});if(!u.ok){let n=await u.json();throw new Error(n.error||`HTTP ${u.status}`)}return u.text()},async verificationReport(a,t,o){let d=new URLSearchParams({taskId:a,findingId:t}),u=await fetch(`/vulfinder/api/verification-report?${d}`,{signal:o,cache:"no-store"});if(!u.ok){let n=await u.json();throw new Error(n.error||`HTTP ${u.status}`)}return u.text()},async tasks(a){return(await ua("/vulfinder/api/tasks",a)).tasks??[]},state(a,t){return ua(`/vulfinder/api/state?taskId=${encodeURIComponent(a)}`,t)},settings(a){return ua("/vulfinder/api/settings",a)},async saveSettings(a){let t=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:a})}),o=await t.json();if(!t.ok)throw new Error(o.error||`HTTP ${t.status}`);return o}};var ae=re(require("react"),1),mt=()=>{};function Ka({service:a,hostProps:t,active:o}){let d=(0,ae.useCallback)(l=>a.subscribe?.(l)??(()=>{}),[a]),u=(0,ae.useCallback)(()=>a.getTab?.("subagent"),[a]),n=(0,ae.useSyncExternalStore)(d,u,mt);return n?.component?!t.ctx||!t.store||!t.scope?.sessionId?ae.default.createElement("div",{className:"vf-empty"},ae.default.createElement("strong",null,"\u5F53\u524D\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5C1A\u672A\u5C31\u7EEA"),ae.default.createElement("p",null,"Agent\u4F1A\u8BDD\u6CBF\u7528 Harness \u5F53\u524D\u4F1A\u8BDD\u7684\u4EFB\u52A1\u7BA1\u7406\u89C6\u56FE\u3002")):ae.default.createElement("div",{className:"vf-native-surface"},ae.default.createElement(n.component,{...t,visible:o})):ae.default.createElement("div",{className:"vf-empty"},ae.default.createElement("strong",null,"\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u5C1A\u672A\u5C31\u7EEA"),ae.default.createElement("p",null,"\u8BF7\u786E\u8BA4 Harness \u7684 Better Sidebar \u5DF2\u52A0\u8F7D\u201C\u4EFB\u52A1\u7BA1\u7406\u201D\u529F\u80FD\u3002"))}var ja=`.vf-console {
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
`;var Za=`/* Compact sidebar: the canvas consumes the remaining space. */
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
`;var vt="dsh-vulfinder-client",Lt=["slots"];function ht(a){let t=o=>{let d=o?.betterSidebar??a.get?.("betterSidebar");if(!d?.registerTab)return;let u=d.registerTab({id:"vulfinder:console",title:"\u6F0F\u6D1E\u63A7\u5236\u53F0",description:"\u8FFD\u8E2A\u610F\u56FE\u3001\u4E8B\u5B9E\u4E0E\u6F0F\u6D1E\u53D1\u73B0\u7684\u63A2\u7D22\u94FE\u8DEF",order:35,single:!0,icon:n=>we.default.createElement(he,{size:n}),component:n=>we.default.createElement(we.default.Fragment,null,we.default.createElement("style",null,ja+Za),we.default.createElement($a,{source:Ra,visible:n?.visible!==!1,renderAgentSessions:l=>we.default.createElement(Ka,{service:d,hostProps:n,active:l})}))});a.effect&&u&&a.effect(()=>u,"vulfinder console tab")};a.inject?a.inject(["betterSidebar"],t):t(a)}
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/activity.js:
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
lucide-react/dist/esm/icons/git-branch.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/list.js:
lucide-react/dist/esm/icons/loader-circle.js:
lucide-react/dist/esm/icons/maximize-2.js:
lucide-react/dist/esm/icons/minus.js:
lucide-react/dist/esm/icons/moon.js:
lucide-react/dist/esm/icons/network.js:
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
