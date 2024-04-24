import { SearchBar, SafeArea, Cascader, Dropdown, InfiniteScroll, List, Image, Tag, Skeleton, DotLoading } from 'antd-mobile/2x'
import { useEffect, useState } from 'react'
import './index.scss'
import { addressOptions } from '../../utils/index'
import { List as VirtualizedList, AutoSizer } from 'react-virtualized'

const rowCount = 100
const item = {
    avatar: 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx',
    name: '这是商家',
    type: ['仓库物流', '大型企业', '小企业', '民营'],
    address: '四川省成都市双流区海伦天麓三四区123123123kjhgjkhgkjh'
}
const data = Array(rowCount).fill(item)

function rowRenderer({ index, key, style }) {
    const item = data[index]
    return (
        <div className="Shop_item" key={key} style={style}>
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
const Shop = () => {
    const [visible1, setVisible1] = useState(false)
    const [list, setList] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18])
    const [hasMore, setHasMore] = useState(true)

    const loadMore = () => {
        console.log('请求数据')
    }

    return (
        <div className="Shop">
            <div className="Shop_head">
                <SafeArea position="top" />
                <SearchBar placeholder="请输入店铺名称" showCancelButton />
                <div className="Shop_head_btns">
                    <Dropdown>
                        <Dropdown.Item key="a" title="地址"></Dropdown.Item>
                        <Dropdown.Item key="aa" title="状态"></Dropdown.Item>
                        <Dropdown.Item key="aaa" title="时间"></Dropdown.Item>
                        <Dropdown.Item key="aaaa" title="时间"></Dropdown.Item>
                        <Dropdown.Item key="aaaaa" title="时间"></Dropdown.Item>
                        <Dropdown.Item key="aaaaaa" title="时间"></Dropdown.Item>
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
                {/* <div className="skeleton_box">
                    <Skeleton.Title style={{ '--height': '100px', '--width': '95vw' }} animated />
                </div>
                 */}
                <AutoSizer>{({ width, height }) => <VirtualizedList rowCount={rowCount} rowRenderer={rowRenderer} width={width} height={height} rowHeight={100} overscanRowCount={10} />}</AutoSizer>
                {/* <span style={{ fontSize: 24 }}>
                    <DotLoading />
                </span> */}
            </div>
        </div>
    )
}

export default Shop
