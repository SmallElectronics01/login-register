import React, { useState, useRef, useEffect } from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { useOutlined, LockOutlined, SafetyCertificateOutlined, UserOutlined } from '@ant-design/icons';
import './registerstyle.css';
import { render } from '@testing-library/react';

const { Title } = Typography;

const generateCode = () => Math.random().toString().slice(2, 6);

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [verifyCode, setVerifyCode] = useState('');
    const [canvasCode, setCanvasCode] = useState('');
    const canvasRef = useRef(null);

const renderVerifyCode = (code) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = '24px Arial';
    ctx.fillStyle = '#1890ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, canvas.width / 2, canvas.height / 2);
};

useEffect(() => {
    const code = generateCode();
    setCanvasCode(code);
    renderVerifyCode(code);
}, []);

const handleRefreshCode = () => {
    const code = generateCode();
    setCanvasCode(code);
    renderVerifyCode(code);
};

const handleSubmit = (values) => {
    console.log('zhuce');
    const {username, password, verifyCode } = values;
    if (!username || !password || !verifyCode){
        message.error('请填写完整信息');
        return;
        }
        if (verifyCode !== canvasCode) {
            message.error('验证码错误');
            handleRefreshCode();
            return;
        }
        console.log('注册请求：', { username, password });
        message.success('注册成功，请登录');
        window.location.href = '/login';
    };
    return (
        <div className="register-page">
            <Form onFinish={handleSubmit} className="register-form">
                <Title level={2} className="form-title">注册</Title>
                <Form.Item className="form-item">
                    <Input
                        prefix={<UserOutlined />}
                        placeholder="请输入您的用户名"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        size="large"
                        className="input-box-register"
                    />
                </Form.Item>
                <Form.Item className="form-item">
                    <Input
                        prefix={<LockOutlined/>}
                        type="password"
                        placeholder="请输入您的密码"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        size="large"
                        className="input-box-register"
                    />
                </Form.Item>
                <Form.Item className="form-item">
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 8 
                    }}>
                        <Input
                            prefix={<SafetyCertificateOutlined/>}
                            placeholder="请输入验证码"
                            value={verifyCode}
                            onChange={(e) => setVerifyCode(e.target.value)}
                            size="large"
                            style={{flex: 1}}
                            className="input-box-register"
                        />
                        <canvas
                            ref={canvasRef}
                            width={120}
                            height={40}
                            style={{ backgroundColor: 'white', cursor: 'pointer', border: '1px solid #ddd', borderRadius:4 }}
                            onClick={handleRefreshCode}
                        ></canvas>
                    </div>
                </Form.Item>
                <Form.Item className="form-submit">
                    <Button type="primary" htmlType="submit" block size="large">
                        注册
                    </Button>
                </Form.Item>
                <Form.Item className="form-item">
                    <div>
                        <span style={{color: "white"}}>已有账号？</span>
                        <Typography.Link href="/login" className="to-login">立即登录</Typography.Link>
                    </div>
                </Form.Item>
            </Form>
        </div>
    );
};

export default Register; 