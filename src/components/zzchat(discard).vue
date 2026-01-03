<script setup>
import axios from 'axios'
import {onBeforeMount, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router';

//需要使用路由信息，用这个
const route = useRoute()

//需要跳转路由，用这个
const router = useRouter()

//取路由动态参数
const usname = ref('')
const texts = ref([])
const says = ref('')
const dels = ref('')
const ques = ref('')
const sear = ref('')
const answer = ref('')
const pic = ref(null)

onBeforeMount(async () => {

    //挂载时等待获取参数，存放在res中
    const res = await axios.get('/api/main')
    texts.value = res.data.texts
    usname.value = res.data.user
    pic.value = res.data.pic

    if(usname.value===null){
        router.push('/login');
    }


    document.title = "平台"
})

const send = async() =>{


    const res = await axios.post('/api/main',
     {usname:usname.value,chat:says.value})

    if(res.data.success)
    {
        router.go(0)    //刷新当前页面，相当于再发送get请求
    } 

     
}

const dele = async() =>{
    const res = await axios.post('/api/del',
        {dels:dels.value})
    
    if (res.data.success)
    {
        router.go(0)
    }
}

const dpsk = async() =>{
    const res = await axios.post('/api/askds',{question:ques.value})

    if(res.data.answer){
        answer.value = res.data.answer
    }

}

const scif = async() =>{
    const res = await axios.post('/api/info',{obj:sear.value})

    if(res.data.success){
        router.push({ name:'info',query:{user:sear.value}})         
    }
    else{
        alert('用户不存在')
    }
}

function moreUsage(){
    router.push('/baidumap')
}

</script>


<template>
    <header id="dingbu">
        <p id="dingwen">留言板</p>
        <div></div>
        <div></div>
        <div id="dingtou">
            <div id="mingzi">{{ usname }}</div>
            <span id="dingxiang"><img :src="pic" alt="picture" width="40px" height="40px"></span>
        </div>    
    </header>


    <section id="noup">
        <aside class="area" style="width: 13vw; height: 90vh;"></aside>
        <div style="display: flex; flex-direction: column;">
        <main id="zhongse">
            <div id="zhongjian">
                <div v-for="text in texts" style="display: flex; margin:5px; border: 1px solid aqua; height:50px; width:80vw">
                    <img :src="pic" alt="no picture" style="height: 34px; width:34px; position:relative; margin:8px;">
                    <div style="font-size: 12px; color:#999; position:relative; margin-top:2px;">{{new Date(text.time).toLocaleString() }}</div>
                    <div style="color:#666; position: absolute; margin-top:20px; margin-left:50px;">{{ text.outer }}:{{ text.text }}</div>
                </div>
            </div>
        </main>

        <footer id="xiamian">
            <div id="xmneirong">
                <div style="display: flex;">
                    <el-input v-model="says" type="textarea" rows="3" placeholder="输入要发送的文字内容" style="width:300px; margin:3% 0;"></el-input>
                    <el-button type="primary" @click="send" style="margin:8% 3%">发送</el-button>
                </div>

                <div style="display: flex;">
                    <el-input v-model="dels" type="textarea" rows="3" placeholder="输入要删除的文字内容" style="width:300px; margin:3% 0;"></el-input>
                    <el-button type="danger" @click="dele" style="margin:8% 3%">删除</el-button>
                </div>
            </div>
        </footer>
        </div>
    </section>
</template>

<style scoped>
#dingbu {
    background-color: rgb(152, 224, 255);
    /* height: 75px;  */
    padding: 10px; 
    padding-left: 120px;
    padding-right: 120px;

    display: flex;
    align-items: center;
    justify-content:space-around ;
    border-bottom: 2px solid rgb(255,200,200);
}

#dingtou {
    background-color: rgb(0, 200, 255);
    border: 1px solid rgb(37, 172, 231);
    margin-left: 5% ;

}

#dingwen {
    color:white ;
    font-size: larger;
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

#zhongse {
    padding: 10px; 
    display: flex;
}

#zhongjian {
    width: 85vw;
    max-height: 700px;      /*防止消息过多挤爆框*/
    height:700px;
    padding:10px 0 5px 5px;
    background-color: #f1f1f1;
    overflow-y: auto;       /*消息过多时显示滑动条*/
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
}

.shurukuang {
    width: 300px;
    height: 70px;
    margin:7px;
}

#xiamian {
    display: flex;
    justify-content: space-around;
}

#xmneirong{
    height:90px;
    width:85vw;
    background-color: aquamarine;
    display: flex;
    justify-content: space-around;
}

.area{
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
}

#noup{
    display: flex;

}

</style>