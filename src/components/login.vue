<script setup lang="ts">
import {ref,onMounted} from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import myInstance from '@/utils/http'
// import '../static/css/bootstrap.min.css'
// import '../static/js/bootstrap.bundle.min.js'

const router = useRouter()
const username = ref<string>('')
const password = ref<string>('')
const usname = ref('')
const label = ref<number>(999)

onMounted(async () => {
    document.title = "登录"
})

const login = async():Promise<void> =>{
    interface LoginResponse {
        label:number
        access:string
        refresh:string
    }

    //发送参数并等待回复,回复存放于res中
    const res = await axios.post<LoginResponse>('/api/login',
    {username:username.value,password:password.value})


    label.value=res.data.label

    if(label.value===3){
        localStorage.setItem('access',res.data.access)
        localStorage.setItem('refresh',res.data.refresh)
        router.push('/menu')
    }
}

const register = async():Promise<void> =>{
    const res = await axios.post<{label:number}>('/api/register',
        {username:username.value,password:password.value})

    label.value=res.data.label
}



</script>


<template>
<img src="../assets/picture/loginBackground.png" alt="" style="width: 100vw; height:100vh; z-index: 0; position: absolute; min-width: 825px; min-height:500px;">
<div style="display: flex; justify-content: space-around; align-items: center; height: 100vh; z-index: 1; position: relative;">   
<div class="mainwindow">
    <div style="margin:25% 0 10% 0; color: white; font-size: 30px; letter-spacing:3px;">登录</div>
        <div class="acolumn">           
            <el-input v-model="username" type="text" placeholder="请输入用户名">
                <template #prefix><el-icon><User/></el-icon></template>
            </el-input>
        </div>
        <div class="acolumn">
            <el-input v-model="password" type="password" placeholder="请输入密码">
                <template #prefix><el-icon><Lock/></el-icon></template>
            </el-input>     
        </div>
        <div class="acolumn" style="margin:3% 20%; ">
            <el-button type="primary" @click="login">登录</el-button>
            <el-button type="" @click="register">注册</el-button>
        </div>   

        <p v-if="label===0">用户名和密码不能为空</p>
        <p v-else-if="label===1">注册成功，请登录</p>
        <p v-else-if="label===2">用户名已存在</p>
        <p v-else-if="label===4">用户名或密码错误</p>
        <p v-else-if="label===5">用户名或密码过长</p>
    </div>        
</div>


</template>

<style scoped>
.mainwindow{
    display: flex;
    background-color: rgba(255,255,255,0.5);
    width:400px;
    height:500px; 
    text-align:center; 
    /* border:1px rgb(224, 224, 224) solid; */
    border-radius: 6px;
    box-shadow: 4px 6px 6px rgba(0,0,0,0.3);
    margin-left: 50vw;
    flex-direction: column;
    user-select: none;
}

.acolumn{
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
    margin:0 0 2% 0;
}

.el-input{
    width: 80%;
    height:50px;
    font-size: 15px;
}

/* .sidecolor{
    display: flex;
    height: 100%;
    width: 10%;
    background-color: #000;
    position: ;
    
} */

</style>
