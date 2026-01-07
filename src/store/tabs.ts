import { defineStore } from "pinia";
import type { MenuItem } from "../types";
import { ref } from "vue";

export const useTabsStore = defineStore('tabs', () => {
    // { name: "数据看板", url: "/dashboard", icon: "DataLine" }
    const tabs = ref<MenuItem[]>([]);
    const currentTab = ref<{ name: string; url: string }>({ name: "数据看板", url: "/dashboard" });
    const addTab = (name: string, url: string, icon: string) => {
        if (!tabs.value.some(tab => tab.url === url)) {
            tabs.value.push({ name, url, icon });
        }
    }
    const setCurrentTab = (name: string, url: string) => {
        currentTab.value = { name, url }

    }
    const removeTab = (name: string) => {
        // 删除指定路径的选项卡
        const index = tabs.value.findIndex(tab => tab.name === name)
        if(currentTab.value.name === name){
            setCurrentTab(tabs.value[index - 1].name, tabs.value[index - 1].url)
            if(index===0) return
        }
        tabs.value = tabs.value.filter(tab => tab.name !== name)
    }
    return { tabs, addTab, currentTab, setCurrentTab, removeTab }
})

