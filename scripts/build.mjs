import {cp,readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import path from 'node:path';
const config=JSON.parse(await readFile('project-links.json','utf8'));
const siteUrl=(process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'')).replace(/\/$/,'');
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
async function processDir(dir){for(const item of await readdir(dir,{withFileTypes:true})){
 const file=path.join(dir,item.name);if(item.isDirectory()){await processDir(file);continue;}
 if(!item.name.endsWith('.html'))continue;
 let html=await readFile(file,'utf8');
 for(const [key,value] of Object.entries(config)){
  if(!value){
   if(key!=='insightflowLive')throw new Error(`Missing project URL: ${key}`);
   html=html.replace(/<a\b[^>]*href="\{\{insightflowLive\}\}"[^>]*>[\s\S]*?<\/a>/g,'');
   continue;
  }
  if(!/^https:\/\//.test(value))throw new Error(`Project URL must use HTTPS: ${key}`);
  html=html.replaceAll('{{'+key+'}}',value.replaceAll('&','&amp;').replaceAll('"','&quot;'));
 }
 const page='/'+path.relative('dist',file).split(path.sep).join('/').replace(/index\.html$/,'');
 const metadata=siteUrl?`<link rel="canonical" href="${siteUrl}${page}"><meta property="og:url" content="${siteUrl}${page}"><meta property="og:image" content="${siteUrl}/assets/social-card.png">`:'';
 html=html.replace('<!-- SITE_METADATA -->',metadata);await writeFile(file,html);
}}
await processDir('dist');
const pages=['/','/projects/insightflow/','/projects/resolvedesk/','/projects/greencart/','/projects/muistream/'];
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\n'+(siteUrl?'Sitemap: '+siteUrl+'/sitemap.xml\n':''));
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+(siteUrl?pages.map(p=>'<url><loc>'+siteUrl+p+'</loc></url>').join(''):'')+'</urlset>');
console.log('Portfolio built in dist/.');
if(!config.insightflowLive)console.warn('InsightFlow live URL is not configured yet. Add it to project-links.json; the live-app button will then appear.');
