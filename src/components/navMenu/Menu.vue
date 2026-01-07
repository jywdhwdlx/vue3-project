<template>
        <div class="logo">
        <img :src="logo" width="34px" height="34px" />
        <h1>动力港</h1>
    </div>
    <el-menu :router="true" :default-active="$route.path">
        <menu-item v-for="item in menuItems" :key="item.url" :item="item"></menu-item>
    </el-menu>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/auth.ts';
import MenuItem from './MenuItem.vue';
import logo from '@/assets/logo.png'
const userStore = useUserStore();
const menuItems=userStore.menu

</script>

<style scoped lang="less">
  .logo{
    display: flex;justify-content: center;height: 50px;align-items: center;padding:10px 0; 
    img{margin-left: -10px;}
    h1{color:#333;margin-left: 10px;font-size: 22px }
      
  }
  .el-menu{
    border-right: none; 
  }

  .is-active{background-color: rgb(34 , 136, 255);color: #fff !important;}
.is-active>div span{color: #fff }
.el-menu-item:hover{
    background-color: rgb(34 , 136, 255) !important;color: #fff !important;
}
</style>