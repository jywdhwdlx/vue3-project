<template>
    <el-sub-menu v-if="item.children" :index="item.url">
        <template #title>
            <el-icon>
                <component :is="item.icon"></component>
            </el-icon>
            <span>{{ item.name }}</span>
        </template>
        <my-menu v-for="child in item.children" :key="child.url" :item="child"></my-menu>
    </el-sub-menu>
    <el-menu-item v-else :index="item.url" @click="add(item.name,item.url,item.icon)">
        <el-icon>
            <component :is="item.icon"></component>
        </el-icon>
        <span>{{ item.name }}</span>
    </el-menu-item>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { MenuItem as MenuItemType } from "../../types/index"; //这里换成@符号会有bug，先不换了
import { useTabsStore } from '../../store/tabs';
 //这里换成@符号会有bug，先不换了
export default defineComponent({
    name: 'MyMenu', // 你可以给组件起一个名字
    props: {
        item: {
            type: Object as PropType<MenuItemType>, //使用 TypeScript 的 PropType 来指定 item 的具体类型为 MenuItemType
            required: true
        }
    },
    setup(){
        const tabStore = useTabsStore()
        const { addTab,setCurrentTab } = tabStore
        const add = (name: string, url: string, icon: string) => {
            addTab(name, url, icon);
            setCurrentTab(name,url)
        }
        return { add }
    },}
);


</script>