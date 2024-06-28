import { Form, Input, Cascader, Button, Image, Toast } from 'antd-mobile/2x'
import { useParams, useNavigate } from 'react-router-dom'
import { merchantDetail, merchantSave, searchList } from '@api'
import { transformOptions } from '@utils/index'
import { useEffect, useState, useRef } from 'react'
import { uploadFileToOSS } from '@utils/upload'
import './index.scss'
const EditMerchant = () => {
    const { shopId } = useParams()
    const navigate = useNavigate()

    const fileInputRef = useRef(null)

    const [details, setDetails] = useState(null)

    // 地址列表
    const [addrData, setAddrData] = useState([])

    const [visible, setVisible] = useState(false)

    // 地址
    const [addr, setAddr] = useState([])

    useEffect(() => {
        if (shopId) {
            merchantDetail({ id: shopId }).then(({ success, data }) => {
                if (success) {
                    setDetails(data)
                    setAddr([data.province, data.city, data.area, data.street, data.village])
                }
            })
            // 地址
            searchList().then(({ success, data }) => {
                if (success) {
                    let addrArr = []
                    data.forEach((item) => {
                        if (item.title === '地址') {
                            addrArr = [...item.options]
                        }
                    })
                    setAddrData(transformOptions(addrArr))
                }
            })
        }
    }, [shopId])

    const handleButtonClick = () => {
        fileInputRef.current.click()
    }
    const handleFileChange = (event) => {
        // 处理文件选择
        const file = event.target.files[0]
        uploadFileToOSS({ file }).then(({ res }) => {
            const url = res.requestUrls[0].split('?')[0]
            setDetails({
                ...details,
                image: url
            })
        })
    }
    const onFinish = (val) => {
        merchantSave({
            ...details,
            ...val,
            province: addr[0],
            city: addr[1],
            area: addr[2],
            street: addr[3],
            village: addr[4]
        }).then(({ success, info }) => {
            Toast.show(info)
            if (success) {
                navigate(-1)
            }
        })
    }
    return (
        <div className="EditMerchant">
            {details ? (
                <Form
                    layout="horizontal"
                    mode="card"
                    initialValues={details}
                    onFinish={onFinish}
                    footer={
                        <Button block type="submit" color="primary" size="large">
                            提交
                        </Button>
                    }
                >
                    <Form.Header>LOGO信息：</Form.Header>
                    <Form.Item>
                        <Image fit="cover" src={details.image} />
                        <Button color="primary" size="mini" style={{ marginTop: '20px' }} onClick={handleButtonClick}>
                            修改图片
                        </Button>
                    </Form.Item>
                    <Form.Header>基本信息：</Form.Header>
                    <Form.Item name="unit" label="单位名称">
                        <Input placeholder="请输入" />
                    </Form.Item>
                    <Form.Item name="headName" label="负责人">
                        <Input placeholder="请输入" />
                    </Form.Item>
                    <Form.Header />
                    <Form.Item name="headPhone" label="电话">
                        <Input placeholder="请输入" />
                    </Form.Item>
                    <Form.Item name="trade" label="行业类型">
                        <Input placeholder="请输入" />
                    </Form.Item>
                    <Form.Header>地址信息：</Form.Header>
                    <Form.Item>
                        <p>{addr.join('-')}</p>
                        <Button color="primary" size="mini" onClick={() => setVisible(true)}>
                            更改地址
                        </Button>
                    </Form.Item>
                </Form>
            ) : null}
            <input type="file" style={{ display: 'none' }} ref={fileInputRef} onChange={handleFileChange} />
            <Cascader
                options={addrData}
                visible={visible}
                onClose={() => {
                    setVisible(false)
                }}
                onConfirm={(e) => {
                    console.log(e)
                    setAddr(e)
                }}
            />
        </div>
    )
}
export default EditMerchant
