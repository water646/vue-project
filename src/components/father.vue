<script setup>
import axios from 'axios'
import {onBeforeMount, onMounted, ref,provide} from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/count';

import Header from './header.vue'
import Sidebar from './sidebar.vue';
import Upimg from './windows/uploadimg.vue'
import myInstance from '@/utils/http';



const router = useRouter();
const route = useRoute();
const store = useUserStore();

const usname = ref('')
const pic = ref(null)

const onload = async() =>{
    //挂载时等待获取参数，存放在res中
    const res = await myInstance.get('/api/main')
    usname.value = res.data.user
    pic.value = res.data.pic
    console.log(pic.value)
}


onBeforeMount(async () => {

    onload()


    // if(usname.value===null){
    //     router.push('/login');
    // }
    if(route.path==='/'){
        router.push('/login')
    }


    document.title = "平台"
})


const ftsz = ref('18px')
const changefontsize = (msg) =>{
    if(ftsz.value==='18px')
        ftsz.value='16px'
    else
        ftsz.value='18px'
}

const sidecolor = ref('antiquewhite')
// onMounted(()=>{
//     const eve2 = document.querySelector('#nav2')
//     eve2.addEventListener('click',() => {
//         if(sidecolor.value ==='antiquewhite') sidecolor.value = '#f1f1f1'
//         else sidecolor.value = 'antiquewhite'
//     })

//     const eve3=document.getElementById('nav3')
//     eve3.addEventListener('click',()=>{
//         router.push('/menu')
//     })

// })

const firsthead = ref(true)
const changetopNav = (msg) =>{
    firsthead.value = !firsthead.value
    // alert(msg)
}

const to_api = ref('api/uploadimg')
provide('fmess',{ api:to_api.value,
    Closewindow:store.changeheadWindow,
    form:'image/png,image/jpg,image/jpeg',
    onload:onload
})




</script>

<template>
    <div class="major" :style="{userSelect:'none'}">
        <Header class="top" :firsthead="!firsthead"></Header>
        <main id="neath">
            <aside class="sidearea">
                <p style="color: #f1f1f1;">显示侧边栏</p>
            </aside>
            <Sidebar @Updateftsz="changefontsize" @Updatehead="changetopNav"></Sidebar>
            <!-- <router-view style="background-color: rgba(223, 255, 244,0.4); flex:1;"></router-view> -->
            <div class="fill">
                <router-view></router-view>
            </div>

        </main>
        <Upimg v-if="store.modifyheadWindow"></Upimg>
    </div>
</template>



<style scoped>

.major{
    display: flex; 
    flex-direction: column;
    height: 100vh;
    width: 100vw;
    position: relative;
    /* min-width: 900px; */
}

.top{
    height: 70px;
    flex-shrink: 0;
}

#neath{
    display: flex; 
    flex-direction: row; 
    max-width: 100%; 
    min-width: 900px;
    position: relative;
    flex:1;
}

.sidearea{
    height: 100%; 
    width: 1.3vw; 
    background-color: skyblue; 
    position: absolute; 
    display: flex; 
    flex-wrap: wrap; 
    align-items: center;
    transition: all 0.3s ease;
    opacity: 1;
}

:deep(.area){
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
}

@media(max-width:500px){
    .sidearea{
        display: none;
    }

}

.fill{
    background:linear-gradient(135deg,#d0dbff,rgb(255, 221, 221)); 
    flex:1;
    min-height: 0;
    /* height: 100%; */
}



/* #dingbu {
    flex:1;
    width: 100vw;
    background-color: rgb(152, 224, 255);
    padding: 10px 120px 10px 120px; 
    display: flex;
    align-items: center;
    justify-content:space-around ;
    border-bottom: 2px solid rgb(255,200,200);
}

#dingtou {
    background-color: rgb(0, 200, 255);
    border: 1px solid rgb(37, 172, 231);
    margin-left: 5%;
    padding:0.2%;
    display: flex;
}

#dingwen {
    color:white ;
    font-size: larger;
    margin-right: 10%;
}

#mingzi {
    margin-top: 10px;
}

#dingxiang {
    margin-left: 2px;
    margin-top: 3px;
} */

/* .area{
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
}

.sidecolomn{
    width: 13vw; 
    height: 92vh; 
    display: flex; 
    flex-direction: column;
    opacity: 0;
    margin-left:-11.7vw ;
    background-color: antiquewhite;
    transition: all 0.3s ease;
}

.sidecolomn:hover{
    width: 13vw;
    opacity: 1;
    margin-left: 0;
    pointer-events: auto;
    z-index: 1;
}

.sidecolomn>.singlecolomn{
    display: flex;
    justify-content: space-around;
}

.morefunc {
    color: rgb(90, 90, 90);
    margin:4px;
    cursor:pointer;
    padding:8px;
    border-radius:6px;
    text-align: center;
}

.morefunc:hover {
    background:rgba(11,85,85,0.07)
}


.occupy{
    height:78vh;
} */


/* .dingbu2{
    flex:1;
    background-color: white;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    width: 100vw;
    display: grid;
    grid-template-columns: repeat(10,1fr);
    grid-template-rows: 1fr;
    justify-items: center;
    align-items: center;
}


.dingtou2{
    transition:all 0.3s ease ;
}

.dropdown{
    opacity: 0;
    position: absolute;
    pointer-events: none;
    transform: translateY(30px);
    background-color: white;
    padding: 2px 10px;
    width: 200px;
    text-align: center;
    display: flex;
    flex-direction: column;
}

.dropdown > p{
    transform: translateY(25%);
    border-bottom: 1px solid rgb(226, 226, 226);
}

.wrapper{
    grid-column: 9/10;
    grid-row: 1/2;
    cursor: pointer;
    display: flex;
    justify-content: center;
}

.wrapper:hover .dropdown{
    opacity: 1;
    transform: translateY(40px);
    pointer-events: auto;
}

.wrapper:hover .dingtou2{
    transform: scale(1.1);
} */

</style>



