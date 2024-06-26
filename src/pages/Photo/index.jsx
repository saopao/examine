import { useEffect, useRef, useState } from 'react'
import { Button, Form, Input, Radio, Space, Popup, ImageUploader, Toast, Image } from 'antd-mobile/2x'
import './index.scss'
import { uploadFileToOSS } from '@utils/upload'

const maxCount = 9

function SignaturePad() {
    const [fileList, setFileList] = useState([])
    // 上传前
    const beforeUpload = (file) => {
        uploadFileToOSS({ file, backProgress: (p) => console.log(p, '进度') }).then(res => console.log(res))
        setFileList((prev) => [...prev, { url: URL.createObjectURL(file) }])
        return false
    }

    return (
        <div className="Add">
            <ImageUploader
                style={{ '--cell-size': '110px' }}
                value={fileList}
                multiple
                beforeUpload={beforeUpload}
                maxCount={maxCount}
                showUpload={fileList.length < maxCount}
                onChange={setFileList}
                onCountExceed={(exceed) => {
                    Toast.show(`最多选择 ${maxCount} 张图片，你多选了 ${exceed} 张`)
                }}
            />
        </div>
    )
}

export default SignaturePad
