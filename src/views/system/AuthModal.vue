<template>
    <el-dialog title="权限设置" :model-value="visible" @close="handleClose" @open="handleOpen">
        <el-card>
            <template #header>
                <div>
                    <span>页面权限</span>
                </div>
            </template>
            <el-tree ref="treeRef" style="max-width: 600px" node-key="url" show-checkbox :data="treeData"
                @check-change="handleCheckChange" :check-on-click-node="true" />
        </el-card>
        <el-card class="mt">
            <template #header>
                <div class="card-header">
                    <span>按钮权限</span>
                </div>
            </template>

            <el-checkbox-group v-model="initBtnAuth" class="mt">
                <el-checkbox label="全部" value="all" />
                <el-checkbox label="添加" value="add" />
                <el-checkbox label="编辑" value="edit" />
                <el-checkbox label="删除" value="delete" />
            </el-checkbox-group>
        </el-card>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="handleClose">取消</el-button>
                <el-button type="primary" @click="handleConfirm">
                    确认
                </el-button>
            </div>
        </template>
    </el-dialog>

</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useUserStore } from '../../store/auth';
import { transformMenu } from '../../utils/transformMenu';
import { ref, type PropType } from 'vue';
import { setAuthApi } from '../../api/system';
import { ElMessage } from 'element-plus';
const userStore = useUserStore()
const props = defineProps({
    visible: Boolean,
    checkedKeys: {
        type: Array as PropType<string[]>, // 明确类型
        required: true, // 或者 default: () => []
    },
    btnAuth: {
        type: Array as PropType<string[]>, // 明确类型
        required: true, // 或者 default: () => []
    },
    accountNo: {
        type: String,
        required: true // 明确标记为必需
    }
})

const {menu} = storeToRefs(userStore)
const treeData = ref(transformMenu(menu.value))
const treeRef = ref()
const handleCheckChange = () => {
    console.log('checked keys:', treeRef.value.getCheckedKeys());

};

const emit = defineEmits(['close','reload'])
const handleClose = () => {
    emit('close')
}
const initBtnAuth = ref()
const handleOpen = () => {
    console.log('子组件',props.checkedKeys);
    treeRef.value.setCheckedKeys(props.checkedKeys)
    initBtnAuth.value = props.btnAuth
}

const handleConfirm = async () => {
    const res = await setAuthApi(props.accountNo, initBtnAuth.value, treeRef.value.getCheckedKeys())
    if(res.code==200){
        ElMessage.success('提交成功')
    }
    emit('close')
    emit('reload')
}
</script>