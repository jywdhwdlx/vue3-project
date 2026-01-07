<template>
    <el-row :gutter="20">
        <el-col :span="18">
            <el-card>
                <div class="title">
                    <h3>今日设备运行状态</h3>
                    <p>更新时间：2024年8月31日</p>
                    <el-icon color="#86909c" style="margin-left: 5px;">
                        <Refresh />
                    </el-icon>
                </div>
                <div class="equipment">
                    <div class="item">
                        <h4>充电桩使用率</h4>
                        <img :src="flash" alt="" class="mb mt">
                        <h1>72 / 95</h1>
                        <div class="statistic-card">
                            <el-statistic :value="9">
                                <template #title>
                                    <div style="display: inline-flex; align-items: center">
                                        异常设备
                                        <el-tooltip effect="dark"
                                            content="Number of users who logged into the product in one day"
                                            placement="top">
                                            <el-icon style="margin-left: 4px" :size="12">
                                                <Warning />
                                            </el-icon>
                                        </el-tooltip>
                                    </div>
                                </template>
                            </el-statistic>
                            <div class="statistic-footer">
                                <div class="footer-item">
                                    <span>相较昨日</span>
                                    <span class="green">
                                        24%
                                        <el-icon color="green">
                                            <CaretTop />
                                        </el-icon>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="item">
                        <h4>充电柜使用率</h4>
                        <img :src="flash2" alt="" class="mb mt">
                        <h1>655 / 1233</h1>
                        <div class="statistic-card">
                            <el-statistic :value="22">
                                <template #title>
                                    <div style="display: inline-flex; align-items: center">
                                        异常设备
                                        <el-tooltip effect="dark"
                                            content="Number of users who logged into the product in one day"
                                            placement="top">
                                            <el-icon style="margin-left: 4px" :size="12">
                                                <Warning />
                                            </el-icon>
                                        </el-tooltip>
                                    </div>
                                </template>
                            </el-statistic>
                            <div class="statistic-footer">
                                <div class="footer-item">
                                    <span>相较昨日</span>
                                    <span class="green">
                                        24%
                                        <el-icon color="red">
                                            <CaretTop />
                                        </el-icon>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="item">
                        <h4>充电站使用率</h4>
                        <img :src="flash3" alt="" class="mb mt">

                        <h1>2263 / 3398</h1>
                        <div class="statistic-card">
                            <el-statistic :value="47">
                                <template #title>
                                    <div style="display: inline-flex; align-items: center">
                                        异常设备
                                        <el-tooltip effect="dark"
                                            content="Number of users who logged into the product in one day"
                                            placement="top">
                                            <el-icon style="margin-left: 4px" :size="12">
                                                <Warning />
                                            </el-icon>
                                        </el-tooltip>
                                    </div>
                                </template>
                            </el-statistic>
                            <div class="statistic-footer">
                                <div class="footer-item">
                                    <span>相较昨日</span>
                                    <span class="green">
                                        24%
                                        <el-icon color="green">
                                            <CaretTop />
                                        </el-icon>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </el-card>
            <el-card class="mt">
                <template #header>
                    <div class="card-header">
                        <h1>常用功能</h1>
                    </div>
                </template>
                <div class="quick mt mb">
                    <div :span="4">
                        <img :src="repair">
                        <p>设备维修</p>
                    </div>
                    <div :span="4">
                        <img :src="daily">
                        <p>每日日报</p>
                    </div>
                    <div :span="4">
                        <img :src="progress">
                        <p>任务进度</p>
                    </div>
                    <div :span="4">
                        <img :src="total">
                        <p>营收占比</p>
                    </div>
                    <div :span="4">
                        <img :src="money">
                        <p>营收统计</p>
                    </div>
                    <div :span="4">
                        <img :src="remain">
                        <p>待办事项</p>
                    </div>
                </div>
            </el-card>
            <el-card class="mt">
                <template #header>
                    <div class="card-header">
                        <h1>能源统计</h1>
                    </div>
                </template>
                <el-row>
                    <el-col :span="9">
                        <div ref="chartRef2" style="width: 100%; height: 400px;margin-top: -40px"></div>
                    </el-col>
                    <el-col :span="15">
                        <div ref="chartRef" style="width: 100%; height: 400px;"></div>
                    </el-col>
                </el-row>
            </el-card>
        </el-col>
        <el-col :span="6">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <h1>设备总览</h1>
                    </div>
                </template>
                <div ref="chartRef3" style="width: 100%;height: 240px;"></div>
            </el-card>
            <el-card class="mt">
                <template #header>
                    <div class="card-header">
                        <h1>营收统计表</h1>
                    </div>
                </template>
                <div class="container" @scroll="handleScroll" ref="containerRef">
                    <div class="space" style="height: 1100px;"></div>
                    <ul class="ranking-list" style="height: 385px;"
                        :style="{top:`${Math.floor(scrollTop/itemHeight)*itemHeight}px`}">
                        <li :class="['ranking-item',`rank-${item.rank}`]" v-for="item in renderList" :key="item.rank" >
                            <span class="rank"
                                :style="{ backgroundColor: item.rankColor, color: item.rankColor ? '#fff' : '' }">{{
                                item.rank }}</span>
                            <span class="store-name">{{ item.city }}</span>

                            <span class="sales">{{ item.sales }}</span>
                            <span style="margin-left: 50px;">
                                {{ item.percent }}
                                <el-icon :color="item.trend === 'up' ? 'green' : 'red'">
                                    <CaretTop v-if="item.trend === 'up'" />
                                    <CaretBottom v-else />
                                </el-icon>
                            </span>
                        </li>
                    </ul>
                </div>
            </el-card>
            <el-card class="mt">
                <template #header>
                    <div class="card-header">
                        <h1>故障报警</h1>
                    </div>
                </template>
                <el-timeline style="max-width: 600px">
                    <el-timeline-item timestamp="2018/4/12" placement="top" :hollow="true" type="danger">
                        <el-card>
                            <h4>矿业北路通讯中断</h4>
                        </el-card>
                    </el-timeline-item>
                    <el-timeline-item timestamp="2018/4/3" placement="top" :hollow="true" type="warning">
                        <el-card>
                            <h4>黄河南路超出服务区域</h4>
                        </el-card>
                    </el-timeline-item>
                    <el-timeline-item timestamp="2018/4/2" placement="top" :hollow="true" type="danger">
                        <el-card>
                            <h4>6号机组异常断电</h4>

                        </el-card>
                    </el-timeline-item>
                </el-timeline>
            </el-card>
        </el-col>
    </el-row>
