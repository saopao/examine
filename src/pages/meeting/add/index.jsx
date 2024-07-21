import { useEffect, useState, useRef } from 'react'
import { AddSquareOutline } from 'antd-mobile-icons'
import { Form, Input, Button, TextArea, ImageUploader } from 'antd-mobile'
import { uploadFileToOSS } from '@utils/upload'
import './index.scss'
const MeetingAdd = () => {
    const [fileList, setFileList] = useState([])

    // 上传
    const upload = async (file) => {
        const { res } = await uploadFileToOSS({ file })
        try {
            return { url: res.requestUrls[0].split('?')[0] }
        } catch (error) {
            throw new Error(error)
        }
    }

    const onFinish = (values) => {
        console.log(values)
    }

    return (
        <div className="MeetingAdd">
            <Form
                onFinish={onFinish}
                footer={
                    <Button block type="submit" color="primary" size="large">
                        提交
                    </Button>
                }
            >
                <Form.Item name="time" label="时间" rules={[{ required: true, message: '时间不能为空' }]}>
                    <Input type="date" placeholder="请选择时间" />
                </Form.Item>
                <Form.Item name="title" label="标题" rules={[{ required: true, message: '标题不能为空' }]}>
                    <Input placeholder="请输入标题" />
                </Form.Item>
                <Form.Item name="type" label="类型" rules={[{ required: true, message: '类型不能为空' }]}>
                    <Input placeholder="请输入类型" />
                </Form.Item>
                <Form.Item name="recorder" label="记录人员" rules={[{ required: true, message: '记录人员不能为空' }]}>
                    <Input placeholder="请输入记录人员" />
                </Form.Item>
                <Form.Item name="addr" label="地址" rules={[{ required: true, message: '地址不能为空' }]}>
                    <Input placeholder="请输入地址" />
                </Form.Item>
                <Form.Item name="desc" label="文案" rules={[{ required: true, message: '文案不能为空' }]}>
                    <TextArea placeholder="请输入文案" maxLength={1000} rows={6} showCount />
                </Form.Item>
                <Form.Item name="images" label="图片" rules={[{ required: true, message: '图片不能为空' }]}>
                    <ImageUploader
                        style={{ '--cell-size': '110px' }}
                        value={fileList}
                        multiple
                        upload={upload}
                        maxCount={9}
                        showUpload={fileList.length < 9}
                        onChange={setFileList}
                        onCountExceed={(exceed) => {
                            Toast.show(`最多选择 ${9} 张图片，你多选了 ${exceed} 张`)
                        }}
                    />
                </Form.Item>
            </Form>
        </div>
    )
}
export default MeetingAdd
