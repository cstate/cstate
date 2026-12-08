import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import assert from 'node:assert/strict';import vm from 'node:vm';import {execFileSync} from 'node:child_process';
const root=path.resolve(process.argv[2] || process.env.CSTATE_BUILD_DIR || '/tmp/cstate-v7-build'),temporary=fs.mkdtempSync(path.join(os.tmpdir(),'cstate-inline-'));
const counts={json:0,xml:0,calendars:0,scripts:0},xml=[];let serial=0;
function walk(directory){for(const entry of fs.readdirSync(directory,{withFileTypes:true})){const file=path.join(directory,entry.name);if(entry.isDirectory())walk(file);else{
 const extension=path.extname(file),text=/\.(json|xml|atom|svg|ics|html)$/.test(file)?fs.readFileSync(file,'utf8'):null;
 if(extension==='.json'){JSON.parse(text);counts.json++;}
 if(['.xml','.atom','.svg'].includes(extension)){xml.push(file);counts.xml++;}
 if(extension==='.ics'){assert.match(text,/BEGIN:VCALENDAR/);assert.match(text,/END:VCALENDAR/);for(const line of text.split(/\r?\n/))assert.ok(Buffer.byteLength(line)<=75,file+' has an unfolded long calendar line');assert.ok(!/DT(?:START|END):\d{8}T\d{6}(?!Z|\d)/.test(text),'Calendar timestamps must be UTC');counts.calendars++;}
 if(extension==='.html'){
  assert.ok(!text.includes('ZgotmplZ'),file+' contains rejected template output');
  for(const match of text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
   if(/\bsrc\s*=/.test(match[1])||!match[2].trim())continue;
   const type=match[1].match(/\btype=["']([^"']+)/)?.[1] || 'text/javascript';
   if(['application/ld+json','application/json'].includes(type))JSON.parse(match[2]);
   else if(type==='module'){const module=path.join(temporary,++serial+'.mjs');fs.writeFileSync(module,match[2]);execFileSync(process.execPath,['--check',module],{stdio:'pipe'});}
   else if(['text/javascript','application/javascript'].includes(type))new vm.Script(match[2],{filename:file});
   else continue;counts.scripts++;
  }
 }
}}}
try{walk(root);execFileSync('python3',['-c','import sys,xml.etree.ElementTree as ET\nfor p in sys.argv[1:]: ET.parse(p)',...xml],{stdio:'pipe'});console.log(JSON.stringify({directory:root,...counts,valid:true}));}finally{fs.rmSync(temporary,{recursive:true,force:true});}
