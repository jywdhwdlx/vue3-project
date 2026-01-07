import { post } from "../utils/http"

const Api = {
    MapList:"/mapList"
} as const

function mapListApi(): Promise<any> {
    return post(Api.MapList)
}

export { mapListApi }