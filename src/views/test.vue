<template>
    <input type="text" v-model="content" @change="handleChange">
    <ul>
        <li v-if="loading"></li>
        <li v-for="(item, index) in data" v-else>
            {{ item.content }}
        </li>
    </ul>
</template>

<script>
import { ref } from 'vue';

let content = ref()
let data = ref([])
let loading = ref(false)
let error = ref()
const handleChange = async () => {
    //只要为空，就把data清空
    if (!content.value.trim()) {
        data.value = []
        return
    }
    loading.value = true
    error.value = null
    try {
        const newData = await get('url')
        data.value = newData
    } catch (err) {
        error.value = err
        data.value = []
        console.log(error.value)
    } finally {
        loading.value = false
    }
}
const debounce = (fn, delay) => {
    let timer = null
    return function (...args) {
        if (!timer) {
            fn.call(this, ...args)
        }
        else if (timer) {
            clearTimeout(timer)
        }
        timer = setTimeout(() => {
            fn.call(this, ...args)
        }, delay);
    }
}

const handleChange1 = debounce(handleChange, 1000)

</script>