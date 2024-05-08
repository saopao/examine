import { Swiper, Image, ImageViewer, List, Tag, Dropdown, Button, Calendar, Checkbox, Space, Input, Form, Collapse } from 'antd-mobile/2x'
import './index.scss'
import { useState, useRef } from 'react'
import dayjs from 'dayjs'
const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

const Meeting = () => {
    const imageRef = useRef(null)
    const [list] = useState([
        {
            createTime: '2024/05/01',
            // 行业类型
            industryType: 'IT行业',
            // 检查类型
            inspectionType: ['消防', '燃气'],
            inspectorsSign: '检查员签名',
            principalSign: '负责人签名',
            isOk: false,
            rectificationTime: '7天',
            remark: '这是一个备注文案1',
            question: [
                { desc: '灭火器未放好', images: [avatar] },
                { desc: '燃气也没放好', images: [avatar, avatar, avatar] },
                { desc: '通风没有做到位', images: [avatar, avatar] }
            ]
        },
        {
            createTime: '2024/05/01',
            // 行业类型
            industryType: '烟花行业',
            // 检查类型
            inspectionType: ['消防', '通风'],
            inspectorsSign: '检查员签名',
            principalSign: '负责人签名',
            isOk: false,
            rectificationTime: '7天',
            remark: '这是一个备注文案1',
            question: [
                { desc: '灭火器未放好', images: [avatar] },
                { desc: '燃气也没放好', images: [avatar, avatar, avatar] },
                { desc: '通风没有做到位', images: [avatar, avatar] }
            ]
        },
        {
            createTime: '2024/05/01',
            // 行业类型
            industryType: 'IT行业',
            // 检查类型
            inspectionType: ['消防', '燃气'],
            inspectorsSign: '检查员签名',
            principalSign: '负责人签名',
            isOk: false,
            rectificationTime: '7天',
            remark: '这是一个备注文案1',
            question: [
                { desc: '灭火器未放好', images: [avatar] },
                { desc: '燃气也没放好', images: [avatar, avatar, avatar] },
                { desc: '通风没有做到位', images: [avatar, avatar] }
            ]
        }
    ])
    const [imagesVisible, setImagesVisible] = useState(false)
    const [time, setTime] = useState(null)
    const [status] = useState([
        { title: '不限', key: '0' },
        { title: '合格', key: '1' },
        { title: '整改中', key: '2' },
        { title: '不合格', key: '3' }
    ])
    const [types] = useState([
        { title: '不限', key: '0' },
        { title: '消防', key: '1' },
        { title: '类型二', key: '2' },
        { title: '类型三', key: '3' },
        { title: '类型四', key: '4' },
        { title: '类型五', key: '5' }
    ])
    const [addType, setAddType] = useState('')
    const [addStatus, setAddStatus] = useState('')
    // 类型选择值
    const [typesValue, setTypesValue] = useState(['0'])
    // 状态选择值
    const [statusValue, setStatusValue] = useState(['0'])
    const startTime = time ? dayjs(time[0]).format('YYYY/MM/DD') : '无'
    const endTime = time ? dayjs(time[1]).format('YYYY/MM/DD') : '无'

    const [visible, setVisible] = useState(false)
    const [images, setImages] = useState([])

    const seeBigImage = (arr, i) => {
        imageRef.current?.swipeTo(i)
        setImages(arr)
        setVisible(true)
    }
    return (
        <div className="ShopDetails">
            {/* 轮播 */}
            <Swiper className="swiper">
                {[1, 2, 3, 4].map((e) => (
                    <Swiper.Item
                        key={e}
                        onClick={() => {
                            setImagesVisible(true)
                        }}
                    >
                        <Image fit="contain" className="swiper_image" src={avatar} />
                    </Swiper.Item>
                ))}
            </Swiper>
            {/* 多图浏览 */}
            <ImageViewer.Multi
                images={[avatar, avatar, avatar, avatar]}
                visible={imagesVisible}
                defaultIndex={0}
                onClose={() => {
                    setImagesVisible(false)
                }}
            />
            <List header="基本信息">
                <List.Item>单位：华润集团</List.Item>
                <List.Item>负责人姓名：陈冠希</List.Item>
                <List.Item>电话：18888888888</List.Item>
                <List.Item>行业类型：通讯</List.Item>
                <List.Item>单位地址：四川省成都市双流区</List.Item>
            </List>
            <div className="ShopDetails_btns">
                <Dropdown>
                    <Dropdown.Item key="time" title="时间范围">
                        <div className="Dropdown_box">
                            <Calendar
                                selectionMode="range"
                                value={time}
                                onChange={(val) => {
                                    console.log(val)
                                    setTime(val)
                                }}
                            />
                            <Form layout="horizontal">
                                <div className="ShopDetails_time">
                                    <p>
                                        {startTime} <span>—</span> {endTime}
                                    </p>
                                    <Button color="primary" onClick={() => setTime(null)} size="small">
                                        不限时间
                                    </Button>
                                </div>
                            </Form>
                        </div>
                    </Dropdown.Item>
                    <Dropdown.Item key="types" title="检查类型">
                        <div className="Dropdown_box">
                            <div className="ShopDetails_types_list">
                                <Checkbox.Group
                                    defaultValue="0"
                                    value={typesValue}
                                    onChange={(val) => {
                                        if (val[val.length - 1] === '0') {
                                            setTypesValue(['0'])
                                        } else {
                                            setTypesValue(val.filter((e) => e !== '0'))
                                        }
                                    }}
                                >
                                    <Space direction="vertical" block>
                                        {types.map((e) => (
                                            <Checkbox value={e.key} key={e.key} block>
                                                {e.title}
                                            </Checkbox>
                                        ))}
                                    </Space>
                                </Checkbox.Group>
                            </div>
                            <Form style={{ marginTop: '20px' }} layout="horizontal">
                                <Form.Item
                                    extra={
                                        <Button color="primary" size="small">
                                            添加类型
                                        </Button>
                                    }
                                >
                                    <Input
                                        value={addType}
                                        onChange={(val) => {
                                            setAddType(val)
                                        }}
                                        placeholder="请输入新增类型名称"
                                        clearable
                                    />
                                </Form.Item>
                            </Form>
                        </div>
                    </Dropdown.Item>
                    <Dropdown.Item key="status" title="状态">
                        <div className="Dropdown_box">
                            <Checkbox.Group
                                value={statusValue}
                                onChange={(val) => {
                                    if (val[val.length - 1] === '0') {
                                        setStatusValue(['0'])
                                    } else {
                                        setStatusValue(val.filter((e) => e !== '0'))
                                    }
                                }}
                            >
                                <Space direction="vertical" block>
                                    {status.map((e) => (
                                        <Checkbox value={e.key} key={e.key} block>
                                            {e.title}
                                        </Checkbox>
                                    ))}
                                </Space>
                            </Checkbox.Group>
                            <Form style={{ marginTop: '20px' }} layout="horizontal">
                                <Form.Item
                                    extra={
                                        <Button color="primary" size="small">
                                            新增状态
                                        </Button>
                                    }
                                >
                                    <Input
                                        value={addStatus}
                                        onChange={(val) => {
                                            setAddStatus(val)
                                        }}
                                        placeholder="请输入新增状态名称"
                                        clearable
                                    />
                                </Form.Item>
                            </Form>
                        </div>
                    </Dropdown.Item>
                </Dropdown>
            </div>
            <List header="检查列表（10）">
                <Collapse accordion>
                    {list.map((item, i) => (
                        <Collapse.Panel
                            key={i}
                            title={
                                <div className="ShopDetails_list">
                                    <Tag color="primary">消防</Tag>
                                    <Tag color="danger">不合格</Tag>
                                    <p>{item.createTime}</p>
                                </div>
                            }
                        >
                            <div>
                                <Space wrap style={{ '--gap-horizontal': '40px' }}>
                                    <p className="ShopDetails_list_p">
                                        时间：<span>{item.createTime}</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        单位：<span>京东物流</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        负责人姓名：<span>陈冠希</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        电话：<span>18888888888</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        单位地址：<span>四川省成都市双流区</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        行业类型：<span>{item.industryType}</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        检查类型：<span>{item.inspectionType ? item.inspectionType.join('、') : '无'}</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        检查人员（签名）：<span>{item.inspectorsSign}</span>
                                    </p>
                                    <p className="ShopDetails_list_p">
                                        被检查单位负责人（签名）：<span>{item.principalSign}</span>
                                    </p>
                                    <p className="ShopDetails_list_p">经查，存在以下问题：</p>
                                    <p className="ShopDetails_list_p">
                                        限时整改时间：<span>{item.rectificationTime || '无'}</span>
                                    </p>
                                    {item.question.map((ee, ii) => (
                                        <div key={ii}>
                                            <p className="ShopDetails_list_p" style={{ fontWeight: '400', marginBottom: '10px' }}>
                                                {ii + 1}.{ee.desc}
                                            </p>
                                            <Space wrap>
                                                {ee.images.map((e, i) => (
                                                    <Image onClick={() => seeBigImage(ee.images, i)} src={e} width={100} height={100} fit="fill" key={i} />
                                                ))}
                                            </Space>
                                        </div>
                                    ))}
                                </Space>
                            </div>
                        </Collapse.Panel>
                    ))}
                </Collapse>
            </List>
            <ImageViewer.Multi
                ref={imageRef}
                images={images}
                visible={visible}
                onClose={() => {
                    setVisible(false)
                }}
            />
        </div>
    )
}
export default Meeting
