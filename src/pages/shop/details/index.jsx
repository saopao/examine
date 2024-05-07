import { Swiper, Image, ImageViewer, List, Tag, Dropdown, Selector, CalendarPicker, Button, Calendar } from 'antd-mobile/2x'
import './index.scss'
import { useState } from 'react'
import dayjs from 'dayjs'
const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

const Meeting = () => {
    const [imagesVisible, setImagesVisible] = useState(false)
    const [time, setTime] = useState([])
    const [showTime, setShowTime] = useState(false)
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
                        <div className="time_box">
                            <p>
                                {dayjs((time && time[0]) || new Date()).format('YYYY/MM/DD')}——{dayjs((time && time[1]) || new Date()).format('YYYY/MM/DD')}
                            </p>
                            <Calendar
                                selectionMode="range"
                                value={time}
                                onChange={(val) => {
                                    console.log(val)
                                    setTime(val)
                                }}
                            />
                            <Button color="primary" onClick={() => setShowTime(true)} size="small">
                                选择时间
                            </Button>
                        </div>
                    </Dropdown.Item>
                    <Dropdown.Item key="aaaa" title="时间"></Dropdown.Item>
                    <Dropdown.Item key="aaaaa" title="时间"></Dropdown.Item>
                    <Dropdown.Item key="aaaaaa" title="时间"></Dropdown.Item>
                </Dropdown>
            </div>
            <List header="检查列表（10）">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((item) => (
                    <List.Item key={item} description="2024-04-26">
                        <Tag color="danger">不合格</Tag>
                        <span className="title">检查燃气</span>
                    </List.Item>
                ))}
            </List>
        </div>
    )
}
export default Meeting
