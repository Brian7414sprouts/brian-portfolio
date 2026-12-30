import {load} from './content.mjs'
import {existsSync,readFileSync} from 'node:fs'
const entries=await load()
for(const s of ['cloud-native','cloud-migration','ai-enablement'])if(!entries.some(p=>p.group==='work'&&p.slug===s))throw Error(`Timeline target missing: ${s}`)
const pdf='public/files/brian-resume.pdf'
if(existsSync(pdf)&&readFileSync(pdf).subarray(0,5).toString()!=='%PDF-')throw Error('Invalid resume PDF')
console.log(`Content verified: ${entries.length} articles`)
