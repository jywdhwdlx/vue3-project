<template>
    <div class="header">
        <div class="personal">
            <el-badge is-dot class="item"><el-icon>
                    <Bell />
                </el-icon></el-badge>
            <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" class="ml mr"/>
            <el-dropdown class="item" @command="handleCommand">
                <span class="el-dropdown-link">
                    欢迎你，{{ username }}
                    <el-icon class="el-icon--right">
                        <arrow-down />
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item icon="User" command="user">个人中心</el-dropdown-item>
                        <el-dropdown-item icon="SwitchButton" command="logout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useUserStore } from '../../store/auth';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useTabsStore } from '@/store/tabs';

const router = useRouter()
const userStore = useUserStore()
const {username} = storeToRefs(userStore)
const tabsStore = useTabsStore()

const handleCommand = (command:string) => {
    if(command==='user'){
        router.push('/personal')
    }else if(command=='logout'){
        userStore.logout()
        // tabsStore.clearTab()
        router.push('/login')
    }
    
}
</script>

<style lang="less" scoped>
.header{
    background-color: white;
    height: 60px;
    padding: 0 20px;
    .personal{
        float: right;
        display: flex;
        align-items: center;
        .item{
            margin-top: 12px;
        }
    }
}
</style>