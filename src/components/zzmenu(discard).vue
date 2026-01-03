<script setup>
import axios from 'axios'
import {onBeforeMount, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();

const usname = ref('')
const pic = ref(null)




onBeforeMount(async () => {

    //挂载时等待获取参数，存放在res中
    const res = await axios.get('/api/main')
    usname.value = res.data.user
    pic.value = res.data.pic

    if(usname.value===null){
        router.push('/login');
    }


    document.title = "平台"
})

const goComment = () =>{
    router.push('/chat');
}

</script>

<template>
    <div class="major" style="display: flex; flex-direction: column;">
        <header id="dingbu">
            <div id="dingwen">菜单</div>
            <div>
                <el-input v-model="sear" placeholder="查找用户信息" style="width:300px;">
                    <template #suffix><el-icon @click="scif" style="cursor: pointer;"><Search /></el-icon></template>
                </el-input>
            </div>
            <div id="dingtou">
                <div id="mingzi">{{ usname }}</div>
                <span id="dingxiang"><img :src="pic" alt="picture" width="40px" height="40px"></span>
            </div>  
        </header>

        <main id="neath" style="display: flex; flex-direction: row;">
            <aside class="area" style="width: 13vw; height: 92vh;"></aside>
            <div class="center" style="display: flex; flex-direction: row;">
                <div class="area" @click="goComment()">
                    <p style="color:brown; margin-top: 20%;">前往留言板</p>
                </div>
            </div>
        </main>

    </div>




</template>



<style scoped>
#dingbu {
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
}

#dingwen {
    color:white ;
    font-size: larger;
    margin-right: 10%;
}

#mingzi {
    display: inline-block; 
    position: relative; 
    bottom: 12px;
}

#dingxiang {
    position: relative; 
    top: 2px;
}

.area{
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
}

.center .area{
    width: 30vw; 
    height:30vh; 
    background-color: aliceblue;
    margin: 30px; 
    display: flex;
    justify-content: space-around;
}

.center .area:hover{
    transform: scale(1.05);
}

</style>



