<script setup lang="ts">
import axios from 'axios'
import {onBeforeMount, onMounted, ref} from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/count';


//需要使用路由信息，用这个
const route = useRoute()

//需要跳转路由，用这个
const router = useRouter()

//取路由动态参数
const usname = ref('')
const ques = ref('')
const answer = ref('')
const pic = ref(null)
const store = useUserStore()


onBeforeMount(async () => {

    //挂载时等待获取参数，存放在res中
    const res = await axios.get('/api/main')
    usname.value = res.data.user
    pic.value = res.data.pic


    // var topname = document.getElementById('dingwen')
    // topname.innerText='deepseek';


    document.title = "平台"
})

const dpsk = async() =>{
    if(ques.value===''){
        alert('内容不可为空')
        return
    }
    const res = await axios.post('/api/askds',{question:ques.value})

    ques.value=''

    if(res.data.answer){
        answer.value = res.data.answer
    }

}

const ftdpsk = async() =>{
    if(ques.value===''){
        // alert('内容不可为空')
        return
    }

    const apikey:string = 'sk-57d83a5aeaac408189806042855408bc'
    const processed_ques:string=ques.value + '(回答尽量精简)'

    const data = {
        "model": "deepseek-chat",
        "messages": [{"role": "user", "content": processed_ques}],
        "temperature": 0.7,
        "max_tokens": 2000
    }

    const headers = {
        'Authorization':`Bearer ${apikey}`,
        'Content-Type':'application/json'
    }

    const res = await axios.post('https://api.deepseek.com/v1/chat/completions',data,{headers:headers})
    ques.value=''
    answer.value = res.data.choices[0].message.content
}


</script>


<template>
        <div style="display: flex; flex-direction: column; justify-content: space-around;  align-items: center;">
            <div id="ds">
                <div v-if="answer">
                    <strong>回答：</strong>
                    <p>{{ answer }}</p>
                </div>
            </div>

            <footer id="xiamian">
                <div id="xmneirong">
                    <div style="display: flex;">
                        <el-input v-model="ques" type="textarea" rows="3" placeholder="问deepseek..." style="width:300px; margin:2% 0;"></el-input>
                        <el-button @click="ftdpsk" style="margin:8% 3%">发送</el-button>
                    </div>
                </div>                
            </footer>
        </div>
</template>

<style scoped>
#ds {
    width: 85vw;
    max-height: 700px;
    height:75vh;
    padding: 10px 0 5px 5px;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    margin-top:10px ;
    background: rgb(255,255,200);
    overflow-y: auto;
}

#xiamian {
    display: flex;
    justify-content: space-around;
    margin-top: 10px;
}

#xmneirong{
    height:90px;
    width:85vw;
    background: linear-gradient(90deg,aquamarine,aquamarine);
    display: flex;
    justify-content: space-around;
    border-radius: 6px;
    padding:3px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.area{
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
}


</style>