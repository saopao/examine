import { useEffect, useState, useRef } from 'react'
import { SearchBar, Dropdown, Radio, Space, List, Image, Toast } from 'antd-mobile'
import { AddSquareOutline } from 'antd-mobile-icons'
import { useNavigate } from 'react-router-dom'
import { meetingPage, meetingType } from '@api'
import './index.scss'

const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

const Meeting = () => {
    const navigate = useNavigate()

    const ref = useRef(null)

    // 关键词
    const [keyword, setKeyword] = useState('')

    const [params, setParams] = useState({ current: 1, size: 500, title: '', type: '' })

    const [list, setList] = useState([])

    const [types, setTypes] = useState([])

    useEffect(() => {
        meetingType().then(({ success, data }) => {
            if (success) {
                setTypes(data)
            }
        })
    }, [])

    useEffect(() => {
        getData()
    }, [params])

    const getData = () => {
        meetingPage(params).then(({ success, data, info }) => {
            if (success) {
                setList(data?.records || [])
            } else {
                Toast.show(info)
            }
        })
    }

    const go = (item) => {
        localStorage.setItem('meetingItem', JSON.stringify(item))
        navigate(`details/${item.id}`)
    }

    const onChange = (item) => {
        ref.current?.close()
        setParams({ ...params, type: item })
    }
    return (
        <div className="Meeting">
            <div className="Meeting_head">
                <Dropdown ref={ref}>
                    <Dropdown.Item key="sorter" title={params.type || '类型'}>
                        <div style={{ padding: 12 }}>
                            <Radio.Group defaultValue="default" onChange={onChange}>
                                <Space direction="vertical" block>
                                    <Radio block value="">
                                        不限
                                    </Radio>
                                    {types.map((e) => (
                                        <Radio key={e} block value={e}>
                                            {e}
                                        </Radio>
                                    ))}
                                </Space>
                            </Radio.Group>
                        </div>
                    </Dropdown.Item>
                </Dropdown>
                <div className="Meeting_head_box">
                    <SearchBar clearable onChange={setKeyword} onBlur={() => setParams({ ...params, title: keyword })} value={keyword} placeholder="请输入标题关键字" />
                </div>
                <AddSquareOutline onClick={() => navigate('add')} fontSize={25} />
            </div>
            <List>
                {list.map((item) => (
                    <List.Item key={item.id} prefix={<Image src={item.firstImage} fit="cover" width={60} height={60} />} description={item.createTime} onClick={() => go(item)}>
                        <span style={{ fontWeight: 'bold' }}>{item.title}</span>
                    </List.Item>
                ))}
            </List>
        </div>
    )
}
export default Meeting