</template>
<script setup>
import flash from "@/assets/flash.png"
import flash2 from "@/assets/flash2.png"
import flash3 from "@/assets/flash3.png"
import repair from "@/assets/repair.png"
import progress from "@/assets/progress.png"
import remain from "@/assets/remain.png"
import total from "@/assets/total.png"
import money from "@/assets/money.png"
import daily from "@/assets/daily.png"
import * as echarts from 'echarts'; import { computed, ref } from "vue"
import { onMounted, reactive } from "vue"
import { useChart } from "../../hooks/useChart"
import { chartDataApi, chartDataApi2, chartDataApi3 } from "../../api/dashboard"
const chartRef = ref(null)
const chartRef2 = ref(null)
const chartRef3 = ref(null)
// 基于准备好的dom，初始化echarts实例
const setChartData = async () => {
    const chartOptions = reactive({
        title: {
            text: '电量统计',
            left: 'left top'
        },
        tooltip: {
            trigger: 'axis',
            formatter: function (params) {
                return params[0].name + '<br/>' + params[0].seriesName + ': ' + params[0].value + 'KW';
            }
        },
        legend: {
            // data: ['充电量', '充电时长', '充电功率'],
            textStyle: {
                color: '#333'
            }
        },
        xAxis: {
            type: 'category',
            data: ['13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'],
            boundaryGap: false
        },
        yAxis: {
            type: 'value',
            name: 'KW',
            axisLabel: {
                formatter: '{value} KW'
            }
        },
        series: [
            {

                name: '充电量',
                type: 'line',
                // data: [20, 50, 30, 70, 60, 80, 40, 60, 50],
                itemStyle: {
                    color: 'purple',
                    shadowColor: 'rgba(0, 0, 255, 0.5)',
                    shadowBlur: 10
                },
                lineStyle: {
                    width: 4
                },
                smooth: true
            },
            {
                name: '充电时长',
                type: 'line',
                //  data: [30, 40, 60, 50, 70, 20, 30, 40, 60],
                itemStyle: {
                    color: 'lightgreen',
                    shadowColor: 'rgba(0, 255, 0, 0.5)',
                    shadowBlur: 10
                },
                lineStyle: {
                    width: 4
                },
                smooth: true
            },
            {
                name: '充电功率',
                type: 'line',
                //   data: [30, 40, 60, 50, 70, 20, 30, 40, 60],
                itemStyle: {
                    color: 'skyblue',
                    shadowColor: 'rgba(173, 216, 230, 0.5)',
                    shadowBlur: 10
                },
                lineStyle: {
                    width: 4
                },
                smooth: true
            }
        ]
    });
    const res = await chartDataApi();
    for (let i = 0; i < res.data.list.length; i++) {
        chartOptions.series[i].name = res.data.list[i].name
        chartOptions.series[i].data = res.data.list[i].data
    }
    chartOptions.legend.data = res.data.list.map(item => item.name)
    return chartOptions
}

const setChartData2 = async () => {
    const chartOptions = reactive({
        legend: {
            top: 'bottom',

        },

        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} %'
        },
        series: [
            {
                name: '营收占比',
                type: 'pie',
                radius: ['50%', '70%'], // 内外半径形成环形
                center: ['50%', '50%'],
                roseType: 'area',
                color: ['#4B6EBD', '#3DBB92', '#53C1D6'], // 颜色
                label: {
                    show: false
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '16',
                        fontWeight: 'bold'
                    }
                },
                data: []
            }
        ],
        graphic: {
            type: 'text',
            left: 'center',
            top: 'center',
            style: {
                text: '营收占比',
                textAlign: 'center',
                textVerticalAlign: 'middle',
                fontSize: 20,
                fill: '#333'
            }
        }
    });
    const res = await chartDataApi2();
    chartOptions.series[0].data = res.data.list
    return chartOptions
}

