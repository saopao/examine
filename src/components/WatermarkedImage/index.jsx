import React, { useEffect, useState } from 'react'
import watermark from 'watermarkjs'

function WatermarkedImage({ src, text1 }) {
    const [watermarkedSrc, setWatermarkedSrc] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        setError('')

        if (!src || !text1) {
            setError('Source image and watermark text are required.')
            return
        }

        const image = new Image()
        image.crossOrigin = 'Anonymous' // 为图像设置跨域属性
        image.src = src
        image.onload = () => {
            watermark([image])
                .image(watermark.text.lowerRight(text1, '150px 黑体 bold', '#fff'))
                .then((img) => {
                    setWatermarkedSrc(img.src)
                })
                .catch((err) => {
                    console.error('Error applying watermark:', err)
                    setError('Failed to apply watermark.')
                })
        }

        image.onerror = () => {
            setError('Failed to load image.')
        }
    }, [src, text1])

    if (error) {
        return <div>Error: {error}</div>
    }

    return <div>{watermarkedSrc ? <img src={watermarkedSrc} alt="Watermarked" style={{ maxWidth: '100%' }} /> : <div>Loading watermark...</div>}</div>
}

export default WatermarkedImage
