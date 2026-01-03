<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const map = ref(null)
const origin = ref(null)
const destination = ref(null)



onMounted(() => {
  document.title = "百度地图"

  map.value = new BMap.Map("map")     //创建地图对象
  const point = new BMap.Point(116.404, 39.915)   //创建一个坐标点
  map.value.centerAndZoom(point, 12)    //把point设为中心点，缩放级别为12
  map.value.enableScrollWheelZoom(true)  //允许鼠标滚轮缩放

  // 点击地图设置起点和终点
  map.value.addEventListener('click', (e) => {
    if (!origin.value) {
      origin.value = e.point
      alert('起点已选择')
    } else if (!destination.value) {
      destination.value = e.point
      alert('终点已选择')
    } else {
      alert('已经选择了起点和终点')
    }
  })
})

async function searchRoute(meth) {
  if(meth === 'clear'){
    map.value.clearOverlays()
    origin.value = null
    destination.value = null
    // alert('选择已清除')
    return
  }

  if (!origin.value || !destination.value) {
    alert('请先选择起点和终点')
    return
  }

  // 调用后端接口
  const originStr = `${origin.value.lat},${origin.value.lng}`
  const destinationStr = `${destination.value.lat},${destination.value.lng}`
  const res = await axios.post('api/route',{origin:originStr,destination:destinationStr,meth:meth})
  const data = res.data

  if (data.status !== 0) {
    alert('获取路线失败: ' + data.message)
    return
  }

  // 清除旧覆盖物
  map.value.clearOverlays()

  // 绘制路线
  const steps = data.result.routes[0].steps
  for (const step of steps) {
    // step.path 是字符串，先拆分再转换成 BMap.Point
    const points = step.path.split(';').map(item => {
      const [lng, lat] = item.split(',').map(Number)
      return new BMap.Point(lng, lat)
    })
    const polyline = new BMap.Polyline(points, { strokeColor: "blue", strokeWeight: 4, strokeOpacity: 0.7 })
    map.value.addOverlay(polyline)
  }

  // 添加起点终点标注
  map.value.addOverlay(new BMap.Marker(origin.value))
  map.value.addOverlay(new BMap.Marker(destination.value))
}
</script>


<template>
  <!-- <div style="width: 20px; height: 20px;"></div> -->
  
  <main style="display: flex; flex-direction: column; padding:30px 50px 0 50px; align-items: center;" >
    <div id="map" style="width: 80vw; height:77vh;"></div>
    <hr/>
    <footer class="area" style="display: flex; justify-content: space-around; background-color: #f1f1f1; width: 80vw;">
      <el-button type="primary" style="margin: 10px;" @click="searchRoute('driving')">搜索驾驶路线</el-button>
      <el-button type="primary" style="margin: 10px;" @click="searchRoute('walking')">搜索步行路线</el-button>
      <el-button type="primary" style="margin: 10px;" @click="searchRoute('clear')">清除标点</el-button>
    </footer>
  </main>



</template>

<style scoped>
#map {
  width: 80%;
  height: 80vh;
}

.area{
    background-color: antiquewhite;
    border: 1px rgb(218, 218, 218) solid;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    border-radius: 6px;
    transition: all 0.3s ease;
}
</style>