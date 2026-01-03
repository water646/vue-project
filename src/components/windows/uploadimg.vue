<script setup>
import { useUserStore } from '@/stores/count';
import { useRouter } from 'vue-router';
import { ref,inject,onMounted } from 'vue'

const router = useRouter()
const store = useUserStore();


const uploadHeaders = ref({})

onMounted(() => {
    const token = localStorage.getItem('access')
    console.log(token)
    if (token) {
        uploadHeaders.value = {
            Authorization: `Bearer ${token}`
        }
    }
})

const uploadSuccess = () =>{
    alert('上传成功')
    fmess.Closewindow()
    fmess.onload()
}

const uploadFail = () =>{
    alert('上传失败')
}

const windowtop = ref(120)
const windowleft = ref(500)

const fmess = inject('fmess')

let offsetX = 0
let offsetY = 0

const startdrag = (event) =>{
    offsetY =  event.clientY - windowtop.value
    offsetX =  event.clientX - windowleft.value
    
    addEventListener('mousemove',dragging)
    addEventListener('mouseup',enddrag)
}

const dragging = (event) =>{
    if(event.clientY - offsetY>0){
        windowtop.value = event.clientY - offsetY
    }
    if(event.clientX - offsetX>0){
        windowleft.value = event.clientX - offsetX 
    }

}

const enddrag = () =>{
    removeEventListener('mousemove',dragging)
    removeEventListener('mouseup',enddrag)
}


// const emit = defineEmits(['Closewindow'])

</script>

<template>

    <div class="modifyhead" @mousedown="startdrag" :style="{top:windowtop+'px',left:windowleft+'px'}">
        <section class="downsideUpimg">
            <el-icon @click="fmess.Closewindow" class="closebutton"><Close/></el-icon>
            <el-upload class="dragarea" 
            :accept="fmess.form" drag 
            :action="fmess.api" 
            :on-success="uploadSuccess" :on-error="uploadFail"   
            :headers="uploadHeaders">
                <div>拖动文件到此处上传</div>
                <div style="font-size: small; color: #999;">文件格式:{{ fmess.form }}</div>
            </el-upload>
            <el-upload class="avatar-uploader" :accept="fmess.form" style="display: flex; flex-direction: column;" :action="fmess.api"  :on-success="uploadSuccess" :on-error="uploadFail">
                <el-button type="primary">上传文件</el-button>
            </el-upload>
        </section>
    </div>

</template>


<style scoped>
@media(max-width:500px){
    .modifyhead{
        display: none;
    }
}

@media(max-height:500px){
    .modifyhead{
        display: none;
    }
}

.modifyhead{
    position: absolute;
    background: white;
    height:55vh;
    width:40vw;
    border-radius:6px 6px 6px 6px;
    border: 1px solid black;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width:400px;
    min-height: 250px;
    z-index: 1;
}

.modifyhead::before{
    content: '';
    background-color: #005BAC;
    width: 40vw;
    height: 40px;
    display: block;
    border-radius:6px 6px 0 0;
    min-width:400px;
    min-height: 40px;
}

.dragarea{
    border: 1px solid #d6d6d6;
    width: 100%;
    height: 75%;
    margin:10px;
    display: flex;
    justify-content: center;
    align-items: center;
    display: flex;
    flex-direction: column;
}

.downsideUpimg{
    margin:10px;
    flex:1;
    width: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.closebutton{
    position: absolute;
    height:40px;
    width: 6%;
    right: 0;
    top:0;
    cursor: pointer;
    color:white
}

.closebutton:hover{
    background-color: #4172b2;
    border-radius: 0 6px 0 0;
}

</style>