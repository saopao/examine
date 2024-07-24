import React from 'react'
import WatermarkedImage from '@comp/WatermarkedImage' // 确保路径正确
import icon from '@assets/addr.png'

function App() {
    return (
        <div>
            <WatermarkedImage
                src="http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png"
                text1="18:30"
                text2="2024-05-18 星期天"
                text3="成都市·海伦天麓三四区"
                iconSrc={icon}
            />
        </div>
    )
}

export default App
