import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {base,origin} from './config.mjs'
import {load} from './content.mjs'
const read=p=>readFileSync(`dist/${p}`,'utf8')
const index=read('read/index.html')
for(const p of await load()){
 const path=`read${p.route}/index.html`,html=read(path)
 assert(index.includes(base+path),`Missing index entry: ${path}`)
 assert(html.includes(`<h1>`)&&html.includes('application/ld+json')&&html.includes(base+'#'+p.route),path)
 if(origin)assert(html.includes(origin+base+path),`Missing canonical: ${path}`)
 for(const img of p.evidence)assert(existsSync(`dist/read/media${p.route}/${img.file}`))
}
assert(read('index.html').includes(base+'read/index.html'))
assert(read('404.html').includes(base+'#/projects'))
if(existsSync('public/files/brian-resume.pdf'))assert(readFileSync('dist/files/brian-resume.pdf').subarray(0,5).toString()==='%PDF-')
if(origin)assert(read('sitemap.xml').includes(origin+base+'read/index.html'))
console.log('Production files verified')
