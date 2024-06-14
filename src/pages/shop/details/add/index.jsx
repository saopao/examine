import { useRef } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { Button } from 'antd-mobile/2x'
import './index.scss'

function SignaturePad() {
    const sigCanvas = useRef({})

    const clear = () => {
        sigCanvas.current.clear()
    }

    const save = () => {
        const image = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png')
        // 可以将 image 提交到服务器或进行其他处理
        console.log(image)
    }

    return (
        <div className="Add">
            <div className="Add_box">
                <div className="Add_title">
                    <p>签名：</p>
                    <Button color="primary" onClick={clear} size="mini">
                        重置签名
                    </Button>
                </div>
                <SignatureCanvas penColor="black" canvasProps={{ className: 'sigCanvas' }} ref={sigCanvas} />
            </div>
        </div>
    )
}

export default SignaturePad
