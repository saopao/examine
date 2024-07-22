import { useEffect, useState, useRef } from 'react'
import { SearchBar, Dropdown, Radio, Space, List, Image } from 'antd-mobile'
import { AddSquareOutline } from 'antd-mobile-icons'
import { useNavigate } from 'react-router-dom'
import './index.scss'

const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

const Meeting = () => {
    const navigate = useNavigate()
    // 关键词
    const [keyword, setKeyword] = useState('')

    const getData = () => {}
    return (
        <div className="Meeting">
            <div className="Meeting_head">
                <Dropdown>
                    <Dropdown.Item key="sorter" title="类型">
                        <div style={{ padding: 12 }}>
                            <Radio.Group defaultValue="default">
                                <Space direction="vertical" block>
                                    <Radio block value="default">
                                        会议
                                    </Radio>
                                    <Radio block value="nearest">
                                        宣传
                                    </Radio>
                                    <Radio block value="top-rated">
                                        巡查
                                    </Radio>
                                </Space>
                            </Radio.Group>
                        </div>
                    </Dropdown.Item>
                </Dropdown>
                <div className="Meeting_head_box">
                    <SearchBar onChange={setKeyword} onBlur={getData} value={keyword} placeholder="请输入标题关键字" />
                </div>
                <AddSquareOutline onClick={() => navigate('add')} fontSize={25} />
            </div>
            <List>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((item) => (
                    <List.Item key={item} prefix={<Image src={avatar} fit="cover" width={60} height={60} />} description="2024-12-12 12:12:12" onClick={() => navigate(`details/${item}`)}>
                        <span style={{ fontWeight: 'bold' }}>这是标题这是标题这是标题这是标题这是标题</span>
                    </List.Item>
                ))}
            </List>
        </div>
    )
}
export default Meeting
