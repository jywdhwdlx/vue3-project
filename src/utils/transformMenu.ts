function transformMenu(nodes:any){
    return nodes.map((node:any) => {
        const newNode:any = {
            label:node.name,
            url:node.url
        }
        if(node.children){
            newNode.children = transformMenu(node.children)
        }
        return newNode
    })
}

export {transformMenu}


// function transformMenu1(menu:any){
//     return menu.map((menu:any) => {
//         //将newMenu声明为any类型，允许动态添加任何属性
//         const newMenu:any = {
//             label: menu.name,
//             url: menu.url
//         }
//         if(menu.children){
//             newMenu.children = transformMenu1(menu.children)
//         }
//         return newMenu
//     })

// }





// function transform(menu:any){
//     return menu.map((item:any) => {
//         //将newMenu声明为any类型，允许动态添加任何属性
//         const newMenu:any = {
//             label:item.name,
//             url:item.url
//         }
//         if(item.children){
//             newMenu.children = transform(item.children)
//         }
//         return newMenu
//     })
// }

// function collectUrls(tree: MenuItem[]) {
//     const urls: string[] = []
//     function traver(node: MenuItem) {
//         if (node.url && !node.children) {
//             urls.push(node.url)
//         }
//         if (node.children) {
//             node.children.forEach((child: MenuItem) => {
//                 traver(child)
//             });
//         }
//     }
//     tree.forEach((node: MenuItem) => {
//         traver(node)
//     });
//     return urls
// }


// function collectUrls1(tree:any){
//     const urls: any[] = []
//     function traver(tree:any){
//         if(tree.url && !tree.children){
//             urls.push(tree.url)
//         }
//         if(tree.children){
//             tree.children.forEach((item:any) => traver(item))
//         }
//     }
//     tree.forEach((item: any) => {
//         traver(item)
//     });
//     return urls
// }
