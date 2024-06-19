export const options = [
    {
        label: '浙江',
        value: '浙江',
        children: [
            {
                label: '杭州',
                value: '杭州',
                children: [
                    {
                        label: '西湖区',
                        value: '西湖区'
                    },
                    {
                        label: '上城区',
                        value: '上城区'
                    },
                    {
                        label: '余杭区',
                        value: '余杭区',
                        disabled: true
                    }
                ]
            },
            {
                label: '温州',
                value: '温州',
                children: [
                    {
                        label: '鹿城区',
                        value: '鹿城区'
                    },
                    {
                        label: '龙湾区',
                        value: '龙湾区',
                        disabled: true
                    },
                    {
                        label: '瓯海区',
                        value: '瓯海区'
                    }
                ]
            },
            {
                label: '宁波',
                value: '宁波',
                children: [
                    {
                        label: '海曙区',
                        value: '海曙区'
                    },
                    {
                        label: '江北区',
                        value: '江北区'
                    },
                    {
                        label: '镇海区',
                        value: '镇海区'
                    }
                ]
            }
        ]
    },
    {
        label: '安徽',
        value: '安徽',
        children: [
            {
                label: '合肥',
                value: '合肥',
                children: [
                    {
                        label: '包河区',
                        value: '包河区'
                    },
                    {
                        label: '蜀山区',
                        value: '蜀山区'
                    },
                    {
                        label: '瑶海区',
                        value: '瑶海区'
                    }
                ]
            },
            {
                label: '芜湖',
                value: '芜湖',
                children: [
                    {
                        label: '镜湖区',
                        value: '镜湖区'
                    },
                    {
                        label: '弋江区',
                        value: '弋江区'
                    },
                    {
                        label: '湾沚区',
                        value: '湾沚区'
                    }
                ]
            }
        ]
    },
    {
        label: '江苏',
        value: '江苏',
        children: [
            {
                label: '南京',
                value: '南京',
                children: [
                    {
                        label: '玄武区',
                        value: '玄武区'
                    },
                    {
                        label: '秦淮区',
                        value: '秦淮区'
                    },
                    {
                        label: '建邺区',
                        value: '建邺区'
                    }
                ]
            },
            {
                label: '苏州',
                value: '苏州',
                children: [
                    {
                        label: '虎丘区',
                        value: '虎丘区'
                    },
                    {
                        label: '吴中区',
                        value: '吴中区'
                    },
                    {
                        label: '相城区',
                        value: '相城区'
                    }
                ]
            }
        ]
    }
]

// 定义选项和类别
export const categories = [
    {
        id: 'workType',
        name: '工作类型',
        options: [
            { id: 1, name: '安全' },
            { id: 2, name: '环保' }
        ]
    },
    {
        id: 'industryType',
        name: '行业类型',
        options: [
            { id: 1, name: '超市' },
            { id: 2, name: '水果店' },
            { id: 3, name: '网吧' },
            { id: 4, name: '五金店' }
        ]
    },
    {
        id: 'checkStatus',
        name: '检查状态',
        options: [
            { id: 1, name: '合格' },
            { id: 2, name: '整改中' },
            { id: 3, name: '未整改' }
        ]
    }
]

// 默认图片
export const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

// 检查数据
export const checklist = [
    {
        createTime: '2024/05/01',
        // 行业类型
        industryType: 'IT行业',
        // 检查类型
        inspectionType: ['消防', '燃气'],
        inspectorsSign: '检查员签名',
        principalSign: '负责人签名',
        isOk: false,
        rectificationTime: '7天',
        remark: '这是一个备注文案1',
        question: [
            { desc: '灭火器未放好', images: [avatar] },
            { desc: '燃气也没放好', images: [avatar, avatar, avatar] },
            { desc: '通风没有做到位', images: [avatar, avatar] }
        ]
    },
    {
        createTime: '2024/05/01',
        // 行业类型
        industryType: '烟花行业',
        // 检查类型
        inspectionType: ['消防', '通风'],
        inspectorsSign: '检查员签名',
        principalSign: '负责人签名',
        isOk: false,
        rectificationTime: '7天',
        remark: '这是一个备注文案1',
        question: [
            { desc: '灭火器未放好', images: [avatar] },
            { desc: '燃气也没放好', images: [avatar, avatar, avatar] },
            { desc: '通风没有做到位', images: [ avatar] }
        ]
    },
    {
        createTime: '2024/05/01',
        // 行业类型
        industryType: 'IT行业',
        // 检查类型
        inspectionType: ['消防', '燃气'],
        inspectorsSign: '检查员签名',
        principalSign: '负责人签名',
        isOk: false,
        rectificationTime: '7天',
        remark: '这是一个备注文案1',
        question: [
            { desc: '灭火器未放好', images: [avatar] },
            { desc: '燃气也没放好', images: [avatar, avatar] },
            { desc: '通风没有做到位', images: [avatar, avatar] }
        ]
    }
]
