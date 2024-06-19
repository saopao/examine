import { useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { Button, Form, Input, Radio, Space, Popup, ImageUploader, Toast, Image } from 'antd-mobile/2x'
import { avatar } from '@utils/data'
import './index.scss'

const maxCount = 9

function SignaturePad() {
    const sigCanvas = useRef({})
    const sigCanvas2 = useRef({})
    const [visible, setVisible] = useState(false)

    const [fileList, setFileList] = useState([])

    const clear = () => {
        sigCanvas.current.clear()
    }

    const save = () => {
        const image = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png')
        // 可以将 image 提交到服务器或进行其他处理
        console.log(image)
    }

    // 上传前
    const beforeUpload = (file) => {
        console.log(file)
        setFileList((prev) => [...prev, { url: URL.createObjectURL(file) }])
        return false
    }

    // 重置
    const reset = () => {
        setVisible(false)
        setFileList([])
    }

    return (
        <div className="Add">
            <div className="Add_info">
                <div>
                    <p>单位：</p>
                    <p>京东物流</p>
                </div>
                <div>
                    <p>负责人：</p>
                    <p>陈冠希</p>
                </div>
                <div>
                    <p>电话：</p>
                    <p>18888888888</p>
                </div>
                <div>
                    <p>行业类型：</p>
                    <p>通讯</p>
                </div>
                <div>
                    <p>单位地址：</p>
                    <p>四川省成都市双流区四川省成都市双流区四川省成都市双流区四川省成都市双流区</p>
                </div>
            </div>
            <Form>
                <Form.Item label="时间">
                    <Input type="date" />
                </Form.Item>
                <Form.Item label="检查类型">
                    <Radio.Group defaultValue="1">
                        <Space direction="vertical">
                            <Radio value="1">消防</Radio>
                            <Radio value="2">线路</Radio>
                            <Radio value="3">布局</Radio>
                        </Space>
                    </Radio.Group>
                </Form.Item>
            </Form>
            <div className="Add_list">
                {[1, 2, 3, 4].map((item) => (
                    <div className="Add_item" key={item}>
                        <p>{item}.这是文案描述</p>
                        <Space wrap>
                            {[1, 2, 3, 4].map((e) => (
                                <Image width={110} className="ShopDetails_images_image" fit="contain" src={avatar} key={e} />
                            ))}
                        </Space>
                    </div>
                ))}
            </div>
            <div className="Add_box">
                <div className="Add_title">
                    <p>检查人员（签名）：</p>
                    <Button color="primary" onClick={clear} size="mini">
                        重置签名
                    </Button>
                    <Button color="primary" size="mini">选择</Button>
                </div>
                <SignatureCanvas penColor="black" canvasProps={{ className: 'sigCanvas' }} ref={sigCanvas} />
            </div>
            <div className="Add_box">
                <div className="Add_title">
                    <p>被检查单位负责人（签名）：</p>
                    <Button color="primary" onClick={clear} size="mini">
                        重置签名
                    </Button>
                    <Button color="primary" size="mini">选择</Button>
                </div>
                <SignatureCanvas penColor="black" canvasProps={{ className: 'sigCanvas' }} ref={sigCanvas2} />
            </div>
            <div className="Add_btn">
                <Button color="primary">保存</Button>
                <Button color="warning" onClick={() => setVisible(true)}>
                    添加违规记录
                </Button>
            </div>
            <Popup visible={visible} onMaskClick={reset} onClose={reset} bodyStyle={{ height: '70vh' }}>
                <div className="Add_upload_images">
                    <p>问题描述：</p>
                    <input className="desc_inp" type="text" placeholder="请输入问题描述" />
                    <p>问题图片：</p>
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
                    <Button color="primary">保存</Button>
                </div>
            </Popup>
        </div>
    )
}

export default SignaturePad
