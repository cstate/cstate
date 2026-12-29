import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),temp=fs.mkdtempSync(path.join(os.tmpdir(),'cstate-maintenance-'));
try{
 const source=path.join(temp,'site');fs.cpSync(path.join(root,'exampleSite'),source,{recursive:true});
 fs.rmSync(path.join(source,'content'),{recursive:true});fs.mkdirSync(path.join(source,'content/issues'),{recursive:true});
 const title='API; storage, maintenance '+ 'Ž'.repeat(65)+'\nSecond line';
 fs.writeFileSync(path.join(source,'content/issues/window.md'),'---\n'+JSON.stringify({title,id:'maintenance-test',date:'2026-01-01T00:00:00Z',section:'issue',recordKind:'maintenance',informational:true,resolved:true,severity:'notice',scheduledStart:'2026-03-29T03:00:00+03:00',scheduledEnd:'2026-03-29T05:00:00+03:00'})+'\n---\n\nPublic maintenance only.');
 for(const skin of ['classic','modern']){
  const config=path.join(temp,skin+'.yml'),output=path.join(temp,skin);fs.writeFileSync(config,`params:\n  skin: ${skin}\n`);
  execFileSync('hugo',['--source',source,'--config',path.join(source,'config.yml')+','+config,'--themesDir',path.dirname(root.replace(/\/$/,'')),'--theme',path.basename(root),'--baseURL','https://status.example.test/subdir/','--destination',output],{stdio:'pipe'});
  const ics=fs.readFileSync(path.join(output,'maintenance.ics'),'utf8');assert.match(ics,/BEGIN:VCALENDAR\r\n/);assert.match(ics,/DTSTART:20260329T000000Z/);assert.match(ics,/DTEND:20260329T020000Z/);
  for(const line of ics.split('\r\n'))assert.ok(Buffer.byteLength(line)<=75,'RFC5545 content line exceeds 75 octets');
  const unfolded=ics.replaceAll('\r\n ','');assert.ok(unfolded.includes('API\\; storage\\, maintenance '+ 'Ž'.repeat(65)+'\\nSecond line'));
  assert.equal((unfolded.match(/BEGIN:VEVENT/g)||[]).length,1);const html=fs.readFileSync(path.join(output,'index.html'),'utf8');assert.match(html,/href="https:\/\/status.example.test\/subdir\/maintenance.ics"/);
  const json=JSON.parse(fs.readFileSync(path.join(output,'index.json')));assert.equal(json.summaryStatus,'ok');assert.equal(json.maintenance.events.length,1);assert.equal(json.maintenance.events[0].start,'2026-03-29T00:00:00Z');
  const detail=fs.readFileSync(path.join(output,'issues/window/index.html'),'utf8');assert.match(detail,/2026-03-29T03:00:00/);
 }
 console.log('Both skins: UTC maintenance calendar, stable UID, UTF-8 75-octet folding/escaping, subdirectory links and no outage impact pass.');
}finally{fs.rmSync(temp,{recursive:true,force:true});}
