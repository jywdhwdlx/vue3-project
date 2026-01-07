<template>
  <el-card>
    <div class="mt">
      <span class="title">文章类型：</span>
      <el-tag :type="currentIndex[0] == -1 ? 'primary' : 'info'" @click="handleSelect(-1, 0, '')">全部</el-tag>
      <el-tag :type="currentIndex[0] == index ? 'primary' : 'info'" class="ml" v-for="(item, index) in typeList.type"
        :key="index" @click="handleSelect(index, 0, item)">{{ item }}</el-tag>
    </div>
    <div class="mt">
      <span class="title">重要程度：</span>
      <el-tag :type="currentIndex[1] == -1 ? 'primary' : 'info'" @click="handleSelect(-1, 1, '')">全部</el-tag>
      <el-tag :type="currentIndex[1] == index ? 'primary' : 'info'" class="ml"
        v-for="(item, index) in typeList.important" :key="index" @click="handleSelect(index, 1, item)">{{ item
        }}</el-tag>
    </div>
    <div class="mt">
      <span class="title">发布渠道：</span>
      <el-tag :type="currentIndex[2] == -1 ? 'primary' : 'info'" @click="handleSelect(-1, 2, '')">全部</el-tag>
      <el-tag :type="currentIndex[2] == index ? 'primary' : 'info'" class="ml" v-for="(item, index) in typeList.publish"
        :key="index" @click="handleSelect(index, 2, item)">{{ item }}</el-tag>
    </div>
    <el-divider />
    <div>
      <span class="title">已选：</span>
      <el-tag class="mr" type="success" closable v-for="item in selectedList" :key="item.num" disable-transitions
        @close="handleClose(item.num)">{{ item.name }}</el-tag>
    </div>
  </el-card>
  <el-button type="primary" class="mt " @click="exportToHtml">导出富文本到HTML文件</el-button>
  <el-card class="mt">
    <Editor ref="editorRef" v-model="editorContent" api-key="xvbamfm2vokka8qoim9r801qtdlldskjschd51yha7zhuusp" :init="{
      language: 'zh_CN',
      plugins: 'advlist anchor autolink charmap code fullscreen help image insertdatetime link lists media preview searchreplace table visualblocks wordcount',
    }" />
  </el-card>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { typeListApi } from '../../api/document';
import Editor from '@tinymce/tinymce-vue'

interface ListType {
  important: string[],
  publish: string[],
  type: string[]
}
const typeList = ref<ListType>({
  important: [],
  publish: [],
  type: []
})

onMounted(async () => {
  const { data } = await typeListApi()
  typeList.value.important = data.important
  typeList.value.publish = data.publish
  typeList.value.type = data.type
  console.log(typeList.value);


})

const currentIndex = ref([-1, -1, -1])
const selectedList = ref<any>([])
const handleSelect = (index: number, num: number, name: string) => {
  //先找到num对应的selectList中的索引号
  const ind: number = selectedList.value.findIndex((item: any) => item.num === num)
  if (!name) {//如果点击的是全部，则把对应num的内容删掉
    selectedList.value = selectedList.value.filter((item: any) => item.num !== num)
  } else {
    if (ind == -1) {
      selectedList.value.push({ num, name })
    } else {
      selectedList.value[ind] = { num, name }
    }
  }
  currentIndex.value[num] = index
}
const handleClose = (num: number) => {
  selectedList.value = selectedList.value.filter((item: any) => item.num !== num)
  currentIndex.value[num] = -1
}

const editorContent = ref('')
const exportToHtml = () => {
  console.log(editorContent.value);
  // 获取编辑器内容
  // 创建一个 Blob 对象
  const blob = new Blob([editorContent.value], { type: 'text/html' });
  // 创建一个链接元素
  const link = document.createElement('a');
  // 将 Blob 对象的 URL 设置为链接地址
  link.href = URL.createObjectURL(blob);
  // 设置下载文件的名称
  link.download = 'document.html';
  // 触发点击事件以下载文件
  link.click();
  // 释放 URL 对象
  URL.revokeObjectURL(link.href);
}

// 防抖


</script>

<style lang="less" scoped>
.title {
  display: inline-block;
  width: 80px;
  font-size: 14px;
}

.el-tag {
  cursor: pointer;
}
</style>


<!-- <template>
  <el-card>
    <div>
      <el-tag :type="currentIndex[0]==-1?'primary':'info'" @click="handleIndex(0, index, '')">全部</el-tag>
      <el-tag :type="currentIndex[0]==index?'primary':'info'" v-for="(item,index) in typeList.type" :key="index"
        @click="handleIndex(0,index,item)">{{ item }}</el-tag>
    </div>
    <div>
      <el-tag :type="currentIndex[1] == -1 ? 'primary' : 'info'" @click="handleIndex(1, index, '')">全部</el-tag>
      <el-tag :type="currentIndex[1] == index ? 'primary' : 'info'" v-for="(item, index) in typeList.important"
        :key="index" @click="handleIndex(1,index,item)">{{ item }}</el-tag>
    </div>
    <div>
      <el-tag :type="currentIndex[2] == -1 ? 'primary' : 'info'" @click="handleIndex(2, index, '')">全部</el-tag>
      <el-tag :type="currentIndex[2] == index ? 'primary' : 'info'" v-for="(item, index) in typeList.publish"
        :key="index" @click="handleIndex(2,index,item)">{{ item }}</el-tag>
    </div>

    <div>
      <span>已选：</span>
      <el-tag type="success" v-for="(item, index) in selectedList"
        :key="index">{{ item.name }}</el-tag>
    </div>

  </el-card>
</template>

<script setup>
import { ref,onMounted } from 'vue';
import { typeListApi } from '../../api/document';

const typeList = ref({
  important:[],
  publish:[],
  type:[]
})

onMounted( async () => {
  const {data} = await typeListApi()
  typeList.value.important = data.important
  typeList.value.publish = data.publish
  typeList.value.type = data.type
  console.log(data);
  
})

const currentIndex = ref([-1,-1,-1])
const selectedList = ref([])
const handleIndex = (num,index,name) => {
  const ind = selectedList.value.findIndex(item => item.num === num)
  if(!name){
    selectedList.value = selectedList.value.filter(item => item.num !==num)
  }else{
    if(ind==-1){
      selectedList.value.push({num,name})
    }else{
      selectedList.value[ind] = {num,name}
    }
  }
  currentIndex.value[num] = index
}
</script> -->