// 组装地址数据
export const transformOptions = (options) => {
    return options.map((item) => ({
        label: item.option,
        value: item.option,
        children: item.children?.length ? transformOptions(item.children) : undefined
    }))
}

export function parseTime(time, cFormat) {
    if (arguments.length === 0 || !time) {
        return null
    }
    const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
    let date
    let _time
    if (typeof time === 'object') {
        date = time
    } else {
        _time = time
        if (typeof time === 'string') {
            if (/^[0-9]+$/.test(time)) {
                // support "1548221490638"
                _time = parseInt(time)
            } else {
                // support safari
                // https://stackoverflow.com/questions/4310953/invalid-date-in-safari
                _time = time.replace(new RegExp(/-/gm), '/')
            }
        }

        if (typeof time === 'number' && time.toString().length === 10) {
            _time = time * 1000
        }
        date = new Date(_time)
    }
    const formatObj = {
        y: date.getFullYear(),
        m: date.getMonth() + 1,
        d: date.getDate(),
        h: date.getHours(),
        i: date.getMinutes(),
        s: date.getSeconds(),
        a: date.getDay()
    }
    const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
        const value = formatObj[key]
        // Note: getDay() returns 0 on Sunday
        if (key === 'a') {
            return ['日', '一', '二', '三', '四', '五', '六'][value]
        }
        return value.toString().padStart(2, '0')
    })
    return time_str
}

export function random_string(len = 8, chars = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678') {
    const maxPos = chars.length
    let pwd = ''
    for (let i = 0; i < len; i++) pwd += chars.charAt(Math.floor(Math.random() * maxPos))

    return pwd
}

export function getSelected(data) {
    const selected = {}

    // 遍历每个分类
    for (const category in data) {
        selected[category] = []

        // 遍历每个分类中的项目
        for (const item in data[category]) {
            if (data[category][item]) {
                selected[category].push(item)
            }
        }
    }

    return selected
}
