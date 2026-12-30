import {createApp} from 'vue'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import './styles.css'
const routes=[
 {path:'/',component:()=>import('./views/Home.vue'),meta:{title:'首頁'}},
 {path:'/projects/:group(personal|work|life)?',component:()=>import('./views/Projects.vue'),meta:{title:'作品展間'}},
 {path:'/projects/:group/:slug',component:()=>import('./views/Article.vue'),meta:{title:'作品'}},
 {path:'/lab',component:()=>import('./views/Lab.vue'),meta:{title:'技術分享'}},
 {path:'/lab/:slug',component:()=>import('./views/Article.vue'),meta:{title:'技術分享'}},
 {path:'/timeline',component:()=>import('./views/Timeline.vue'),meta:{title:'履歷時序'}},
 {path:'/about',component:()=>import('./views/Profile.vue'),meta:{title:'關於我'}},
 {path:'/resume',component:()=>import('./views/Profile.vue'),meta:{title:'履歷'}},
 {path:'/:pathMatch(.*)*',component:()=>import('./views/NotFound.vue'),meta:{title:'找不到頁面'}}
]
const router=createRouter({history:createWebHashHistory(import.meta.env.BASE_URL),routes,scrollBehavior(to,from,saved){if(saved)return saved;if(to.path!==from.path)return {top:0}}})
router.afterEach(to=>{document.title=`${to.meta.title}｜BRIAN`;document.querySelector('meta[name=description]').content='BRIAN 的互動作品集：雲端實務、Jobli 與前端設計。'})
createApp(App).use(router).mount('#app')
