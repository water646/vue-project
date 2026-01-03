<script setup>
import axios from 'axios'
import { ref,onMounted,provide } from 'vue'
import Upimg from '../windows/uploadimg.vue'
import { useUserStore } from '@/stores/count'
import { useRouter,onBeforeRouteLeave } from 'vue-router'

const router = useRouter()

const audio = ref(null)
const isplaying = ref([])
const existplaying = ref(false)
const store = useUserStore();

const musiclist = ref([])
const lasturl = ref('')
const lastindex = ref()
const ourl = ref('')
const delelist = ref([])
const predele = ref(false)
const comdelelst = ref([])
const duration = ref(0)

const onload = async() =>{
    const res = await axios.get('api/getmusic')

    musiclist.value = res.data.musics
    ourl.value = res.data.url
}

onMounted(async() =>{
    onload();
    // console.log(musiclist.value[0])
})

onBeforeRouteLeave((to, from, next) => {
    if (audio.value) {
        audio.value.pause()       // 停止播放
        audio.value.currentTime = 0  // 重置播放进度
        existplaying.value = false
    }
    next()  // 允许路由跳转
})


const playmusic = (index) =>{

    const name = musiclist.value[index].name
    const url = `${ourl.value}${name}`
    if(!audio.value){
        audio.value = new Audio(url)
    }
    else if(lasturl.value!== url){      //若音乐与上一首不同
        audio.value.pause();            //停止上一首
        audio.value.src = url           
        isplaying.value[index] = true   //标记当前音乐为播放
        isplaying.value[lastindex.value] = false    //标记上一首为停止
        existplaying.value = true   //标记存在音乐播放
        audio.value.play();
    }

    if(!existplaying.value){
        audio.value.play();
        isplaying.value[index] = true
        existplaying.value = true
    }
    else if(lasturl.value === url){
        audio.value.pause();
        isplaying.value[index] = false
        existplaying.value = false
    }

    lasturl.value=url
    lastindex.value = index
    duration.value = audio.value.duration

    audio.value.onended = () =>{
        isplaying.value[index] = false
        existplaying.value = false
        audio.value.pause()
    }

    audio.value.onloadedmetadata = () =>{
        duration.value = audio.value.duration
    }
}

const to_api = ref('/api/postmusic')

const topredele = () =>{
    predele.value = !predele.value
}

const confirmDelete = async() =>{

    for(let i=0;i<delelist.value.length;i++){
        // console.log(delelist.value[i])
        if(delelist.value[i]){
            comdelelst.value.push(musiclist.value[i].name)
        }
    }
    
    const res = await axios.post('api/deletemusic',{'deletelist':comdelelst.value})

    if(comdelelst.value.length!==0){
        alert('删除成功')
        onload()
    }

}


provide('fmess',{ api:to_api.value,
    Closewindow:store.changeupmusic,
    form:'.mp3,audio/mpeg',
    onload:onload
})




</script>



<template>
    <div class="bg">
        <main>
            <ul class="list">
                <li class="singlemusic" style="margin: 0; padding:15px 0 10px 0; background: rgba(244,244,244,1); width: 100%; position: sticky; top:0; z-index: 1; box-sizing: border-box;">
                    <div>名称</div>
                    <div>上传者</div>
                    <div style="position: relative; right: 7px;">播放</div>
                    <div style="grid-column: 5/6; position: relative; right: 15px;" v-if="predele">选择</div>
                </li>
                <li class="singlemusic" style="font-size: small;" :class="{playingcolomn:isplaying[index]}" v-for="(item,index) in musiclist">
                    <div>{{ musiclist[index].name }}</div>
                    <div>{{ musiclist[index].uploader }}</div>
                    <el-icon class="play" v-if="isplaying[index]" @click="playmusic(index)"><VideoPause /></el-icon>
                    <el-icon class="play" v-if="!isplaying[index]" @click="playmusic(index)"><VideoPlay /></el-icon>
                    <div v-show="isplaying[index]"><span>时长：{{ Math.floor(duration / 60) }}:{{ Math.floor(duration % 60).toString().padStart(2,'0') }}</span></div>
                    <el-checkbox style="grid-column: 5/6;" v-model="delelist[index]" v-if="predele"/>          
                </li>
            </ul>
            <div class="buttons">
                <el-button type="primary" @click="store.changeupmusic">上传音乐</el-button>
                <el-button v-if="!predele" type="danger" @click="topredele">删除音乐</el-button>
                <el-button v-if="predele" type="danger" @click="confirmDelete">删除</el-button>
                <el-button v-if="predele" @click="topredele">取消</el-button>
            </div>


            <Upimg v-if="store.upmusic"></Upimg>
        </main>
    </div>


</template>

<style scoped>

.bg{
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg,rgb(147, 255, 176),rgb(92, 195, 255));
    display: flex;
    justify-content: center;
    align-items: center;
}

main{
    padding:0 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
}

.list{
    width: 80%;
    min-width: 70%;
    background: rgba(255, 255, 255, 0.8);
    max-height: 75vh;
    height: 75vh;
    overflow-y: auto;
    /* display: grid; */
    border-radius: 6px;
    box-shadow: 2px 6px 4px rgba(0,0,0,0.3);
    padding-bottom:5px;
    animation: fadeIn 0.6s ease;
    padding: 0 ;
    /* grid-template-columns: 5fr 4fr 1fr; */
    /* grid-template-rows: repeat(9,1fr); */
}

.singlemusic{
    display: grid;
    align-items: center;
    justify-items: center;
    grid-template-columns: 5fr 4fr 2fr 1fr 1fr;
    grid-template-rows: 1fr;
    border-bottom: 1px solid rgba(110, 110, 110, 0.4);
    margin:0 0px 0 0px;
    padding:30px 15px 15px 15px;
}


.play{
    padding: 5px;
    transform: scale(1.5);
    z-index: 0;
    /* border-radius: 50%; */
}

.play:hover{
    background-color: rgba(233,233,233,0.4);
    cursor: pointer;
}

.el-checkbox{
    transform: scale(1.5);
}

.buttons{
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    width: 70%;
}

.playingcolomn{
    background: rgba(128, 162, 171, 0.212);
}

@keyframes fadeIn{
    from{
        opacity: 0;
        transform: translateY(-20px);
    }
    to{
        opacity: 1;
        transform: translateY(0);
    }
}

</style>