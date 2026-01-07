<template>
    <div class="bg">
        <div class="login">
            <div class="logo">
                <img :src="logo" alt="" width="70px" height="70px">
                <h1 class="ml">动力港能源管理平台</h1>
            </div>
            <el-form :model="ruleForm" :rules="rules" ref="formRef">
                <el-form-item prop="username">
                   <el-input v-model="ruleForm.username" placeholder="请输入用户名" prefix-icon="User"/>  
                </el-form-item>
                <el-form-item prop="password">
                    <el-input v-model="ruleForm.password" placeholder="请输入密码" prefix-icon="Lock" type="password"/>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" style="width: 100%;" @click="handleLogin()">登录</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script setup lang="ts">
import logo from '@/assets/logo.png'
import { reactive, ref } from 'vue';
import type { FormInstance, FormRules } from 'element-plus'
import { useUserStore } from '../store/auth';
import { useRouter } from 'vue-router';

const userStore = useUserStore()
const router = useRouter()

interface RuleForm{
    username:string,
    password:string
}

const ruleForm:RuleForm = reactive({
    username:'',
    password:''
})

const rules = reactive<FormRules<RuleForm>>({
    username:[
        {required:true,message:'请输入用户名',trigger:'blur'},
        {min:3,max:12,message:'用户名长度为3-12个字符',trigger:'blur'}
    ],
    password:[
        {required:true,message:'请输入密码',trigger:'blur'},
        {pattern:/^[a-zA-Z0-9]{6,12}$/,message:'密码长度为6-12个字符，且只能为字母或数字'}
    ]
})

const formRef = ref<FormInstance>()

const handleLogin = () => {
    formRef.value?.validate( async (valid:boolean) => {
        if(valid){
           await userStore.login(ruleForm,router)
        }
    })
}
</script>

<style lang="less" scoped>
.bg{
    background-image: url('@/assets/bg.png');
    background-size: cover; // 全屏
    background-position: center;
    background-repeat: no-repeat;
    height: 100vh;//设置元素高度为视口高度（100vh = 100% 视口高度）

    .login{
        width: 460px;
        height: 260px;
        padding: 20px;
        position: absolute;
        top: 50%;
        margin-top: -150px;
        left: 10%;
        box-shadow: 0 0 10px 10px #f4f4f4;

        .logo{
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 40px;

            h1{
                color: rgb(14, 53, 148);
            }
        }

    }
}
</style>
<!-- <template>
    <div class="bg">
        <div class="login"></div>
    </div>
</template> -->


<!-- <style scoped lang="less">
.bg {
    background-image: url('@/assets/bg.png');
    background-size: cover; // 保持图像的纵横比并将图像缩放成将完全覆盖背景定位区域的最小大小
    background-position: center;
    background-repeat: no-repeat; //不重复显示
    height: 100vh; //设置元素高度为视口高度（100vh = 100% 视口高度）

    .login{
        height:300px;
        width:500px;
        position: absolute;
        top:50%;
        transform: translateY(-50%);
        left:10%;
        background-color: aquamarine;
    }
}
</style> -->