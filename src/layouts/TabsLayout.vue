<template>
    <el-tabs v-model="currentTab.name" class="demo-tabs" closable @tab-remove="remove" @tab-click="handleClick">
        <el-tab-pane v-for="item in tabs" :key="item.url" :label="item.name" :name="item.name">
            <template #label>
                <span class="custom-tabs-label">
                    <el-icon>
                        <component :is="item.icon"></component>
                    </el-icon>
                    <span>{{ item.name }}</span>
                </span>
            </template>
        </el-tab-pane>
    </el-tabs>
    <RouterView v-slot="{Component}">
        <KeepAlive>
            <component :is="Component" :key="$route.name" v-if="$route.meta.keepAlive" />
        </KeepAlive>
        <component :is="Component" :key="$route.name" v-if="!$route.meta.keepAlive" />
    </RouterView>
</template>

<script lang="ts" setup>
import { useTabsStore } from '@/store/tabs';
import { MenuItem } from '@/types';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
import { useUserStore } from '@/store/auth';

const tabsStore = useTabsStore()
const {tabs,currentTab} = storeToRefs(tabsStore)
const {addTab,setCurrentTab,removeTab} = tabsStore

const userStore = useUserStore()

// 每次一刷新，tabs中就只会剩下数据面板，所以要把当前页面的tab保留下来
// 首先通过当前页面的route.path获取到路径，然后从menu中找到相应的信息，最后调用addTab的方法
function findObjectByUrl(menu: any[],url:string){
    // 对menu中的元素遍历，如果url匹配成功，则返回item
    // 如果没有匹配成功，且item有child，则递归调用该方法
    // 如果实在没有匹配的，则返回null
    for(const item of menu){
        if(item.url === url) return item
        if(item.children){
            const found:any = findObjectByUrl(item.children,url)
            if(found) return found
        }
    }
    return null
}

const route = useRoute()
const {name,icon,url} = findObjectByUrl(userStore.menu,route.path)
addTab(name,url,icon)
setCurrentTab(name,icon)


const router = useRouter()
const handleClick = (tab: any) => {
    // console.log(tab)
    // 跳转路由
    router.push(tabs.value[tab.index].url)
    // 更新当前tab
    setCurrentTab(tabs.value[tab.index].name, tabs.value[tab.index].name)

}
const remove = (name:string)=>{
    removeTab(name)
    router.push(currentTab.value.url)
}

</script>




























<!-- <script setup lang="ts">
//import { ref } from 'vue'
import { useTabsStore } from "@/store/tabs.ts"
import { useUserStore } from '../store/auth';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
const router = useRouter()
const tabsStore = useTabsStore();
const { tabs,currentTab } = storeToRefs(tabsStore);
const {addTab,setCurrentTab,removeTab} = tabsStore
console.log(88, tabs.value) //这里验证，确实可以拿到store中的数据

//const activeName = ref('first')

import {  useRoute } from 'vue-router';
const route = useRoute()
const userStore = useUserStore()
const { menu } = storeToRefs(userStore)

function findObjectByUrl(arr:any[], url:string) {
    for (const item of arr) {
        if (item.url === url) {
            return item;
        }
        if (item.children) {
            const found:any = findObjectByUrl(item.children, url);
            if (found) {
                return found;
            }
        }
    }
    return null; // 如果未找到，返回 null
}

const { name, url, icon } = findObjectByUrl(menu.value, route.path)


// 刷新之后tabs会清空，所以需要立即调用添加
addTab(name, url, icon)
setCurrentTab(name, url)

const handleClick = (tab: any) => {
    console.log('tabs',tab)
    router.push(tabs.value[tab.index].url) //路由跳转
    setCurrentTab(tabs.value[tab.index].name, tabs.value[tab.index].url) //设置当前
}

const remove = (panelName: string) => {
    removeTab(panelName);
}
</script>

<style lang="less" scoped>
.demp-tabs{
    ::v-deep .is-active{
        background-color:rgb(34, 136, 255) !important;
            color: #fff !important ;
    }
}
</style> -->