import { SearchBar, SafeArea, Cascader, Dropdown, Image, Tag, Checkbox, Space, Form, Button, Input, CascaderView } from 'antd-mobile/2x'
import { useState } from 'react'
import './index.scss'
import { addressOptions } from '../../utils/index'
import { List as VirtualizedList, AutoSizer } from 'react-virtualized'
import { useNavigate } from 'react-router-dom'

const rowCount = 100
const item = {
    avatar: 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx',
    name: '这是商家',
    type: ['仓库物流', '大型企业', '小企业', '民营'],
    address: '四川省成都市双流区海伦天麓三四区123123123kjhgjkhgkjh'
}
const data = Array(rowCount).fill(item)
const options = [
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

const Shop = () => {
    const navigate = useNavigate()
    const [visible1, setVisible1] = useState(false)
    const [status] = useState([
        { title: '不限', key: '0' },
        { title: '合格', key: '1' },
        { title: '整改中', key: '2' },
        { title: '不合格', key: '3' }
    ])
    // 类型
    const [types] = useState([
        { title: '不限', key: '0' },
        { title: '类型一', key: '1' },
        { title: '类型二', key: '2' },
        { title: '类型三', key: '3' },
        { title: '类型四', key: '4' },
        { title: '类型五', key: '5' }
    ])
    // 类型选择值
    const [typesValue, setTypesValue] = useState(['0'])
    // 状态选择值
    const [statusValue, setStatusValue] = useState(['0'])
    const [addType, setAddType] = useState('')
    const [addStatus, setAddStatus] = useState('')
    const [addrValue, setAddrValue] = useState([])
    const rowRenderer = ({ index, key, style }) => {
        const item = data[index]
        return (
            <div className="Shop_item" key={key} style={style} onClick={() => navigate(`shop/${index}`)}>
                <div className="Shop_box">
                    <Image src={item.avatar} fit="cover" width={70} height={70} />
                    <div className="Shop_box_info">
                        <div className="Shop_box_info_title">
                            <p>{item.name}</p>
                            <Tag color="danger">不合格</Tag>
                        </div>
                        {item.type.map((e) => (
                            <Tag fill="outline" key={e}>
                                {e}
                            </Tag>
                        ))}
                        <p className="Shop_box_info_addr">{item.address}</p>
                    </div>
                </div>
            </div>
        )
    }
    return (
        <div className="Shop">
            <div className="Shop_head">
                <SafeArea position="top" />
                <SearchBar placeholder="请输入店铺名称" showCancelButton />
                <div className="Shop_head_btns">
                    <Dropdown>
                        <Dropdown.Item key="a" title="地址">
                            <div className="Dropdown_box">
                                <CascaderView
                                    options={options}
                                    value={addrValue}
                                    onChange={(val, extend) => {
                                        console.log('onChange', val, extend.items)
                                        setAddrValue(val)
                                    }}
                                />
                                <Button color="primary" size="small" onClick={() => setAddrValue([])}>
                                    不限地址
                                </Button>
                            </div>
                        </Dropdown.Item>
                        <Dropdown.Item key="types" title="行业类型">
                            <div className="Dropdown_box">
                                <div className="ShopDetails_types_list">
                                    <Checkbox.Group
                                        value={typesValue}
                                        defaultValue="0"
                                        onChange={(val) => {
                                            if (val[val.length - 1] === '0') {
                                                setTypesValue(['0'])
                                            } else {
                                                setTypesValue(val.filter((e) => e !== '0'))
                                            }
                                        }}
                                    >
                                        <Space direction="vertical" block>
                                            {types.map((e) => (
                                                <Checkbox value={e.key} key={e.key} block>
                                                    {e.title}
                                                </Checkbox>
                                            ))}
                                        </Space>
                                    </Checkbox.Group>
                                </div>
                                <Form style={{ marginTop: '20px' }} layout="horizontal">
                                    <Form.Item
                                        extra={
                                            <Button color="primary" size="small">
                                                添加类型
                                            </Button>
                                        }
                                    >
                                        <Input
                                            value={addType}
                                            onChange={(val) => {
                                                setAddType(val)
                                            }}
                                            placeholder="请输入新增类型名称"
                                            clearable
                                        />
                                    </Form.Item>
                                </Form>
                            </div>
                        </Dropdown.Item>
                        <Dropdown.Item key="status" title="检查状态">
                            <div className="Dropdown_box">
                                <Checkbox.Group
                                    defaultValue="0"
                                    value={statusValue}
                                    onChange={(val) => {
                                        if (val[val.length - 1] === '0') {
                                            setStatusValue(['0'])
                                        } else {
                                            setStatusValue(val.filter((e) => e !== '0'))
                                        }
                                    }}
                                >
                                    <Space direction="vertical" block>
                                        {status.map((e) => (
                                            <Checkbox value={e.key} key={e.key} block>
                                                {e.title}
                                            </Checkbox>
                                        ))}
                                    </Space>
                                </Checkbox.Group>
                                <Form style={{ marginTop: '20px' }} layout="horizontal">
                                    <Form.Item
                                        extra={
                                            <Button color="primary" size="small">
                                                新增状态
                                            </Button>
                                        }
                                    >
                                        <Input
                                            value={addStatus}
                                            onChange={(val) => {
                                                setAddStatus(val)
                                            }}
                                            placeholder="请输入新增状态名称"
                                            clearable
                                        />
                                    </Form.Item>
                                </Form>
                            </div>
                        </Dropdown.Item>
                    </Dropdown>
                </div>
            </div>
            <SafeArea position="bottom" />
            {/* 三级联动 */}
            <Cascader
                options={addressOptions}
                visible={visible1}
                onClose={() => {
                    setVisible1(false)
                }}
            />
            {/* 列表 */}
            <div className="Shop_list">
                <AutoSizer>{({ width, height }) => <VirtualizedList rowCount={rowCount} rowRenderer={rowRenderer} width={width} height={height} rowHeight={100} overscanRowCount={10} />}</AutoSizer>
            </div>
        </div>
    )
}

export default Shop
