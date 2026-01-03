<script setup> 
import axios from 'axios';
import { onMounted,ref } from 'vue';

const city = ref('')
const fixcity = ref('')
const Ltemperature = ref('')
const Htemperature = ref('')
const weather1 = ref('')
const weather1img = ref('')
const statuscode = ref(0)
const winddire = ref('')
const windlevel = ref('')

const searchWeather = async() =>{
    const res = await axios.post('http://101.35.2.25/api/tianqi/tqyb.php',null,{params:{
            id:'10011544',
            key:'787dfd099ae2b706c3e0cc61a785da17',
            place:city.value
    }})
    fixcity.value = res.data.shi;
    Ltemperature.value = res.data.wd2;
    Htemperature.value = res.data.wd1;
    weather1.value = res.data.weather1;
    weather1img.value = res.data.weather1img;
    winddire.value = res.data.winddirection1;
    windlevel.value = res.data.windleve1;
    statuscode.value = res.data.code;
    // console.log(res.data)
}

</script>

<template>
    <div class="bg">
        <main class="area">
            <div style="font-size: large; margin: 15% 0 5% 0;">城市天气查询</div>
            <el-input placeholder="请输入城市" v-model="city" style="width: 80%; height:50px; margin-bottom:5% ;"></el-input>
            <div v-if="statuscode===200" class="area weatherinfo">
                <div>城市：{{ fixcity }}</div>
                <div>气温：{{ Ltemperature }} °C到{{ Htemperature }} °C</div>
                <div style="display: flex;align-items: center;">天气：{{ weather1 }} 
                    <img :src="weather1img" alt="" style="width:2em; height:2em">
                </div>
                <div>风向：{{ winddire }} {{ windlevel }}</div>
            </div>
            <div v-if="statuscode===400" style="margin:10px;">查询失败</div>
            <el-button style="background:linear-gradient(135deg,#6a93ff, #D8C5A6);" @click="searchWeather">查询</el-button>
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

.bg main{
    width: 400px;
    height: auto;
    box-shadow: 2px 6px 6px rgba(0,0,0,0.2);
    background: rgba(255,255,255,0.85);
    animation: fadeIn 0.6s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom:20px;
}

@keyframes fadeIn{
    from{
        opacity: 0;
        transform: translateY(-80px);
    }
    to{
        opacity: 1;
        transform: translateY(0);
    }
}

.weatherinfo{
    background:#f8f9fc;
    padding:10px; 
    margin:10px;
    width: 80%;
    animation: fadeIn 0.6s ease;
}


</style>
