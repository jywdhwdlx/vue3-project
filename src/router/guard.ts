import router from "./index";
import { useUserStore } from "../store/auth";
router.beforeEach((to) => {
    const userStore = useUserStore();
    const isLogin = userStore.token;
    // 用户未登录的情况
    if (!isLogin) {
        if (to.path !== "/login") {
            return { path: "/login" };
        }
    } else {
        // 用户已登录但尝试访问登录页面的情况
        if (to.path === "/login") {
            return { path: "/" }; // 阻止导航,让他跳回首页  
        }
        if(to.meta?.needAuth && !userStore.roles.some((roles:string) => (to.meta.needAuth as string).includes(roles))){
            return{path:'/'}
        }
    }
});