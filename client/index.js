/* Vulfinder sidebar. Source: frontend/src. AGPL-3.0-only. */
window.__ModuleLoader__.load({id:'dsh-vulfinder',factory:(require)=>{var module={exports:{}};var exports=module.exports;var ya=Object.create;var We=Object.defineProperty;var Pa=Object.getOwnPropertyDescriptor;var Ma=Object.getOwnPropertyNames;var Aa=Object.getPrototypeOf,Da=Object.prototype.hasOwnProperty;var Ba=(a,t)=>{for(var l in t)We(a,l,{get:t[l],enumerable:!0})},ra=(a,t,l,f)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ma(t))!Da.call(a,i)&&i!==l&&We(a,i,{get:()=>t[i],enumerable:!(f=Pa(t,i))||f.enumerable});return a};var ee=(a,t,l)=>(l=a!=null?ya(Aa(a)):{},ra(t||!a||!a.__esModule?We(l,"default",{value:a,enumerable:!0}):l,a)),Fa=a=>ra(We({},"__esModule",{value:!0}),a);var Xa={};Ba(Xa,{apply:()=>Ra,inject:()=>Va,name:()=>Wa});module.exports=Fa(Xa);var Le=ee(require("react"),1);var Re=require("react");var sa=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ve=(...a)=>a.filter((t,l,f)=>!!t&&t.trim()!==""&&f.indexOf(t)===l).join(" ").trim();var Se=require("react");var la={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var da=(0,Se.forwardRef)(({color:a="currentColor",size:t=24,strokeWidth:l=2,absoluteStrokeWidth:f,className:i="",children:n,iconNode:d,...c},g)=>(0,Se.createElement)("svg",{ref:g,...la,width:t,height:t,stroke:a,strokeWidth:f?Number(l)*24/Number(t):l,className:Ve("lucide",i),...c},[...d.map(([v,k])=>(0,Se.createElement)(v,k)),...Array.isArray(n)?n:[n]]));var x=(a,t)=>{let l=(0,Re.forwardRef)(({className:f,...i},n)=>(0,Re.createElement)(da,{ref:n,iconNode:t,className:Ve(`lucide-${sa(a)}`,f),...i}));return l.displayName=`${a}`,l};var ke=x("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);var ue=x("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var be=x("CheckCheck",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var fe=x("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var we=x("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var he=x("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var ie=x("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);var ye=x("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);var Pe=x("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);var Me=x("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);var Ae=x("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var oe=x("FileCheck2",[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m3 15 2 2 4-4",key:"1lhrkk"}]]);var ne=x("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);var ce=x("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);var pe=x("GitBranch",[["line",{x1:"6",x2:"6",y1:"3",y2:"15",key:"17qcm7"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M18 9a9 9 0 0 1-9 9",key:"n2h4wq"}]]);var _=x("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);var De=x("List",[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]]);var Y=x("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);var Be=x("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);var Fe=x("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);var Te=x("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var me=x("Network",[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]]);var qe=x("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var xe=x("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);var ge=x("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);var Ue=x("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);var re=x("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);var He=x("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);var se=x("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var le=x("SquareActivity",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M17 12h-2l-2 5-2-10-2 5H7",key:"15hlnc"}]]);var Oe=x("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);var ze=x("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var Ne=x("Target",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var ve=x("Unplug",[["path",{d:"m19 5 3-3",key:"yk6iyv"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z",key:"1snsnr"}]]);var Q=x("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);var e=ee(require("react"),1);function Je(a){let t=`task:${a.taskId}`,l=[{id:t,kind:"goal",title:a.title||a.goal,status:a.status,raw:null,x:0,y:0},...a.intents.map(o=>({id:o.id,kind:"intent",title:o.summary,status:o.status,raw:o,x:0,y:0})),...a.facts.map(o=>({id:o.id,kind:"fact",title:o.summary,status:o.confidence||"observed",raw:o,x:0,y:0})),...a.findings.map(o=>({id:o.id,kind:"finding",title:o.title,status:o.status,raw:o,x:0,y:0}))],f=new Set(l.map(o=>o.id)),i=[],n=(o,m,u)=>{o!==m&&f.has(o)&&f.has(m)&&!i.some(S=>S.source===o&&S.target===m)&&i.push({source:o,target:m,label:u})};for(let o of a.intents){o.parentIds?.length||n(t,o.id,"\u89C4\u5212");for(let m of o.parentIds??[])n(m,o.id,"\u6D3E\u751F")}for(let o of a.facts)o.intentId&&n(o.intentId,o.id,"\u4EA7\u51FA");for(let o of a.findings)o.intentId&&n(o.intentId,o.id,"\u53D1\u73B0");let d=new Set(a.facts.map(o=>o.id));for(let o of a.findings)for(let m of o.factIds??[])d.has(m)&&n(m,o.id,"\u652F\u6491");for(let o of a.edges??[])n(o.src??o.source??"",o.dst??o.target??"",{yields:"\u4EA7\u51FA",derived_from:"\u6D3E\u751F",proves:"\u8BC1\u660E",spawns:"\u89C4\u5212",supports:"\u652F\u6491"}[o.rel??""]??o.rel??"\u5173\u8054");let c=new Map,g=(o,m)=>{if(c.has(o))return c.get(o);if(m.has(o))return 0;let u=new Set(m).add(o),S=i.filter(D=>D.target===o&&!u.has(D.source)),A=S.length?Math.max(...S.map(D=>g(D.source,u)))+1:0;return c.set(o,A),A};l.forEach(o=>g(o.id,new Set));let v=Math.max(0,...c.values());l.filter(o=>o.kind==="finding"&&!i.some(m=>m.source===o.id||m.target===o.id)).forEach(o=>c.set(o.id,v+1));let k=new Map;l.forEach(o=>{let m=c.get(o.id)??0;k.set(m,[...k.get(m)??[],o])});let p=140+(Math.max(1,...[...k.values()].map(o=>o.length))-1)*120,I=new Map(l.map(o=>[o.id,o])),y=o=>{let m=i.filter(u=>u.target===o.id).map(u=>I.get(u.source));return m.length?m.reduce((u,S)=>u+S.y+92/2,0)/m.length:p/2};return[...k].sort(([o],[m])=>o-m).forEach(([o,m])=>{m.sort((u,S)=>y(u)-y(S)),m.forEach((u,S)=>{u.x=24+o*232,u.y=(p-(92+(m.length-1)*120))/2+S*120})}),{nodes:l,edges:i,width:216+Math.max(0,...k.keys())*232,height:p}}function ua(a,t){let l=new Set,f=(i,n)=>{let d=new Set([i]),c=[i];for(;c.length;){let g=c.shift();for(let v of t){if(v[n]!==g)continue;let k=v[n==="source"?"target":"source"];d.has(k)||(d.add(k),l.add(k),c.push(k))}}};return a&&(l.add(a),f(a,"source"),f(a,"target")),l}var w=ee(require("react"),1);var B=ee(require("react"),1);function fa({source:a,artifactDir:t,onSaved:l}){let[f,i]=(0,B.useState)(null),[n,d]=(0,B.useState)(""),[c,g]=(0,B.useState)(!0),[v,k]=(0,B.useState)(!1),[P,p]=(0,B.useState)(""),[I,y]=(0,B.useState)(""),[o,m]=(0,B.useState)(0);(0,B.useEffect)(()=>{let D=new AbortController,s=!0;return g(!0),p(""),a.settings(D.signal).then(L=>{s&&(i(L),d(L.storageDir))}).catch(L=>{s&&p(L.message)}).finally(()=>{s&&g(!1)}),()=>{s=!1,D.abort()}},[a,o]);let u=async()=>{k(!0),p(""),y("");try{let D=await a.saveSettings(n.trim());i(D),d(D.storageDir),y(a.kind==="demo"?"\u6F14\u793A\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u5199\u5165\u78C1\u76D8\u3002":"\u5DF2\u4FDD\u5B58\u3002\u65B0\u4EFB\u52A1\u7ACB\u5373\u4F7F\u7528\u6B64\u76EE\u5F55\uFF0C\u8BBE\u7F6E\u91CD\u542F\u540E\u4FDD\u7559\u3002"),l()}catch(D){p(D.message)}finally{k(!1)}},S=n.includes("\\")?"\\":"/",A=n.trim()?`${n.trim().replace(/[\\/]+$/,"")}${S}tasks${S}<task-id>`:"\u2014";return B.default.createElement("div",{className:"vf-settings-form"},B.default.createElement("div",{className:"vf-settings-section-head"},B.default.createElement("h3",null,"\u4EFB\u52A1\u4EA7\u7269\u4FDD\u5B58\u4F4D\u7F6E")),c?B.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5B58\u50A8\u8BBE\u7F6E\u2026"):f&&B.default.createElement(B.default.Fragment,null,B.default.createElement("label",{className:"vf-settings-label"},"\u5B58\u50A8\u6839\u76EE\u5F55",B.default.createElement("span",{className:"vf-settings-path-field"},B.default.createElement(ce,{size:15,"aria-hidden":"true"}),B.default.createElement("input",{className:"vf-settings-input","aria-label":"\u4EFB\u52A1\u4EA7\u7269\u5B58\u50A8\u6839\u76EE\u5F55",spellCheck:!1,autoComplete:"off",value:n,disabled:v,onChange:D=>{d(D.target.value),y(""),p("")}}))),B.default.createElement("dl",{className:"vf-settings-paths"},B.default.createElement("div",null,B.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u76EE\u5F55"),B.default.createElement("dd",null,B.default.createElement("code",{"aria-label":"\u65B0\u4EFB\u52A1\u4FDD\u5B58\u8DEF\u5F84"},A))),t&&B.default.createElement("div",null,B.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1\u76EE\u5F55"),B.default.createElement("dd",null,B.default.createElement("code",null,t)))),B.default.createElement("p",{className:"vf-settings-hint"},"\u4FDD\u5B58\u65F6\u68C0\u67E5\u76EE\u5F55\u5199\u5165\u6743\u9650\uFF0C\u53D8\u66F4\u4EC5\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),B.default.createElement("div",{className:"vf-settings-actions"},B.default.createElement("button",{type:"button",className:"vf-settings-button",disabled:v||n===f.defaultDir,onClick:()=>{d(f.defaultDir),y(""),p("")}},"\u586B\u5165\u9ED8\u8BA4\u8DEF\u5F84"),B.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:u,disabled:v||!n.trim()||n.trim()===f.storageDir},v?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8DEF\u5F84"))),P&&B.default.createElement("div",{role:"alert",className:"vf-settings-error"},P,!f&&B.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:()=>m(D=>D+1)},"\u91CD\u65B0\u8BFB\u53D6")),I&&B.default.createElement("p",{role:"status",className:"vf-settings-success"},I))}var b=ee(require("react"),1),ia=a=>a===null?"\u4E0D\u8BBE\u4E0A\u9650":a===void 0?"\u2014":String(a);function na({source:a,taskId:t,task:l,onSaved:f}){let[i,n]=(0,b.useState)(!0),[d,c]=(0,b.useState)(3),[g,v]=(0,b.useState)(!1),[k,P]=(0,b.useState)("3"),[p,I]=(0,b.useState)(!1),[y,o]=(0,b.useState)(!1),m=(0,b.useRef)(!1),[u,S]=(0,b.useState)(""),[A,D]=(0,b.useState)(""),[s,L]=(0,b.useState)(0),[h,M]=(0,b.useState)(!1),T=(0,b.useRef)(null),N=(0,b.useRef)(!1);T.current?.taskId!==t&&(T.current=null),l?.taskId===t&&(T.current=l);let H=T.current,E=!!H&&!["done","cancelled"].includes(H.status),$=O=>{v(O===null),P(String(O===null?3:O))};(0,b.useEffect)(()=>{let O=!0,V=new AbortController;return n(!0),M(!1),S(""),D(""),I(!1),N.current=!1,a.settings(V.signal).then(te=>{if(!O)return;let q=te.defaultWorkerLimit===void 0?3:te.defaultWorkerLimit;c(q);let z=T.current,R=z&&!["done","cancelled"].includes(z.status)&&z.workerLimit!==void 0?z.workerLimit:q;$(R),N.current=!!z,M(!0)}).catch(te=>{O&&S(te.message)}).finally(()=>{O&&n(!1)}),()=>{O=!1,V.abort()}},[a,t,s]),(0,b.useEffect)(()=>{!h||p||N.current||!H||(E&&H.workerLimit!==void 0&&$(H.workerLimit),N.current=!0)},[h,p,H,E]);let K=g||/^[1-9]\d*$/.test(k)&&Number.isSafeInteger(Number(k)),W=g?null:Number(k),j=W!==d||E&&H?.workerLimit!==W,Z=()=>{I(!0),D(""),S("")},J=async()=>{if(!(!K||m.current)){m.current=!0,o(!0),S(""),D("");try{let O=await a.configureWorkers(E?H.taskId:null,W);c(O.defaultWorkerLimit),I(!1),D(a.kind==="demo"?"\u6F14\u793A\u5E76\u53D1\u8BBE\u7F6E\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":O.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u8BBE\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u5E76\u53D1\u8BBE\u7F6E\u3002"),f()}catch(O){S(O.message)}finally{m.current=!1,o(!1)}}};return b.default.createElement("div",{className:"vf-settings-form"},b.default.createElement("div",{className:"vf-settings-section-head"},b.default.createElement("h3",null,"Worker \u5E76\u53D1\u4E0A\u9650")),i?b.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6\u5E76\u53D1\u8BBE\u7F6E\u2026"):h?b.default.createElement(b.default.Fragment,null,b.default.createElement("dl",{className:"vf-settings-values"},H&&b.default.createElement("div",null,b.default.createElement("dt",null,"\u5F53\u524D\u4EFB\u52A1"),b.default.createElement("dd",null,ia(H.workerLimit))),b.default.createElement("div",null,b.default.createElement("dt",null,"\u65B0\u4EFB\u52A1\u9ED8\u8BA4"),b.default.createElement("dd",null,ia(d)))),b.default.createElement("div",{className:"vf-settings-worker-controls"},b.default.createElement("label",{className:"vf-settings-label"},"\u5E76\u53D1\u6570\u91CF",b.default.createElement("input",{className:"vf-settings-input",type:"number","aria-label":"Worker \u5E76\u53D1\u6570\u91CF",min:"1",step:"1",value:g?"":k,placeholder:"\u2014",disabled:y||g,onChange:O=>{P(O.target.value),Z()}})),b.default.createElement("label",{className:"vf-settings-switch"},b.default.createElement("input",{type:"checkbox",role:"switch",checked:g,disabled:y,onChange:O=>{v(O.target.checked),Z()}}),"\u4E0D\u8BBE\u4E0A\u9650")),b.default.createElement("p",{className:"vf-settings-hint"},E?"\u4FDD\u5B58\u540E\u5E94\u7528\u4E8E\u5F53\u524D\u4EFB\u52A1\u548C\u65B0\u4EFB\u52A1\u3002\u8C03\u4F4E\u4E0A\u9650\u65F6\uFF0C\u5DF2\u8FD0\u884C\u7684 Worker \u53EF\u7EE7\u7EED\u5B8C\u6210\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),p&&!K&&b.default.createElement("p",{className:"vf-settings-error",role:"alert"},"\u8BF7\u8F93\u5165\u5927\u4E8E 0 \u7684\u6574\u6570\uFF0C\u6216\u9009\u62E9\u4E0D\u8BBE\u4E0A\u9650\u3002"),b.default.createElement("div",{className:"vf-settings-actions"},b.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:J,disabled:y||!K||!j},y?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u53D1\u8BBE\u7F6E"))):null,u&&b.default.createElement("div",{className:"vf-settings-error",role:"alert"},u,b.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:h?J:()=>L(O=>O+1),disabled:y||h&&!K},h?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),A&&b.default.createElement("p",{className:"vf-settings-success",role:"status"},A))}var C=ee(require("react"),1);var Xe={planner:null,worker:null,verifier:null,builder:null},ca=[{key:"planner",label:"Planner\uFF08\u89C4\u5212\uFF09",hint:"\u5168\u5C40\u7B56\u7565\u4E0E\u610F\u56FE\u7F16\u6392"},{key:"worker",label:"Worker\uFF08\u63A2\u7D22\uFF09",hint:"\u6E90\u7801\u5BA1\u8BA1\u4E0E\u6F0F\u6D1E\u53D1\u6398"},{key:"verifier",label:"Verifier\uFF08\u590D\u6838\uFF09",hint:"\u72EC\u7ACB\u590D\u73B0\u3001\u5B9A\u7EA7\u4E0E\u5199\u62A5\u544A"},{key:"builder",label:"Builder\uFF08\u73AF\u5883\uFF09",hint:"Docker \u9776\u673A\u6784\u5EFA\u4E0E\u5C31\u7EEA\u6821\u9A8C"}];function Ie(a){return{planner:a?.planner||null,worker:a?.worker||null,verifier:a?.verifier||null,builder:a?.builder||null}}function pa(a,t){return a.planner===t.planner&&a.worker===t.worker&&a.verifier===t.verifier&&a.builder===t.builder}function ma({source:a,taskId:t,task:l,onSaved:f}){let[i,n]=(0,C.useState)(!0),[d,c]=(0,C.useState)(!1),[g,v]=(0,C.useState)({available:!1,defaultModel:null,models:[]}),[k,P]=(0,C.useState)(Xe),[p,I]=(0,C.useState)(Xe),[y,o]=(0,C.useState)(!1),[m,u]=(0,C.useState)(!1),[S,A]=(0,C.useState)(""),[D,s]=(0,C.useState)(""),[L,h]=(0,C.useState)(0),M=(0,C.useRef)(!1),T=(0,C.useRef)(null),N=(0,C.useRef)(!1);T.current?.taskId!==t&&(T.current=null),l?.taskId===t&&(T.current=l);let H=T.current,E=!!H&&!["done","cancelled"].includes(H.status);(0,C.useEffect)(()=>{let q=!0,z=new AbortController;return n(!0),c(!1),A(""),s(""),o(!1),N.current=!1,Promise.all([a.settings(z.signal),a.models(z.signal)]).then(([R,r])=>{if(!q)return;let G=Ie(R.defaultRoleModels);v(r),P(G);let ae=T.current,Ge=ae&&!["done","cancelled"].includes(ae.status)&&ae.roleModels?Ie(ae.roleModels):G;I(Ge),N.current=!!ae,c(!0)}).catch(R=>{q&&A(R.message)}).finally(()=>{q&&n(!1)}),()=>{q=!1,z.abort()}},[a,t,L]),(0,C.useEffect)(()=>{!d||y||N.current||!H||(E&&H.roleModels&&I(Ie(H.roleModels)),N.current=!0)},[d,y,H,E]);let $=(0,C.useMemo)(()=>{let q=new Map;for(let z of g.models){let R=z.provider,r=q.get(R);r||(r={label:z.providerName||z.provider,items:[]},q.set(R,r)),r.items.push(z)}return[...q.entries()]},[g.models]),K=(0,C.useMemo)(()=>new Set(g.models.map(q=>q.value)),[g.models]),W=H?.roleModels?Ie(H.roleModels):Xe,j=!pa(p,k)||E&&!pa(p,W),Z=ca.some(q=>p[q.key]!==null),J=(q,z)=>{I(R=>({...R,[q]:z||null})),o(!0),s(""),A("")},O=()=>{I(Xe),o(!0),s(""),A("")},V=async()=>{if(!M.current){M.current=!0,u(!0),A(""),s("");try{let q=await a.configureRoleModels(E?H.taskId:null,p);P(Ie(q.defaultRoleModels)),I(Ie(q.roleModels)),o(!1),s(a.kind==="demo"?"\u6F14\u793A\u89D2\u8272\u6A21\u578B\u5DF2\u66F4\u65B0\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4EFB\u52A1\u3002":q.appliedToTask?"\u5DF2\u4FDD\u5B58\uFF0C\u5F53\u524D\u4EFB\u52A1\u540E\u7EED\u8F6E\u6B21\u4E0E\u65B0\u6D3E\u53D1\u89D2\u8272\u7ACB\u5373\u751F\u6548\uFF0C\u65B0\u4EFB\u52A1\u6CBF\u7528\u6B64\u914D\u7F6E\u3002":"\u5DF2\u4FDD\u5B58\uFF0C\u65B0\u4EFB\u52A1\u5C06\u4F7F\u7528\u6B64\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u3002"),f()}catch(q){A(q.message)}finally{M.current=!1,u(!1)}}},te=g.defaultModel?`\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B\uFF08${g.defaultModel}\uFF09`:"\u8DDF\u968F\u9ED8\u8BA4\u6A21\u578B";return C.default.createElement("div",{className:"vf-settings-form"},C.default.createElement("div",{className:"vf-settings-section-head"},C.default.createElement("h3",null,"\u89D2\u8272\u6A21\u578B\u914D\u7F6E"),C.default.createElement("button",{className:"vf-settings-button",type:"button",disabled:i||m,onClick:()=>h(q=>q+1)},C.default.createElement(xe,{size:13,className:i?"vf-spin":void 0})," \u5237\u65B0\u5217\u8868")),i?C.default.createElement("p",{className:"vf-settings-hint",role:"status"},"\u6B63\u5728\u8BFB\u53D6 Harness \u6A21\u578B\u5217\u8868\u2026"):d?C.default.createElement(C.default.Fragment,null,g.available?g.models.length===0?C.default.createElement("p",{className:"vf-settings-hint"},"\u6682\u65E0\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5728 Harness \u8BBE\u7F6E\u4E2D\u914D\u7F6E\u6A21\u578B\u63D0\u4F9B\u5546\u3002"):null:C.default.createElement("p",{className:"vf-settings-hint"},"\u5F53\u524D\u73AF\u5883\u672A\u8FDE\u63A5\u5230 Harness \u6A21\u578B\u670D\u52A1\u3002"),C.default.createElement("div",{className:"vf-settings-models"},ca.map(({key:q,label:z,hint:R})=>{let r=p[q]??"",G=!!(r&&!K.has(r));return C.default.createElement("label",{className:"vf-settings-model-row",key:q,title:R},C.default.createElement("span",null,z),C.default.createElement("select",{className:"vf-settings-input","aria-label":`${z}\u6A21\u578B`,value:r,disabled:m||!g.available&&!r,onChange:ae=>J(q,ae.target.value)},C.default.createElement("option",{value:""},te),G&&C.default.createElement("option",{value:r},r,"\uFF08\u5DF2\u4FDD\u5B58 \xB7 \u4E0D\u5728\u5F53\u524D\u5217\u8868\uFF09"),$.map(([ae,Ge])=>C.default.createElement("optgroup",{key:ae,label:Ge.label},Ge.items.map(de=>C.default.createElement("option",{key:de.value,value:de.value},de.name===de.id?de.id:`${de.name} (${de.id})`))))))})),C.default.createElement("p",{className:"vf-settings-hint"},E?"\u4FDD\u5B58\u540E\u7528\u4E8E Planner \u4E0B\u4E00\u8F6E\u3001\u5F53\u524D\u4EFB\u52A1\u65B0\u6D3E\u53D1\u7684 Agent \u548C\u65B0\u4EFB\u52A1\u3002":"\u4FDD\u5B58\u540E\u7528\u4E8E\u65B0\u4EFB\u52A1\u3002"),C.default.createElement("div",{className:"vf-settings-actions"},Z&&C.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:O,disabled:m},"\u5168\u90E8\u8DDF\u968F\u9ED8\u8BA4"),C.default.createElement("button",{type:"button",className:"vf-settings-button is-primary",onClick:V,disabled:m||!j},m?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u6A21\u578B\u914D\u7F6E"))):null,S&&C.default.createElement("div",{className:"vf-settings-error",role:"alert"},S,C.default.createElement("button",{type:"button",className:"vf-settings-link",onClick:d?V:()=>h(q=>q+1),disabled:m},d?"\u91CD\u8BD5\u4FDD\u5B58":"\u91CD\u65B0\u8BFB\u53D6")),D&&C.default.createElement("p",{className:"vf-settings-success",role:"status"},D))}var _e=[{key:"storage",label:"\u5B58\u50A8",Icon:ce},{key:"workers",label:"\u5E76\u53D1",Icon:_},{key:"models",label:"\u6A21\u578B",Icon:Pe},{key:"task",label:"\u4EFB\u52A1",Icon:le}];function Ta({task:a}){let[t,l]=(0,w.useState)(!1),[f,i]=(0,w.useState)("");if((0,w.useEffect)(()=>{if(!t)return;let c=setTimeout(()=>l(!1),1800);return()=>clearTimeout(c)},[t]),!a)return w.default.createElement("p",{className:"vf-settings-hint"},"\u9009\u4E2D\u4EFB\u52A1\u540E\u53EF\u67E5\u770B\u8FD0\u884C\u6570\u636E\u548C\u590D\u5236\u5FEB\u7167\u3002");let n=[["Worker \u4E0A\u9650",a.workerLimit===null?"\u4E0D\u8BBE\u4E0A\u9650":a.workerLimit??"\u2014"],["\u6392\u961F Worker",a.workerQueueDepth??0],["\u6A21\u578B\u8C03\u7528",a.usage?.calls??0],["\u5DE5\u5177\u8C03\u7528",Number(a.stats?.toolCalls??0)]],d=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(a,null,2)),l(!0),i("")}catch{l(!1),i("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u526A\u8D34\u677F\u6743\u9650\u3002")}};return w.default.createElement("div",{className:"vf-settings-form"},w.default.createElement("div",{className:"vf-settings-section-head"},w.default.createElement("h3",null,"\u4EFB\u52A1\u4FE1\u606F")),w.default.createElement("div",{className:"vf-settings-task-id"},w.default.createElement("span",null,"\u4EFB\u52A1 ID"),w.default.createElement("code",{title:a.taskId},a.taskId)),w.default.createElement("dl",{className:"vf-settings-values"},n.map(([c,g])=>w.default.createElement("div",{key:c},w.default.createElement("dt",null,c),w.default.createElement("dd",null,g)))),w.default.createElement("div",{className:"vf-settings-actions"},w.default.createElement("button",{type:"button",className:"vf-settings-button",onClick:d},t?w.default.createElement(be,{size:14}):w.default.createElement(ye,{size:14}),t?"\u5DF2\u590D\u5236\u5FEB\u7167":"\u590D\u5236\u4EFB\u52A1\u5FEB\u7167")),f&&w.default.createElement("p",{className:"vf-settings-error",role:"alert"},f))}function xa({id:a,source:t,taskId:l,task:f,onSaved:i,onClose:n}){let[d,c]=(0,w.useState)(0),g=(0,w.useRef)([]),v=(0,w.useRef)(null);(0,w.useEffect)(()=>{g.current[0]?.focus()},[]),(0,w.useEffect)(()=>{v.current?.scrollTo(0,0)},[d]);function k(p,I){let y=_e.length-1,o;switch(p.key){case"ArrowLeft":o=I===0?y:I-1;break;case"ArrowRight":o=I===y?0:I+1;break;case"Home":o=0;break;case"End":o=y;break;default:return}p.preventDefault(),c(o),g.current[o]?.focus()}let P=[w.default.createElement(fa,{source:t,artifactDir:f?.artifactDir,onSaved:i}),w.default.createElement(na,{key:l,source:t,taskId:l,task:f,onSaved:i}),w.default.createElement(ma,{key:l,source:t,taskId:l,task:f,onSaved:i}),w.default.createElement(Ta,{key:l,task:f})];return w.default.createElement("section",{className:"vf-settings",id:a,"aria-labelledby":`${a}-title`,onKeyDown:p=>{p.key!=="Escape"||p.defaultPrevented||(p.stopPropagation(),n())}},w.default.createElement("header",{className:"vf-settings-header"},w.default.createElement("span",{className:"vf-settings-icon"},w.default.createElement(Ue,{size:16})),w.default.createElement("h2",{id:`${a}-title`},"\u63A7\u5236\u53F0\u8BBE\u7F6E"),w.default.createElement("button",{type:"button",className:"vf-icon-button","aria-label":"\u5173\u95ED\u8BBE\u7F6E",onClick:n},w.default.createElement(Q,{size:16}))),w.default.createElement("div",{className:"vf-settings-tabs",role:"tablist","aria-label":"\u8BBE\u7F6E\u5206\u7C7B"},_e.map(({key:p,label:I,Icon:y},o)=>w.default.createElement("button",{key:p,type:"button",role:"tab",id:`${a}-tab-${p}`,"aria-controls":`${a}-panel-${p}`,"aria-selected":d===o,tabIndex:d===o?0:-1,ref:m=>{g.current[o]=m},onClick:()=>c(o),onKeyDown:m=>k(m,o)},w.default.createElement(y,{size:14}),I))),w.default.createElement("div",{className:"vf-settings-content",ref:v},_e.map(({key:p},I)=>w.default.createElement("div",{key:p,role:"tabpanel",className:"vf-settings-pane",id:`${a}-panel-${p}`,"aria-labelledby":`${a}-tab-${p}`,hidden:d!==I},P[I]))))}var U=ee(require("react"),1);function ga(a){if(!a)return"";let t=a.title?.replace(/\s+/g," ").trim();if(t)return t;let l=(a.goal||"").replace(/\s+/g," ").trim();if(!l)return"\u672A\u547D\u540D\u4EFB\u52A1";let f=l.split(/[。\n；;]|(?:\.\s+)/)[0]?.trim()||l,i=f.length>=6?f:l;return i.length<=32?i:`${i.slice(0,31).trimEnd()}\u2026`}function La(a){return!a||Number.isNaN(Date.parse(a))?"":new Date(a).toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}function ha({tasks:a,taskId:t,onChange:l,renderStatus:f,disabled:i=!1}){let[n,d]=(0,U.useState)(!1),[c,g]=(0,U.useState)(""),v=(0,U.useRef)(null),k=(0,U.useRef)(null),P=(0,U.useRef)(null),p=(0,U.useRef)(null),I=(0,U.useId)(),y=a.find(u=>u.taskId===t),o=a.filter(u=>`${u.title??""} ${u.goal} ${u.taskId}`.toLowerCase().includes(c.trim().toLowerCase())),m=()=>{d(!1),k.current?.focus()};return(0,U.useEffect)(()=>{if(!n)return;g(""),P.current?.focus();let u=S=>{v.current?.contains(S.target)||d(!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[n]),(0,U.useEffect)(()=>{d(!1)},[t,i]),U.default.createElement("div",{className:"vf-task-switcher",ref:v,onBlur:u=>{u.relatedTarget&&!u.currentTarget.contains(u.relatedTarget)&&d(!1)}},U.default.createElement("button",{ref:k,className:"vf-task-trigger","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1","aria-haspopup":"dialog","aria-expanded":n,"aria-controls":I,disabled:i||!a.length,title:y?.goal,onClick:()=>d(!n),onKeyDown:u=>{(u.key==="ArrowDown"||u.key==="ArrowUp")&&(u.preventDefault(),d(!0))}},U.default.createElement("span",{className:"vf-task-title"},ga(y)||(a.length?"\u9009\u62E9\u4EFB\u52A1":"\u6682\u65E0\u4EFB\u52A1")),y&&f(y.status),U.default.createElement(we,{size:14,className:n?"is-open":""})),n&&U.default.createElement("div",{className:"vf-task-popover",role:"dialog","aria-label":"\u5207\u6362\u5BA1\u8BA1\u4EFB\u52A1",id:I,onKeyDown:u=>{if(u.nativeEvent.isComposing)return;if(u.key==="Escape"){u.preventDefault(),u.stopPropagation(),m();return}let S=[...p.current?.querySelectorAll(".vf-task-option")??[]];if(!S.length)return;let A=S.indexOf(document.activeElement);if(u.key==="ArrowDown"||u.key==="ArrowUp"){u.preventDefault();let D=A<0?u.key==="ArrowDown"?0:S.length-1:(A+(u.key==="ArrowDown"?1:-1)+S.length)%S.length;S[D].focus()}else A>=0&&(u.key==="Home"||u.key==="End")&&(u.preventDefault(),S[u.key==="Home"?0:S.length-1].focus())}},U.default.createElement("div",{className:"vf-task-search"},U.default.createElement(ge,{size:14}),U.default.createElement("input",{ref:P,"aria-label":"\u641C\u7D22\u4EFB\u52A1",placeholder:"\u641C\u7D22\u4EFB\u52A1\u540D\u79F0\u6216 ID",value:c,onChange:u=>g(u.target.value)}),c&&U.default.createElement("button",{"aria-label":"\u6E05\u9664\u4EFB\u52A1\u641C\u7D22",onClick:()=>{g(""),P.current?.focus()}},U.default.createElement(Q,{size:13})),U.default.createElement("span",null,o.length," / ",a.length)),U.default.createElement("div",{ref:p,className:"vf-task-options","aria-label":"\u5BA1\u8BA1\u4EFB\u52A1\u5217\u8868"},o.map(u=>U.default.createElement("button",{key:u.taskId,className:`vf-task-option ${u.taskId===t?"is-selected":""}`,"data-task-id":u.taskId,"aria-current":u.taskId===t?"true":void 0,title:u.goal,onClick:()=>{l(u.taskId),m()}},U.default.createElement("span",{className:"vf-task-option-heading"},U.default.createElement("span",null,ga(u)),u.taskId===t&&U.default.createElement(fe,{size:14,"aria-label":"\u5F53\u524D\u4EFB\u52A1"})),U.default.createElement("span",{className:"vf-task-option-meta"},f(u.status),U.default.createElement("code",{title:u.taskId},u.taskId),La(u.updatedAt)&&U.default.createElement("time",{dateTime:u.updatedAt},La(u.updatedAt))))),!o.length&&U.default.createElement("div",{className:"vf-task-no-results",role:"status"},"\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\uFF0C\u8BD5\u8BD5\u5176\u4ED6\u540D\u79F0\u6216 ID"))))}var F=ee(require("react"),1);var $e=ee(require("react"),1),va={critical:"\u5371\u6025",high:"\u9AD8\u5371",medium:"\u4E2D\u5371",low:"\u4F4E\u5371",info:"\u4FE1\u606F"},qa={not_exploitable:"\u4E0D\u53EF\u5229\u7528",public_poc:"\u5DF2\u6709\u516C\u5F00 PoC",theoretical:"\u7EAF\u7406\u8BBA",not_reproducible:"\u4E0D\u53EF\u590D\u73B0",rejected:"\u72EC\u7ACB\u590D\u6838\u672A\u901A\u8FC7"};function Ee({finding:a}){let{rating:t,severity:l}=a;if(t&&"score"in t)return $e.default.createElement("span",{className:`vf-severity sev-${l}`,title:t.vector},va[l??""]," \xB7 CVSS 3.1 ",t.score.toFixed(1));if(t&&"exclusion"in t)return $e.default.createElement("span",{className:"vf-severity sev-neutral"},"\u4E0D\u8BA1 \xB7 ",qa[t.exclusion]??"\u5DF2\u6392\u9664");let f=va[l??""];return $e.default.createElement("span",{className:"vf-severity sev-neutral"},f?`\u65E7\u8BC4\u7EA7 \xB7 ${f}`:"\u672A\u8BC4\u7EA7")}function Ua(a){let t=a.split(`
`),l=[],f=0;for(;f<t.length;){let i=t[f],n=f;if(!i.trim()){f++;continue}let d=i.match(/^(`{3,})(?:[a-zA-Z]*)\s*$/);if(d){let c=[];for(f++;f<t.length&&t[f]!==d[1];)c.push(t[f++]);f++,l.push(F.default.createElement("pre",{key:n},c.join(`
`)))}else if(i.startsWith("# "))l.push(F.default.createElement("h1",{key:n},i.slice(2))),f++;else if(i.startsWith("## "))l.push(F.default.createElement("h2",{key:n},i.slice(3))),f++;else if(i.startsWith("> "))l.push(F.default.createElement("blockquote",{key:n},i.slice(2))),f++;else if(i.startsWith("- ")){let c=[];for(;f<t.length&&t[f].startsWith("- ");)c.push(t[f++].slice(2));l.push(F.default.createElement("ul",{key:n},c.map((g,v)=>F.default.createElement("li",{key:v},g))))}else l.push(F.default.createElement("p",{key:n},i)),f++}return l}function Ia({source:a,taskId:t,finding:l,onClose:f}){let[i,n]=(0,F.useState)(""),[d,c]=(0,F.useState)(""),[g,v]=(0,F.useState)(!0),[k,P]=(0,F.useState)(0),p=l.rating,I=p&&("vector"in p?p.vector:p.exclusion),y=(0,F.useRef)(null);(0,F.useEffect)(()=>{let m=document.activeElement;return y.current?.focus(),()=>{m?.isConnected&&m.focus()}},[]),(0,F.useEffect)(()=>{let m=new AbortController,u=!0;return n(""),c(""),v(!0),a.report(t,l.id,m.signal).then(S=>{u&&n(S)}).catch(S=>{u&&c(S.message)}).finally(()=>{u&&v(!1)}),()=>{u=!1,m.abort()}},[a,t,l.id,k,I]);let o=()=>{let m=URL.createObjectURL(new Blob([i],{type:"text/markdown;charset=utf-8"})),u=document.createElement("a");u.href=m,u.download=`${l.id}.md`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(m),0)};return F.default.createElement("section",{className:"vf-report-panel","aria-label":"\u6F0F\u6D1E\u62A5\u544A",tabIndex:-1,ref:y,onKeyDown:m=>{m.key==="Escape"&&(m.stopPropagation(),f())}},F.default.createElement("div",{className:"vf-section-heading"},F.default.createElement("span",null,"\u6F0F\u6D1E\u62A5\u544A ",F.default.createElement("small",null,l.report?.origin==="verifier"?"Verifier \u590D\u6838\u64B0\u5199 \xB7 ":l.report?.origin==="worker"?"Worker \u64B0\u5199 \xB7 ":l.report?.origin==="draft"?"\u63A2\u7D22\u521D\u59CB\u8349\u7A3F \xB7 ":l.report?.origin==="legacy-template"?"\u5386\u53F2\u6A21\u677F\u8349\u7A3F \xB7 ":"","\u6807\u51C6\u683C\u5F0F")),F.default.createElement("div",{className:"vf-report-actions"},F.default.createElement("button",{className:"vf-text-button",disabled:g||!!d||!i,onClick:o},F.default.createElement(Ae,{size:13})," \u4E0B\u8F7D Markdown"),F.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u6F0F\u6D1E\u62A5\u544A",onClick:f},F.default.createElement(Q,{size:15})))),F.default.createElement("p",{className:"vf-report-path",title:l.report?.path},l.report?.path??`${l.id}.md`),!/^> 漏洞评级：/m.test(i)&&F.default.createElement(Ee,{finding:l}),a.kind==="demo"&&F.default.createElement("p",{className:"vf-muted"},"\u6F14\u793A\u62A5\u544A \xB7 \u4E0D\u5BF9\u5E94\u771F\u5B9E\u6F0F\u6D1E"),g?F.default.createElement("p",{role:"status"},F.default.createElement(Y,{size:14,className:"vf-spin"})," \u6B63\u5728\u8BFB\u53D6\u62A5\u544A\u2026"):d?F.default.createElement("div",{role:"alert"},F.default.createElement("p",null,d),F.default.createElement("button",{className:"vf-text-button",onClick:()=>P(m=>m+1)},"\u91CD\u8BD5\u8BFB\u53D6\u62A5\u544A")):F.default.createElement("article",{className:"vf-report-content"},Ua(i)))}var oa={pending:"\u5F85\u6267\u884C",running:"\u8FDB\u884C\u4E2D",done:"\u5DF2\u5B8C\u6210",failed:"\u5931\u8D25",cancelled:"\u5DF2\u7EC8\u6B62",paused:"\u5DF2\u6682\u505C",paused_model:"\u6A21\u578B\u6682\u505C",paused_budget:"\u9884\u7B97\u6682\u505C",paused_error:"\u5F02\u5E38\u6682\u505C",paused_env:"\u73AF\u5883\u963B\u585E",building:"\u6784\u5EFA\u4E2D",ready:"\u73AF\u5883\u5C31\u7EEA",blocked:"\u7F51\u7EDC/\u73AF\u5883\u963B\u585E",needs_input:"\u7B49\u5F85\u8F93\u5165",suspected:"\u5F85\u9A8C\u8BC1",confirmed:"\u5DF2\u786E\u8BA4",rejected:"\u672A\u901A\u8FC7",observed:"\u5DF2\u89C2\u6D4B",inferred:"\u63A8\u65AD",active:"\u53EF\u7528"},ea={goal:{text:"\u4EFB\u52A1\u76EE\u6807",icon:Ne},intent:{text:"\u63A2\u7D22\u610F\u56FE",icon:ie},fact:{text:"\u4E8B\u5B9E",icon:ne},finding:{text:"\u6F0F\u6D1E\u53D1\u73B0",icon:re}},Ke=a=>typeof a=="string"?a:a==null?"":JSON.stringify(a,null,2),aa=a=>a.length>26?`${a.slice(0,12)}\u2026${a.slice(-6)}`:a,ta=a=>a&&!Number.isNaN(Date.parse(a))?new Date(a).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"\u2014";function je({status:a}){return e.default.createElement("span",{className:`vf-badge s-${a}`},e.default.createElement("i",null),oa[a]??a)}function Ce({title:a,detail:t}){return e.default.createElement("div",{className:"vf-empty"},e.default.createElement(me,{size:28}),e.default.createElement("strong",null,a),e.default.createElement("p",null,t))}function Ha(a,t){let[l,f]=(0,e.useState)([]),[i,n]=(0,e.useState)(()=>new URLSearchParams(window.location.search).get("taskId")??""),[d,c]=(0,e.useState)(null),[g,v]=(0,e.useState)(""),[k,P]=(0,e.useState)(""),[p,I]=(0,e.useState)(!0),[y,o]=(0,e.useState)(0),[m,u]=(0,e.useState)(),S=(0,e.useCallback)(()=>o(A=>A+1),[]);return(0,e.useEffect)(()=>{if(!t)return;let A=!1,D,s=new AbortController,L=async()=>{try{let h=await a.tasks(s.signal);if(A)return;f(h),n(M=>h.some(T=>T.taskId===M)?M:h[0]?.taskId??""),v(""),h.length||(c(null),I(!1))}catch(h){A||(v(h.message),I(!1))}finally{!A&&a.kind==="live"&&(D=setTimeout(L,5e3))}};return L(),()=>{A=!0,s.abort(),clearTimeout(D)}},[a,t,y]),(0,e.useEffect)(()=>{if(c(null),I(!!i),u(void 0),P(""),!t||!i)return;let A=!1,D,s=new AbortController,L=async()=>{try{let h=await a.state(i,s.signal);if(A)return;c(h),u(new Date().toISOString()),P("")}catch(h){A||P(h.message)}finally{A||(I(!1),a.kind==="live"&&(D=setTimeout(L,2e3)))}};return L(),()=>{A=!0,s.abort(),clearTimeout(D)}},[i,a,t,y]),{tasks:l,taskId:i,setTaskId:n,snapshot:d,error:g||k,loading:p,refresh:S,synced:m}}function Oa({snapshot:a,selected:t,onSelect:l,query:f,filter:i}){let n=(0,e.useMemo)(()=>Je(a),[a]),d=(0,e.useMemo)(()=>ua(t,n.edges),[t,n.edges]),c=(0,e.useRef)(null),g=(0,e.useRef)(null),v=(0,e.useRef)(!1),[k,P]=(0,e.useState)({x:0,y:20,scale:1}),p=(0,e.useId)().replace(/:/g,""),I=(0,e.useCallback)(()=>{let s=c.current?.clientWidth??420,L=c.current?.clientHeight??440,h=Math.max(.65,Math.min(1,(s-48)/400,(L-64)/n.height));P({x:8,y:Math.max(16,(L-n.height*h)/2),scale:h})},[n.height]),y=()=>{let s=n.nodes.find(M=>M.id===t);if(!s||!c.current)return;let{clientWidth:L,clientHeight:h}=c.current;P(M=>({...M,x:L/2-(s.x+168/2)*M.scale,y:h/2-(s.y+92/2)*M.scale}))},o=(0,e.useRef)(I);o.current=()=>{I(),y()},(0,e.useEffect)(()=>{let s=new ResizeObserver(()=>o.current());return c.current&&s.observe(c.current),o.current(),()=>s.disconnect()},[a.taskId]),(0,e.useEffect)(()=>{y()},[t]);let m=()=>{let s=c.current?.clientWidth??420,L=c.current?.clientHeight??440,h=Math.min(1,(s-32)/n.width,(L-64)/n.height);P({x:(s-n.width*h)/2,y:(L-n.height*h)/2,scale:h})},u=(0,e.useCallback)((s,L,h)=>P(M=>{let T=Math.max(.05,Math.min(1.6,M.scale*s));return{scale:T,x:L-(L-M.x)*T/M.scale,y:h-(h-M.y)*T/M.scale}}),[]),S=s=>u(s,(c.current?.clientWidth??420)/2,(c.current?.clientHeight??420)/2);(0,e.useEffect)(()=>{let s=c.current;if(!s)return;let L=h=>{h.preventDefault();let{deltaX:M,deltaY:T,deltaMode:N,shiftKey:H,ctrlKey:E,metaKey:$,clientX:K,clientY:W}=h,j=s.getBoundingClientRect(),Z=N===1?16:N===2?j.height:1;if(E||$){let V=Math.max(-400,Math.min(400,(T||M)*Z));u(Math.exp(-V*.002),K-j.left,W-j.top);return}let J=(M||(H?0:T))*Z,O=(H?T:0)*Z;P(V=>({...V,x:V.x-J,y:V.y-O}))};return s.addEventListener("wheel",L,{passive:!1}),()=>s.removeEventListener("wheel",L)},[u]);let A=new Map(n.nodes.map(s=>[s.id,s])),D=s=>(!f||`${s.title} ${s.id}`.toLowerCase().includes(f.toLowerCase()))&&(i==="all"||s.status===i||i==="running"&&s.kind==="goal");return e.default.createElement("div",{className:"vf-graph-wrap"},e.default.createElement("div",{className:"vf-graph",ref:c,"aria-label":"\u4ECE\u5DE6\u5411\u53F3\u5C55\u5F00\u7684\u610F\u56FE\u94FE\uFF0C\u62D6\u52A8\u5E73\u79FB\uFF0CCtrl \u52A0\u6EDA\u8F6E\u7F29\u653E\uFF0CShift \u52A0\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8",onDragStart:s=>s.preventDefault(),onClickCapture:s=>{v.current&&s.detail!==0&&(s.preventDefault(),s.stopPropagation()),v.current=!1},onPointerDown:s=>{if(s.button!==0)return;s.preventDefault();let L=s.target.closest("button");L?.focus({preventScroll:!0});let h=window.getSelection();h?.anchorNode&&s.currentTarget.contains(h.anchorNode)&&h.removeAllRanges(),v.current=!1,g.current={x:s.clientX,y:s.clientY,ox:k.x,oy:k.y,pointerId:s.pointerId,moved:!1},L||s.currentTarget.setPointerCapture(s.pointerId)},onPointerMove:s=>{let L=g.current;if(!L||L.pointerId!==s.pointerId||!L.moved&&Math.hypot(s.clientX-L.x,s.clientY-L.y)<4)return;L.moved=!0,v.current=!0,s.currentTarget.setPointerCapture(s.pointerId);let h=L.ox+s.clientX-L.x,M=L.oy+s.clientY-L.y;P(T=>({...T,x:h,y:M}))},onPointerUp:()=>{g.current=null},onPointerCancel:()=>{g.current=null},onLostPointerCapture:()=>{g.current=null}},e.default.createElement("div",{className:"vf-stage",style:{width:n.width,height:n.height,transform:`translate(${k.x}px, ${k.y}px) scale(${k.scale})`}},e.default.createElement("svg",{className:"vf-edges",width:n.width,height:n.height,"aria-hidden":"true"},e.default.createElement("defs",null,e.default.createElement("marker",{id:p,viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"5",markerHeight:"5",orient:"auto"},e.default.createElement("path",{d:"M 0 0 L 10 5 L 0 10 z",fill:"context-stroke"}))),n.edges.map(s=>{let L=A.get(s.source),h=A.get(s.target),M=L.x+168,T=h.x,N=L.y+92/2,H=h.y+92/2,E=t&&d.has(s.source)&&d.has(s.target),$=h.kind==="finding"&&L.kind==="intent",K=h.kind==="finding"&&L.kind==="fact",W=$&&T-M>100,j=W?`M${M},${N} C${M+24},${N} ${M+24},14 ${M+48},14 L${T-48},14 C${T-24},14 ${T-24},${H} ${T-3},${H}`:`M${M},${N} C${M+32},${N} ${T-32},${H} ${T-3},${H}`;return e.default.createElement("g",{key:`${s.source}-${s.target}`,"data-source":s.source,"data-target":s.target,className:`${h.kind==="finding"?"vf-finding-edge":""} ${$?"vf-origin-edge":""} ${K?"vf-support-edge":""} ${t&&!E?"dim":""}`},e.default.createElement("path",{className:E?"traced":"",d:j,markerEnd:`url(#${p})`}),e.default.createElement("text",{x:(M+T)/2,y:W?10:(N+H)/2-7,textAnchor:"middle"},s.label))})),n.nodes.map(s=>{let L=ea[s.kind].icon,h=!D(s)||t&&!d.has(s.id);return e.default.createElement("button",{type:"button",key:s.id,className:`vf-node k-${s.kind} ${s.status==="running"?"is-running":""} ${t===s.id?"is-selected":""} ${h?"is-dim":""}`,style:{left:s.x,top:s.y},onClick:()=>l(s.id),"aria-pressed":t===s.id,title:s.title},e.default.createElement("span",{className:"vf-node-top"},e.default.createElement("span",null,e.default.createElement(L,{size:12}),ea[s.kind].text),e.default.createElement("span",{className:`vf-node-status s-${s.status}`},oa[s.status]??s.status)),e.default.createElement("strong",null,s.title),e.default.createElement("span",{className:"vf-node-bottom"},s.kind==="intent"?`P${s.raw.priority??5} \xB7 ${s.raw.attempts??0} \u6B21\u5C1D\u8BD5`:s.kind==="finding"&&!n.edges.some(M=>M.target===s.id)?"\u6765\u6E90\u5173\u7CFB\u672A\u63D0\u4F9B":s.kind==="finding"?"\u5173\u8054\u6765\u6E90\u610F\u56FE":s.kind==="goal"?"Planner \u89C4\u5212\u8D77\u70B9":aa(s.id),e.default.createElement(ue,{size:11})))}))),e.default.createElement("div",{className:"vf-map-hint",title:"\u6EDA\u8F6E\u6A2A\u5411\u6D4F\u89C8\uFF0CShift+\u6EDA\u8F6E\u7EB5\u5411\u6D4F\u89C8\uFF0CCtrl+\u6EDA\u8F6E\u7F29\u653E"},e.default.createElement("span",{className:"vf-live-dot"})," \u62D6\u52A8\u5E73\u79FB \xB7 Ctrl+\u6EDA\u8F6E\u7F29\u653E"),e.default.createElement("div",{className:"vf-zoom"},e.default.createElement("button",{"aria-label":"\u7F29\u5C0F\u753B\u5E03",onClick:()=>S(1/1.2)},e.default.createElement(Fe,{size:14})),e.default.createElement("span",null,Math.round(k.scale*100),"%"),e.default.createElement("button",{"aria-label":"\u653E\u5927\u753B\u5E03",onClick:()=>S(1.2)},e.default.createElement(qe,{size:14})),e.default.createElement("button",{"aria-label":"\u91CD\u7F6E\u9605\u8BFB\u89C6\u56FE",onClick:I},e.default.createElement(Be,{size:13})),e.default.createElement("button",{"aria-label":"\u663E\u793A\u5B8C\u6574\u56FE\u8C31",onClick:m},e.default.createElement(Me,{size:13}))),!n.nodes.some(D)&&e.default.createElement("div",{className:"vf-graph-no-match"},"\u6CA1\u6709\u5339\u914D\u7684\u8282\u70B9"))}function za({snapshot:a,nodeId:t,onClose:l,onSelect:f,onReport:i}){let{nodes:n,edges:d}=Je(a),c=n.find(p=>p.id===t);if(!c)return null;let g=c.kind==="intent"?c.raw:null,v=c.kind==="finding"?c.raw:null,k=c.kind==="fact"?c.raw:null,P=d.filter(p=>(p.target===t||p.source===t)&&!(v&&p.target===t&&n.find(I=>I.id===p.source)?.kind==="fact"));return e.default.createElement("section",{className:"vf-detail","aria-label":"\u8282\u70B9\u8BE6\u60C5"},e.default.createElement("div",{className:"vf-section-heading"},e.default.createElement("span",null,ea[c.kind].text,"\u8BE6\u60C5"),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5173\u95ED\u8282\u70B9\u8BE6\u60C5",onClick:l},e.default.createElement(Q,{size:14}))),e.default.createElement("h3",null,c.title),e.default.createElement("div",{className:"vf-detail-meta"},e.default.createElement(je,{status:c.status}),v&&e.default.createElement(Ee,{finding:v}),e.default.createElement("code",null,aa(c.id))),g&&e.default.createElement("div",{className:"vf-detail-grid"},e.default.createElement("span",null,"\u4F18\u5148\u7EA7 ",e.default.createElement("b",null,"P",g.priority??5)),e.default.createElement("span",null,"\u6267\u884C\u5C1D\u8BD5 ",e.default.createElement("b",null,g.attempts??0," \u6B21")),e.default.createElement("span",null,"\u6765\u6E90 ",e.default.createElement("b",null,g.origin??"\u672A\u63D0\u4F9B")),e.default.createElement("span",null,"\u66F4\u65B0\u65F6\u95F4 ",e.default.createElement("b",null,ta(g.updatedAt)))),g?.checkpoint?e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6267\u884C\u68C0\u67E5\u70B9"),e.default.createElement("pre",null,Ke(g.checkpoint))):null,g?.result?e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6267\u884C\u7ED3\u679C"),e.default.createElement("pre",null,Ke(g.result))):null,c.kind==="goal"&&e.default.createElement("div",{className:"vf-detail-text"},e.default.createElement("span",null,"\u6388\u6743\u8303\u56F4"),e.default.createElement("pre",null,Ke(a.scope)),a.constraints?.map(p=>e.default.createElement("p",{key:p},p))),c.kind==="finding"&&e.default.createElement("p",{className:"vf-muted"},"\u8BC1\u636E ID\uFF1A",a.findings.find(p=>p.id===c.id)?.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B","\u3002\u590D\u73B0\u6B65\u9AA4\u53CA\u5B8C\u6574\u7D22\u5F15\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\u3002"),k&&e.default.createElement("p",{className:"vf-muted"},"\u5173\u8054\u8BC1\u636E\uFF1A",k.evidenceIds?.join("\u3001")||"\u672A\u63D0\u4F9B"),v&&e.default.createElement("div",{className:"vf-support-facts"},e.default.createElement("button",{className:"vf-text-button",onClick:()=>i(v.id)},e.default.createElement(oe,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A"),e.default.createElement("div",{className:"vf-section-heading"},"\u652F\u6491\u4E8B\u5B9E ",e.default.createElement("span",null,v.factIds?.length??0," \u6761")),(v.factIds??[]).map(p=>{let I=a.facts.find(y=>y.id===p);return I?e.default.createElement("button",{className:"vf-support-fact",key:p,onClick:()=>f(p)},e.default.createElement(ne,{size:12}),e.default.createElement("span",null,I.summary),e.default.createElement(he,{size:12})):e.default.createElement("p",{className:"vf-muted",key:p},"\u4E8B\u5B9E\u672A\u5305\u542B\u5728\u5FEB\u7167\u4E2D\uFF1A",aa(p))}),!v.factIds?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5C1A\u672A\u5173\u8054\u652F\u6491\u4E8B\u5B9E\u3002\u6765\u6E90\u610F\u56FE\u4EC5\u8868\u793A\u53D1\u73B0\u51FA\u5904\u3002")),e.default.createElement("div",{className:"vf-relations"},P.map(p=>{let I=n.find(y=>y.id===(p.source===t?p.target:p.source));return I&&e.default.createElement("button",{key:`${p.source}-${p.target}`,onClick:()=>f(I.id)},e.default.createElement("span",null,p.source===t?p.label:`\u4E0A\u6E38 \xB7 ${p.label}`),e.default.createElement("b",null,I.title),e.default.createElement(he,{size:13}))}),!P.length&&!v?.factIds?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5FEB\u7167\u4E2D\u672A\u63D0\u4F9B\u8BE5\u8282\u70B9\u7684\u5173\u8054\u5173\u7CFB\u3002")))}function Ca({source:a,visible:t=!0,renderAgentSessions:l}){let{tasks:f,taskId:i,setTaskId:n,snapshot:d,error:c,loading:g,refresh:v,synced:k}=Ha(a,t),[P,p]=(0,e.useState)("chain"),[I,y]=(0,e.useState)(!1),[o,m]=(0,e.useState)("graph"),[u,S]=(0,e.useState)("all"),[A,D]=(0,e.useState)(""),[s,L]=(0,e.useState)(null),[h,M]=(0,e.useState)(!1),T=(0,e.useId)(),N=(0,e.useRef)(null),[H,E]=(0,e.useState)(null),[$,K]=(0,e.useState)("light"),[W,j]=(0,e.useState)(!1),Z=(0,e.useRef)(!1),[J,O]=(0,e.useState)(null);(0,e.useEffect)(()=>{L(null),E(null),D(""),S("all"),O(null)},[i]);let V=r=>{L(G=>G===r?null:r)},te=d?.intents.filter(r=>r.status==="running").length??0,q=d?.findings.find(r=>r.id===H),z=async()=>{if(!(!d||Z.current||d.status==="done"||d.status==="cancelled"&&!J?.error)){Z.current=!0,j(!0),O(null);try{let r=await a.cancel(i);if(r.taskId!==i||!["cancelled","done"].includes(r.status))throw new Error("\u5C1A\u672A\u786E\u8BA4\u4EFB\u52A1\u5168\u90E8\u7EC8\u6B62\uFF0C\u8BF7\u91CD\u8BD5\u3002");O({taskId:i,message:r.status==="cancelled"?a.kind==="demo"?"\u6F14\u793A\u4EFB\u52A1\u5DF2\u7EC8\u6B62\uFF0C\u672A\u64CD\u4F5C\u771F\u5B9E\u4F1A\u8BDD\u3002":"\u4EFB\u52A1\u53CA\u5173\u8054\u7684\u6240\u6709 Agent \u4F1A\u8BDD\u5DF2\u7EC8\u6B62\u3002":"\u4EFB\u52A1\u5DF2\u7ED3\u675F\u3002"}),v()}catch(r){O({taskId:i,error:r.message})}finally{Z.current=!1,j(!1)}}},R=()=>{M(!1),N.current?.focus()};return t?e.default.createElement("div",{className:"vf-console","data-vf-theme":$},e.default.createElement("header",{className:"vf-header"},e.default.createElement("div",{className:"vf-brand"},e.default.createElement(pe,{size:15}),e.default.createElement("span",null,"\u6F0F\u6D1E\u63A7\u5236\u53F0")),e.default.createElement("div",{className:"vf-header-actions"},e.default.createElement("span",{className:`vf-connection ${c?"offline":""}`},e.default.createElement("i",null),a.kind==="demo"?"\u6F14\u793A\u6570\u636E":c?"\u8FDE\u63A5\u5F02\u5E38":k?"\u5DF2\u8FDE\u63A5":"\u8FDE\u63A5\u4E2D"),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5207\u6362\u660E\u6697\u4E3B\u9898",onClick:()=>K($==="dark"?"light":"dark")},$==="dark"?e.default.createElement(ze,{size:14}):e.default.createElement(Te,{size:14})),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",title:"\u5728\u72EC\u7ACB\u7A97\u53E3\u6253\u5F00",onClick:()=>{let r=d?.taskId??i;r&&window.open(`/vulfinder/app?taskId=${encodeURIComponent(r)}`,`vulfinder-${r}`,"popup=yes,width=1440,height=960")}},e.default.createElement(ue,{size:15})),e.default.createElement("button",{className:"vf-icon-button","aria-label":"\u5237\u65B0\u4EFB\u52A1\u6570\u636E",onClick:v},e.default.createElement(xe,{size:15,className:g?"vf-spin":""})),e.default.createElement("button",{ref:N,className:`vf-icon-button ${h?"is-active":""}`,"aria-label":"\u63A7\u5236\u53F0\u8BBE\u7F6E",title:"\u63A7\u5236\u53F0\u8BBE\u7F6E","aria-expanded":h,"aria-controls":h?T:void 0,onClick:()=>M(r=>!r)},e.default.createElement(He,{size:15})))),e.default.createElement("div",{className:"vf-body"},e.default.createElement("section",{className:"vf-task"},e.default.createElement(ha,{tasks:f,taskId:i,onChange:n,disabled:W,renderStatus:r=>e.default.createElement(je,{status:r})}),e.default.createElement("button",{className:"vf-terminate-button","aria-label":"\u7EC8\u6B62\u4EFB\u52A1",title:"\u7EC8\u6B62\u5F53\u524D\u4EFB\u52A1\u53CA\u5176\u6240\u6709 Agent \u4F1A\u8BDD\uFF0C\u4FDD\u7559\u4F1A\u8BDD\u8BB0\u5F55\u548C\u4EFB\u52A1\u4EA7\u7269",disabled:!d||W||["done","cancelled"].includes(d.status),onClick:z},W?e.default.createElement(Y,{size:13,className:"vf-spin"}):e.default.createElement(Oe,{size:12}),W?"\u7EC8\u6B62\u4E2D":d?.status==="cancelled"?"\u5DF2\u7EC8\u6B62":"\u7EC8\u6B62")),W&&e.default.createElement("p",{className:"vf-termination-feedback",role:"status"},"\u6B63\u5728\u7EC8\u6B62\u4EFB\u52A1\u53CA\u6240\u6709 Agent \u4F1A\u8BDD\u2026"),J?.taskId===i&&(J.error?e.default.createElement("div",{className:"vf-alert",role:"alert"},e.default.createElement(ve,{size:14}),e.default.createElement("span",null,e.default.createElement("b",null,"\u4EFB\u52A1\u672A\u80FD\u5168\u90E8\u7EC8\u6B62"),J.error),e.default.createElement("button",{onClick:z,disabled:W},"\u91CD\u8BD5\u7EC8\u6B62")):e.default.createElement("p",{className:"vf-termination-feedback",role:"status"},J.message)),c&&e.default.createElement("div",{role:"alert",className:"vf-alert"},e.default.createElement(ve,{size:15}),e.default.createElement("span",null,e.default.createElement("b",null,"\u6570\u636E\u540C\u6B65\u5931\u8D25"),c,d?" \xB7 \u6B63\u5728\u663E\u793A\u4E0A\u4E00\u6B21\u6210\u529F\u7684\u5FEB\u7167":""),e.default.createElement("button",{onClick:v},"\u91CD\u8BD5")),h&&e.default.createElement(xa,{id:T,source:a,taskId:i,task:d,onSaved:v,onClose:R}),e.default.createElement("div",{className:"vf-metrics"},e.default.createElement("div",null,e.default.createElement("span",null,e.default.createElement(ie,{size:13}),"\u63A2\u7D22\u4E2D"),e.default.createElement("strong",null,te.toString().padStart(2,"0"))),e.default.createElement("div",null,e.default.createElement("span",null,e.default.createElement(ne,{size:13}),"\u5DF2\u77E5\u4E8B\u5B9E"),e.default.createElement("strong",null,(d?.totals?.facts??d?.facts.length??0).toString().padStart(2,"0"))),e.default.createElement("div",{className:"vf-metric-findings"},e.default.createElement("span",null,e.default.createElement(re,{size:13}),"\u6F0F\u6D1E\u53D1\u73B0"),e.default.createElement("strong",null,(d?.findings.length??0).toString().padStart(2,"0"),e.default.createElement("small",null,d?.findings.filter(r=>r.status==="confirmed"&&r.severity!=="not_counted").length??0," ","\u5DF2\u786E\u8BA4")))),e.default.createElement("nav",{className:"vf-tabs","aria-label":"\u63A7\u5236\u53F0\u89C6\u56FE"},[{id:"chain",label:"\u610F\u56FE\u94FE",icon:me,count:d?.intents.length},{id:"findings",label:"\u53D1\u73B0",icon:re,count:d?.findings.length},{id:"activity",label:"\u6D3B\u52A8",icon:ke},{id:"sessions",label:"Agent\u4F1A\u8BDD",icon:_}].map(r=>e.default.createElement("button",{key:r.id,onClick:()=>{p(r.id),r.id==="sessions"&&y(!0)},"aria-current":P===r.id?"page":void 0,className:P===r.id?"is-active":""},e.default.createElement(r.icon,{size:14}),r.label,r.count!=null&&e.default.createElement("span",null,r.count)))),I&&e.default.createElement("div",{className:"vf-sessions-panel",hidden:P!=="sessions","aria-label":"Agent\u4F1A\u8BDD"},l?l(t&&P==="sessions"):e.default.createElement(Ce,{title:"\u8BF7\u5728 Harness \u4FA7\u680F\u4E2D\u67E5\u770B Agent\u4F1A\u8BDD",detail:"\u6B64\u6807\u7B7E\u76F4\u63A5\u590D\u7528\u5BBF\u4E3B\u7684\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u3002\u72EC\u7ACB\u7A97\u53E3\u548C\u6F14\u793A\u9875\u9762\u6CA1\u6709\u5BBF\u4E3B\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u3002"})),P==="sessions"?null:g&&!d?e.default.createElement("div",{className:"vf-empty",role:"status"},e.default.createElement(Y,{className:"vf-spin",size:24}),e.default.createElement("p",null,"\u6B63\u5728\u8BFB\u53D6\u4EFB\u52A1\u5FEB\u7167\u2026")):d?e.default.createElement(e.default.Fragment,null,P==="chain"&&e.default.createElement(e.default.Fragment,null,e.default.createElement("div",{className:"vf-chain-toolbar"},e.default.createElement("div",{className:"vf-mode"},e.default.createElement("button",{"aria-label":"\u56FE\u8C31\u89C6\u56FE","aria-pressed":o==="graph",className:o==="graph"?"is-active":"",onClick:()=>m("graph")},e.default.createElement(me,{size:14})),e.default.createElement("button",{"aria-label":"\u5217\u8868\u89C6\u56FE","aria-pressed":o==="list",className:o==="list"?"is-active":"",onClick:()=>m("list")},e.default.createElement(De,{size:14}))),e.default.createElement("label",{className:"vf-search"},e.default.createElement(ge,{size:13}),e.default.createElement("input",{"aria-label":"\u641C\u7D22\u8282\u70B9",placeholder:"\u641C\u7D22\u610F\u56FE\u3001\u4E8B\u5B9E\u2026",value:A,onChange:r=>D(r.target.value)}),A&&e.default.createElement("button",{"aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>D("")},e.default.createElement(Q,{size:12}))),e.default.createElement("select",{className:"vf-filter","aria-label":"\u7B5B\u9009\u610F\u56FE\u72B6\u6001",value:u,onChange:r=>S(r.target.value)},e.default.createElement("option",{value:"all"},"\u5168\u90E8\u72B6\u6001"),e.default.createElement("option",{value:"running"},"\u8FDB\u884C\u4E2D"),e.default.createElement("option",{value:"done"},"\u5DF2\u5B8C\u6210"),e.default.createElement("option",{value:"pending"},"\u5F85\u6267\u884C"),e.default.createElement("option",{value:"failed"},"\u5931\u8D25"),e.default.createElement("option",{value:"cancelled"},"\u5DF2\u7EC8\u6B62"))),d.intents.length===0&&d.facts.length===0&&d.findings.length===0?e.default.createElement(Ce,{title:"\u610F\u56FE\u94FE\u6B63\u5728\u915D\u917F",detail:"Planner \u4EA7\u51FA\u610F\u56FE\u540E\uFF0C\u4F1A\u5728\u8FD9\u91CC\u5C55\u793A\u63A2\u7D22\u8FC7\u7A0B\u53CA\u5176\u4F9D\u636E\u3002"}):o==="graph"?e.default.createElement(Oa,{snapshot:d,selected:s,onSelect:V,query:A,filter:u}):e.default.createElement("div",{className:"vf-intent-list"},d.intents.filter(r=>(u==="all"||r.status===u)&&`${r.summary} ${r.id}`.toLowerCase().includes(A.toLowerCase())).map((r,G)=>e.default.createElement("button",{key:r.id,className:`vf-intent-row ${s===r.id?"is-selected":""}`,onClick:()=>V(r.id)},e.default.createElement("span",{className:`vf-step s-${r.status}`},r.status==="done"?e.default.createElement(fe,{size:13}):String(G+1).padStart(2,"0")),e.default.createElement("span",null,e.default.createElement("strong",null,r.summary),e.default.createElement("small",null,r.parentIds?.length?`\u4F9D\u636E ${r.parentIds.length} \u4E2A\u4E8B\u5B9E / \u53D1\u73B0\u6D3E\u751F`:"Planner \u521D\u59CB\u89C4\u5212"," ","\xB7 P",r.priority??5)),e.default.createElement(je,{status:r.status}))),!d.intents.some(r=>(u==="all"||r.status===u)&&`${r.summary} ${r.id}`.toLowerCase().includes(A.toLowerCase()))&&e.default.createElement(Ce,{title:"\u6CA1\u6709\u5339\u914D\u7684\u610F\u56FE",detail:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5168\u90E8\u72B6\u6001\u3002"})),e.default.createElement("div",{className:"vf-legend"},e.default.createElement("span",null,e.default.createElement("i",{className:"intent"}),"\u610F\u56FE"),e.default.createElement("span",null,e.default.createElement("i",{className:"fact"}),"\u4E8B\u5B9E"),e.default.createElement("span",null,e.default.createElement("i",{className:"finding"}),"\u53D1\u73B0"),e.default.createElement("span",{className:"vf-legend-tip",title:"\u70B9\u51FB\u8282\u70B9\u8FFD\u6EAF\u94FE\u8DEF"},"\u7EA2\u7EBF\u652F\u6491 \xB7 \u865A\u7EBF\u6765\u6E90")),s&&e.default.createElement(za,{snapshot:d,nodeId:s,onClose:()=>L(null),onSelect:L,onReport:E})),P==="findings"&&e.default.createElement("div",{className:"vf-findings"},e.default.createElement("div",{className:"vf-list-heading"},e.default.createElement("span",null,"\u8BB0\u5F55\u53D1\u73B0\uFF0C\u8FFD\u6EAF\u8BC1\u636E"),e.default.createElement("span",null,d.totals?.evidence??0," \u4EFD\u8BC1\u636E")),!d.findings.length&&e.default.createElement(Ce,{title:"\u5C1A\u65E0\u6F0F\u6D1E\u53D1\u73B0",detail:"Worker \u62A5\u544A\u7684\u53D1\u73B0\u5C06\u663E\u793A\u5728\u8FD9\u91CC\uFF0C\u5F85\u9A8C\u8BC1\u4E0E\u5DF2\u786E\u8BA4\u72B6\u6001\u5206\u5F00\u6807\u6CE8\u3002"}),d.findings.map(r=>e.default.createElement("article",{className:"vf-finding-card",key:r.id},e.default.createElement("div",null,e.default.createElement(Ee,{finding:r}),e.default.createElement(je,{status:r.status})),e.default.createElement("h3",null,r.title),e.default.createElement("p",null,e.default.createElement(oe,{size:13}),r.evidenceIds?.length??0," \u4EFD\u5173\u8054\u8BC1\u636E"),e.default.createElement("button",{className:"vf-text-button vf-report-entry",onClick:()=>E(r.id)},e.default.createElement(oe,{size:13})," \u67E5\u770B\u6F0F\u6D1E\u62A5\u544A",r.report?.origin==="worker"?e.default.createElement("small",null,"Worker \u64B0\u5199"):r.report?.origin==="legacy-template"?e.default.createElement("small",null,"\u5386\u53F2\u6A21\u677F\u8349\u7A3F"):r.report?.missingFields.length?e.default.createElement("small",null,"\u5F85\u8865\u5145 ",r.report.missingFields.length," \u9879"):null),e.default.createElement("button",{className:"vf-text-button",onClick:()=>{L(r.id),p("chain"),m("graph")}},"\u5728\u610F\u56FE\u94FE\u4E2D\u67E5\u770B ",e.default.createElement(ue,{size:13})),e.default.createElement("details",null,e.default.createElement("summary",null,"\u8BC1\u636E\u7D22\u5F15"),r.evidenceIds?.map(G=>e.default.createElement("code",{key:G},G)),e.default.createElement("p",{className:"vf-muted"},"\u590D\u73B0\u6B65\u9AA4\u548C\u8BC1\u636E\u6587\u4EF6\u8DEF\u5F84\u8BF7\u67E5\u770B\u6F0F\u6D1E\u62A5\u544A\uFF0C\u8BC1\u636E\u6B63\u6587\u4FDD\u5B58\u5728\u4EFB\u52A1\u4EA7\u7269\u4E2D\u3002"))))),P==="activity"&&e.default.createElement("div",{className:"vf-activity"},e.default.createElement("div",{className:"vf-list-heading"},e.default.createElement("span",null,"\u6700\u8FD1\u91CC\u7A0B\u7891"),e.default.createElement("span",null,"\u6700\u591A 40 \u6761")),!d.milestones?.length&&e.default.createElement(Ce,{title:"\u8FD8\u6CA1\u6709\u6D3B\u52A8\u8BB0\u5F55",detail:"\u4EFB\u52A1\u91CC\u7A0B\u7891\u5C06\u6309\u65F6\u95F4\u5012\u5E8F\u663E\u793A\u3002"}),[...d.milestones??[]].sort((r,G)=>G.seq-r.seq).map(r=>e.default.createElement("div",{className:"vf-event",key:r.seq},e.default.createElement("span",{className:"vf-event-dot"}),e.default.createElement("div",null,e.default.createElement("div",null,e.default.createElement("strong",null,{finding_reported:"\u8BB0\u5F55\u6F0F\u6D1E\u53D1\u73B0",worker_started:"Worker \u5F00\u59CB\u63A2\u7D22",intent_done:"\u610F\u56FE\u6267\u884C\u5B8C\u6210",task_done:"\u4EFB\u52A1\u5B8C\u6210"}[r.name]??r.name),e.default.createElement("time",null,ta(r.at))),e.default.createElement("p",null,Ke(r.detail||r.data)||"\u4EFB\u52A1\u72B6\u6001\u5DF2\u66F4\u65B0"))))),e.default.createElement("details",{className:"vf-agents"},e.default.createElement("summary",{className:"vf-section-heading"},e.default.createElement("span",null,e.default.createElement(_,{size:13}),"\u534F\u4F5C\u4E2D\u7684 Agents ",e.default.createElement("b",null,d.activeAgents?.length??0)),e.default.createElement("span",{className:"vf-muted"},d.environment&&d.environment.status!=="idle"?`Docker: ${d.environment.status==="ready"?d.environment.endpoints?.[0]??"\u5C31\u7EEA":oa[d.environment.status]??d.environment.status} \xB7 `:"","Workers"," ",d.activeAgents?.filter(r=>r.role==="worker").length??0," ","/ ",d.workerLimit===null?"\u221E":d.workerLimit??3)),e.default.createElement("div",{className:"vf-agent-items"},d.activeAgents?.map(r=>e.default.createElement("button",{key:r.key,disabled:!r.intentId,title:r.role==="builder"?"Builder \u6B63\u5728\u9694\u79BB Docker \u5BB9\u5668\u4E2D\u6784\u5EFA\u5E76\u542F\u52A8\u9776\u673A":r.role==="verifier"?d.findings.find(G=>G.id===r.intentId)?.title??"Verifier \u6B63\u5728\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":r.intentId?d.intents.find(G=>G.id===r.intentId)?.summary??r.label:"Planner \u8D1F\u8D23\u89C4\u5212\u4E0E\u6D3E\u53D1\u610F\u56FE",onClick:()=>{r.intentId&&(L(r.intentId),p("chain"))}},e.default.createElement("span",{className:`vf-agent-icon ${r.role}`},r.role==="planner"?e.default.createElement(se,{size:13}):r.role==="builder"?e.default.createElement(_,{size:13}):r.role==="verifier"?e.default.createElement(re,{size:13}):e.default.createElement(ie,{size:13})),e.default.createElement("span",null,e.default.createElement("strong",null,r.label||r.role),e.default.createElement("small",null,r.role==="planner"?"\u89C4\u5212\u4E0E\u6D3E\u53D1":r.role==="builder"?"Docker \u9776\u673A\u73AF\u5883\u6784\u5EFA":r.role==="verifier"?d.findings.find(G=>G.id===r.intentId)?.title??"\u72EC\u7ACB\u590D\u6838\u5019\u9009\u6F0F\u6D1E":d.intents.find(G=>G.id===r.intentId)?.summary??"\u6267\u884C\u63A2\u7D22\u610F\u56FE")),e.default.createElement("span",{className:"vf-live-dot"}))),!d.activeAgents?.length&&e.default.createElement("p",{className:"vf-muted"},"\u5F53\u524D\u6CA1\u6709\u8FD0\u884C\u4E2D\u7684 Agent")))):e.default.createElement(Ce,{title:c?"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4EFB\u52A1":"\u63A2\u7D22\u4ECE\u4E00\u4E2A\u76EE\u6807\u5F00\u59CB",detail:c?"\u68C0\u67E5\u63D2\u4EF6\u670D\u52A1\u540E\u70B9\u51FB\u91CD\u8BD5\u3002":"\u5728 DSH \u7684\u6F0F\u6D1E\u6316\u6398\u6A21\u5F0F\u4E2D\u521B\u5EFA\u4EFB\u52A1\uFF0C\u610F\u56FE\u94FE\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002"})),q&&e.default.createElement(Ia,{key:`${i}:${q.id}`,source:a,taskId:i,finding:q,onClose:()=>E(null)}),e.default.createElement("footer",{className:"vf-footer"},e.default.createElement("span",null,e.default.createElement("span",{className:`vf-live-dot ${c?"offline":""}`}),a.kind==="demo"?"\u6F14\u793A\u6570\u636E \xB7 \u4E0D\u6267\u884C\u626B\u63CF":c?"\u540C\u6B65\u4E2D\u65AD":`\u6700\u540E\u540C\u6B65 ${ta(k)}`),e.default.createElement("span",null,d?.totals?.evidence??0," \u4EFD\u8BC1\u636E ",e.default.createElement(oe,{size:11})))):null}async function Ze(a,t){let l=await fetch(a,{signal:t,cache:"no-store"}),f=await l.json();if(!l.ok)throw new Error(f.error||`HTTP ${l.status}`);return f}var Sa={kind:"live",async models(a){return Ze("/vulfinder/api/models",a)},async configureRoleModels(a,t){let l=await fetch("/vulfinder/api/role-models",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},roleModels:t,saveDefault:!0})}),f=await l.json();if(!l.ok)throw new Error(f.error||`HTTP ${l.status}`);if(!f||typeof f.defaultRoleModels!="object"||typeof f.roleModels!="object")throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u89D2\u8272\u6A21\u578B\u914D\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return f},async configureWorkers(a,t){let l=await fetch("/vulfinder/api/config",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...a?{taskId:a}:{},workerLimit:t,saveDefault:!0})}),f=await l.json();if(!l.ok)throw new Error(f.error||`HTTP ${l.status}`);if(!Object.hasOwn(f,"defaultWorkerLimit")||f.defaultWorkerLimit!==t||f.workerLimit!==t)throw new Error("Harness \u5C1A\u672A\u52A0\u8F7D\u65B0\u7248\u5E76\u53D1\u8BBE\u7F6E\u63A5\u53E3\uFF0C\u8BF7\u91CD\u542F\u540E\u518D\u4FDD\u5B58\u3002");return f},async cancel(a){let t=await fetch("/vulfinder/api/cancel",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({taskId:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l},async report(a,t,l){let f=new URLSearchParams({taskId:a,findingId:t}),i=await fetch(`/vulfinder/api/report?${f}`,{signal:l,cache:"no-store"});if(!i.ok){let n=await i.json();throw new Error(n.error||`HTTP ${i.status}`)}return i.text()},async tasks(a){return(await Ze("/vulfinder/api/tasks",a)).tasks??[]},state(a,t){return Ze(`/vulfinder/api/state?taskId=${encodeURIComponent(a)}`,t)},settings(a){return Ze("/vulfinder/api/settings",a)},async saveSettings(a){let t=await fetch("/vulfinder/api/settings",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({storageDir:a})}),l=await t.json();if(!t.ok)throw new Error(l.error||`HTTP ${t.status}`);return l}};var X=ee(require("react"),1),Na=()=>{};function ka({service:a,hostProps:t,active:l}){let f=(0,X.useCallback)(d=>a.subscribe?.(d)??(()=>{}),[a]),i=(0,X.useCallback)(()=>a.getTab?.("subagent"),[a]),n=(0,X.useSyncExternalStore)(f,i,Na);return n?.component?!t.ctx||!t.store||!t.scope?.sessionId?X.default.createElement("div",{className:"vf-empty"},X.default.createElement("strong",null,"\u5F53\u524D\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u5C1A\u672A\u5C31\u7EEA"),X.default.createElement("p",null,"Agent\u4F1A\u8BDD\u6CBF\u7528 Harness \u5F53\u524D\u4F1A\u8BDD\u7684\u4EFB\u52A1\u7BA1\u7406\u89C6\u56FE\u3002")):X.default.createElement("div",{className:"vf-native-surface"},X.default.createElement(n.component,{...t,visible:l})):X.default.createElement("div",{className:"vf-empty"},X.default.createElement("strong",null,"\u4EFB\u52A1\u7BA1\u7406\u7EC4\u4EF6\u5C1A\u672A\u5C31\u7EEA"),X.default.createElement("p",null,"\u8BF7\u786E\u8BA4 Harness \u7684 Better Sidebar \u5DF2\u52A0\u8F7D\u201C\u4EFB\u52A1\u7BA1\u7406\u201D\u529F\u80FD\u3002"))}var ba=`.vf-console {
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
`;var wa=`/* Compact sidebar: the canvas consumes the remaining space. */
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
`;var Wa="dsh-vulfinder-client",Va=["slots"];function Ra(a){let t=l=>{let f=l?.betterSidebar??a.get?.("betterSidebar");if(!f?.registerTab)return;let i=f.registerTab({id:"vulfinder:console",title:"\u6F0F\u6D1E\u63A7\u5236\u53F0",description:"\u8FFD\u8E2A\u610F\u56FE\u3001\u4E8B\u5B9E\u4E0E\u6F0F\u6D1E\u53D1\u73B0\u7684\u63A2\u7D22\u94FE\u8DEF",order:35,single:!0,icon:n=>Le.default.createElement(pe,{size:n}),component:n=>Le.default.createElement(Le.default.Fragment,null,Le.default.createElement("style",null,ba+wa),Le.default.createElement(Ca,{source:Sa,visible:n?.visible!==!1,renderAgentSessions:d=>Le.default.createElement(ka,{service:f,hostProps:n,active:d})}))});a.effect&&i&&a.effect(()=>i,"vulfinder console tab")};a.inject?a.inject(["betterSidebar"],t):t(a)}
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
lucide-react/dist/esm/icons/shield.js:
lucide-react/dist/esm/icons/sliders-horizontal.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/square-activity.js:
lucide-react/dist/esm/icons/square.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/target.js:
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
