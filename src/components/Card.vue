<script setup>
import {articlePath,groups} from '../data/site.js'
defineProps({entry:{type:Object,required:true}})
</script>
<template><article class="card"><div v-if="entry.cover" class="cover"><img :src="entry.cover.url" :alt="entry.cover.alt" :width="entry.cover.width" :height="entry.cover.height" loading="lazy" decoding="async"></div><div class="card-body"><p class="eyebrow">{{groups[entry.group]||'技術分享'}}</p><h2>{{entry.title}}</h2><p>{{entry.summary}}</p><ul class="tags" aria-label="主題"><li v-for="tag in entry.tags" :key="tag">{{tag}}</li></ul><RouterLink class="text-link" :to="articlePath(entry)" :aria-label="'閱讀：'+entry.title">看更多 <span aria-hidden="true">↗</span></RouterLink></div></article></template>
