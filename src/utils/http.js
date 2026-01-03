import axios from "axios";
import { useRouter } from "vue-router";

// const router = useRouter()

const myInstance = axios.create({
    timeout:5000
})

myInstance.interceptors.request.use(config =>{
    const token = localStorage.getItem('access')
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

myInstance.interceptors.response.use(res => res, async error =>{
    if(error.response?.status === 401){
        const originalRequest = error.config    //原始请求的配置对象
        const refresh = localStorage.getItem('refresh')

        if(!refresh){
            clearAndLogin()
            return Promise.reject(error)
        }

        try{
            const res = await axios.post('/api/refresh',{refresh})
            localStorage.setItem('access',res.data.access)

            //更新原请求的 Authorization
            originalRequest.headers.Authorization = `Bearer ${res.data.access}`

            //重放原请求
            return myInstance(originalRequest)

        }catch(e){
            clearAndLogin()
            return Promise.reject(e)
        }
    }
    return Promise.reject(error)
})

function clearAndLogin() {
  localStorage.removeItem('access')
  localStorage.removeItem('refresh')
//   router.replace('/login')
}

export default myInstance