<template>
    <el-row :gutter="20">
        <el-col :span="12">
            <el-card>
                <el-descriptions direction="vertical" :border="true">
                    <el-descriptions-item :rowspan="2" :width="140" label="个人头像" align="center">
                        <el-image style="width: 100px; height: 100px"
                            src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
                    </el-descriptions-item>
                    <el-descriptions-item label="姓名">kooriookami</el-descriptions-item>
                    <el-descriptions-item label="电话">18100000000</el-descriptions-item>
                    <el-descriptions-item label="地址">Suzhou</el-descriptions-item>
                    <el-descriptions-item label="个人标签">
                        <el-tag size="small">洁癖</el-tag>
                        <el-tag size="small" type="success">和善</el-tag>
                    </el-descriptions-item>
                </el-descriptions>
            </el-card>
            <el-card style="margin-top: 10px;">
                <el-calendar v-model="value" @click="console.log(value)" />
            </el-card>
            <el-card style="margin-top: 10px;">
                <template #header>
                    <div>
                        <span>完善个人资料</span>
                    </div>
                </template>
                <el-row :gutter="20">
                    <el-col :span="16">
                        <StepForm :steps="steps" :form1="form1" :form2="form2" @handle-submit="handleSubmit">
                            <template #step-1>
                                <el-form :model="formData.basicInfo" ref="form1">
                                    <el-form-item label="姓名：">
                                        <el-input v-model="formData.basicInfo.name"></el-input>
                                    </el-form-item>
                                    <el-form-item label="电话：">
                                        <el-input v-model="formData.basicInfo.tel"></el-input>
                                    </el-form-item>
                                    <el-form-item label="地址：">
                                        <el-input v-model="formData.basicInfo.address"></el-input>
                                    </el-form-item>
                                </el-form>
                            </template>
                            <template #step-2>
                                <el-form :model="formData.job" ref="form2">
                                    <el-form-item label="在职状态">
                                        <el-select placeholder="请选择在职状态" v-model="formData.job.status">
                                            <el-option label="工作中" value="1"></el-option>
                                            <el-option label="请假中" value="2"></el-option>
                                            <el-option label="出差中" value="3"></el-option>
                                            <el-option label="年假中" value="4"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-form>
                            </template>
                        </StepForm>
                    </el-col>
                    <el-col :span="8">
                        <div
                            style="display: flex;align-items: center;flex-direction: column;justify-content: space-around;">
                            <h1 style="margin-bottom: 40px;" class="mt">资料完善度</h1>
                            <el-progress type="circle" :percentage="85" />
                        </div>
                    </el-col>
                </el-row>
            </el-card>
        </el-col>
        <el-col :span="12">
            <el-card>
                <el-badge :value="12" class="item">
                    <el-button>comments</el-button>
                </el-badge>
                <el-badge :value="3" class="item">
                    <el-button>replies</el-button>
                </el-badge>
                <el-badge :value="1" class="item" type="primary">
                    <el-button>comments</el-button>
                </el-badge>
                <el-badge :value="2" class="item" type="warning">
                    <el-button>replies</el-button>
                </el-badge>
                <el-badge :value="1" class="item" color="green">
                    <el-button>custom background</el-button>
                </el-badge>
            </el-card>
            <el-card>
                <el-collapse>
                    <el-collapse-item title="账号注销通知！" name="1">
                        <div style="display: flex;justify-content: space-between;" class="mt">
                            <h3>员工离职，账号需要注销，请及时处理！</h3>
                            <el-button type="primary" size="small" class="mr" v-permission="'admin'">去处理</el-button>
                        </div>
                    </el-collapse-item>
                    <el-collapse-item title="权限变更通知！" name="2">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>王丽丽因部门调动账号权限需调整！</h3>
                            <el-button type="primary" size="small" class="mr" v-permission="'user'">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="财务放款通知！" name="3">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>北京充电站充电桩维修放款！</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="人员调动通知！" name="4">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>李继维由行政部转为维修部，需要办理！</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="出差费用报销审批" name="5">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>运营部7人出差，报销费用8700元需审批</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="财务放款通知！" name="6">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>北京充电站充电桩维修放款！</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="人员调动通知！" name="7">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>李继维由行政部转为维修部，需要办理！</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="出差费用报销审批" name="8">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>运营部7人出差，报销费用8700元需审批</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="账号注销通知！" name="9">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>员工离职，账号需要注销，请及时处理</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="权限变更通知！" name="10">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>王丽丽因部门调动账号权限需调整！</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>

                    </el-collapse-item>
                    <el-collapse-item title="财务放款通知！" name="11">
                        <div style="display: flex;justify-content: space-between;">
                            <h3>北京充电站充电桩维修放款！</h3>
                            <el-button type="primary" size="small" class="mr">去处理</el-button>
                        </div>
                    </el-collapse-item>
                </el-collapse>
            </el-card>
            <el-card>
                {{ hh }}：{{ mm }}：{{ ss }}
            </el-card>
            <el-card>
                <div><span>ToDoList</span></div>
                <div>
                    <input type="text" v-model.trim="newTodo" @keyup.enter="handleAdd(newTodo)">
                    <button @click="handleAdd(newTodo)">增加</button>
                    <ul>
                        <li v-for="(item, index) in todoList" :key="index">
                            <span>{{ item }}</span>
                            <button @click="handleDelete(index)">×</button>
                        </li>
                    </ul>
                </div>
                <p v-if="!todoList.length">暂无任务</p>
            </el-card>
            <el-card>
                <form @submit.prevent="handleSubmit" style="max-width:320px;margin:40px auto">
                    <h3>注册</h3>

                    <label>用户名</label>
                    <input v-model.trim="form.username" />
                    <span style="color:red;font-size:12px">{{ errors.username }}</span>

                    <label>密码</label>
                    <input type="password" v-model.trim="form.password" />
                    <span style="color:red;font-size:12px">{{ errors.password }}</span>

                    <label>确认密码</label>
                    <input type="password" v-model.trim="form.confirm" />
                    <span style="color:red;font-size:12px">{{ errors.confirm }}</span>

                    <label>邮箱</label>
                    <input v-model.trim="form.email" />
                    <span style="color:red;font-size:12px">{{ errors.email }}</span>

                    <button type="submit" :disabled="!valid">注册</button>
                </form>
            </el-card>
        </el-col>
    </el-row>
    <el-row>
        <el-card>
            <el-button v-visible="true">测试1</el-button>
            <el-button v-visible="false">测试2</el-button>
        </el-card>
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
    </el-row>

    <RouterView v-slot="{Component}">
        <KeepAlive>
            <Component :is="Component" v-if="$route.meta.keepAlive"></Component>
        </KeepAlive>
        <Component :is="Component" v-if="!$route.meta.keepAlive"></Component>
    </RouterView>


