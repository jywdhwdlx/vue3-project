
import { defineStore } from 'pinia';
import { loginApi } from '../api/user';
interface LoginParams {
    username: string;
    password: string
}
export const useUserStore = defineStore("user", {
    state: () => ({
        token: sessionStorage.getItem('token') || null,
        roles: sessionStorage.getItem('roles') ? JSON.parse(sessionStorage.getItem('roles')!) : [],
        username: sessionStorage.getItem("username") || "",
        menu: sessionStorage.getItem("menu") ? JSON.parse(sessionStorage.getItem("menu")!) : []
    }),
    actions: {
        async login(data: LoginParams, router: any) {
            try {
                const { data: { token, user: { username, roles }, menulist } } = await loginApi(data);
                await Promise.all([
                    this.token = token,
                    this.roles = roles,
                    this.menu = menulist,
                    console.log(this.token, this.roles, this.menu),

                    new Promise(resolve => {
                        // //既存到pinia中又存到本地存储中是因为第一pinia中数据是响应式第二存取速度要比本地存储快
                        sessionStorage.setItem("token", token);
                        sessionStorage.setItem("roles", JSON.stringify(roles))
                        sessionStorage.setItem("username", username)
                        sessionStorage.setItem("menu", JSON.stringify(menulist))
                        resolve(true)
                    })

                ]);
                router.push('/')
            } catch (error) {
                console.log("登录失败:", error);
                // 这里可以处理错误，比如显示提示信息
            }
        },
        logout() {
            this.token = '',
                this.roles = [],
                this.username = '',
                this.menu = [],
                sessionStorage.clear()
        }
    }

})