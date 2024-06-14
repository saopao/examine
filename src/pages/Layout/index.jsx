import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { FloatingBubble } from 'antd-mobile/2x'
import { AppstoreOutline } from 'antd-mobile-icons'
import Sidebar from '@comp/sidebar'

const floatingStyle = {
    '--initial-position-bottom': '10vh',
    '--initial-position-right': '15px',
    '--edge-distance': '15px',
    '--size': '40px'
}

const Layout = () => {
    const [visible, setVisible] = useState(false)
    return (
        <div className='Layout'>
            <main>
                <Outlet />
            </main>
            {/* 悬浮按钮 */}
            <FloatingBubble style={floatingStyle} onClick={() => setVisible(true)}>
                <AppstoreOutline fontSize={20} />
            </FloatingBubble>
            <Sidebar visible={visible} setVisible={setVisible} />
        </div>
    )
}
export default Layout
