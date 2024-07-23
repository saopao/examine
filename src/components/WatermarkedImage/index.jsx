import React, { useState, useEffect } from 'react'
import watermark from 'watermarkjs'
import addrImage from '@assets/addr.png'

const watermarkImage = (src) => {
    return new Promise((resolve, reject) => {
        const img = new Image()
        img.crossOrigin = 'Anonymous' // 这里设置跨域
        img.onload = () => resolve(img)
        img.onerror = reject
        img.src = src
    })
}

function loadImage(ctx, src, x, y, width, height) {
    return new Promise((resolve, reject) => {
        const icon = new Image()
        icon.crossOrigin = 'Anonymous' // 设置跨域
        icon.onload = () => {
            ctx.drawImage(icon, x, y, width, height)
            resolve() // 图片加载并绘制完成
        }
        icon.onerror = reject // 加载失败
        icon.src = src
    })
}

const WatermarkImage = ({ src, text1, text2, text3 }) => {
    const [watermarkedSrc, setWatermarkedSrc] = useState('')

    useEffect(() => {
        if (src) {
            watermarkImage(src).then((url) => {
                // 创建带水印的图片
                watermark([url])
                    .image(customTextMark)
                    .then((img) => {
                        setWatermarkedSrc(img.src)
                    })
            })
        }
    }, [src, text1, text2, text3])

    const customTextMark = async (img) => {
        const ctx = img.getContext('2d')
        const width = img.width
        const height = img.height

        ctx.font = `150px 黑体`
        ctx.fillStyle = 'white'
        ctx.fillText(text1, (width - ctx.measureText(text1).width) / 2, height - 140)
        ctx.font = `35px 黑体`
        ctx.fillText(text2, (width - ctx.measureText(text2).width * 2) / 2 - 20, height - 40)
        ctx.fillText(text3, width / 2 + 20, height - 40)
        // 图片
        ctx.drawImage('http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png', 1, 1, 100, 100)
        // const icon = await watermarkImage('http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png')
        // console.log(icon)
        // await loadImage(ctx, 'http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png', width, height)
        // const icon = new Image()
        // icon.crossOrigin = 'Anonymous'
        // icon.src = 'http://verify-merchant.oss-cn-heyuan.aliyuncs.com/20240722_KrNYr83e.png'
        // icon.onload = () => {
        //     console.log(icon)
        //     // 绘制图片水印，可以控制位置（x, y）和大小（scale 控制）
        //     ctx.drawImage(icon, 1, 1, 100, 100)
        //     ctx.globalAlpha = 1.0 // 重置透明度
        // }
        return img
    }

    return <img style={{ width: '100%' }} src={watermarkedSrc} alt="Watermarked" />
}

export default WatermarkImage
