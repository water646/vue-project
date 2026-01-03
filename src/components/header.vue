<script setup lang="ts">
import axios from 'axios'
import {onBeforeMount, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/count';
import myInstance from '@/utils/http';


const router = useRouter();
const route = useRoute();
const store = useUserStore();

const usname = ref('')
const pic = ref(null)

const sear = ref<string>('')


onBeforeMount(async () => {

    //挂载时等待获取参数，存放在res中
    const res = await myInstance.get('/api/main')
    usname.value = res.data.user
    pic.value = res.data.pic
    console.log(pic.value)

    if(route.path==='/'){
        router.push('/login')
    }


    document.title = "平台"
})

const scif = async() =>{
    const res = await myInstance.post('/api/info',{obj:sear.value})
    

    if(res.data.success){
        // router.push({ name:'info',query:{user:sear.value}})
        router.push({path:'/info',query:{user:sear.value}})        
    }
    else{
        alert('用户不存在')
    }

    sear.value=''
}

const logout = async() =>{
    localStorage.removeItem('access')   
    // localStorage.removeItem('refresh') 
    router.push('/login')
}


const modifyhead = () =>{
    store.changeheadWindow()
}

defineProps({
    firsthead:Boolean
})

</script>

<template>
    <header id="dingbu" v-if="firsthead">
        <div id="dingwen">{{ route.meta.navtitle }}</div>
        <el-input v-model="sear" placeholder="查找用户信息" style="width:300px;">
            <template v-slot:suffix><el-icon @click="scif" style="cursor: pointer;"><Search /></el-icon></template>
        </el-input>
        <div style="display: flex; position: relative; left:20px;">
            <div id="dingtou">
                <div id="mingzi">{{ usname }}</div>
                <span id="dingxiang"><img :src="pic" alt="picture" width="40px" height="40px" style="border-radius: 50%; object-fit: cover;"></span>
            </div> 
            <el-button type="danger" @click="logout" style="margin:8px;">登出</el-button>
        </div>
    </header>
    
    <header class="dingbu2" v-if="!firsthead">
        <div class="wrapper">
            <div class="triangle" style="position: absolute; right:-15px; top:20px;"></div>
            <img :src="pic" alt="" width="40px" height="40px" class="dingtou2">
            <div class="area" id="dropdown">
                <p>{{ usname }}</p>
                <div class="morefunc" @click="logout">登出</div>
                <router-link class="morefunc" to="/modifypwd">修改密码</router-link>
                <div class="morefunc" @click="modifyhead">上传头像</div>
            </div>
        </div>
        <div style="grid-column: 2/3; display: flex; align-items: center; gap:5px; color:#00ACE5; font-size: 20px;">
            <img v-if="route.path==='/deepseek'" src="../assets/picture/deepwhale.png" alt="" width="30px" height="auto" style="border-radius: 6px;">
            <img v-if="route.path==='/baidumap'" src="../assets/picture/mapicon.png" alt="" width="30px" height="auto" style="border-radius: 6px;">
            <el-icon v-if="route.path==='/chat'"><ChatSquare /></el-icon>
            <el-icon v-if="route.path==='/menu'"><HomeFilled /></el-icon>
            <el-icon v-if="route.path==='/weather'"><Sunny /></el-icon>
            <el-icon v-if="route.path==='/music'"><Headset /></el-icon>
            {{ route.meta.navtitle }}
        </div>
        <el-input v-model="sear" placeholder="查找用户信息" style="width:300px; grid-column: 5/7;">
            <template v-slot:suffix><el-icon @click="scif" style="cursor: pointer;"><Search /></el-icon></template>
        </el-input>
    </header>
</template>


<style scoped>
#dingbu {
    /* flex:1; */
    height:70px;
    width: 100%;
    background-color: rgb(152, 224, 255);
    /* padding: 10px 120px 10px 120px;  */
    display: flex;
    align-items: center;
    justify-content:space-around ;
    border-bottom: 2px solid rgb(255,200,200);
    min-height:70px;
    min-width: 900px;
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

.dingbu2{
    /* flex:1; */
    height:70px;
    background-color: white;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    width: 100%;
    min-height:70px;
    min-width: 900px;
    display: grid;
    grid-template-columns: repeat(10,1fr);
    grid-template-rows: 1fr;
    justify-items: center;
    align-items: center;
    z-index: 3;
    
}

.dingtou2{
    transition:all 0.3s ease ;
    border-radius: 50%;
    object-fit: cover;
}

#dropdown{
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
    z-index: 1;
}

#dropdown > p{
    /* transform: translateY(25%); */
    margin: 7px 0;
    border-bottom: 1px solid rgb(226, 226, 226);
}

#dropdown .morefunc{
    margin:2px; 
    padding:2px; 
    font-size: 16px;
}

.wrapper{
    grid-column: 9/10;
    grid-row: 1/2;
    cursor: pointer;
    display: flex;
    justify-content: center;
    position: relative;
}

.wrapper:hover #dropdown{
    opacity: 1;
    transform: translateY(40px);
    pointer-events: auto;
}

.wrapper:hover .dingtou2{
    transform: scale(1.1);
}

.triangle{
    border-top:5px solid black;
    border-left: 5px solid white;
    border-right: 5px solid white;
    border-bottom: 15px solid white;

}
</style>