import {existsSync,readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {load} from './content.mjs'
import {base,origin} from './config.mjs'
const entries=await load()
const title='BRIAN｜雲端工程與互動設計'
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const index='read/index.html', path=p=>`read${p.route}/index.html`
function put(name,body){const out=join('dist',name);mkdirSync(dirname(out),{recursive:true});writeFileSync(out,body)}
function head(name,description,url,type){const full=origin&&origin+base+url;return `<title>${esc(name)}</title><meta name="description" content="${esc(description)}"><meta property="og:type" content="${type}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(description)}">${full?`<link rel="canonical" href="${esc(full)}"><meta property="og:url" content="${esc(full)}">`:''}`}
function html(name,description,url,body,type='website',schema=''){return `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${head(name,description,url,type)}${schema}<link rel="icon" href="${base}mark.svg" type="image/svg+xml"><link rel="stylesheet" href="${base}read/site.css"><body><header class="wrap top"><a class="brand" href="${base}#/">BRIAN</a><a class="button" href="${base}${index}">文章索引</a></header><main class="wrap">${body}</main></body></html>`}
put('read/site.css',readFileSync('src/styles.css','utf8'))
const listing=entries.map(p=>`<li><a class="text-link" href="${base}${path(p)}">${esc(p.title)}</a></li>`).join('')
put(index,html('文章索引｜BRIAN','不需 JavaScript 的作品與技術分享文章索引。',index,`<section class="band"><h1>文章索引</h1><ul>${listing}</ul></section>`))
for(const p of entries){
 const photos=p.evidence.map(im=>{const dest=`read/media${p.route}/${im.file}`;mkdirSync(dirname(join('dist',dest)),{recursive:true});copyFileSync(join(p.folder,'images',im.file),join('dist',dest));return `<figure><img src="${base}${dest}" width="${im.width}" height="${im.height}" alt="${esc(im.alt)}" loading="lazy">${im.caption?`<figcaption>${esc(im.caption)}</figcaption>`:''}</figure>`}).join('')
 const sections=p.sections.map(s=>`<section class="article-section"><h2>${esc(s.title)}</h2>${s.text.split(/\n\n+/).map(t=>`<p>${esc(t)}</p>`).join('')}</section>`).join('')
 const schema=JSON.stringify({'@context':'https://schema.org','@type':p.group?'CreativeWork':'Article',name:p.title,description:p.summary,inLanguage:'zh-Hant',author:{'@type':'Person',name:'BRIAN'},...(origin?{url:origin+base+path(p)}:{})}).replaceAll('<','\\u003c')
 put(path(p),html(`${p.title}｜BRIAN`,p.summary,path(p),`<article class="band"><p class="eyebrow">BRIAN / 文章閱讀版</p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>${sections}${photos?`<section class="evidence"><h2>作品照片與證據</h2>${photos}</section>`:''}<div class="actions compact"><a class="button primary" href="${base}#${p.route}">開啟互動版</a>${existsSync('dist/files/brian-resume.pdf')?`<a class="button" href="${base}files/brian-resume.pdf" download>下載履歷 PDF</a>`:''}</div></article>`,p.group?'article':'article',`<script type="application/ld+json">${schema}</script>`))
}
let home=readFileSync('dist/index.html','utf8').replace('閱讀純 HTML 文章索引</a>','閱讀純 HTML 文章索引</a><ul>'+listing+'</ul>')
if(origin){home=home.replace('</head>',`<link rel="canonical" href="${esc(origin+base)}"><meta property="og:url" content="${esc(origin+base)}"><meta property="og:description" content="雲端工程、Jobli 與互動設計作品集。"></head>`);put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['',index,...entries.map(path)].map(p=>`<url><loc>${esc(origin+base+p)}</loc></url>`).join('')}</urlset>`)}
put('index.html',home)
put('404.html',html('找不到這個頁面｜BRIAN','請從作品索引選擇頁面。','404.html',`<section class="band"><h1>找不到這個頁面</h1><a class="button" href="${base}#/projects">回作品展間</a></section>`))
put('robots.txt',`User-agent: *\nAllow: /\n${origin?'Sitemap: '+origin+base+'sitemap.xml\n':''}`)
console.log(`Generated ${entries.length} readable HTML articles`)
