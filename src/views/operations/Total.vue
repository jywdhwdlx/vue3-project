<template>
    <el-row :gutter="10">
        <el-col :span="6">
            <el-card>
                <el-input style="width:80%" placeholder="请输入关键词" v-model="filterText">
                    <template #append>
                        <el-button icon="Search"></el-button>
                    </template>
                </el-input>
                <el-tree style="max-width: 600px" :prop="defaultProps" :data="treeData" class="mt"
                    :filter-node-method="filterNode" ref="treeRef" @node-click="handleNodeClick">
                </el-tree>
            </el-card>
        </el-col>
        <el-col :span="18">
            <el-card>
                <template #header>
                    <h3>{{ title }}</h3>
                </template>
                <el-form ref="ruleFormRef" :model="ruleForm" :rules="rules" label-width="auto">
                    <el-form-item label="模版名称" prop="name">
                        <el-input v-model="ruleForm.name" style="max-width: 200px" :disabled="!title" />
                    </el-form-item>

                    <el-form-item :label="'时间区间' + (index + 1) + ':'" v-for="(timeSlot, index) in ruleForm.date"
                        :key="index" required>
                        <el-col :span="8">
                            <el-form-item :prop="'date.' + index + '.date1'"
                                :rules="{ required: true, message: '开始时间不能为空', trigger: 'blur' }">
                                <el-time-picker value-format="hh:mm:ss" v-model="timeSlot.date1" type="date"
                                    aria-label="开始时间" placeholder="开始时间" style="width: 100%" />
                            </el-form-item>
                        </el-col>
                        <el-col class="text-center" :span="1">
                            <span class="text-gray-500">-</span>
                        </el-col>
                        <el-col :span="8">
                            <el-form-item :prop="'date.' + index + '.date2'"
                                :rules="{ required: true, message: '结束时间不能为空', trigger: 'blur' }">
                                <el-time-picker value-format="hh:mm:ss" v-model="timeSlot.date2" aria-label="结束时间"
                                    placeholder="结束时间" style="width: 100%" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="电费：" :prop="'date.' + index + '.electricity'"
                                :rules="{ required: true, message: '电费不能为空', trigger: 'blur' }">
                                <el-input v-model="timeSlot.electricity" style="width: 100%" />
                            </el-form-item>
                        </el-col>
                    </el-form-item>

                    <el-button type="primary" class="mb" @click="addTimeSlot">添加时间区间</el-button>
                    <el-button type="danger" class="mb" @click="deleteTimeSlot" :disabled="ruleForm.date.length<=1">删除时间区间</el-button>
                    <el-form-item label="服务费" prop="service">
                        <el-input v-model="ruleForm.service" style="max-width: 200px" />
                    </el-form-item>
                    <el-form-item label="停车费" prop="parking">
                        <el-input v-model="ruleForm.parking" style="max-width: 200px" />
                    </el-form-item>
                    <el-form-item label="特殊备注" prop="remarks">
                        <el-input v-model="ruleForm.remarks" type="textarea" />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="submitForm">
                            创建
                        </el-button>
                        <el-button @click="resetForm">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-card>

        </el-col>
    </el-row>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue';
import { cityListApi } from '../../api/operations';
import type { FilterNodeMethodFunction, FormRules } from 'element-plus';

//搜索框和tree组件
const filterText = ref<string>('')
const defaultProps = {
    children: 'children',
    label: 'label',
}
const treeData = ref([])

onMounted(async () => {
    const {data} = await cityListApi()
    treeData.value = data
    
})

const treeRef = ref() 
watch(filterText, (val) => {
    treeRef.value!.filter(val)
})
const filterNode: FilterNodeMethodFunction = (value: string, data: any) => {
    console.log(value,data);
    if (!value) return true
    return data.label.includes(value)
}

//计费模板
interface RuleForm {
    date: Array<{ date1: string; date2: string; electricity: string }>,
    name: string,
    service: string,
    parking: string,
    remarks: string
}
const ruleFormRef = ref()//绑定表单元素
const title = ref("")//动态渲染标题
const ruleForm = ref<RuleForm>({
    date: [{ date1: '', date2: '', electricity: '' }],
    name: '',
    service: "",
    parking: "",
    remarks: ""
})
const rules = reactive<FormRules<RuleForm>>({
    name: [
        { required: true, message: '请输入模板名称', trigger: 'blur' },
    ],
    service: [
        { required: true, message: '请输入服务费', trigger: 'blur' },
    ],
    parking: [
        { required: true, message: '请输入停车费', trigger: 'blur' },
    ],
    remarks: [
        { required: true, message: '请输入备注', trigger: 'blur' },
    ],
})

const addTimeSlot = () => {
    ruleForm.value.date.push({ date1: '', date2: '', electricity: '' })
}
const deleteTimeSlot = () => {
    if(ruleForm.value.date.length>1){
        ruleForm.value.date.splice(ruleForm.value.date.length-1,1)
    }
}
const submitForm = (() => {
    ruleFormRef.value.validate((val:boolean) => {
        if(val){
            console.log(ruleForm.value);
        }
    })
})

const handleNodeClick = ((data: any) => {
    console.log(data);
    if(!data.children){
        title.value = data.label
    }
    
})

const resetForm = () => {
    ruleForm.value = {
        date: [{ date1: '', date2: '', electricity: '' }],
        name: 'Hello',
        service: "",
        parking: "",
        remarks: ""
    }
}
</script>