<script setup>
import {base,groups,articlePath} from '../data/site.js'
import {projects,topics,portraitAvailable} from '../data/content.js'
import Actions from '../components/Actions.vue'
import Card from '../components/Card.vue'
const featured=['jobli','cloud-migration','portfolio','cloud-native'].map(s=>projects.find(p=>p.slug===s)).filter(Boolean)
function attract(e){if(e.pointerType==='touch'||!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;const a=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${Math.max(-5,Math.min(5,(e.clientX-a.left-a.width/2)*.07))}px`);e.currentTarget.style.setProperty('--my',`${Math.max(-4,Math.min(4,(e.clientY-a.top-a.height/2)*.12))}px`)}
function reset(e){e.currentTarget.style.removeProperty('--mx');e.currentTarget.style.removeProperty('--my')}
</script>
<template><div><section class="hero"><div><p class="eyebrow">WEB PORTFOLIO Of BRIAN</p><h1>雲工程<br>不雲旅遊。</h1><p class="lead">這是一個分享自己生活經歷的地方，雲端工程寫程式，放鬆就去按按快門。</p><div class="actions"><RouterLink class="button primary magnetic" to="/projects" @pointermove="attract" @pointerleave="reset" @blur="reset">查看作品</RouterLink><Actions :contact="false"/></div></div><div class="portrait"><img v-if="portraitAvailable" :src="base+'portrait.webp'" alt="BRIAN 的個人照片" fetchpriority="high" width="800" height="800"><div v-else aria-hidden="true"><strong>B.</strong><span>BRIAN / PORTFOLIO</span></div></div></section>
<section class="band" data-reveal><p class="eyebrow">01 / COLLECTIONS</p><h2>從你想看的主題開始</h2><div class="grid three"><RouterLink v-for="(label,key) in groups" :key="key" class="card category" :to="'/projects/'+key"><span>{{label}}</span><span aria-hidden="true">↗</span></RouterLink></div></section>
<section class="band" data-reveal><p class="eyebrow">02 / SELECTED</p><h2>精選作品</h2><div class="grid"><Card v-for="p in featured" :key="p.slug" :entry="p"/></div></section>
<section class="band" data-reveal><p class="eyebrow">03 / EXPERIENCE</p><h2>了解工作與學習脈絡</h2><div class="actions"><RouterLink class="button" to="/timeline">閱讀履歷時序</RouterLink><RouterLink v-for="t in topics" :key="t.slug" :to="articlePath(t)" class="button">{{t.title.split('｜')[0]}}</RouterLink></div></section></div></template>
