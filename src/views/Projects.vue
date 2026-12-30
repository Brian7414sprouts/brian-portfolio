<script setup>
import {computed,ref} from 'vue'
import {useRoute} from 'vue-router'
import {projects} from '../data/content.js'
import {groups} from '../data/site.js'
import Card from '../components/Card.vue'
const route=useRoute(), query=ref('')
const entries=computed(()=>projects.filter(p=>(!route.params.group||p.group===route.params.group)&&[p.title,p.summary,...p.tags].join(' ').toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase())))
</script>
<template><section class="band"><p class="eyebrow">WORK INDEX</p><h1>作品展間</h1><p class="lead">從個人實作、匿名工作案例到生活攝影。用分類或關鍵字找到作品。</p><nav class="actions" aria-label="作品分類"><RouterLink class="button" to="/projects">全部</RouterLink><RouterLink v-for="(label,key) in groups" :key="key" class="button" :to="'/projects/'+key">{{label}}</RouterLink></nav><div class="search"><label for="q">搜尋作品</label><div class="actions"><input id="q" v-model="query" type="search" placeholder="例如 Jobli、AWS 或攝影"><button v-if="query" type="button" class="button" @click="query='';$el.querySelector('#q')?.focus()">清除</button></div></div><p role="status">{{entries.length}} 篇作品</p><div v-if="entries.length" class="grid three"><Card v-for="p in entries" :key="p.slug" :entry="p"/></div><div v-else class="panel"><h2>找不到符合的作品</h2><p>請試另一個關鍵字，或切回所有分類。</p><RouterLink class="button" to="/projects" @click="query=''">查看全部作品</RouterLink></div></section></template>
