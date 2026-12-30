const configs = import.meta.glob('../content/**/index.js', {eager:true,import:'default'})
const articles = import.meta.glob('../content/**/article.json', {eager:true,import:'default'})
const assets = import.meta.glob('../content/**/images/*.{webp,jpg,jpeg,png,avif}', {eager:true,query:'?url',import:'default'})
const all = Object.entries(configs).map(([file,entry])=>{
 const folder=file.slice(0,-'index.js'.length)
 const resolve=img=>({...img,url:assets[folder+'images/'+img.file]})
 return {...entry,sections:articles[folder+'article.json'],cover:entry.cover&&resolve(entry.cover),evidence:(entry.evidence||[]).map(resolve)}
}).sort((a,b)=>(a.order??999)-(b.order??999)||a.slug.localeCompare(b.slug))
export const projects=all.filter(p=>p.group)
export const topics=all.filter(p=>!p.group)
export const resumeAvailable=__RESUME_AVAILABLE__
export const portraitAvailable=__PORTRAIT_AVAILABLE__
