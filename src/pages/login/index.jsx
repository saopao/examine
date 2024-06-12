import { useState } from 'react'
import { Input, Button } from 'antd-mobile/2x'
import './index.scss'

const LoginForm = () => {
    const [account, setAccount] = useState('')
    const [pass, setPass] = useState('')
    const submit = () => {
        console.log(account, pass)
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
                <Button onClick={submit} className="btn" color="primary">
                    登录
                </Button>
            </div>
        </div>
    )
}

export default LoginForm
