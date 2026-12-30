export const groups = { personal:'個人作品', work:'工作實績', life:'生活作品' }
export const mail = import.meta.env.VITE_CONTACT_EMAIL ? 'mailto:' + import.meta.env.VITE_CONTACT_EMAIL : ''
export const base = import.meta.env.BASE_URL
export const articlePath = p => p.group ? `/projects/${p.group}/${p.slug}` : `/lab/${p.slug}`
export const readPath = p => `${base}read${articlePath(p)}/index.html`
export const timeline = [
 {date:'2021–2024',title:'職涯導入｜雲端服務商',text:'從雲端技術業務走到技術專案管理，累積需求分析、服務導入與交接的經驗。',links:[]},
 {date:'2025',title:'企業端｜地端遷移與雲原生中台',text:'執行地端遷移專案，並參與雲原生中台導入。',links:['cloud-migration','cloud-native']},
 {date:'2026',title:'雲端小組｜AI 服務導入',text:'帶領三人雲端小組推動 AI 服務導入，重視資料界線與可接手的維運流程。',links:['ai-enablement']},
]
export const education='輔仁大學軟體工程與數位創意學士學位學程｜就學中'
export const role='現職｜甲方公司專案經理'
