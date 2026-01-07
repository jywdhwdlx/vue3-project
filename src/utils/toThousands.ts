const formatNumberToThousands = (num: number): string => {
    //首先判断输入的数据是否为数值
    if (isNaN(num) || typeof (num) !== 'number') {
        throw new Error('请输入有效数字')
    }

    // 把数值的整数位和小数位拆开，后续只对整数位进行处理
    const [integer, decimal] = num.toString().split('.')//35764.2

    let formatNumber = ''
    for (let i = integer.length - 1; i >= 0; i--) {
        formatNumber = integer[i] + formatNumber
        if ((integer.length - i) % 3 == 0 && i !== 0) {
            formatNumber = ',' + formatNumber
        }
    }
    return decimal ? `${formatNumber}.${decimal}` : formatNumber
}
export default formatNumberToThousands