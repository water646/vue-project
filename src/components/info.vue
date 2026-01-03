<script setup>
import myInstance from '@/utils/http';
import axios from 'axios';
import {onMounted, ref, watch} from 'vue'
import { useRoute } from 'vue-router';

const route = useRoute()

//接受路由传递的参数
//params必须在路由中有占位,query是普通参数
const user = ref(route.query.user)
const pass = ref('')
const time = ref('')
const pic = ref('')
const root = ref(false)
const onPass = ref(false)
const passinfox = ref(0)
const passinfoy = ref(0)
const data = ref(null)

const updatePosition = (event) =>{
    passinfox.value = event.clientX + 10;
    passinfoy.value = event.clientY + 10 - 85;
}

const loadData = async() =>{
    // const res = await fetch('/api/info',{
    //     method:'POST',
    //     headers:{
    //         'Content-Type':'application/json',
    //         'Authenticate':''
    //     },
    //     body:JSON.stringify({obj:user.value})
    // })
    const res = await myInstance.post('/api/info',{obj:user.value})

    // const data = await res.json()


    if(res.data.success){
        pass.value = res.data.user.password
        time.value = res.data.user.reg_time
        root.value = res.data.user.root 
        pic.value = res.data.user.headimg
    }
    else{
        alert('数据获取失败')
    }
}

onMounted(async() => {
    loadData()
})

watch(()=>route.query.user,(newUser)=>{
    user.value=newUser
    loadData();
})


</script>

<template>
    <!-- <div style="position: absolute; height: 100%; width: 100%; background:linear-gradient(135deg,#d0dbff,rgb(255, 221, 221)); z-index: 0;"></div> -->
    <main class="card">
        <ul>
            <img :src="pic" alt="" width="40px" height="40px" style="border-radius: 50%; object-fit: cover;">
            <li style="margin-bottom:5px;">用户名:{{ user }}</li>
            <li @mouseenter="onPass=true" 
                @mouseleave="onPass=false" 
                @mousemove="updatePosition"
                style="margin-bottom:5px; width:80px;">密码:***</li>
            <li style="margin-bottom:5px;">注册时间:{{ new Date(time).toLocaleString() }}</li>
            <li style="margin-bottom:5px;">查看密码权限:{{ root }}</li>
        </ul>    
    </main>



    <div v-if="onPass" v-bind:style="{position:'absolute',top:passinfoy+'px',left:passinfox+'px'}">
        <div :style="{backgroundColor:'yellow', padding:'2px'}">
            <div>{{ pass }}</div>
        </div>
    </div>

</template>

<style scoped>
.card{
    background-color: rgb(219, 230, 255); 
    width: 800px; 
    height: 400px; 
    padding: 10px 10px; 
    margin:50px;
    border-radius: 6px;
}

</style>