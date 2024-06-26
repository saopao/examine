import { useState } from 'react'
import { ImageUploader, Toast } from 'antd-mobile/2x'
import './index.scss'
import { uploadFileToOSS } from '@utils/upload'

const maxCount = 9

function SignaturePad() {
    const [fileList, setFileList] = useState([])
    const upload = async (file) => {
        const { res } = await uploadFileToOSS({ file })
        try {
            return { url: res.requestUrls[0].split('?')[0] }
        } catch (error) {
            throw new Error(error)
        }
    }

    return (
        <div className="Add">
            <ImageUploader
                style={{ '--cell-size': '110px' }}
                value={fileList}
                multiple
                upload={upload}
                maxCount={maxCount}
                showUpload={fileList.length < maxCount}
                onChange={setFileList}
                onCountExceed={(exceed) => {
                    Toast.show(`最多选择 ${maxCount} 张图片，你多选了 ${exceed} 张`)
                }}
            />
            <p onClick={() => console.log(fileList)}>点击</p>
        </div>
    )
}

export default SignaturePad
