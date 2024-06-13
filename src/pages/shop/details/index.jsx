import { useState } from 'react'
import { Swiper, Image, ImageViewer, Tag, Tabs } from 'antd-mobile/2x'
import { FilterOutline } from 'antd-mobile-icons'
import './index.scss'
const avatar = 'https://pzdsoss.pzds.com/user/head/20231017/20231017/7hnxBx'

const Meeting = () => {
    const [imagesVisible, setImagesVisible] = useState(false)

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
            <div className="Shop_info">
                <p>
                    单位：<span>华润集团</span>
                </p>
                <p>
                    负责人：<span>陈冠希</span>
                </p>
                <p>
                    电话：<span>18888888888</span>
                </p>
                <p>
                    行业类型：<span>通讯</span>
                </p>
                <p>
                    单位地址：<span>四川省成都市双流区</span>
                </p>
            </div>
            <div className="tab_box">
                <Tabs>
                    <Tabs.Tab title="检查列表" key="fruits">
                        <div className="ShopDetails_list">
                            {Array(100)
                                .fill()
                                .map((_, i) => (
                                    <div className="ShopDetails_item" key={i}>
                                        <Tag color="primary">消防</Tag>
                                        <Tag color="danger">不合格</Tag>
                                        <p>消防检查</p>
                                        <span>2024/05/{i + 1}</span>
                                    </div>
                                ))}
                        </div>
                    </Tabs.Tab>
                    <Tabs.Tab title="蔬菜" key="vegetables">
                        西红柿
                    </Tabs.Tab>
                </Tabs>
            </div>
            {/* <div className="ShopDetails_btns">
                <p>检查列表（999）</p>
                <FilterOutline fontSize={25} />
            </div> */}
        </div>
    )
}
export default Meeting
