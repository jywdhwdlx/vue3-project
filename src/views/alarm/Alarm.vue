<template>
    <el-card>
        <el-radio-group v-model="radio1" size="large" class="mt">
            <el-radio-button label="严重告警" :value="1" />
            <el-radio-button label="紧急告警" :value="2" />
            <el-radio-button label="重要告警" :value="3" />
            <el-radio-button label="一般告警" :value="4" />
        </el-radio-group>
    </el-card>
    <el-card class="mt" v-for="item in alarmList" :key="item.equNo">
        <el-alert :title="`${item.address}充电站充电异常！`" type="warning" show-icon class="mb">
        </el-alert>
        <el-descriptions direction="vertical" :column="4" :border="true">
            <el-descriptions-item v-for="(val, key) in item" :label="getLabel(key as unknown as string)">
                <el-tag :type="val == 1 ? 'danger' : (val == 2 ? 'warning' : 'info')" v-if="key as unknown as string == 'level'">
                    {{ val == 1 ? '严重' : (val == 2 ? '紧急' : '一般') }}
                </el-tag>
                <el-link type="danger" v-else-if="key as unknown as string == 'status'">
                    {{ val == 1 ? "待指派" : "处理中" }}
                </el-link>
                <span v-else>
                    {{ val }}
                </span>

            </el-descriptions-item>
            <el-descriptions-item label="操作" v-if="item.status == 1">
                <el-button type="primary" @click="drawer = true">指派</el-button>
            </el-descriptions-item>
            <el-descriptions-item label="操作" v-else-if="item.status == 2">
                <el-button type="warning" @click="drawer = true">催办</el-button>
            </el-descriptions-item>
            <el-descriptions-item label="操作" v-else>
                <el-button type="primary" @click="drawer = true">查看</el-button>
            </el-descriptions-item>
        </el-descriptions>

    </el-card>
    <el-drawer v-model="drawer">
        <StepForm :steps="steps" :form1="form1" :form2="form2" :form3="form3" @handle-submit="handleSubmit"
            ref="stepRef">
            <template #step-1>
                <el-form :model="formData.basicInfo" :rules="basicInfoRules" ref="form1">
                    <el-form-item label="姓名" prop="name">
                        <el-input v-model="formData.basicInfo.name"></el-input>
                    </el-form-item>
                    <el-form-item label="电话" prop="tel">
                        <el-input v-model="formData.basicInfo.tel"></el-input>
                    </el-form-item>
                    <el-form-item label="邮箱" prop="email">
                        <el-input v-model="formData.basicInfo.email"></el-input>
                    </el-form-item>
                    <el-form-item label="工号" prop="no">
                        <el-input v-model="formData.basicInfo.no"></el-input>
                    </el-form-item>
                    <el-form-item label="是否加急：">
                        <el-switch v-model="formData.basicInfo.urgent" />
                    </el-form-item>
                    <el-form-item label="其他选项：">
                        <el-checkbox-group v-model="formData.basicInfo.other">
                            <el-checkbox value="换设备" name="equ">
                                更换设备
                            </el-checkbox>
                            <el-checkbox value="仅维修" name="repiar">
                                仅维修
                            </el-checkbox>
                            <el-checkbox value="需拍照片" name="photo">
                                需拍照片
                            </el-checkbox>
                            <el-checkbox value="Simple brand exposure" name="doc">
                                需报备
                            </el-checkbox>
                        </el-checkbox-group>
                    </el-form-item>
                    <el-form-item label="其他备注信息" v-model="formData.basicInfo.remarks">
                        <el-input type="textarea" />
                    </el-form-item>
                </el-form>
            </template>
            <template #step-2>
                <el-form :model="formData.shenpi" :rules="addressRules" ref="form2">
                    <el-form-item label="审批部门" prop="a">
                        <el-select placeholder="请选择审批部门" v-model="formData.shenpi.a">
                            <el-option label="总裁办" value="1"> </el-option>
                            <el-option label="运营部" value="2"> </el-option>
                            <el-option label="维修部" value="3"> </el-option>
                            <el-option label="市场部" value="4"> </el-option>
                            <el-option label="财务部" value="5"> </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="抄送部门" prop="b">
                        <el-select placeholder="请选择抄送部门" v-model="formData.shenpi.b">
                            <el-option label="总裁办" value="1"> </el-option>
                            <el-option label="运营部" value="2"> </el-option>
                            <el-option label="维修部" value="3"> </el-option>
                            <el-option label="市场部" value="4"> </el-option>
                            <el-option label="财务部" value="5"> </el-option>
                        </el-select>
                    </el-form-item>
                </el-form>
            </template>
            <template #step-3>
                <el-form :model="formData.address" :rules="addressRules2" ref="form3">
                    <el-form-item label="负责人姓名" prop="person">
                        <el-input v-model="formData.address.person"></el-input>
                    </el-form-item>
                    <el-form-item label="负责人电话" prop="tel">
                        <el-input v-model="formData.address.tel"></el-input>
                    </el-form-item>
                </el-form>
            </template>
        </StepForm>
        <el-result icon="warning" title="设备编号：CD1001" sub-title="该任务已催促2次，请抓紧处理">
            <template #extra>
                <el-button type="primary" @click="drawer = false">我已知晓</el-button>
            </template>
        </el-result>

    </el-drawer>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { alarmListApi } from '../../api/alarm';
import { getLabel } from './filedLabelMap';
import StepForm from '../../components/stepForm/StepForm.vue';
import type { FormInstance } from 'element-plus';

const radio1 = ref<number>(1)
const alarmList = ref()

onMounted(async () => {
    const { data } = await alarmListApi()
    alarmList.value = data
    console.log(data);

})
const drawer = ref<boolean>(false)
const steps = [
    { title: '基本信息' },
    { title: '审批信息' },
    { title: '日期信息' }
]

const form1 = ref<FormInstance>()
const form2 = ref<FormInstance>()
const form3 = ref<FormInstance>()

const formData = ref({
    basicInfo: {
        name: '',
        email: '',
        tel: '',
        no: '',
        other: [],
        urgent: true,
        remarks: ''
    },
    shenpi: {
        a: '',
        b: ''
    },
    address: {
        person: "",
        tel: "",
    }
})


const basicInfoRules = {
    name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }],
    no: [{ required: true, message: '请输入工号', trigger: 'blur' }],
    tel: [{ required: true, message: '请输入电话', trigger: 'blur' }],
};
const addressRules = {
    a: [{ required: true, message: '不能为空', trigger: 'blur' }],
    b: [{ required: true, message: '不能为空', trigger: 'blur' }]
};
const addressRules2 = {
    person: [{ required: true, message: '不能为空', trigger: 'blur' }],
    tel: [{ required: true, message: '不能为空', trigger: 'blur' }]
};

const stepRef = ref()
const handleSubmit = () => {
    console.log(formData.value)
    drawer.value = false
    stepRef.value.currentStep = 0
}
</script>