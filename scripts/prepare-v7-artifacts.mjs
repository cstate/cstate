// Prepare local review artifacts from current source, including uncommitted work.
// Never changes tags, runs publishing commands or bundles private operator state.
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url)),output=path.resolve(process.argv[2] || path.join(os.tmpdir(),'cstate-v7-artifacts'));
if(fs.existsSync(output)&&fs.readdirSync(output).length)throw Error('Choose an empty output directory. Existing artifacts are never overwritten.');fs.mkdirSync(output,{recursive:true});
const run=(program,args,cwd)=>execFileSync(program,args,{cwd,encoding:'utf8',timeout:120000,stdio:['ignore','pipe','pipe']});
const digest=value=>createHash('sha256').update(value).digest('hex');
const provenance=directory=>({branch:run('git',['branch','--show-current'],directory).trim(),head:run('git',['rev-parse','HEAD'],directory).trim(),dirty:!!run('git',['status','--porcelain'],directory).trim()});
const manifest={channel:'local-development',createdAt:new Date().toISOString(),published:false,publicAPI:'2.1',artifacts:[]};
const sourcePaths=['archetypes','data','assets','exampleSite','i18n','images','layouts','static','test/fixtures','plans/006-v7-local-completion.md','plans/006-v7-local-results.md','scripts','theme.toml','README.md','documentation.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','LICENSE.md','LICENSE','changelog.md','v7-compatibility.json','Dockerfile','docker','container','.dockerignore'].filter(p=>fs.existsSync(path.join(root,p)));
run('tar',['--exclude=node_modules','--exclude=public','--exclude=resources','--exclude=.hugo_build.lock','-czf',path.join(output,'cstate-v7-source.tar.gz'),...sourcePaths],root);
manifest.artifacts.push({name:'cstate-v7-source.tar.gz',project:'theme',source:provenance(root),description:'Current reviewed source; excludes user research, local secrets and generated output.'});
// CSTATE_EXTRA_PROJECTS adds further companion directories, comma-separated.
const extra=(process.env.CSTATE_EXTRA_PROJECTS||'').split(',').map(v=>v.trim()).filter(Boolean);
for(const project of ['monitorbot','cstate-cli','html-embed',...extra]){
 const directory=path.resolve(root,'../cstate-extra',project);if(!fs.existsSync(path.join(directory,'package.json')))throw Error('Missing companion '+project);
 const [packed]=JSON.parse(run(process.platform==='win32'?'npm.cmd':'npm',['pack','--json','--ignore-scripts','--pack-destination',output],directory));
 const files=packed.files.map(f=>f.path);if(files.some(p=>/(^|\/)(?:\.env|api-state\.json|incident_state\.json|node_modules|\.monitorbot)(?:\/|$)/.test(p)))throw Error('Unexpected private/runtime path in '+project);
 manifest.artifacts.push({name:packed.filename,project,version:packed.version,source:provenance(directory),files});
}
for(const artifact of manifest.artifacts){const bytes=fs.readFileSync(path.join(output,artifact.name));artifact.sha256=digest(bytes);artifact.bytes=bytes.length;}
fs.writeFileSync(path.join(output,'local-builds.json'),JSON.stringify(manifest,null,2)+'\n');
const sums=manifest.artifacts.map(a=>a.sha256+'  '+a.name);sums.push(digest(fs.readFileSync(path.join(output,'local-builds.json')))+'  local-builds.json');fs.writeFileSync(path.join(output,'SHA256SUMS'),sums.join('\n')+'\n');
console.log('Prepared '+manifest.artifacts.length+' local source/npm artifacts with checksums in '+output+'. No release or package was published.');
