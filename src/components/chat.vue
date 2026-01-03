<script setup lang="ts">
import myInstance from '@/utils/http';
import axios from 'axios'
import {onBeforeMount, onMounted, ref, reactive, nextTick} from 'vue'
import { useRoute, useRouter } from 'vue-router';

//需要使用路由信息，用这个
const route = useRoute()

//需要跳转路由，用这个
const router = useRouter()

//取路由动态参数
const usname = ref<string>('')
const texts = ref<Array<Texttype>>([])
const says = ref<string>('')
const dels = ref('')
const pic = ref<string>(null)
const chatpics = ref<Array<string>>([])
const predele = ref<boolean>(false)
const delechecklist = ref<boolean[]>([])

interface Texttype{
    id:number; text:string; time:string; outer:string
}

interface Maininfo{
    texts:Array<Texttype>
    user:string
    pic:string
    chatpics:Array<string>
}

const onload = async():Promise<void> =>{
    //挂载时等待获取参数，存放在res中
    const res = await myInstance.get<Maininfo>('/api/main')
    texts.value = res.data.texts
    usname.value = res.data.user
    pic.value = res.data.pic
    chatpics.value = res.data.chatpics
}

onMounted(async () => {

    await onload()
    await nextTick()

    if(usname.value===null){
        router.push('/login');
    }

    drawchart()

    document.title = "平台"
})

const send = async() =>{
    const res = await myInstance.post<{success:boolean}>('/api/main',
     {usname:usname.value,chat:says.value})

    if(res.data.success){
        onload()
        says.value = ''
    } 
    
}

const dele = () =>{
    predele.value=!predele.value
}

const confirmdele = async() =>{
    const deleid = ref<number[]>([])
    for(let i=0;i<delechecklist.value.length;i++){
        if(delechecklist.value[i]===true){
            deleid.value.push(texts.value[i].id)
        }
    }
    if(deleid.value.length===0){
        return;
    }
    const res = await myInstance.post<boolean>('/api/del',{delelist:deleid.value})
    
    onload();

    for(let i=0;i<delechecklist.value.length;i++){
        delechecklist.value[i] = false
    }

}

const deleall = () =>{
    for(let i=0;i<texts.value.length;i++){
        delechecklist.value[i]=!delechecklist.value[i];
    }
}

import * as echarts from 'echarts'
const showchart = ref<boolean>(false)
const chartRef = ref(null)
const drawchart = async() => {
    console.log(chartRef.value)

    const chart = echarts.init(chartRef.value)

    const res = await myInstance.get<Maininfo>('api/main')

    const users:Array<string> = []
    const unordedmap:Array<{name:string,value:number}> = []
    for(const item of res.data.texts){
        if(!users.includes(item.outer)){
            users.push(item.outer)
            const initdata:{name:string,value:number} = {name:item.outer,value:1}
            unordedmap.push(initdata)
        }
        else{
            for(const it of unordedmap){
                if(it.name===item.outer){
                    it.value+=1
                }
            }
        }
    }

    const option = {
        title:{text:'用户留言比例'},
        tooltip:{formatter:'{b}:{c}({d}%)'},
        series:[{type:'pie',data:unordedmap}]
    }

    const option1 = {
        title:{text:'各用户留言数'},
        xAxis:{type:'category',data:unordedmap.map(item => item.name)},
        yAxis:{type:'value'},
        tooltip:{trigger:'item'},
        series:[{type:'bar',data:unordedmap.map(item => item.value)}]
    }

    chart.setOption(option)
}

</script>


<template>
        <div style="display: flex; flex-direction: column; justify-content: space-around; align-items: center;">
        <main id="zhongse">
            <div id="zhongjian">
                <div v-for="(text,index) in texts" style="display: flex; margin:5px; border: 1px solid aqua; width:80vw; min-width: 800px;">
                    <img :src="chatpics[index]" alt="no picture" style="height: 34px; width:34px; min-width:34px; position:relative; margin:8px; border-radius: 50%;">
                    <div style="display: flex; flex-direction: column;">
                        <div style="font-size: 12px; color:#999; position:relative; margin-top:2px;">{{new Date(text.time).toLocaleString() }}</div>
                        <div style="color:#666; position: relative; overflow-y: auto;">{{ text.outer }}:{{ text.text }}</div>
                    </div>
                    <div v-if="predele" style="display: flex; justify-content: flex-end; flex:1; padding:4px; align-items: center;">
                        <el-checkbox v-model="delechecklist[index]" style="transform: scale(1.4);"></el-checkbox>
                    </div>
                </div>
                <div ref="chartRef" v-show="showchart" style="position: absolute; top:0; right:0; width: 300px; height: 230px; z-index: 100; background: #ffffff; border: 1px solid black;"></div>
            </div>
        </main>

        <footer id="xiamian">
            <div id="xmneirong">
                <div style="display: flex;">
                    <el-input v-model="says" type="textarea" rows="3" placeholder="输入要发送的文字内容" style="width:300px; margin:2% 0;"></el-input>
                    <el-button type="primary" @click="send" style="margin:8% 3%">发送</el-button>
                </div>

                <div style="display: flex; align-items: center;">
                    <!-- <el-input v-model="dels" type="textarea" rows="3" placeholder="输入要删除的文字内容" style="width:300px; margin:2% 0;"></el-input> -->
                    <el-button v-if="!predele" type="danger" @click="dele" >删除留言</el-button>
                    
                    <el-button v-if="predele" @click="deleall" >全选</el-button>
                    <el-button v-if="predele" type="danger" @click="confirmdele" >确认删除</el-button>
                    <el-button v-if="predele" @click="dele" >取消</el-button>                
                </div>
                <div @click="() =>{showchart = !showchart}" style="position: absolute;bottom: 5px; right:5px; color: rgba(155,155,155,1); cursor: pointer;">{{showchart?'关闭':'显示'}}统计数据</div> 
            </div>
        </footer>
        </div>
</template>

<style scoped>
#zhongse {
    padding: 10px; 
    display: flex;
}

#zhongjian {
    width: 85vw;
    max-height: 700px;      /*防止消息过多挤爆框*/
    height:75vh;
    padding:10px 0 5px 5px;
    background-color: #ffffff;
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
    min-width: 800px;
    background-color: aquamarine;
    display: flex;
    justify-content: space-around;
    border-radius: 6px;
    padding:3px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    position: relative;
}

/* .area{
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
} */


</style>