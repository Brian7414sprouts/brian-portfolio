<script setup>
import {topics} from '../data/content.js'
import Card from '../components/Card.vue'
</script>
<template><section class="band"><p class="eyebrow">ENGINEERING NOTES</p><h1>技術分享／互動實驗室</h1><p class="lead">從作品拆解到可操作的原生動效。</p><div class="grid three"><Card v-for="t in topics" :key="t.slug" :entry="t"/></div></section></template>
