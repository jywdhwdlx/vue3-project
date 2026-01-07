import { type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'home',
        component: () => import('@/layouts/DefaultLayout.vue'),
        redirect: '/dashboard',
        children: [
            { path: '/dashboard', component: () => import("@/views/dashboard/DashBoard.vue") },
            { path: '/chargingstation/monitor', component: () => import("@/views/chargingstation/Monitor.vue") },
            { path: '/chargingstation/revenue', component: () => import("@/views/chargingstation/Revenue.vue") },
            { path: '/chargingstation/fault', component: () => import("@/views/chargingstation/Fault.vue") },
            { path: '/map', component: () => import("@/views/map/ElectronicMap.vue") },
            { path: '/operations/orders', component: () => import("@/views/operations/Orders.vue"), meta: { keepAlive: true } },
            { path: '/operations/detail', component: () => import("@/views/operations/Detail.vue") },
            { path: '/operations/total', component: () => import("@/views/operations/Total.vue") },
            { path: '/alarm', component: () => import("@/views/alarm/Alarm.vue") },
            { path: '/equipment', component: () => import("@/views/equipment/Equipment.vue") },
            { path: '/document', component: () => import("@/views/document/Document.vue") },
            { path: '/system', component: () => import("@/views/system/System.vue"), meta: { needAuth: ['admin'] } },
            { path: '/personal',component: () => import("@/views/personal/Personal.vue"), children: [{ path: '/index', component: () => import("@/views/test/index.vue") }] },
            { path: '/timer', component: () => import("@/views/function/countDownTimer.vue") },

        ]
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('@/views/Login.vue')
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('@/views/NotFound.vue')
    }
]

export default routes