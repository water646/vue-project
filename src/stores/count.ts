import { defineStore } from "pinia";
import {ref} from 'vue'

//创建一个全局仓库，名字叫cangku
export const useUserStore = defineStore('cangku',()=>{
    const menucount = ref(0)
    const modifyheadWindow = ref(false)
    const upmusic = ref(false)

    function addmenuCount(){
        menucount.value +=1;
    }

    function changeheadWindow(){
        modifyheadWindow.value = !modifyheadWindow.value
    }

    function changeupmusic(){
        upmusic.value = !upmusic.value
    }    

    return {menucount,addmenuCount,modifyheadWindow,changeheadWindow,upmusic,changeupmusic}
})