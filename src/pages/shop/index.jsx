import { SearchBar, Cascader, Image, Tag, Button, Popup } from 'antd-mobile/2x'
import { useEffect, useState } from 'react'
import './index.scss'
import { transformOptions } from '../../utils/index'
import { List as VirtualizedList, AutoSizer } from 'react-virtualized'
import { useNavigate } from 'react-router-dom'
import { FilterOutline } from 'antd-mobile-icons'
import { merchantList, searchList } from '@api'

const item = {
    avatar: 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx',
    name: '这是商家',
    type: ['仓库物流', '大型企业', '小企业', '民营'],
    address: '四川省成都市双流区海伦天麓三四区123123123kjhgjkhgkjh'
}
const typeModalStyle = { height: '70vh', padding: '20px', boxSizing: 'border-box', borderRadius: '0 0 15px 15px' }
const Shop = () => {
    const navigate = useNavigate()

    const [visible1, setVisible1] = useState(false)

    // 筛选开关
    const [filterVisible, setFilterVisible] = useState(false)

    // 筛选数据
    const [selections, setSelections] = useState({})

    // 时间范围
    const [timeRange, setTimeRange] = useState({
        startDate: '',
        endDate: ''
    })

    // 地址
    const [addr, setAddr] = useState([])

    // 筛选数据
    const [categories, setCategories] = useState([])

    // 地址列表
    const [addrData, setAddrData] = useState([])

    // 安全下面的子类型
    const [childTypes, setChildTypes] = useState([])

    // 列表数据
    const [merchant, setMerchant] = useState({})

    useEffect(() => {
        const safetyEnabled = selections?.['工作类型']?.['安全']

        // 检查 '安全类型' 是否应该被添加或移除
        if (safetyEnabled) {
            // 检查是否已存在 '安全类型'，避免重复添加
            if (!categories.some((e) => e.title === '安全类型')) {
                const newArray = [categories[0], { title: '安全类型', options: childTypes }, ...categories.slice(1)]
                setCategories(newArray)
            }
        } else {
            // 移除 '安全类型'
            setCategories(categories.filter((e) => e.title !== '安全类型'))
            // 利用对象的解构和剩余参数来删除键
            const { ['安全类型']: _, ...newData } = selections
            setSelections(newData)
        }
    }, [selections?.['工作类型']?.['安全']])

    useEffect(() => {
        // merchantList()
        searchList().then(({ success, data }) => {
            if (success) {
                const { arr1, arr2, arr3 } = data.reduce(
                    (acc, e) => {
                        if (e.title !== '地址') {
                            acc.arr1.push(e)
                        } else {
                            acc.arr2.push(e)
                        }
                        if (e.title === '工作类型' && e?.options[0]?.option === '安全') {
                            // eslint-disable-next-line no-unsafe-optional-chaining
                            acc.arr3 = [...e?.options[0]?.children]
                        }
                        return acc
                    },
                    { arr1: [], arr2: [], arr3: [] }
                )
                setCategories(arr1)
                setAddrData(transformOptions(arr2[0].options))
                setChildTypes(arr3)
            }
        })
        getData()
    }, [])

    const handleSelect = (categoryID, optionID) => {
        setSelections((prev) => ({
            ...prev,
            [categoryID]: {
                ...prev[categoryID],
                [optionID]: !(prev[categoryID] && prev[categoryID][optionID])
            }
        }))
    }
    // 列表组件
    const rowRenderer = ({ index, key, style }) => {
        const item = merchant?.records[index] || {}
        return (
            <div className="Shop_item" key={key} style={style} onClick={() => navigate(`shop/${index}`)}>
                <div className="Shop_box">
                    <Image src={item.image} fit="cover" width={70} height={70} />
                    <div className="Shop_box_info">
                        <div className="Shop_box_info_title">
                            <p>{item.unit}</p>
                            <Tag color="danger">{item.statusName}</Tag>
                        </div>
                        <Tag fill="outline">{item.nature}</Tag>
                        <Tag fill="outline">{item.scale}</Tag>
                        <Tag fill="outline">{item.trade}</Tag>
                        <p className="Shop_box_info_addr">
                            {item.province}
                            {item.city}
                            {item.area}
                            {item.village}
                            {item.street}
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    // 获取数据
    const getData = () => {
        let params = {
            current: 1,
            size: 10,
            verifyTimeStart: '',
            verifyTimeEnd: '',
            workType: '',
            workTypeChild: '',
            trade: '',
            province: '',
            city: '',
            area: '',
            village: '',
            street: '',
            statusName: ''
        }
        merchantList({ action: params }).then(({ success, data }) => {
            if (success) {
                setMerchant(data)
            }
        })
    }

    // 关闭类型弹窗
    const closeTypeModal = () => {
        console.log(selections, addr, timeRange)
        getData()
        setFilterVisible(false)
    }

    // 处理日期变更的函数
    const handleDateChange = (e) => {
        const { name, value } = e.target
        setTimeRange((prevDates) => ({
            ...prevDates,
            [name]: value
        }))
    }

    // 重置筛选
    const reset = () => {
        setTimeRange({ startDate: '', endDate: '' })
        setSelections({})
        setAddr([])
    }

    return (
        <div className="Shop">
            <div className="Shop_head">
                <div className="Shop_head_box">
                    <SearchBar placeholder="请输入店铺名称" />
                </div>
                <FilterOutline fontSize={25} onClick={() => setFilterVisible(true)} />
                <p className="Shop_head_title">数量：{merchant?.total ?? 0}</p>
            </div>
            <Popup position="top" visible={filterVisible} onMaskClick={closeTypeModal} onClose={closeTypeModal} bodyStyle={typeModalStyle}>
                <div className="filter_box">
                    {categories.map((item) => (
                        <div key={item.title}>
                            <p className="filter_title">{item.title}</p>
                            <div className="filter_list">
                                {item.options.map((option) => (
                                    <p
                                        className={`${selections[item.title] && selections[item.title][option.option] ? 'active' : ''}`}
                                        key={option.option}
                                        onClick={() => handleSelect(item.title, option.option)}
                                    >
                                        {option.option}
                                    </p>
                                ))}
                            </div>
                        </div>
                    ))}
                    <p className="filter_title">时间范围</p>
                    <div>
                        <input type="date" name="startDate" value={timeRange.startDate} onChange={handleDateChange} />
                        <span>&nbsp;&nbsp;-&nbsp;&nbsp;</span>
                        <input type="date" name="endDate" value={timeRange.endDate} onChange={handleDateChange} />
                    </div>
                    <p className="filter_title">地址</p>
                    <div className="filter_list2">
                        <p>{addr.join('-')}</p>
                        <Button color="primary" size="mini" onClick={() => setVisible1(true)}>
                            选择地址
                        </Button>
                    </div>
                    <div className="type_btn">
                        <p onClick={reset}>重置</p>
                        <p onClick={closeTypeModal}>确认</p>
                    </div>
                </div>
            </Popup>

            {/* 三级联动 */}
            <Cascader
                options={addrData}
                visible={visible1}
                onClose={() => {
                    setVisible1(false)
                }}
                onConfirm={(e) => {
                    console.log(e)
                    setAddr(e)
                }}
            />
            {/* 列表 */}
            <div className="Shop_list">
                <AutoSizer>
                    {({ width, height }) => <VirtualizedList rowCount={merchant?.records?.length ?? 0} rowRenderer={rowRenderer} width={width} height={height} rowHeight={100} overscanRowCount={10} />}
                </AutoSizer>
            </div>
        </div>
    )
}

export default Shop
