import {existsSync} from 'node:fs'
import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {base} from './scripts/config.mjs'
export default defineConfig({base,plugins:[vue()],define:{__RESUME_AVAILABLE__:existsSync('public/files/brian-resume.pdf'),__PORTRAIT_AVAILABLE__:existsSync('public/portrait.webp')}})
