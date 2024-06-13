import { SearchBar, Cascader, Image, Tag, Button, Popup } from 'antd-mobile/2x'
import { useState } from 'react'
import './index.scss'
import { addressOptions } from '../../utils/index'
import { List as VirtualizedList, AutoSizer } from 'react-virtualized'
import { useNavigate } from 'react-router-dom'
import { categories } from '@utils/data'
import { FilterOutline } from 'antd-mobile-icons'

const rowCount = 100
const item = {
    avatar: 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx',
    name: '这是商家',
    type: ['仓库物流', '大型企业', '小企业', '民营'],
    address: '四川省成都市双流区海伦天麓三四区123123123kjhgjkhgkjh'
}
const data = Array(rowCount).fill(item)
const typeModalStyle = { height: '60vh', padding: '20px', boxSizing: 'border-box', borderRadius: '0 0 15px 15px' }

const Shop = () => {
    const navigate = useNavigate()

    const [visible1, setVisible1] = useState(false)

    // 筛选开关
    const [filterVisible, setFilterVisible] = useState()

    // 筛选数据
    const [selections, setSelections] = useState({})

    // 时间范围
    const [timeRange, setTimeRange] = useState({
        startDate: '',
        endDate: ''
    })

    // 地址
    const [addr, setAddr] = useState([])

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

    // 关闭类型弹窗
    const closeTypeModal = () => {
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
                <p className='Shop_head_title'>数量：123</p>
            </div>
            <Popup position="top" visible={filterVisible} onMaskClick={closeTypeModal} onClose={closeTypeModal} bodyStyle={typeModalStyle}>
                <div className="filter_box">
                    {categories.map((item) => (
                        <div key={item.id}>
                            <p className="filter_title">{item.name}</p>
                            <div className="filter_list">
                                {item.options.map((option) => (
                                    <p className={`${selections[item.id] && selections[item.id][option.id] ? 'active' : ''}`} key={option.id} onClick={() => handleSelect(item.id, option.id)}>
                                        {option.name}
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
                        <Button size="small" fill="solid" onClick={() => setVisible1(true)}>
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
                options={addressOptions}
                visible={visible1}
                onClose={() => {
                    setVisible1(false)
                }}
                onConfirm={(e) => setAddr(e)}
            />
            {/* 列表 */}
            <div className="Shop_list">
                <AutoSizer>{({ width, height }) => <VirtualizedList rowCount={rowCount} rowRenderer={rowRenderer} width={width} height={height} rowHeight={100} overscanRowCount={10} />}</AutoSizer>
            </div>
        </div>
    )
}

export default Shop
