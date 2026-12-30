import { readdirSync,readFileSync,statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
const dirs=p=>readdirSync(p,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort()
const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const image=/^[a-zA-Z0-9_-]+\.(webp|jpe?g|png|avif)$/
const nonempty=x=>typeof x==='string'&&!!x.trim()
export async function load(){
 const folders=[]
 for(const g of dirs('src/content/projects')){if(!['personal','work','life'].includes(g))throw Error(`Unknown group ${g}`);for(const s of dirs(`src/content/projects/${g}`))folders.push([`src/content/projects/${g}/${s}`,g,s])}
 for(const s of dirs('src/content/topics'))folders.push([`src/content/topics/${s}`,null,s])
 const entries=[]
 for(const [folder,group,s] of folders){
  const {default:p}=await import(pathToFileURL(join(process.cwd(),folder,'index.js')))
  const sections=JSON.parse(readFileSync(join(folder,'article.json'),'utf8'))
  if(!slug.test(s)||p.slug!==s||(p.group??null)!==group||!nonempty(p.title)||!nonempty(p.summary)||!Array.isArray(p.tags)||!p.tags.every(nonempty))throw Error(`Invalid article metadata: ${folder}`)
  if(!Array.isArray(sections)||!sections.length||!sections.every(x=>nonempty(x.title)&&nonempty(x.text)))throw Error(`Invalid paragraphs: ${folder}/article.json`)
  if(!Array.isArray(p.evidence))throw Error(`evidence must be an array: ${folder}`)
  const seen=new Set(); for(const im of p.evidence){if(seen.has(im.file))throw Error(`Duplicate evidence: ${folder}`);seen.add(im.file)}
  for(const im of [p.cover,...p.evidence].filter(Boolean)){
   if(!image.test(im.file)||!nonempty(im.alt)||![im.width,im.height].every(n=>Number.isInteger(n)&&n>0)||!statSync(join(folder,'images',im.file),{throwIfNoEntry:false})?.isFile())throw Error(`Missing image or invalid dimensions/alt: ${folder}/images/${im.file}`)
  }
  entries.push({...p,sections,folder,route:group?`/projects/${group}/${s}`:`/lab/${s}`})
 }
 for(const entry of entries)for(const ref of entry.related??[])if(!entries.some(p=>p.group&&p.slug===ref))throw Error(`Missing related project ${ref}`)
 return entries.sort((a,b)=>(a.order??999)-(b.order??999)||a.route.localeCompare(b.route))
}
