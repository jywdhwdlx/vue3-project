<template>
    <div>
        <span>
            1
        </span>
    </div>
    {{ time }}
</template>

<script setup lang="ts">
import { ref,onMounted,onUnmounted } from 'vue'

const time = ref(60)
let timer: string | number | NodeJS.Timeout | null | undefined = null

const countDown = () => {
    timer = window.setInterval(()=>{
        if(time.value>0){
            time.value--
        }else{
            clearInterval(timer!)
        }
    },1000)
}

onMounted(()=>{
    countDown()
})
onUnmounted(()=>{
    if(timer){
        clearInterval(timer)
    }
})
</script>

<style lang="less" scoped>
</style>