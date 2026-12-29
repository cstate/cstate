import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),temp=fs.mkdtempSync(path.join(os.tmpdir(),'upstream-build-'));
try{
 const source=path.join(temp,'site');fs.cpSync(path.join(root,'exampleSite'),source,{recursive:true});fs.rmSync(path.join(source,'content'),{recursive:true});fs.mkdirSync(path.join(source,'content'),{recursive:true});fs.mkdirSync(path.join(source,'data/monitorbot'),{recursive:true});
 const fresh=new Date().toISOString(),base={url:'https://status.provider.example.test/',observedAt:fresh,maxAgeSeconds:3600,source:'Provider',public:true};
 fs.writeFileSync(path.join(source,'data/upstreams.json'),JSON.stringify({schemaVersion:1,components:[{...base,id:'api',name:'Provider API',status:'down',privateToken:'must-not-export'},{...base,id:'stale',name:'Old observation',status:'ok',observedAt:'2020-01-01T00:00:00Z'},{...base,id:'private',name:'Private snapshot',status:'down',public:false}]}));
 fs.writeFileSync(path.join(source,'data/monitorbot/upstreams.json'),JSON.stringify({schemaVersion:1,components:[{...base,id:'api',name:'Generated overwritten',status:'ok'}]}));
 for(const skin of ['modern','classic'])for(const enabled of [false,true]){
  const config=path.join(temp,`${skin}-${enabled}.yml`),output=path.join(temp,`${skin}-${enabled}`);fs.writeFileSync(config,`params:\n  skin: ${skin}\n  upstreamComponents: ${enabled}\n`);
  execFileSync('hugo',['--source',source,'--config',path.join(source,'config.yml')+','+config,'--themesDir',path.dirname(root.replace(/\/$/,'')),'--theme',path.basename(root),'--baseURL','https://status.example.test/subdir/','--destination',output],{stdio:'pipe'});
  const json=JSON.parse(fs.readFileSync(path.join(output,'index.json'))),html=fs.readFileSync(path.join(output,'index.html'),'utf8');assert.equal(json.summaryStatus,'ok');assert.doesNotMatch(JSON.stringify(json),/must-not-export|privateToken/);
  assert.equal(json.upstreams.components.length,enabled?2:0);assert.equal(html.includes('id="upstream-services-title"'),enabled);
  if(enabled){assert.equal(json.upstreams.components.find(c=>c.id==='api').status,'down');assert.equal(json.upstreams.components.find(c=>c.id==='stale').status,'unknown');assert.doesNotMatch(html,/Generated overwritten|Private snapshot/);assert.match(html,/status.provider.example.test/);assert.match(html,/>Down</);assert.match(html,/>Unknown</);assert.doesNotMatch(html,/<script[^>]*src="https:\/\/status.provider/);}
 }
 console.log('Upstreams: both skins, default-off, manual precedence, public allowlist, stale unknown, no runtime fetch and no own-system outage impact pass.');
}finally{fs.rmSync(temp,{recursive:true,force:true});}
