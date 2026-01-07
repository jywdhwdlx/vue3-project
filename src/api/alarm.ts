import { get} from "../utils/http"

const Api = {
    alarmList:"/alarmList"
} as const
function alarmListApi(): Promise<any> {
    return get(Api.alarmList)
}

export { alarmListApi }