// Bounded local observations of the actual current Node implementations.
// No external probes, remote publishing, real credentials or production data.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const root = path.resolve(process.argv[2]);
const cli = path.resolve(process.argv[3]);
const { MonitorBotClient } = await import(pathToFileURL(path.join(root, 'client.js')));
const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'cstate-runtime-observation-'));
const token = randomBytes(32).toString('hex');
const listener = net.createServer();
listener.listen(0, '127.0.0.1');
await once(listener, 'listening');
const port = listener.address().port;
await new Promise(resolve => listener.close(resolve));
await fs.mkdir(path.join(temp, 'site'));
const started = performance.now();
const service = spawn(process.execPath, ['index.js'], { cwd: root, env: {
  ...process.env, MONITORBOT_API_ENABLED: 'true', MONITORBOT_API_HOST: '127.0.0.1',
  MONITORBOT_API_PORT: String(port), MONITORBOT_API_TOKEN: token, MONITORBOT_API_TOKENS: '',
  MONITORBOT_INBOUND_HOOKS: '[]', MONITORBOT_OUTBOUND_HOOKS: '[]',
  MONITORBOT_STATE_DIR: path.join(temp,'state'), RUNNING_METHOD:'server',
  TESTMODE:'false', DEPLOYMENT_METHOD:'local', LOCAL_CSTATE_PATH:path.join(temp,'site'),
}, stdio:['ignore','pipe','pipe'] });
function percentiles(values) {
  values.sort((a,b)=>a-b);
  return { samples:values.length, p50_ms:+values[Math.floor(values.length*.5)].toFixed(2), p95_ms:+values[Math.min(values.length-1,Math.floor(values.length*.95))].toFixed(2) };
}
try {
  await new Promise((resolve,reject) => {
    const timeout=setTimeout(()=>reject(new Error('startup timeout')),10000);
    service.once('error',reject);
    service.once('exit',code=>{clearTimeout(timeout);reject(new Error(`service exited ${code}`));});
    service.stdout.on('data',chunk=>{if(String(chunk).includes('API listening')){clearTimeout(timeout);resolve();}});
    service.stderr.on('data',()=>{});
  });
  const startup_ms=+(performance.now()-started).toFixed(2);
  const client=new MonitorBotClient({url:`http://127.0.0.1:${port}/`,token});
  for(let i=0;i<3;i++) await client.status();
  const status=[];
  for(let i=0;i<40;i++){const t=performance.now();await client.status();status.push(performance.now()-t);}
  const writes=[];
  for(let i=0;i<10;i++){
    const t=performance.now();
    await client.create({id:`sample-${i}`,recordType:'experiment',title:`Local runtime observation ${i}`,date:'2026-10-25T12:00:00Z',body:'Local fixture only.'},{requestId:`sample-${i}`});
    writes.push(performance.now()-t);
  }
  const rss_kib=Number(execFileSync('/bin/ps',['-o','rss=','-p',String(service.pid)],{encoding:'utf8'}).trim());
  const help=[];
  for(let i=0;i<7;i++){
    const t=performance.now();
    const result=spawnSync(process.execPath,[path.join(cli,'bin/cstate.js'),'--help'],{encoding:'utf8',timeout:10000});
    if(result.status!==0)throw new Error('CLI help failed');
    help.push(performance.now()-t);
  }
  console.log(JSON.stringify({observed_at:new Date().toISOString(),node:process.version,os:`${os.platform()} ${os.arch()}`,cpu:os.cpus()[0]?.model,monitorbot:{startup_ms,rss_mib:+(rss_kib/1024).toFixed(2),status:percentiles(status),local_record_creates:percentiles(writes)},cli_help:percentiles(help),limits:'Single developer Mac; warm filesystem and localhost; no external probes, upstream Git, large state, concurrent load or Go comparison. Not a capacity or production latency benchmark.'},null,2));
} finally {
  if(service.exitCode===null){const ended=once(service,'exit');service.kill('SIGTERM');await ended;}
  await fs.rm(temp,{recursive:true,force:true});
}
