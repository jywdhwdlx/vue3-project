export default{
    beforeMount(el:any,binding:any){
        if(binding.value===false){
            el.style.display='none'
        }
    }
}

