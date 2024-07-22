import { useEffect, useState, useRef } from 'react'
import { SearchBar, Dropdown, Radio, Space, List, SwipeAction, Toast } from 'antd-mobile'
import { AddSquareOutline } from 'antd-mobile-icons'
import { useNavigate } from 'react-router-dom'
import { userPage, userSave } from '@api'
import './index.scss'

const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

const Meeting = () => {
    const navigate = useNavigate()

    const [list, setList] = useState([])

    useEffect(() => {
        getData()
    }, [])

    const getData = () => {
        userPage({ current: 1, size: 100 }).then(({ data, info, success }) => {
            if (success && data) {
                setList(data.records)
            } else {
                Toast(info)
            }
        })
    }

    const getActions = (item) => {
        return [
            {
                userId: item.id,
                key: 'status',
                text: item.status === 'DISABLED' ? '启用' : '禁用',
                color: item.status === 'DISABLED' ? 'success' : 'warning',
                value: item.status
            },
            {
                userId: item.id,
                key: 'delete',
                text: '删除',
                color: 'danger'
            }
        ]
    }

    const onAction = ({ userId, key, value }) => {
        switch (key) {
            case 'status':
                userSave({ id: userId, status: value === 'DISABLED' ? 'ENABLED' : 'DISABLED' }).then(({ info, success }) => {
                    if (success) {
                        getData()
                    } else {
                        Toast(info)
                    }
                })
                break
            case 'delete':
                break
            default:
                break
        }
    }

    return (
        <div className="Meeting">
            <List>
                {list.map((item) => (
                    <SwipeAction key={item.id} rightActions={getActions(item)} onAction={onAction}>
                        <List.Item description={item.createTime}>
                            <span style={{ fontWeight: 'bold' }}>{item.name}</span>
                        </List.Item>
                    </SwipeAction>
                ))}
            </List>
        </div>
    )
}
export default Meeting
