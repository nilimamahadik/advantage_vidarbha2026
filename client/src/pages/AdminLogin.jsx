import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, Space, message } from 'antd';
import { MobileOutlined, SafetyOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { useAuth } from '@/context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;


const AdminLogin = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSendOTP = () => {
        if (phone.length < 10) {
            message.error('Please enter a valid mobile number');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setOtpSent(true);
            setLoading(false);
            message.success('OTP sent to your mobile number (Use any 6-digit code)');
        }, 1000);
    };

    const handleVerifyOTP = () => {
        if (otp.length !== 6) {
            message.error('Please enter a valid 6-digit OTP');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            // Only allow super_admin login
            const success = login(phone, otp, 'super_admin');
            setLoading(false);
            if (success) {
                message.success('Superadmin login successful!');
                navigate('/dashboard');
            } else {
                message.error('Invalid OTP. Please try again.');
            }
        }, 800);
    };

    return (
        <div className="auth-root-responsive" style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, hsl(30 30% 98%) 0%, hsl(30 20% 94%) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
        }}>
            <Card className="auth-card-responsive" style={{ width: 420, borderRadius: 16, boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: 'none' }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 24 }}>Superadmin Login</Title>
                <Form layout="vertical">
                    <Form.Item label="Mobile Number">
                        <Input
                            prefix={<MobileOutlined />}
                            placeholder="Enter your mobile number"
                            value={phone}
                            onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            size="large"
                            disabled={otpSent}
                            addonBefore="+91"
                        />
                    </Form.Item>
                    {!otpSent ? (
                        <Button
                            type="primary"
                            size="large"
                            block
                            onClick={handleSendOTP}
                            loading={loading}
                            style={{ height: 48 }}
                            icon={<SafetyOutlined />}
                        >
                            Send OTP
                        </Button>
                    ) : (
                        <>
                            <Form.Item label="Enter OTP">
                                <Input
                                    prefix={<SafetyOutlined />}
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    size="large"
                                    maxLength={6}
                                />
                            </Form.Item>
                            <Space style={{ width: '100%', marginBottom: 16 }} direction="vertical">
                                <Button
                                    type="primary"
                                    size="large"
                                    block
                                    onClick={handleVerifyOTP}
                                    loading={loading}
                                    icon={<ArrowRightOutlined />}
                                    style={{ height: 48 }}
                                >
                                    Verify & Login
                                </Button>
                                <Button
                                    type="link"
                                    block
                                    onClick={() => { setOtpSent(false); setOtp(''); }}
                                >
                                    Change Mobile Number
                                </Button>
                            </Space>
                        </>
                    )}
                </Form>
                <Text style={{ display: 'block', textAlign: 'center', marginTop: 16, fontSize: 12, color: 'hsl(220 10% 50%)' }}>
                    Only Superadmin login is allowed here.
                </Text>
            </Card>
        </div>
    );
};

export default AdminLogin;
