import React from 'react'
import WatermarkedImage from '@comp/WatermarkedImage' // 确保路径正确

function App() {
    return (
        <div>
            {/* <WatermarkedImage src="http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png" text1="12:12" /> */}
            <WatermarkedImage
                src="http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png"
                watermarkText="14:22"
                textSize={150}
                textColor="white"
                textBg="rgba(0, 0, 0, 1)"
                gravity="center" // 可选: 'center', 'left', 'right', 'top', 'bottom'
                xOffset={0}
                yOffset={150}
                text1="18:30"
                text2="2024-05-18 星期天"
                text3="成都市·海伦天麓三四区"
            />
        </div>
    )
}

export default App
