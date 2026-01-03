<script setup>
import axios from 'axios'
import {onBeforeMount, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/count';
import myInstance from '@/utils/http';

const router = useRouter();

// const usname = ref('')
// const pic = ref(null)

const userStore = useUserStore()


onBeforeMount(async () => {

    //挂载时等待获取参数，存放在res中
    // const res = await myInstance.get('/api/main')

    
    // usname.value = res.data.user
    // pic.value = res.data.pic

    // if(usname.value===null){
    //     router.push('/login');
    // }


    document.title = "平台"
})


const goroute = (rout) =>{
    userStore.addmenuCount();
    router.push(rout)
}


</script>

<template>
    <main class="center">
        <div class="area" @click="goroute('/chat')">
            <!-- <img src="..\assets\picture\chatbroad.png" alt="" width="50%" height="50%"> -->
            <!-- <div style="display: flex; align-items: center; margin: 10px 0;"> -->
                <el-icon><EditPen/></el-icon>
                <div>留言板</div>
            <!-- </div> -->
        </div>
        <div class="area" @click="goroute('/baidumap')">
            <el-icon><Location/></el-icon>
            <div>前往地图</div>
        </div>

        <div class="area" @click="goroute('/deepseek')" style="grid-row: 1/2; grid-column: 3/4;">
            <el-icon><Cpu/></el-icon>
            <div>前往deepseek</div>
        </div>

        <div class="area" @click="goroute('/weather')">
            <el-icon><Cloudy/></el-icon>
            <div>天气查询</div>
        </div>

        <div class="area" @click="goroute('/music')">
            <el-icon><Headset /></el-icon>
            <div>音乐播放器</div>
        </div>

        <!-- <div style="width: 200px; height: 200px; background-color: brown;" @click="changecss()"></div> -->
    </main>

</template>



<style scoped>
.center{
    display: grid;
    grid-template-columns:repeat(3,1fr); 
    grid-template-rows: repeat(3,1fr);
    gap:60px;
    padding:30px;
    min-height: 500px;
    height:100%;
    box-sizing: border-box;
}



.center .area{
    background-color: aliceblue;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.center .area:hover{
    transform: scale(1.05);
    cursor: pointer;
}

.center .el-icon{
    color:brown;
    margin-right: 10px;
}

.center .area div{
    color:brown;
}

.center .area:hover *{
    color: #4CA4FF;
}

@media (max-width:800px){
    .center .area{
        background-color: whitesmoke;
    }
}

</style>



