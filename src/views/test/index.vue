<template>
    <div>
        <button @click="(e) => handleClick1(e,1)">写法1</button>
        <button @click="handleClick1($event,1)">写法2</button>
    </div>
    <div>
        <el-card class="card">
            <div>
                <span>上装：</span>
                <el-tag effect="light" :type="currentSelect[0] === -1 ? 'primary' : 'info'"
                    @click="handleClick(0, -1, '')">全部</el-tag>
                <el-tag v-for="(item, index) in data.coat" :key="index" effect="light"
                    @click="handleClick(0, index, item)" :type="currentSelect[0] === index ? 'primary' : 'info'">
                    {{ item }}
                </el-tag>
            </div>
            <div>
                <span>下装：</span>
                <el-tag effect="light" :type="currentSelect[1] === -1 ? 'primary' : 'info'"
                    @click="handleClick(1, -1, '')">全部</el-tag>
                <el-tag v-for="(item, index) in data.pants" :key="index" effect="light"
                    @click="handleClick(1, index, item)" :type="currentSelect[1] === index ? 'primary' : 'info'">
                    {{ item }}
                </el-tag>
            </div>
            <div>
                <span>裙装：</span>
                <el-tag effect="light" @click="handleClick(2, -1, '')"
                    :type="currentSelect[2] === -1 ? 'primary' : 'info'">全部</el-tag>
                <el-tag v-for="(item, index) in data.dress" :key="index" effect="light"
                    @click="handleClick(2, index, item)" :type="currentSelect[2] === index ? 'primary' : 'info'">
                    {{ item }}
                </el-tag>
            </div>
            <div>
                <span>已选：</span>
                <el-tag v-for="(item, index) in selectedList" :key="index" closable :disable-transitions="false"
                    type="success" @close="handleClose(index)">{{ item.name }}</el-tag>
            </div>

        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'


const handleClick1 = (e:Event,a:number) => {
    console.log(e,a)
}
let data = {
    coat: ['针织衫', '毛呢外套', 'T恤', '羽绒服', '棉衣'],
    pants: ['牛仔裤', '铅笔裤', '休闲裤', '打底裤'],
    dress: ['连衣裙', '半身裙', '长袖连衣裙', '中长款连衣裙']
}

let currentSelect = ref<number[]>([-1, -1, -1])
let selectedList = ref<{ num: number, name: string }[]>([])
const handleClick = (num: number, index: number, name: string) => {
    currentSelect.value[num] = index
    const ind = selectedList.value.findIndex(item => item.num === num)
    if (name === '' && ind !== -1) {
        selectedList.value.splice(ind, 1)
    }
    else if (name !== '' && ind === -1) {
        selectedList.value.push({ num, name })
    } else if (name !== '' && ind !== -1) {
        selectedList.value[ind] = { num, name }
    }

}
const handleClose = (index: number) => {
    const num = selectedList.value[index].num
    currentSelect.value[num] = -1
    selectedList.value.splice(index, 1)
}

</script>

<style lang="less" scoped>
.card {
    .el-tag {
        margin-right: 10px;
    }
}
</style>