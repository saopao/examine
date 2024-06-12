/* eslint-disable react/prop-types */
import { useLocation, useNavigate } from 'react-router-dom'
import { Popup, Avatar, List } from 'antd-mobile/2x'
import './index.scss'

const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'
const avatarStyle = { '--size': '50px', '--border-radius': '50%' }

const Sidebar = ({ visible, setVisible }) => {
    const navigate = useNavigate()
    const location = useLocation()
    const navItems = [
        { name: '商店', path: '/' },
        { name: '会议', path: '/meeting' },
        { name: '拍照', path: '/photo' }
    ]

    return (
        <Popup position="left" visible={visible} onMaskClick={() => setVisible(false)} onClose={() => setVisible(false)} bodyStyle={{ width: '70vw' }}>
            <div className="App_menu">
                <div className="App_menu_head">
                    <Avatar src={avatar} style={avatarStyle} />
                    <p>陈冠希</p>
                </div>
                <List>
                    {navItems.map((route) => (
                        <List.Item
                            key={route.path}
                            onClick={() => {
                                navigate(route.path)
                                setVisible(false)
                            }}
                            style={{
                                color: location.pathname === route.path ? '#1677ff' : 'black'
                            }}
                        >
                            {route.name}
                        </List.Item>
                    ))}
                </List>
            </div>
        </Popup>
    )
}

export default Sidebar
