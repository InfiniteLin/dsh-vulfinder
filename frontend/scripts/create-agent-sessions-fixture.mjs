import {mkdir,writeFile} from 'node:fs/promises';
const output = new URL('../output/playwright/agent-sessions-harness.html',import.meta.url);
await mkdir(new URL('../output/playwright/',import.meta.url),{recursive:true});
await writeFile(output,`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>html,body,#root{height:100%;margin:0}.native-test-button{background:rgb(11,90,160);border:2px solid rgb(20,80,120);color:white;padding:8px;font-size:16px}.native-test{height:100%;width:100%;box-sizing:border-box;padding:20px}</style></head><body><div id="root"></div><script type="module">
import React from 'react';
import {createRoot} from 'react-dom/client';
import {demoSource} from '/src/data.ts';
const realFetch=window.fetch;
window.fetch=async (url,options)=>{
  const parsed=new URL(String(url),location.href);
  if(parsed.pathname==='/vulfinder/api/tasks')return Response.json({tasks:await demoSource.tasks()});
  if(parsed.pathname==='/vulfinder/api/state')return Response.json(await demoSource.state(parsed.searchParams.get('taskId')));
  return realFetch(url,options);
};
const listeners=new Set();
const log={props:null,registrations:0,jumped:null,types:[]};
let native,registered,dispose,plugin,hostProps;
const service={registerTab(tab){registered=tab;return()=>{log.disposed=true;}},getTab(id){log.types.push(id);return id==='subagent'?native:undefined;},subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);}};
function NativeFixture(props){
  log.props=props;
  if(props.ctx!==hostProps.ctx||props.store!==hostProps.store||props.scope!==hostProps.scope||props.onSubagentJump!==hostProps.onSubagentJump)throw Error('Host context identity lost');
  const [fold,setFold]=React.useState(false);
  return React.createElement('div',{className:'native-test','data-native-fixture':true},
    React.createElement('p',null,'原组件契约测试桩（非任务管理实现）'),
    React.createElement('span',{'data-session':true},props.scope.sessionId),
    React.createElement('button',{className:'native-test-button',onClick:()=>setFold(!fold)},fold?'已展开':'展开测试状态'),
    React.createElement('button',{onClick:()=>props.onSubagentJump('child-session')},'会话跳转测试'));
}
const root=createRoot(document.getElementById('root'));
hostProps={ctx:{test:true},store:{test:true},scope:{sessionId:'main-session'},tab:{id:'vulfinder-console',type:'vulfinder:console'},visible:true,onSubagentJump(id){log.jumped=id;}};
function render(){root.render(registered.component(hostProps));}
window.__agentTest={log,registerNative(){native={component:NativeFixture};for(const listener of listeners)listener();},removeNative(){native=undefined;for(const listener of listeners)listener();},subscriberCount(){return listeners.size;},setSession(id){hostProps={...hostProps,scope:{sessionId:id}};render();},setVisible(visible){hostProps={...hostProps,visible};render();},unmount(){root.unmount();dispose?.();}};
window.__ModuleLoader__={load(definition){plugin=definition.factory(name=>{if(name!=='react')throw Error('Unexpected dependency '+name);return React;});}};
const script=document.createElement('script');script.src='/dist/sidebar/index.js?test='+Date.now();script.onload=()=>{plugin.apply({inject(_deps,fn){fn({betterSidebar:service});},effect(fn){dispose=fn();}});render();};document.head.append(script);
</script></body></html>`);
console.log('Created output/playwright/agent-sessions-harness.html');
