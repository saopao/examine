import { useState } from 'react'
import { Input, Button, Toast } from 'antd-mobile'
import { login } from '@api'
import { useNavigate } from 'react-router-dom'
import CryptoJS from 'crypto-js'
import './index.scss'

const LoginForm = () => {
    const navigate = useNavigate()

    const [account, setAccount] = useState('')
    const [pass, setPass] = useState('')
    const submit = () => {
        login({ phone: account, password: CryptoJS.MD5(pass).toString() }).then(({ success, data, info }) => {
            if (success) {
                Toast.show({
                    content: '登录成功~'
                })
                localStorage.setItem('userInfo', JSON.stringify(data))
                navigate('/')
            } else {
                Toast.show({
                    content: info
                })
            }
        })
    }
    return (
        <div className="Login">
            <h1>欢迎登录</h1>
            <div className="Login_container">
                <p>账号</p>
                <div className="inp_box">
                    <Input onChange={(e) => setAccount(e)} value={account} placeholder="请输入用户名" clearable />
                </div>
                <p>密码</p>
                <div className="inp_box">
                    <Input onChange={(e) => setPass(e)} value={pass} placeholder="请输入密码" clearable />
                </div>
                <div className='Login_level'>
                    
                </div>
                <Button onClick={submit} className="btn" color="primary">
                    登录
                </Button>
            </div>
        </div>
    )
}

export default LoginForm
