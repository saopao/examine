
// 组装地址数据
export const transformOptions = (options) => {
    return options.map((item) => ({
        label: item.option,
        value: item.option,
        children: item.children?.length ? transformOptions(item.children) : undefined
    }))
}
