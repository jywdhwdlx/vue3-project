import type { RowType } from "../types/station"
import { get, post } from "../utils/http"

interface ListType {
    page: number,
    pageSize: number,
    name?: string,
    id?: string,
    status: number
}
const Api = {
    List:'/stationList',
    Edit:"/station/edit",
    Delete : "/station/delete",
    RevenueChart : "/revenueChart",
    Revenue : "/revenueList",
    CurrentList : "currentList"
} as const
function listApi(data: ListType) {
    return post(Api.List, data)
}
function editApi(data: RowType): Promise<any> {
    return post(Api.Edit, data)
}
function deleteApi(id: string): Promise<any> {
    return post(Api.Delete, { id })
}
function chartApi() {
    return get(Api.RevenueChart)
}
function revenueApi(data: any): Promise<any> {
    return post(Api.Revenue, data)
}
function currentListApi() {
    return post(Api.CurrentList)
}
export { listApi, editApi, deleteApi, chartApi, revenueApi, currentListApi }