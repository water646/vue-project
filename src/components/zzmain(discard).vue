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
    <div id="dingbu">
        <p id="dingwen">留言板</p>
        <div></div>
        <div></div>
        <div>
            <el-input v-model="sear" placeholder="查找用户信息" style="width:300px;">
                <template #suffix><el-icon @click="scif" style="cursor: pointer;"><Search /></el-icon></template>
            </el-input>
        </div>
        <div>
            <p class="morefunc" @click="moreUsage">更多功能</p>
        </div>
        <div id="dingtou">
            <div id="mingzi">{{ usname }}</div>
            <!-- <span id="dingxiang"><img src="../static/headimg.png" alt="picture" width="40px" height="40px"></span> -->
            <span id="dingxiang"><img :src="pic" alt="picture" width="40px" height="40px"></span>
        </div>    
    </div>



    <div id="zhongse">
        <div id="zhongjian">
            <div v-for="text in texts" style="display: flex; margin:5px; border: 1px solid aqua; height:50px; width:800px">
                <!-- <img src="../static/headimg.png" alt="no picture" style="height: 40px; width:40px; display:inline-block; position:relative; top:5px"> -->
                <img :src="pic" alt="no picture" style="height: 34px; width:34px; position:relative; margin:8px;">
                <div style="font-size: 12px; color:#999; position:relative; margin-top:2px;">{{new Date(text.time).toLocaleString() }}</div>
                <div style="color:#666; position: absolute; margin-top:20px; margin-left:50px;">{{ text.outer }}:{{ text.text }}</div>
            </div>
        </div>

        <div id="ds">
            <div v-if="answer">
                <strong>回答：</strong>
                <p>{{ answer }}</p>
            </div>
        </div>
    </div>



    <div id="xiamian">
        <el-input v-model="says" type="textarea" rows="3" placeholder="输入要发送的文字内容" style=" margin-left:2%; margin-top:0.5%; width:300px"></el-input>
        <!-- <textarea v-model="says" name="shurukuang" class="shurukuang" cols="30" rows="4" placeholder="输入要发送的内容" style="max-width: 70%"></textarea> -->
        <el-button type="primary" @click="send" style=" margin-left: 2%; margin-right:5%; position: relative; bottom: 20px;">发送</el-button>
        
        <!-- <textarea v-model="dels" name="dlt_num" class="shurukuang" cols="30" rows="4" placeholder="输入要删除的文字内容" style="max-width: 70%"></textarea> -->
        <el-input v-model="dels" type="textarea" rows="3" placeholder="输入要删除的文字内容" style=" margin-left:2%; margin-top:0.5%; width:300px"></el-input>
        <el-button type="danger" @click="dele" style="margin-left: 2%; position: relative; bottom: 20px;">删除</el-button>
        
        <!-- <textarea v-model="ques" name="question" class="shurukuang" cols="30" rows="4" placeholder="问DeepSeek..." style="margin-left:13%; max-width: 70%"></textarea> -->
        <el-input v-model="ques" type="textarea" rows="3" placeholder="问DeepSeek..." style=" margin-left:13%; margin-top:0.5%; width:300px"></el-input>
        <el-button @click="dpsk" style=" margin-left: 2%; position: relative; bottom: 20px;">发送</el-button>


    </div>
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
    /* display: inline-block;
    text-align: center; 
    position: relative;
    left: 40%;
    top:13px; */
}

#dingwen {
    color:white ;
    font-size: larger;
    /* display: inline-block;
    position: relative;
    right: 750px; */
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
    text-align: left;
    padding: 10px; 
    display: block;
}

#zhongjian {
    display: inline-block;
    position: relative;
    width: 54.16%;
    text-align: left;
    max-height: 700px;      /*防止消息过多挤爆框*/
    height:700px;
    padding-bottom: 5px;
    padding-left: 5px;
    padding-top:10px;
    background-color: #f1f1f1;
    overflow-y: auto;       /*消息过多时显示滑动条*/
}

.shurukuang {
    width: 300px;
    height: 70px;
    margin:7px;
    display: inline-block;
}

#xiamian {
    max-height: 90px;
    height:90px;
    background-color: aquamarine;
}

#ds {
    display: inline-block;
    margin-left: 6.25%;
    width: 37.5%;
    height: 700px;
    padding-bottom: 5px;
    padding-left: 5px;
    padding-top:10px;
    background-color: rgb(255,255,200);
    overflow-y: auto;
}

.morefunc {
    color: black;
    margin:4px;
    cursor:pointer;
    padding:8px;
    border-radius:6px;
    text-align: center;
}

.morefunc:hover {
    background:rgba(11,85,85,0.07)
}




</style>