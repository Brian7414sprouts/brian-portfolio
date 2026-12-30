<script setup>
import {onMounted,onUnmounted,ref} from 'vue'
import {timeline,articlePath,education,role} from '../data/site.js'
import {projects} from '../data/content.js'
const rail=ref(null), progress=ref(0)
let frame=0, observer
function update(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;const r=rail.value?.getBoundingClientRect();if(r)progress.value=Math.min(1,Math.max(0,(innerHeight*.68-r.top)/Math.max(1,r.height)))})}
onMounted(()=>{addEventListener('scroll',update,{passive:true});addEventListener('resize',update);if('ResizeObserver' in window){observer=new ResizeObserver(update);observer.observe(rail.value)}update()})
onUnmounted(()=>{removeEventListener('scroll',update);removeEventListener('resize',update);observer?.disconnect();cancelAnimationFrame(frame)})
const link=s=>projects.find(p=>p.slug===s)
</script>
<template><section class="band"><p class="eyebrow">EXPERIENCE</p><h1>履歷時序</h1><p class="lead">從雲端服務商到企業端，點開各階段閱讀對應作品。</p><div class="progress" aria-hidden="true"><span :style="{transform:`scaleX(${progress})`}"></span></div><div ref="rail" class="rail"><h2>職涯項目</h2><p>{{role}}</p><details v-for="item in timeline" :key="item.date" class="panel"><summary><span class="eyebrow">{{item.date}}</span><strong>{{item.title}}</strong></summary><div class="timeline-body"><p>{{item.text}}</p><div class="actions"><template v-for="slug in item.links" :key="slug"><RouterLink v-if="link(slug)" class="button" :to="articlePath(link(slug))">{{link(slug).title}}</RouterLink></template></div></div></details><details class="panel"><summary><strong>求學內容</strong></summary><p>{{education}}。以 Jobli 畢業專案及 Python、Java、Vue 練習整理學習歷程。</p></details><details class="panel"><summary><strong>生活作品</strong></summary><p>用旅行、開箱和攝影記錄日常，從 23mm 到長焦視角練習取景。</p></details></div></section></template>
