import { useEffect, useState, useRef, useCallback } from 'react'
import { ImageUploader, Popup, Radio, Space, List, Image, Swiper, ImageViewer, Button, Toast } from 'antd-mobile'
import { AddSquareOutline } from 'antd-mobile-icons'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { merchantImages, uploadFileMerchant } from '@api'
import { uploadFileToOSS } from '@utils/upload'
import './index.scss'

const avatar = 'https://img0.baidu.com/it/u=1771695497,509598779&fm=253&app=138&size=w931&n=0&f=JPEG&fmt=auto?sec=1721667600&t=7b19fc78138d969a283d6a36fcbd7e80'

const list = [avatar, avatar]

const tab = ['详情', '图片列表']

const Meeting_details = () => {
    const navigate = useNavigate()
    const { meetingId } = useParams()

    const imagesList = useRef()

    const [visible2, setVisible2] = useState(false)

    const [tabIndex, setTabIndex] = useState(1)

    const [images, setImages] = useState([])

    const [isSelect, setIsSelect] = useState(false)
    const [selectList, setSelectList] = useState([])

    const [list, setList] = useState([])

    const [visible, setVisible] = useState(false)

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

    // 图片列表
    const getImages = useCallback(() => {
        merchantImages({ merchantId: meetingId }).then(({ success, data, info }) => {
            if (success) {
                setImages(data)
            } else {
                Toast.show(info)
            }
        })
    }, [meetingId])

    useEffect(() => {
        tabIndex === 1 && getImages()
    }, [tabIndex, getImages])

    // 重置
    const reset = () => {
        setVisible(false)
        setFileList([])
    }

    // 多选/取消多选
    const selectChange = () => {
        setIsSelect(!isSelect)
    }

    const selectFun = (image) => {
        setSelectList((prevArr) => {
            if (prevArr.includes(image)) {
                return prevArr.filter((currentImage) => currentImage !== image)
            } else {
                return [...prevArr, image]
            }
        })
    }

    // 上传图片
    const uploadFun = () => {
        if (fileList?.length) {
            uploadFileMerchant({ images: fileList.map((e) => e.url), merchantId: meetingId }).then(({ success, info }) => {
                Toast.show(info)
                if (success) {
                    getImages()
                    reset()
                }
            })
        } else {
            Toast.show('请先选择图片')
        }
    }

    return (
        <div className="Meeting_details">
            <div className="Meeting_details_tab_box">
                {tab.map((e, i) => (
                    <p className={tabIndex === i ? 'active' : ''} key={i} onClick={() => setTabIndex(i)}>
                        {e}
                    </p>
                ))}
                <span className={tabIndex ? 'active' : ''}></span>
            </div>
            {!tabIndex ? (
                <>
                    <Swiper>
                        {[1, 2, 3, 4].map((item) => (
                            <Swiper.Item key={item}>
                                <Image
                                    height={250}
                                    fit="cover"
                                    src={avatar}
                                    onClick={() => {
                                        // imagesList?.current.swipeTo(ii)
                                        // setList(item.images.map((e) => e.image))
                                        setVisible2(true)
                                    }}
                                />
                            </Swiper.Item>
                        ))}
                    </Swiper>
                    <div className="Meeting_details_info">
                        <div>
                            <p>
                                时间：<span>2024-12-12 </span>
                            </p>
                            <p>
                                记录人员：<span>陈冠希</span>
                            </p>
                        </div>
                        <p>
                            地址：<span>成都市双流区海伦天麓三四区</span>
                        </p>
                        <p>文案：</p>
                        <span>
                            这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案这是文案
                        </span>
                    </div>
                </>
            ) : (
                <div className="Meeting_details_images">
                    {images.map((item, index) => (
                        <div key={index}>
                            <div className="Meeting_details_images_head">
                                <p>{item.uploadTime}</p>
                            </div>
                            <Space wrap justify="start">
                                {item.images.map((ee, ii) => (
                                    <div className="Meeting_details_images_box" key={ee.id}>
                                        {isSelect ? (
                                            <div className="Meeting_details_images_mask" onClick={() => selectFun(ee.image)}>
                                                <span className={selectList.includes(ee.image) ? 'active' : ''}></span>
                                            </div>
                                        ) : null}
                                        <Image
                                            onClick={() => {
                                                imagesList?.current.swipeTo(ii)
                                                setList(item.images.map((e) => e.image))
                                                setVisible2(true)
                                            }}
                                            width={110}
                                            fit="cover"
                                            src={ee.image}
                                        />
                                    </div>
                                ))}
                            </Space>
                        </div>
                    ))}
                    <div className="Meeting_details_btn" onClick={() => setVisible(true)}>
                        <Button block type="submit" color="primary" size="large">
                            添加图片
                        </Button>
                    </div>
                </div>
            )}

            <Popup visible={visible} onMaskClick={reset} onClose={reset} bodyStyle={{ height: '60vh' }}>
                <div className="upload_images">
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
                    <Button color="primary" onClick={uploadFun}>
                        上传图片
                    </Button>
                </div>
            </Popup>

            <ImageViewer.Multi
                ref={imagesList}
                images={list}
                visible={visible2}
                defaultIndex={1}
                onClose={() => {
                    setVisible2(false)
                }}
            />
        </div>
    )
}
export default Meeting_details
