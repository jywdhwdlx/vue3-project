<template>
    <!-- 第一层查询删除card -->
    <el-card>
        <el-row :gutter="20">
            <el-col :span="6">
                <el-input placeholder="请输入订单号" v-model="searchParams.orderNo"></el-input>
            </el-col>
            <el-col :span="6">
                <el-select placeholder="订单状态" v-model="searchParams.status">
                    <el-option :value="1" label="全部"></el-option>
                    <el-option :value="2" label="进行中"></el-option>
                    <el-option :value="3" label="已完成"></el-option>
                    <el-option :value="4" label="异常"></el-option>
                </el-select>
            </el-col>
            <el-col :span="6">
                <el-input placeholder="设备编号" v-model="searchParams.no"></el-input>
            </el-col>
            <el-col :span="6">
                <el-button type="primary" @click="loadData">查询</el-button>
                <el-button @click="handleReset">重置</el-button>
            </el-col>
            <el-col :span="6" class="mt">
                <el-input placeholder="请输入站点名称" v-model="searchParams.name"></el-input>
            </el-col>
            <el-col :span="6" class="mt">
                <el-date-picker v-model="data" type="daterange" unlink-panels range-separator="To"
                    start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD" @change="handleChange" />
            </el-col>
        </el-row>
    </el-card>
    <!-- 第二层批量操作card -->
    <el-card class="mt">
        <el-button type="danger" :disabled="!selectionList.length" @click="handleBatchDelete">批量删除</el-button>
        <el-button type="primary" icon="Download" :disabled="!selectionList.length" @click="exportToExcel">导出为Excel</el-button>
    </el-card>
    <!-- 第三层表格 -->
    <el-card class="mt">
        <el-table :data="dataList" v-loading="loading" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column type="index" label="序号" width="80" />
            <el-table-column prop="orderNo" label="订单号" />
            <el-table-column prop="equipmentNo" label="设备编号" />
            <el-table-column prop="date" label="订单日期" />
            <el-table-column prop="startTime" label="开始时间" />
            <el-table-column prop="endTime" label="结束时间" />
            <el-table-column prop="money" label="金额" />
            <el-table-column prop="pay" label="支付方式" />
            <el-table-column prop="status" label="订单状态">
                <template #default="scope">
                    <el-tag type="success" v-if="scope.row.status == 2">进行中</el-tag>
                    <el-tag type="primary" v-else-if="scope.row.status == 3">已完成</el-tag>
                    <el-tag type="warning" v-else-if="scope.row.status == 4">异常</el-tag>
                </template>
            </el-table-column>
            <el-table-column prop="opera" label="操作">
                <template #default="scope">
                    <el-button type="primary" size="small" @click="handleDetail(scope.row.orderNo)">
                        详情
                    </el-button>
                    <el-button type="danger" size="small">
                        删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination class="fr mt mb" v-model:current-page="pageInfo.page" v-model:page-size="pageInfo.pageSize"
            :page-sizes="[10, 20, 30, 40]" :background="true" layout="total, sizes, prev, pager, next, jumper"
            :total="totals" @size-change="handleSizeChange" @current-change="handleCurrentChange" />
    </el-card>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useHttp } from '../../hooks/useHttp';
import { batchDeleteApi } from "@/api/operations"
import { ElMessage } from 'element-plus'
import { useRouter, useRoute } from 'vue-router';
import { useTabsStore } from '@/store/tabs';
import * as XLSX from 'xlsx'; // 导入 xlsx 库，用于处理 Excel 文件
import { saveAs } from 'file-saver'; // 导入 file-saver 库，用于保存文件

const data = ref()
interface SearchType {
    orderNo: string
    status: number,
    no: string,
    startDate: string,
    endDate: string,
    name: string
}
interface SelectionListType {
    orderNo: string,
    equipmentNo: string,
    date: string,
    startTime: string,
    endTime: string,
    money: string,
    pay: string,
    status: number
}
const searchParams = ref<SearchType>({
    orderNo: "",
    status: 1,
    no: "",
    startDate: "",
    endDate: "", //不能写成date.value[0]
    name: ""
})

const handleChange = (val:string[]) => {
    searchParams.value.startDate = val[0]
    searchParams.value.startDate = val[1]
    console.log(val);

}

const { 
    dataList, 
    loading, 
    resetPagination, 
    loadData, 
    totals, 
    pageInfo, 
    handleSizeChange, 
    handleCurrentChange } = useHttp<SelectionListType>("/orderList", searchParams);

const handleReset = () => {
    data.value = ["", ""]
    searchParams.value = {
        orderNo: "",
        status: 1,
        no: "",
        startDate: "",
        endDate: "",

        name: ""
    }
    resetPagination()
}

const selectionList = ref([])
const handleSelectionChange = (selection: never[]) => {
    console.log('selection',selection)
    selectionList.value = selection

}
const handleBatchDelete = async () => {
    const res = await batchDeleteApi(selectionList.value.map((item: SelectionListType) => item.orderNo))
    if (res.code == 200) {
        ElMessage({
            message: res.data,
            type: 'success',
        });
        loadData()
    }
}

const router = useRouter()
const tabsStore = useTabsStore()
const { addTab, setCurrentTab } = tabsStore;
const handleDetail = (orderNo:string) => {
    addTab("订单详情", "/operations/detail", "Share")
    setCurrentTab("订单详情", "/operations/detail",)
    router.push("/operations/detail?orderNo=" + orderNo)
}
const route = useRoute()
console.log(route)
watch(() => route.path, (to, from) => {
    console.log(to, from)
    if (to == "/operations/orders" && from != "/operations/detail") {
        console.log(222)
        loadData()
        handleReset()
    }

});

// 定义导出到 Excel 的函数
const exportToExcel = () => {
    // 将选择的数据（selectionList.value）转换为工作表格式
    const ws = XLSX.utils.json_to_sheet(selectionList.value);

    // 创建一个新的工作簿（Workbook）
    const wb = XLSX.utils.book_new();

    // 将工作表（ws）追加到工作簿（wb）中，并命名为 'Sheet1'
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    // 将工作簿（wb）写入输出格式，这里选择了 'xlsx' 格式，并以 'array' 类型输出
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

    // 创建一个新的 Blob 对象，并将输出数据放入其中，设置 MIME 类型为 'application/octet-stream'
    const blob = new Blob([wbout], { type: 'application/octet-stream' });

    // 使用 file-saver 库的 saveAs 函数，导出并下载 Excel 文件，指定文件名为 '导出数据.xlsx'
    saveAs(blob, '导出数据.xlsx');
}
</script>