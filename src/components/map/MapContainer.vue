<template>
    <div id="container"></div>
</template>

<script setup lang="ts">
import AMapLoader from '@amap/amap-jsapi-loader';
import { onMounted, onUnmounted, ref } from "vue";
import icon from "../../assets/flashIcon.png";
import { mapListApi } from '../../api/map';
import stationPic from "@/assets/station.jpg"

let map: any = null;
const markersData = ref<any>([])

onMounted(() => {
    AMapLoader.load({
        key: "936de8862da8e7cd98d52828a45008e8", // 申请好的Web端开发者Key，首次调用 load 时必填
        version: "1.4.15", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: ["AMap.Scale"], //需要使用的的插件列表，如比例尺'AMap.Scale'，支持添加多个如：['...','...']
    }).then((AMap) => {
        map = new AMap.Map("container", {
            // 设置地图容器id
            viewMode: "3D", // 是否为3D地图模式
            zoom: 5, // 初始化地图级别
            center: [116.397428, 39.90923], // 初始化地图中心点位置
        });

        // 添加自定义标记
        mapListApi().then(({ data }) => {
            markersData.value = data;

            //创建信息窗体
            var infoWindow = new AMap.InfoWindow({
                // 信息窗体的偏移量
                offset: new AMap.Pixel(0, -30),
            })

            markersData.value.forEach((markerData: any) => {
                const marker = new AMap.Marker({
                    position: markerData.position,
                    icon: icon, //添加 icon 图标 URL
                    title: markerData.title,
                });

                marker.on('click', () => {
                    infoWindow.setContent(`
                                      <div style="display:flex;padding:10px;align-items:center;">
                  <div>
                    <img src="${stationPic}" width="200px"/>  
                  </div>
                  <div style="width:180px;line-height:30px;margin-left:20px">
                    <h3>${markerData.title}</h3> 
                    <p>充电桩数量：${markerData.count}</p> 
                    <p >充电站状态：<span style="color:blue">${markerData.status == 1 ? "使用中" : "维护中"}</span></p> 
                  </div>
                </div>
                    `)
                    infoWindow.open(map, marker.getPosition())
                })
                map.add(marker);
            });
        })

    }).catch((e) => {
        console.log(e);
    })
})

onUnmounted(() => {
    map?.destroy();
});
</script>
<style lang="less" scoped>
#container {
    height: 80vh;
    width: 100%;
}
</style>