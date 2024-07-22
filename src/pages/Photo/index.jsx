import React from 'react'
import WatermarkedImage from '@comp/WatermarkedImage' // 确保路径正确

function App() {
    return (
        <div>
            <WatermarkedImage src="http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png" text1="12:12" />
        </div>
    )
}

export default App
