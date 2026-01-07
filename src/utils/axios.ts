import axios,{type AxiosInstance} from 'axios'
import { ElNotification } from 'element-plus'

export const service:AxiosInstance = axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    timeout:5000
})

// 请求拦截器
service.interceptors.request.use(
    (config)=>{
        return config
    },          
    (error)=>{
        ElNotification({
            title: 'Error',
            message: error.message,
            duration: 0,
            type:'error'
        })
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    (response) => {
        if(response.data.code!=200){
            ElNotification({
                title: 'Error',
                message: response.data.message,
                duration: 0,
                type: 'error'
            })
        }else{
            return response.data
        }
        
    },
    (error) => {
        ElNotification({
            title: 'Error',
            message: error.message,
            duration: 0,
            type: 'error'
        })
        return Promise.reject(error)
    }
)