</template>

<script lang="ts" setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
import StepForm from '../../components/stepForm/StepForm.vue';
import { info } from 'console';
import { messageTypes } from 'element-plus';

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
const value = ref(new Date())

const steps = [
    { title: '基本信息' },
    { title: '在职信息' }
]

const form1 = ref()
const form2 = ref()

const formData = ref({
    basicInfo: {
        name: '',
        address: '',
        tel: ''
    },
    job: {
        status: ''
    }
})

const handleSubmit = () => {
    console.log(formData.value);

}


const time = ref(3605)
let timer: string | number | NodeJS.Timeout | null | undefined = null

const nowTime = ref(new Date())
const target = ref(new Date('2025-12-19 00:00:00'))
const sub = ref<number>(target.value.getTime() - nowTime.value.getTime())
const hh = computed(() => String(Math.floor(sub.value / (3600 * 1000))).padStart(2, '0'))
const mm = computed(() => String(Math.floor((sub.value % (3600 * 1000)) / (60 * 1000))).padStart(2, '0'))
const ss = computed(() => String(Math.floor((sub.value % (60 * 1000)) / 1000)).padStart(2, '0'))

const countDown = () => {
    timer = window.setInterval(() => {
        if (sub.value > 0) {
            sub.value -= 1000
        } else {
            clearInterval(timer!)
        }
    }, 1000)
}

onMounted(() => {
    countDown()
})
onUnmounted(() => {
    if (timer) {
        clearInterval(timer)
    }
})
// todolist
const newTodo = ref('')
const todoList = reactive(['写作业', '打球', '做饭'])
const handleDelete = (index: any) => {
    todoList.splice(index, 1)
}
const handleAdd = (item: any) => {
    todoList.push(item)
}
// 表单校验
// 表单数据
const form = reactive({
    username: '',
    password: '',
    confirm: '',
    email: ''
})

// 校验规则（返回布尔值）
const rules = {
    username: () => /^[a-zA-Z0-9]{3,8}$/.test(form.username),
    password: () => form.password.length >= 6 && form.password.length <= 12,
    confirm: () => form.password === form.confirm,
    email: () => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)
}

// 每条字段的错误信息
const errors = computed(() => ({
    username: form.username && !rules.username() ? '3-8位字母/数字' : '',
    password: form.password && !rules.password() ? '6-12位字符' : '',
    confirm: form.confirm && !rules.confirm() ? '两次密码不一致' : '',
    email: form.email && !rules.email() ? '邮箱格式不正确' : ''
}))

// 整个表单是否有效
const valid = computed(() =>
    Object.keys(rules).every(k => rules[k]())
)

// 提交
function handleSubmit1() {
    alert('校验通过，发送请求！')
}

</script>

<style lang="less" scoped>
input {
    width: 80%;
    padding: 4px 8px;
}

ul {
    padding-left: 0;
    list-style: none;
}

li {
    display: flex;
    justify-content: space-between;
    margin: 4px 0;

}

li:nth-child(even) {
    background-color: aquamarine;
}

button {
    border: none;
    background: none;
    cursor: pointer;
    color: red;
}

.card {
    .el-tag {
        margin-right: 10px;
    }
}
</style>