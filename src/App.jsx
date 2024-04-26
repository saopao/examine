import { BrowserRouter as Router, Routes, Route, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Shop from './pages/shop'
import Meeting from './pages/meeting'
import ShopDetails from './pages/shop/details'
import { FloatingBubble } from 'antd-mobile/2x'
import { AppstoreOutline } from 'antd-mobile-icons'
import './App.scss'
import { useState } from 'react'
import Sidebar from './components/sidebar'

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Shop />
    },
    {
        path: '/meeting',
        element: <Meeting />
    },
    {
        path: 'shop/:shopId',
        element: <ShopDetails />
    }
])
const floatingStyle = {
    '--initial-position-bottom': '15px',
    '--initial-position-right': '15px',
    '--edge-distance': '15px',
    '--size': '40px'
}

const App = () => {
    const [visible, setVisible] = useState(false)
    return (
        <div className="App">
            {/* 悬浮按钮 */}
            <FloatingBubble style={floatingStyle} onClick={() => setVisible(true)}>
                <AppstoreOutline fontSize={20} />
            </FloatingBubble>
            {/* 侧边菜单 */}
            {/* <Sidebar visible={visible} setVisible={setVisible} /> */}
            {/* 路由 */}
            {/* <Routes>
                    {routes.map((route, index) => (
                        <Route key={index} path={route.path} element={route.element} />
                    ))}
                </Routes> */}
            <RouterProvider router={routes} />
        </div>
    )
}

export default App
