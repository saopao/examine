import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Image, SwipeAction, Dialog, Toast, Button, Space, Popup, ImageUploader, Collapse } from 'antd-mobile/2x'
import { merchantDetail, merchantImages, uploadFile } from '@api'
import { uploadFileToOSS } from '@utils/upload'
import './index.scss'

const image = 'https://cdn.pixabay.com/photo/2019/06/09/21/54/santorini-4263036_640.jpg'
const tab = ['检查列表', '图片列表']
const times = ['2024-12-1', '2024-12-2', '2024-12-3', '2024-12-4']
const maxCount = 9

const Meeting = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { shopId } = useParams()

    const [tabIndex, setTabIndex] = useState(0)

    const [visible, setVisible] = useState(false)

    const [fileList, setFileList] = useState([])

    const [details, setDetails] = useState({})

    useEffect(() => {
        merchantDetail({ id: shopId }).then(({ success, data }) => {
            if (success) {
                setDetails(data)
            }
        })
        merchantImages({ merchantId: shopId })
    }, [])

    // 添加
    const add = useCallback(() => {
        if (tabIndex) {
            setVisible(true)
        } else {
            navigate(`${location.pathname}/add`)
        }
    }, [tabIndex, setVisible, location, navigate])

    // 上传前
    const beforeUpload = (file) => {
        console.log(file)
        uploadFileToOSS({ file, backProgress: (p) => console.log(p, '进度') }).then(res => console.log(res))
        // const formData = new FormData()
        // formData.append('file', file)
        // uploadFile({ file: formData })
        setFileList((prev) => [...prev, { url: URL.createObjectURL(file) }])
        return false
    }

    // 重置
    const reset = () => {
        setVisible(false)
        setFileList([])
    }

    // 获取class名
    const getClassName = (text) => {
        const colorMap = {
            IN_RECTIFY: 'yellow',
            NOT_RECTIFY: 'red',
            PASS: 'green'
        }
        return colorMap[text] || ''
    }

    return (
        <div className="ShopDetails">
            <Image fit="contain" className="details_logo" src={details.image} />
            <div className="ShopDetails_info">
                <p>
                    单位：<span>{details.unit}</span>
                </p>
                <p>
                    负责人：<span>{details.headName}</span>
                </p>
                <p>
                    电话：<span>{details.headPhone}</span>
                </p>
                <p>
                    行业类型：<span>{details.trade}</span>
                </p>
                <p>
                    单位地址：
                    <span>
                        {details.province}
                        {details.city}
                        {details.area}
                        {details.village}
                        {details.street}
                    </span>
                </p>
            </div>
            <div className="tab_box">
                {tab.map((e, i) => (
                    <p className={tabIndex === i ? 'active' : ''} key={i} onClick={() => setTabIndex(i)}>
                        {e}
                    </p>
                ))}
                <span className={tabIndex ? 'active' : ''}></span>
            </div>
            {tabIndex ? (
                <div className="ShopDetails_images">
                    {times.map((e) => (
                        <div key={e}>
                            <p>{e}</p>
                            <div className="ShopDetails_images_list">
                                <Space wrap justify="start">
                                    {[1, 2, 3, 4].map((ee) => (
                                        <SwipeAction
                                            onAction={({ index }) => {
                                                console.log(index)
                                                Dialog.confirm({
                                                    content: '是否提交申请',
                                                    onConfirm: async () => {
                                                        Toast.show({
                                                            icon: 'success',
                                                            content: '删除成功',
                                                            position: 'bottom'
                                                        })
                                                    }
                                                })
                                            }}
                                            key={ee}
                                            rightActions={[
                                                {
                                                    key: 'delete',
                                                    text: '删除',
                                                    color: 'danger',
                                                    index: ee
                                                }
                                            ]}
                                        >
                                            <Image width={110} className="ShopDetails_images_image" fit="contain" src={image} key={ee} />
                                        </SwipeAction>
                                    ))}
                                </Space>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="ShopDetails_list">
                    <Collapse accordion>
                        {details.verifyList
                            ? details.verifyList.map((item) => (
                                  <Collapse.Panel
                                      key={item.id}
                                      title={
                                          <div className="ShopDetails_item">
                                              <span className={getClassName(item.status)}></span>
                                              <p>{item.checkTypeName}</p>
                                              <p>{item.checkTime}</p>
                                          </div>
                                      }
                                  >
                                      <div>
                                          <Space direction="vertical">
                                              <p className="ShopDetails_list_p">
                                                  时间：<span>{item.checkTime}</span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  单位：<span>{details.unit}</span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  负责人姓名：<span>{details.headName}</span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  电话：<span>{details.headPhone}</span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  单位地址：
                                                  <span>
                                                      {details.province}
                                                      {details.city}
                                                      {details.area}
                                                      {details.village}
                                                      {details.street}
                                                  </span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  行业类型：<span>{details.trade}</span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  检查类型：<span>{item.checkTypeName}</span>
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  检查人员（签名）：
                                                  <Image src={item.inspectorsSign} fit="fill" width={120} height={40} />
                                              </p>
                                              <p className="ShopDetails_list_p">
                                                  被检查单位负责人（签名）：
                                                  <Image src={item.inspectedSign} fit="fill" width={120} height={40} />
                                              </p>
                                              <p className="ShopDetails_list_p">经查，存在以下问题：</p>
                                              <p className="ShopDetails_list_p">
                                                  限时整改时间：<span>{`${item.rectifyDay}天` || '无'}</span>
                                              </p>
                                              {item.records.map((ee, ii) => (
                                                  <div key={ii}>
                                                      <p className="ShopDetails_list_p" style={{ fontWeight: '400', marginBottom: '10px' }}>
                                                          {ii + 1}.{ee.title}
                                                      </p>
                                                      <Space wrap>
                                                          {ee.imageList.map((e, i) => (
                                                              <Image src={e} width={100} height={100} fit="fill" key={i} />
                                                          ))}
                                                      </Space>
                                                  </div>
                                              ))}
                                          </Space>
                                      </div>
                                  </Collapse.Panel>
                              ))
                            : null}
                    </Collapse>
                </div>
            )}
            <div className="ShopDetails_btn">
                <Button onClick={add} color="primary">
                    {!tabIndex ? '添加检查记录' : '添加图片'}
                </Button>
            </div>
            <Popup visible={visible} onMaskClick={reset} onClose={reset} bodyStyle={{ height: '60vh' }}>
                <div className="upload_images">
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
                    <Button color="primary">上传图片</Button>
                </div>
            </Popup>
        </div>
    )
}
export default Meeting
