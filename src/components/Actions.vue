<script setup>
import {base,mail} from '../data/site.js'
import {resumeAvailable} from '../data/content.js'
defineProps({contact:{type:Boolean,default:true},pdf:{type:Boolean,default:true}})
</script>
<template><div class="actions"><template v-if="pdf"><a v-if="resumeAvailable" class="button primary" :href="base+'files/brian-resume.pdf'" download>下載履歷 PDF</a><button v-else class="button" type="button" disabled>履歷 PDF 尚未提供</button></template><a v-if="contact && mail" class="button" :href="mail">聯絡我</a></div></template>
