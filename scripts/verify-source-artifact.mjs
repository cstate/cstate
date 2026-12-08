import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';import {createHash} from 'node:crypto';
const artifacts=path.resolve(process.argv[2]),temporary=fs.mkdtempSync(path.join(os.tmpdir(),'cstate-source-'));
try{
 for(const line of fs.readFileSync(path.join(artifacts,'SHA256SUMS'),'utf8').trim().split('\n')){const [expected,file]=line.split(/\s{2}/);assert.equal(createHash('sha256').update(fs.readFileSync(path.join(artifacts,file))).digest('hex'),expected,file+' checksum mismatch');}
 const source=path.join(temporary,'cstate'),output=path.join(temporary,'public');fs.mkdirSync(source);execFileSync('tar',['-xzf',path.join(artifacts,'cstate-v7-source.tar.gz'),'-C',source]);
 for(const file of ['data/record_sections.yml','documentation.md','static/cstate-status-tool.mjs','static/cstate-subscribe.mjs','test/fixtures/v7-index.json'])assert.ok(fs.existsSync(path.join(source,file)),file+' missing from source archive');
 assert.ok(!fs.existsSync(path.join(source,'research')));assert.ok(!fs.existsSync(path.join(source,'.git')));
 execFileSync(process.env.HUGO_BINARY || 'hugo',['--source',path.join(source,'exampleSite'),'--themesDir',temporary,'--theme','cstate','--baseURL','https://status.example.test/subdir/','--destination',output],{stdio:'pipe',timeout:60000});
 for(const name of ['verify-record-sections','verify-v7-contract','verify-static-output'])execFileSync(process.execPath,[path.join(source,'scripts',name+'.mjs'),output],{cwd:source,env:{...process.env,CSTATE_BUILD_DIR:output},stdio:'pipe',timeout:60000});
 console.log('PASS prepared source archive: all checksums, required data/docs/runtime modules, no research/Git state, fresh subdirectory Hugo build and generated-record/API/JSON/XML/calendar/JS checks.');
}finally{fs.rmSync(temporary,{recursive:true,force:true});}
