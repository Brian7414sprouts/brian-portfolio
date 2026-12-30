<script setup>
import {ref,watch,nextTick,onMounted,onUnmounted} from 'vue'
import {useRoute} from 'vue-router'
import Actions from './components/Actions.vue'
const route=useRoute(), open=ref(false), main=ref(null), menu=ref(null)
const nav=[['/','首頁'],['/projects','作品展間'],['/timeline','履歷時序'],['/lab','技術分享'],['/about','關於我'],['/resume','履歷']]
let observer
function observe(){observer?.disconnect(); if (!('IntersectionObserver' in window)) return;observer=new IntersectionObserver(items=>{for(const item of items)if(item.isIntersecting){item.target.classList.add('seen');observer.unobserve(item.target)}},{threshold:.12});main.value?.querySelectorAll('[data-reveal]:not(.seen)').forEach(e=>observer.observe(e))}
watch(()=>route.path,async(_,prev)=>{open.value=false;await nextTick();observe();if(prev&&main.value)main.value.focus({preventScroll:true})},{flush:'post'})
onMounted(observe);onUnmounted(()=>observer?.disconnect())
function close(){if(open.value){open.value=false;menu.value?.focus()}}
</script>
<template><a class="skip" href="#main-content" @click.prevent="main?.focus()">跳至主要內容</a>
<header @keydown.esc="close"><div class="wrap top"><RouterLink class="brand" to="/">BRIAN<span> / PORTFOLIO</span></RouterLink><button ref="menu" class="button menu" type="button" :aria-expanded="open" aria-controls="main-nav" @click="open=!open">{{open?'收合選單':'開啟選單'}}</button><nav id="main-nav" aria-label="主要導覽" :class="{open}"><RouterLink v-for="[url,label] in nav" :key="url" :to="url" @click="open=false">{{label}}</RouterLink></nav></div></header>
<main id="main-content" ref="main" tabindex="-1" class="wrap"><RouterView v-slot="{Component,route:active}"><div :key="active.path" class="route-frame"><component :is="Component" /></div></RouterView></main>
<footer><div class="wrap foot"><div><RouterLink class="brand" to="/">BRIAN</RouterLink><p>雲端工程 · 互動設計 · 生活觀察</p></div><Actions/></div></footer></template>
