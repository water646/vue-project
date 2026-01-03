import { createRouter, createWebHistory } from 'vue-router'

// 导入页面组件
import login from '../components/login.vue'
// import main from '../components/main(discard).vue'
import info from '../components/info.vue'
import baidumap from '../components/baidu_map.vue'
import menu from '../components/menu.vue'
import chat from '../components/chat.vue'
import father from '../components/father.vue'
import deepseek from '../components/deepseek.vue'
import modifypwd from '../components/modifypwd.vue'
import weather from '../components/menufunctions/weather.vue'
import music from '../components/menufunctions/music.vue'
import axios from 'axios'
import myInstance from '../utils/http.js'

// 定义路由规则
const routes = [
  { path: '/login', name: 'log', component: login },
  // { path: '/index/online', component: main},
  { path: '/',component:father,children:[
    { path:'menu',component:()=>import ('../components/menu.vue'),meta:{navtitle:"菜单"}},
    { path:'chat',component:()=>import ('../components/chat.vue'),meta:{navtitle:"留言板"}},
    { path:'baidumap',component:()=>import ('../components/baidu_map.vue'),meta:{navtitle:"百度地图"}},
    { path:'deepseek',component:()=>import ('../components/deepseek.vue'),meta:{navtitle:"deepseek"}},
    { path:'info',name:'info',component:()=>import ('../components/info.vue'),meta:{navtitle:"用户信息"}},  //name可供router.push跳转使用
    { path:'modifypwd',component:()=>import ('../components/modifypwd.vue'),meta:{navtitle:"修改密码"}},
    { path:'weather',component:()=>import ('../components/menufunctions/weather.vue'),meta:{navtitle:'天气'}},
    { path:'music',component:()=>import ('../components/menufunctions/music.vue'),meta:{navtitle:'音乐'}},
  ]},
]
// 创建路由实例
const router = createRouter({
  history: createWebHistory(), // HTML5 History 模式
  routes
})

let checked = false;
router.beforeEach(async(to, from, next) => {
  if(to.path === '/login') return next();

  const access = localStorage.getItem('access')
  
  if(!access){
    next('/login')
  }
  else{
    next()
  }

})


export default router
