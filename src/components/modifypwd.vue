<script setup>
import {ref,onMounted} from 'vue'


// const token = ref('')
// onMounted(async() =>{
//     token.value = localStorage.getItem('access')
// })

const originpwd = ref('')
const oncepwd = ref('')
const twicepwd = ref('')

const submitpwd = async() =>{
    if(!originpwd.value||!oncepwd.value||!twicepwd.value){
        alert('密码不能为空!')
        return
    }

    const token = localStorage.getItem('access')
    fetch('/api/modifypwd',{
        method:'POST',
        headers:{'Content-Type':'application/json',
                 'Authorization':`Bearer ${token}`
        },
        body:JSON.stringify({originpwd:originpwd.value,oncepwd:oncepwd.value,twicepwd:twicepwd.value})
    })
    .then(res => res.json())
    .then(async data => {
        if(data.modify===0){
            alert('修改成功!')
            originpwd.value=null
            oncepwd.value=null
            twicepwd.value=null
        }
        else if(data.modify===1){
            alert('两次输入的密码不一致!')
        }
        else{
            alert('原密码错误!')
        }
    })
}

</script>

<template>
    <div style="display: flex; justify-content: center; align-items: center; height: 90vh;">
        <main class="area center">
            <section class="forenter">
                <p>修改密码</p>
                <div style="display: flex; flex-direction: column; justify-content:center; align-items: flex-end;">
                    <div class="onecolomn">
                        <label for="originpwd">原密码：</label>
                        <el-input type="password" v-model="originpwd" style="width: 200px;"></el-input>
                    </div>
                    <div class="onecolomn">
                        <label for="oncepwd">修改后的密码：</label>
                        <el-input type="password" v-model="oncepwd" style="width: 200px;"></el-input>
                    </div>
                    <div class="onecolomn">
                        <label for="twicepwd">再次确认密码：</label>
                        <el-input type="password" v-model="twicepwd" style="width: 200px;"></el-input>
                    </div>
                </div>


                <footer style="margin-top: 5px; display: flex; gap:10px;">
                    <el-button type="success" @click="submitpwd">提交</el-button>
                    <router-link to="/menu">
                        <el-button>取消</el-button>
                    </router-link>
                </footer>
            </section>
            <aside class="rightcolor"></aside>
        </main>
    </div>
</template>

<style scoped>

.center{
    width: 40vw;
    height: 50vh;
    min-width: 500px;
    min-height: 350px;
    background-color: rgb(245, 224, 225);
    display: grid;
    grid-template-columns: repeat(3,1fr);
    grid-template-rows: repeat(3,1fr);
}

.rightcolor{
    background-color: rgb(199, 255, 255);
    grid-column: 3/4;
    grid-row: 1/4;
    border-radius: 0 6px 6px 0;
}

.forenter{
    display: flex;
    justify-content: center;
    align-items: center;
    grid-column: 1/3;
    grid-row: 1/4;
    display: flex;
    flex-direction: column;
}

.onecolomn{
    display: flex;
    margin:2px;
}

.onecolomn > label{
    font-size: 14px;
}


</style>