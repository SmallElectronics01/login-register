import React, { useReducer, useState } from 'react';
import { Form, Input, Button, Checkbox, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import './loginstyle.css';

const { Title } = Typography;

const Login = () => {
    const [username, setUsername ] = useState('');
    const [password, setPassword ] = useState('');
    const [remeberMe, setRemeberMe ] = useState('');
    const handleSubmit = (values) => {
        const { username, password } = values;
        if (!username || !password) {
            message.error('用户名或密码不能为空');
            return;
        }
        console.log('登录请求：', { username, password, remeberMe });
        message.success('登录成功');
    };
    return (
        <div className ="login-page">
            <Form onFinish={handleSubmit} className="login-form">
                <Title level={2} className="form-title">欢迎登录</Title>
                <Form.Item className="form-item">
                    <Input 
                        prefix={<UserOutlined/>} 
                        type='username'
                        placeholder='请输入您的用户名' 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} 
                        size='large' 
                        className="input-box-login"
                    />
                </Form.Item>
                <Form.Item className="form-item">
                    <Input 
                        prefix={<LockOutlined/>} 
                        type='password' 
                        placeholder='请输入您的密码' 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                        size='large' 
                        className="input-box-login"
                    />
                </Form.Item>
                <Form.Item className="form-item">
                    <div style={{display:'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <Checkbox className="remember-password" checked={remeberMe} onChange={(e) => 
                            setRemeberMe(e.target.checked)}>
                            记住密码
                        </Checkbox>
                        <a href="/forgot-password" className="forgot-password">忘记密码？</a>
                    </div>
                </Form.Item>
                <Form.Item className="form-submit">
                    <Button type="primary" htmlType="submit" block size="large">
                        登录
                    </Button>
                </Form.Item>
                <Form.Item className="form-item">
                    <div>
                        <span style={{color: "white"}}>还没有账号？</span>
                        <Typography.Link href="/register" className="to-register">立即注册</Typography.Link>
                    </div>
                </Form.Item>
            </Form>
        </div>
    );
};

export default Login;
