const fieldLabelMap: Record<string, string> = {
    description: '故障描述',
    address: '设备地址',
    equNo: '设备号',
    status: '当前状态',
    time: '故障时间',
    level: '告警级别',
    code: '故障代码',
    // 其他字段映射
};

const getLabel = (key: string): string => {
    return fieldLabelMap[key] || key; // 返回映射的中文标签或默认字段名
};
export { getLabel }