const setChartData3 = async () => {
    const chartOptions = reactive({
        radar: {
            // shape: 'circle',
            indicator: [
                { name: '闲置数', max: 65 },
                { name: '使用数', max: 160 },
                { name: '故障数', max: 300 },
                { name: '维修数', max: 380 },
                { name: '更换数', max: 520 },
                { name: '报废数', max: 250 }
            ]
        },
        series: [
            {
                name: 'Budget vs spending',
                type: 'radar',
                data: [
                    {
                        value: [],
                        name: 'Allocated Budget'
                    },

                ]
            }
        ]
    });
    const res = await chartDataApi3();
    chartOptions.series[0].data[0].value = res.data.list
    return chartOptions
}


useChart(chartRef, setChartData)
useChart(chartRef2, setChartData2)
useChart(chartRef3, setChartData3)

// 营收统计数据模拟
const cities = [
    '北京', '上海', '广州', '深圳', '杭州', '南京', '成都', '重庆', '武汉', '西安',
    '苏州', '郑州', '长沙', '青岛', '宁波', '无锡', '厦门', '合肥', '福州', '昆明',
    '大连', '沈阳', '济南', '佛山', '东莞', '泉州', '温州', '绍兴', '嘉兴', '南通'
];

// 生成随机排名数据
function generateRankingData(count = 20) {
    const data = [];

    for (let i = 0; i < count; i++) {
        const city = cities[Math.floor(Math.random() * cities.length)];
        const sales = Math.floor(Math.random() * 1000000) + 10000; // 1万 ~ 100万
        const percent = `${Math.floor(Math.random() * 100) - 50}%`; // -50% ~ 50%
        const trend = Math.random() > 0.5 ? 'up' : 'down';

        data.push({
            rank: i + 1, // 临时排名，后面会重新排序
            city,
            sales,
            percent,
            trend,
            rankColor: ''
        });
    }

    // 按销售额从高到低排序
    data.sort((a, b) => b.sales - a.sales);

    // 前三名添加颜色
    if (data[0]) data[0].rankColor = 'rgb(103, 194, 58)'; // 金牌
    if (data[1]) data[1].rankColor = 'rgb(64, 158, 255)'; // 银牌
    if (data[2]) data[2].rankColor = 'rgb(230, 162, 60)'; // 铜牌

    // 重新更新排名
    data.forEach((item, index) => {
        item.rank = index + 1;
    });

    return data;
}

// 生成 20 条数据
const rankingData = generateRankingData(20);
console.log(rankingData)

const itemHeight = ref(55)
const height = ref(385)
const size = computed(() => Math.ceil(height.value / itemHeight.value) + 1)
const startIndex = ref(0)
const renderList = computed(() => rankingData.slice(startIndex.value, startIndex.value + size.value))
const scrollTop = ref(0)
const containerRef = ref()

const handleScroll = () => {
    scrollTop.value = containerRef.value.scrollTop
    startIndex.value = Math.floor(scrollTop.value / itemHeight.value)
    console.log('变化了')
}
console.log(renderList.value)
console.log(import.meta.env.VITE_API_URL)

</script>
<style lang="less" scoped>
.title {
    display: flex;
    align-items: flex-end;
    /* 底部对齐 */
    margin-bottom: 30px;
    font-size: 20px;
    font-weight: bold;
    text-align: center;
    margin-bottom: 20px;

    p {
        color: #86909c;
        margin-left: 20px;
    }

}

.equipment {
    display: flex;
    justify-content: space-between;
    padding: 0 50px;

    .item {
        h4 {
            margin-bottom: 20px;
            margin-top: 20px;
        }

        h1 {
            font-size: 36px;
            margin-bottom: 20px;
        }

        .statistic-card {
            .el-statistic__content {
                margin: 10px !important;
            }
        }

    }
}

.quick {
    padding: 0 40px;
    margin-top: 30px;
    display: flex;
    justify-content: space-between;

    p {
        margin-top: 10px;
        color: #333;
    }
}

.ranking-list {
    list-style-type: none;
    padding: 0;
    position: absolute;
}

.ranking-item {
    display: flex;
    justify-content: space-between;
    padding: 10px;
    border-radius: 5px;
    box-sizing: border-box;
    height: 55px;
}

.ranking-item:nth-child(even) {
    background-color: rgb(253, 246, 236);
    /* 交替背景色 */
}


.rank {
    font-weight: bold;
    color: #666;
    display: inline-block;
    width: 30px;
    height: 30px;

    border-radius: 50%;
    text-align: center;
    line-height: 30px;
    /* 排名颜色 */
}

.store-name {
    flex-grow: 1;
    padding: 0 10px;
}

.sales {
    color: #666;
    /* 销售额颜色 */
}

.container {
    position: relative;
    height: 385px;
    overflow: scroll;
}
</style>