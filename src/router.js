import { createBrowserRouter } from 'react-router-dom'
import { createElement } from 'react'
import Layout from '@/pages/Layout/index'
import Meeting from '@/pages/Meeting/index'
import Shop from '@pages/Shop/index'
import Photo from '@/pages/Photo/index'
import ShopDetails from '@/pages/Shop/details'
import Login from '@/pages/login'
import Add from '@/pages/Shop/details/add'
import Edit from '@/pages/Shop/details/edit'
import EditMerchant from '@/pages/Shop/details/editMerchant'
import BatchExport from '@/pages/Shop/export'

const router = createBrowserRouter([
    {
        path: '/',
        element: createElement(Layout, {}, null),
        children: [
            { index: true, element: createElement(Shop, {}, null) },
            { path: 'meeting', element: createElement(Meeting, {}, null) },
            { path: 'photo', element: createElement(Photo, {}, null) },
            { path: 'shop/:shopId', element: createElement(ShopDetails, {}, null) },
            { path: 'shop/:shopId/add', element: createElement(Add, {}, null) },
            { path: 'shop/:shopId/edit', element: createElement(Edit, {}, null) },
            { path: 'shop/:shopId/editMerchant', element: createElement(EditMerchant, {}, null) },
            { path: 'exports', element: createElement(BatchExport, {}, null) }
        ]
    },
    {
        path: '/login',
        element: createElement(Login, {}, null)
    }
])

export default router
