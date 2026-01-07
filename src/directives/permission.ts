import { useUserStore } from "../store/auth";

export default {
    beforeMount(el:any,binding:any){
        const userStore = useUserStore()
        const {roles} = userStore
        const requirementPermission = binding.value
        if(!roles.includes(requirementPermission)){
            el.style.display = 'none'
        }
    }
}