import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Shop from './pages/shop'
import Meeting from './pages/meeting'
import { FloatingBubble } from 'antd-mobile/2x'
import { AppstoreOutline } from 'antd-mobile-icons'
import './App.scss'
import { useState } from 'react'
import Sidebar from './components/sidebar'

let routes = [
    { path: '/', element: <Shop />, name: '列表一' },
    { path: '/meeting', element: <Meeting />, name: '列表二' }
]
const floatingStyle = {
    '--initial-position-bottom': '24px',
    '--initial-position-right': '24px',
    '--edge-distance': '24px',
    '--size': '50px'
}

const App = () => {
    const [visible, setVisible] = useState(false)
    return (
        <Router>
            <div className="App">
                {/* 悬浮按钮 */}
                <FloatingBubble style={floatingStyle} onClick={() => setVisible(true)}>
                    <AppstoreOutline fontSize={25} />
                </FloatingBubble>
                {/* 侧边菜单 */}
                <Sidebar visible={visible} setVisible={setVisible} routes={routes} />
                {/* 路由 */}
                <Routes>
                    {routes.map((route, index) => (
                        <Route key={index} path={route.path} element={route.element} />
                    ))}
                </Routes>
            </div>
        </Router>
    )
}

export default App
