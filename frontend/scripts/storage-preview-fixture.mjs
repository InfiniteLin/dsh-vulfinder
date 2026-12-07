import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {mkdtemp, mkdir, writeFile, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {TaskStore} from '../../src/store.mjs';
import {createVulfinderHttpHandler} from '../../src/http.mjs';

const temp = await mkdtemp(path.join(os.tmpdir(), 'vulfinder-ui-settings-'));
const base = path.join(temp, 'profile', '.vulfinder');
const store = await TaskStore.create(base, {taskId:'settings-fixture',goal:'存储路径设置验收',scope:['http://127.0.0.1']});
await store.append({type:'task_patch',payload:{patch:{status:'paused'}}});
await store.close();
const handler = createVulfinderHttpHandler({dir:base});
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/__fixture_shutdown') {
    res.end('stopping');
    setImmediate(() => void close());
    return;
  }
  void handler(req, res);
});
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
const url = `http://127.0.0.1:${server.address().port}/vulfinder/app`;
const output = fileURLToPath(new URL('../output/playwright/storage-fixture.json',import.meta.url));
await mkdir(path.dirname(output),{recursive:true});
await writeFile(output,JSON.stringify({url,temp,base}));
console.log(url);
let closing = false;
async function close() {
  if (closing) return;
  closing = true;
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
  if (path.dirname(path.resolve(temp)) !== path.resolve(os.tmpdir())) throw new Error('Unexpected cleanup target');
  await rm(temp,{recursive:true,force:true});
  process.exit(0);
}
process.stdin.on('data',chunk=>{if(String(chunk).includes('stop')) void close();});
process.on('SIGINT',()=>void close());
