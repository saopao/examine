import { Image } from 'antd-mobile/2x'
import icon from '@assets/dog.png'
import './index.scss'

const Photo = () => {
    return (
        <div className="Photo">
            <div className="head">
                <Image src={icon} width={50} height={50} fit="fill" />
                <h1>三河街道</h1>
                <input onChange={e => console.log(e)} type="date" />
            </div>
        </div>
    )
}

export default Photo
