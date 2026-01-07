<template>
    <el-card class="mt">
        <el-select v-model="value" style="width:300px" placeholder="请输入站点名称" filterable>
            <el-option v-for="item in options" :key="item.id" :label="item.name" :value="item.name" />
        </el-select>
    </el-card>
    <el-card>
        <el-radio-group v-model="radio" @change="handleChange">
            <el-radio-button :label="`全部(${allCount})`" :value="0" />
            <el-radio-button :label="`空闲中(${checkCount(1)})`" :value="1" />
            <el-radio-button :label="`充电中(${checkCount(2)})`" :value="2" />
            <el-radio-button :label="`连接中(${checkCount(3)})`" :value="3" />
            <el-radio-button :label="`排队中(${checkCount(4)})`" :value="4" />
            <el-radio-button :label="`已预约(${checkCount(5)})`" :value="5" />
            <el-radio-button :label="`故障/离线(${checkCount(6)})`" :value="6" />
        </el-radio-group>
    </el-card>
    <el-card class="mt">
        <el-row :gutter="20">
            <el-col :span="6" v-for="item in dataListCopy" :key="item.id">
                <div class="item">
                    <div class="pic">
                        <p v-if="item.status == 1">空闲中</p>
                        <p v-else-if="item.status == 2">充电中</p>
                        <p v-else-if="item.status == 3">连接中</p>
                        <p v-else-if="item.status == 4">排队中</p>
                        <p v-else-if="item.status == 5">已预约</p>
                        <p v-else-if="item.status == 6">故障/离线</p>
                        <img :src="item.status == 1 ? free : (item.status == 6 ? outline : ing)" alt="" width="100px">
                        <p v-if="item.status == 2">{{ item.percent }}</p>
                        <p v-else>0%</p>
                    </div>
                    <div class="info">
                        <h3>
                            {{ item.id }}
                        </h3>
                        <hr class="mb">
                        <p>电压：{{ item.voltage }}</p>
                        <p>电流：{{ item.current }}</p>
                        <p>功率：{{ item.power }}</p>
                        <p>温度：{{ item.tem }}</p>
                    </div>
                </div>
                <div class="btn">
                    <div class="divder"></div>
                    <div>
                        <p class="fl ml" style="font-size: 12px;color: #999;">暂无预警</p>
                        <div style="text-align: right;" class="fr">
                            <el-button size="small">维保记录</el-button>
                            <el-popover placement="top-start" title="使用记录" :width="300" trigger="hover" class="ml"
                                content="本日使用记录">
                                <template #reference>
                                    <el-button type="primary" size="small" class="mr ">使用记录</el-button>
                                </template>
                                <el-timeline style="max-width: 600px">
                                    <el-timeline-item :timestamp="j.time" v-for="j in item.record" :key="j.time" >
                                        {{j.msg}}
                                    </el-timeline-item>
                                </el-timeline>
                            </el-popover>
                        </div>
                    </div>

                </div>
            </el-col>
        </el-row>
    </el-card>
</template>

<script setup lang="ts">
import free from '../../assets/free.png'
import outline from '../../assets/outline.png'
import ing from '../../assets/ing.png'
import { currentListApi } from '../../api/chargingstation';
import { ref,onMounted, computed, watch } from 'vue';

const value = ref<string>('')
const options = ref()//下拉框数据
const dataList = ref<any>([])
const dataListCopy = ref<any>([])
const radio = ref<number>(0)

const loadData = async ( ) => {
    const {data} = await currentListApi()
    console.log(data)
    options.value = data
    dataList.value = data[0].list
    dataListCopy.value = data[0].list
    
}
const checkCount = (num:number) => {
    return dataList.value.filter((item:any) => item.status===num).length
}
const allCount = computed(() => checkCount(1) + checkCount(2) + checkCount(3) + checkCount(4) + checkCount(5) + checkCount(6))

const handleChange = () => {
    dataListCopy.value = dataList.value
    if(radio.value!==0){
        dataListCopy.value = dataListCopy.value.filter((item:any) => item.status===radio.value)
    }
}

onMounted(() => {
    loadData();
})
watch(value,() => {
    const res = options.value.filter((item: any) => item.name === value.value)
    console.log('watch',res);
    dataListCopy.value = res[0].list
    dataList.value = res[0].list
    radio.value = 0
})


</script>

<style lang="less" scoped>
.item {
    display: flex;
    justify-items: center;
    align-items: center;
    height: 200px;
    background-color: rgb(247, 251, 254);
    padding: 20px;
    border-radius: 10px 10px 0 0;

    .pic {
        p {
            width: 76px;
            text-align: center;
            margin-bottom: 10px;
            color: rgb(61, 187, 146);
        }
    }

    .info {
        color: #999;
        margin-left: 30px;
        line-height: 26px;
        margin-top: -10px;
    }
}
.btn {
    background-color: #f7fbfe;
    width: 100%;
    height: 50px;
    line-height: 50px;

}

.divder {
    background-color: #f4f4f4;
    height: 2px;
    width: 95%;
    margin: auto;
}
</style>