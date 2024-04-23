import { SearchBar, SafeArea, Cascader, Dropdown, InfiniteScroll, List, Image } from 'antd-mobile/2x'
import { useEffect, useState } from 'react'
import './index.scss'
import { addressOptions } from '../../utils/index'
import { List as VirtualizedList, AutoSizer } from 'react-virtualized'

const rowCount = 4
const item = {
    avatar: 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx',
    name: 'Novalee Spicer',
    description: 'Deserunt dolor ea eaque eos'
}
const data = Array(rowCount).fill(item)
function rowRenderer({ index, key, style }) {
    const item = data[index]
    return (
        <List.Item key={key} style={style} prefix={<Image src={item.avatar} style={{ borderRadius: 8 }} fit="cover" width={40} height={40} />} description={item.description}>
            {item.name} {index}
        </List.Item>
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
            <div className="App_list">
                <AutoSizer>{({ width, height }) => <VirtualizedList rowCount={rowCount} rowRenderer={rowRenderer} width={width} height={height} rowHeight={80} overscanRowCount={10} />}</AutoSizer>
            </div>
        </div>
    )
}

export default Shop
