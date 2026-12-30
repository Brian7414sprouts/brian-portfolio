<script setup>
import {computed,watchEffect} from 'vue'
import {useRoute} from 'vue-router'
import {projects,topics} from '../data/content.js'
import {articlePath,groups,readPath} from '../data/site.js'
import Actions from '../components/Actions.vue'
import NotFound from './NotFound.vue'
import MotionLab from '../components/MotionLab.vue'
const route=useRoute()
const isProduction=import.meta.env.PROD
const entry=computed(()=> (route.params.group ? projects.find(p=>p.slug===route.params.slug&&p.group===route.params.group) : topics.find(p=>p.slug===route.params.slug)))
const related=computed(()=>entry.value?.related ? projects.filter(p=>entry.value.related.includes(p.slug)) : projects.filter(p=>p!==entry.value&&p.group===entry.value?.group).slice(0,2))
watchEffect(()=>{document.title=`${entry.value?.title||'找不到頁面'}｜BRIAN`;if(entry.value)document.querySelector('meta[name=description]').content=entry.value.summary})
function jump(i){const el=document.getElementById('section-'+i);el?.scrollIntoView();el?.focus({preventScroll:true})}
</script>
<template><article v-if="entry" class="band article"><header class="article-head"><RouterLink class="text-link" :to="entry.group?'/projects/'+entry.group:'/lab'">← {{entry.group?'返回 '+groups[entry.group]:'返回技術分享'}}</RouterLink><p class="eyebrow">{{groups[entry.group]||'技術分享'}} / BRIAN</p><h1>{{entry.title}}</h1><p class="lead">{{entry.summary}}</p><ul class="tags" aria-label="主題"><li v-for="tag in entry.tags" :key="tag">{{tag}}</li></ul><a v-if="isProduction" :href="readPath(entry)" class="text-link">純 HTML 閱讀／分享版</a></header>
<MotionLab v-if="route.path === '/lab/motion'" />
<MotionLab v-if="route.path === '/lab/vue-js'" />
<div class="article-layout"><nav class="toc panel" aria-label="文章目錄"><h2>文章目錄</h2><ol><li v-for="(s,i) in entry.sections" :key="i"><a :href="'#section-'+i" @click.prevent="jump(i)">{{s.title}}</a></li></ol></nav><div class="sections"><section data-reveal v-for="(s,i) in entry.sections" :id="'section-'+i" :key="i" tabindex="-1" class="article-section"><h2>{{s.title}}</h2><p v-for="(p,j) in s.text.split(/\n\n+/)" :key="j">{{p}}</p></section></div></div>
<section v-if="entry.evidence.length" class="band evidence"><h2>作品照片與證據</h2><figure v-for="e in entry.evidence" :key="e.file"><img :src="e.url" :alt="e.alt" :width="e.width" :height="e.height" loading="lazy" decoding="async"><figcaption v-if="e.caption">{{e.caption}}</figcaption></figure></section>
<section class="band" v-if="related.length"><h2>相關作品</h2><div class="actions"><RouterLink class="button" v-for="p in related" :key="p.slug" :to="articlePath(p)">{{p.title}}</RouterLink></div></section><Actions/></article><NotFound v-else/></template>
