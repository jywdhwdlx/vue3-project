import { post, get } from "../utils/http"
const Api = {
    BatchDelete:'/batchDelete',
    CityList:'/cityList'
} as const
function batchDeleteApi(order: string[]): Promise<any> {
    return post(Api.BatchDelete, { order })
}
function cityListApi(): Promise<any> {
    return get(Api.CityList)
}
export { batchDeleteApi, cityListApi }