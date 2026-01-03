<script setup>
import axios from 'axios'
import {onBeforeMount, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/count';

const router = useRouter();
const route = useRoute();
const store = useUserStore();

const emit = defineEmits(['Updateftsz','Updatehead'])


const changefontsize = () =>{
    emit('Updateftsz', "change")
}

const sidecolor = ref('#ffffff')
onMounted(()=>{
    const eve2 = document.querySelector('#nav2')
    eve2.addEventListener('click',() => {
        if(sidecolor.value ==='antiquewhite') sidecolor.value = '#ffffff'
        else sidecolor.value = 'antiquewhite'
    })

    const eve3=document.getElementById('nav3')
    eve3.addEventListener('click',()=>{
        router.push('/menu')
    })
})

// const firsthead = ref(true)
const changetopNav = () =>{
    emit('Updatehead',"change")
}

const sideopr = ref('释放')
const sidefix = ref(true)
const fixfreeSidebar = () =>{
    sidefix.value = !sidefix.value
    sideopr.value = sideopr.value==='固定'?'释放':'固定'
}




</script>

<template>
    <aside :class="{sidecolomn:!sidefix,sidecolomn_fixed:sidefix}" :style="{backgroundColor:sidecolor}">
        <!-- <nav class="singlecolomn morefunc" style="margin-top:8px;" @click="changefontsize">修改菜单样式</nav> -->
        <nav class="singlecolomn morefunc" id="nav2">修改侧边栏背景色</nav>
        <nav class="singlecolomn morefunc" @click="changetopNav">修改导航栏样式</nav>
        <nav class="singlecolomn morefunc" @click="fixfreeSidebar">{{sideopr}}侧边栏</nav>
        <nav class="singlecolomn morefunc" id="nav3">返回菜单</nav>
        <div class="occupy">
            <nav class="singlecolomn" style="border-top:1px solid #c5c5c5; text-align: center; padding:8px; margin:0 14px; color: #7497D6;">点击菜单次数：{{ store.menucount }}</nav>
        </div>   
    </aside>
</template>

<style scoped>

.sidecolomn{
    width: 13vw; 
    /* height: 92vh;  */
    /* flex:1; */
    display: flex; 
    flex-direction: column;
    opacity: 0;
    margin-left:-11.7vw ;
    background-color: antiquewhite;
    transition: all 0.3s ease;
}

.sidecolomn_fixed{
    width: 13vw; 
    /* height: 92vh;  */
    display: flex; 
    flex-direction: column;
    background-color: antiquewhite;
    transition: all 0.3s ease;
    z-index: 2;
}

.sidecolomn:hover{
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
    color: #595959;
    margin:4px 0;
    cursor:pointer;
    padding:8px;
    text-align: center;
    position: relative;
    font-size: 15px;
}

.morefunc:hover {
    background:rgba(0, 255, 255, 0.137);
    /* padding:6px; */
    /* border: 2px solid rgba(0, 255, 255, 0.137); */
    color:rgba(57, 166, 255, 0.763);
}

.morefunc:hover::after{
    content: '';
    width: 3px;
    height: 100%;
    background-color: #409EFF;
    position: absolute;
    right: 0;
    top:0
}


.occupy{
    flex:1; 
    display: flex; 
    flex-direction: column; 
    justify-content: flex-end; 
    padding:4px;
}

@media(max-width:500px){
    .sidecolomn{
        display: none;
    }

    .sidecolomn_fixed{
        display: none;
    }
}

</style>