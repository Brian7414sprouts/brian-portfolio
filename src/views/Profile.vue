<script setup>
import {useRoute} from 'vue-router'
import {timeline,mail,education,role} from '../data/site.js'
import Actions from '../components/Actions.vue'
const route=useRoute()
</script>
<template><section class="band"><p class="eyebrow">PROFILE / BRIAN</p><h1>{{route.path==='/resume'?'履歷':'關於我'}}</h1><p class="lead">雲端工程與管理經驗分享，求學過程專案作品紀錄，休閒娛樂攝影遊記保存。</p><div v-if="route.path==='/about'" class="profile-grid"><article class="panel"><h2>從服務導入到企業落地</h2><p>在進入到前一間雲端乙方公司前，我只是一個喜歡玩電腦的小宅宅，但協助導入服務的過程也更了解相關技術，也有幸被甲方公司招攬。由於得知自己底子不足，因此選擇到輔仁大學軟體工程與數位創意學士學位學程補充基本技能，也由此累積相關程式作品與專案內容。</p><h2>為什麼做這個網站？</h2><p>把工作實績、畢業專案和日常觀察放在同一個入口。代表我是一個WLB的人，如果你發現我某部分的文章特別多，那時就不平衡了。</p></article><aside class="panel"><h2>技術框架</h2><ul class="tags"><li>AWS</li><li>混合雲與遷移</li><li>Vue 3</li><li>JavaScript</li><li>Python</li><li>Java</li></ul><RouterLink class="text-link" to="/lab">閱讀技術分享</RouterLink></aside></div><div v-else class="grid three"><article v-for="t in timeline" :key="t.date" class="panel"><p class="eyebrow">{{t.date}}</p><h2>{{t.title}}</h2><p>{{t.text}}</p></article></div><div class="band compact"><h2>求學與作品</h2><p>{{education}}</p><p>Jobli｜AI 職涯分析與履歷匹配；BRIAN｜互動式個人作品集。</p><p>{{role}}</p></div><div class="band compact"><Actions/></div></section></template>
