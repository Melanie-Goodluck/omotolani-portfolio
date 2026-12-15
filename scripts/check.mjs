import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
let count=0;
async function walk(dir){for(const item of await readdir(dir,{withFileTypes:true})){
 const file=path.join(dir,item.name);if(item.isDirectory()){await walk(file);continue;}
 if(!file.endsWith('.html'))continue;
 const html=await readFile(file,'utf8');
 if(html.includes('{{')||html.includes('chatgpt.site'))throw new Error(`Unresolved link or old hosting reference: ${file}`);
 for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const url=match[1];if(/^(https?:|mailto:)/.test(url))continue;
  const [pathname,fragment]=url.split('#');let target=pathname?path.join('dist',pathname):file;
  let info=await stat(target);if(info.isDirectory())target=path.join(target,'index.html');
  await stat(target);count++;
  if(fragment&&target.endsWith('.html')&&!(await readFile(target,'utf8')).includes(`id="${fragment}"`))throw new Error(`Missing anchor ${url}`);
 }
}}
await walk('dist');console.log(`Passed: ${count} local links and assets; no OpenAI hosting references.`);
