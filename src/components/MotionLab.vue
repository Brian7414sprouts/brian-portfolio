<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { createMotionLab } from './motion-lab.js'

const panel = ref(null)
const reduced = ref(false)
let motion
onMounted(() => { motion = createMotionLab(value => { reduced.value = value }) })
onBeforeUnmount(() => motion?.dispose())
function handleToggle(event) {
  motion?.update(event.currentTarget.open, panel.value)
}
</script>

<template>
  <section class="motion-lab">
    <h2>原生動效實驗：展開作品導讀</h2>
    <p>點擊下面這一列，或用 Tab 選取後按 Enter／空白鍵。</p>
    <p>目前動態偏好：<strong>{{ reduced ? '減少動態' : '一般模式' }}</strong></p>
    <details @toggle="handleToggle">
      <summary>展開或收合｜Jobli 作品導讀</summary>
      <div ref="panel" class="motion-lab-panel">
        <p>Jobli 是履歷分析專題。本網站展示它的設計與技術決策，不在這個頁面收取或分析履歷。</p>
        <a href="#/projects/personal/jobli">查看 Jobli 作品案例</a>
      </div>
    </details>
  </section>
</template>

<style scoped>
.motion-lab { margin-block: 1.5rem; color: inherit; }
.motion-lab details { border: 1px solid currentColor; border-radius: 0.5rem; }
.motion-lab summary { cursor: pointer; padding: 0.75rem 1rem; font-weight: 650; }
.motion-lab :is(summary, a):focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.motion-lab-panel { padding: 0 1rem 1rem; }
.motion-lab-panel p { margin: 0 0 0.75rem; }
</style>
