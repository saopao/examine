import { useEffect, useState, useRef, useCallback } from 'react'
import { ImageUploader, Popup, Space, Image, Swiper, ImageViewer, Button, Toast, Modal } from 'antd-mobile'
import { useNavigate, useParams } from 'react-router-dom'
import { merchantImages, uploadFileMerchant, meetingDel } from '@api'
import { uploadFileToOSS } from '@utils/upload'
import './index.scss'

const tab = ['详情', '图片列表']

const Meeting_details = () => {
    const navigate = useNavigate()
    const { meetingId } = useParams()

    const imagesList = useRef()

    const [visible2, setVisible2] = useState(false)

    const [tabIndex, setTabIndex] = useState(0)

    const [images, setImages] = useState([])

    const [isSelect, setIsSelect] = useState(false)
    const [selectList, setSelectList] = useState([])

    const [list, setList] = useState([])

    const [visible, setVisible] = useState(false)

    const [fileList, setFileList] = useState([])

    const [details, setDetails] = useState({})

    const [level, setLevel] = useState(null)

    useEffect(() => {
        const obj = JSON.parse(localStorage.getItem('meetingItem') || '{}')
        setDetails(obj)
        const obj2 = JSON.parse(localStorage.getItem('userInfo') || '{}')
        setLevel(obj2.level)
    }, [])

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

    const del = () => {
        Modal.confirm({
            title: '确认操作',
            content: '您确定要删除此记录吗？',
            confirmText: '确认',
            cancelText: '取消',
            onConfirm: () => {
                meetingDel(details.id).then(({ success, info }) => {
                    if (success) {
                        Toast.show('删除成功~')
                        navigate(-1)
                    } else {
                        Toast.show(info)
                    }
                })
            }
        })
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
                    {details.imagesList ? (
                        <Swiper>
                            {details.imagesList.map((item, index) => (
                                <Swiper.Item key={item}>
                                    <Image
                                        height={250}
                                        fit="cover"
                                        src={item}
                                        onClick={() => {
                                            imagesList?.current.swipeTo(index)
                                            setList(details.imagesList)
                                            setVisible2(true)
                                        }}
                                    />
                                </Swiper.Item>
                            ))}
                        </Swiper>
                    ) : null}

                    <div className="Meeting_details_info">
                        {level !== 3 ? (
                            <Button onClick={() => navigate(`/meeting/add/${details.id}`)} style={{ margin: '10px 0' }} color="primary" size="mini">
                                编辑
                            </Button>
                        ) : null}
                        {level === 1 ? (
                            <Button onClick={del} style={{ marginLeft: '10px' }} color="danger" size="mini">
                                删除
                            </Button>
                        ) : null}
                        <h2>{details.title}<span>（{details.type}）</span></h2>
                        <h5>{details.content}</h5>
                        <p>
                            时间：<span>{details.time}</span>
                        </p>
                        <p>
                            记录人员：<span>{details.person}</span>
                        </p>
                        <p>
                            地址：<span>{details.address}</span>
                        </p>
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
