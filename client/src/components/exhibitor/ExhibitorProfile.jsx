import React from 'react';
import { Card, Row, Col, Typography, Button, Descriptions, Tag, Space, Progress, Divider } from 'antd';
import {
    UserOutlined,
    MailOutlined,
    PhoneOutlined,
    EnvironmentOutlined,
    GlobalOutlined,
    EditOutlined,
    FormOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;


const ExhibitorProfile = ({ onNavigate }) => {
    // Mock exhibitor data
    const exhibitor = {
        companyName: 'Tech Innovations Pvt Ltd',
        contactPerson: 'Rajesh Kumar',
        email: 'rajesh.kumar@techinnovations.com',
        phone: '+91 98765 43210',
        address: 'Plot No. 45, MIDC Industrial Area, Nagpur, Maharashtra 440016',
        website: 'www.techinnovations.com',
        boothNumber: 'A-123',
        category: 'Technology',
        formsCompleted: 9,
        totalForms: 14,
        registrationDate: '15 Jan 2024',
        status: 'Active'
    };

    const formProgress = [
        { name: 'User Profile', status: 'completed' },
        { name: 'Facia Name', status: 'completed' },
        { name: 'Power & Internet', status: 'completed' },
        { name: 'Badge Requirements', status: 'completed' },
        { name: 'Furniture & AV', status: 'completed' },
        { name: 'Host/Hostess', status: 'pending' },
        { name: 'Catalogue Entry', status: 'pending' },
        { name: 'Heavy Equipment', status: 'completed' },
        { name: 'Stall Design', status: 'completed' },
        { name: 'Contractor Details', status: 'completed' },
        { name: 'Undertaking', status: 'pending' },
        { name: 'Participation Details', status: 'completed' },
        { name: 'Advertisement', status: 'pending' },
        { name: 'Sponsorship', status: 'pending' }
    ];

    const completionPercent = Math.round((exhibitor.formsCompleted / exhibitor.totalForms) * 100);

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>My Profile</Title>
                <Text type="secondary">Manage your exhibitor profile and registration forms</Text>
            </div>

            <Row gutter={[24, 24]}>
                {/* Company Information Card */}
                <Col xs={24} lg={16}>
                    <Card
                        title="Company Information"
                        extra={<Button icon={<EditOutlined />}>Edit Profile</Button>}
                    >
                        <Descriptions column={{ xs: 1, sm: 1, md: 2 }} bordered>
                            <Descriptions.Item label="Company Name" span={2}>
                                <Text strong>{exhibitor.companyName}</Text>
                            </Descriptions.Item>
                            <Descriptions.Item label="Contact Person">
                                <Space>
                                    <UserOutlined />
                                    {exhibitor.contactPerson}
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Booth Number">
                                <Tag color="blue">{exhibitor.boothNumber}</Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                <Space>
                                    <MailOutlined />
                                    {exhibitor.email}
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                <Space>
                                    <PhoneOutlined />
                                    {exhibitor.phone}
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Address" span={2}>
                                <Space>
                                    <EnvironmentOutlined />
                                    {exhibitor.address}
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Website">
                                <Space>
                                    <GlobalOutlined />
                                    <a href={`https://${exhibitor.website}`} target="_blank" rel="noopener noreferrer">
                                        {exhibitor.website}
                                    </a>
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Category">
                                <Tag color="green">{exhibitor.category}</Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Registration Date">
                                {exhibitor.registrationDate}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color="success">{exhibitor.status}</Tag>
                            </Descriptions.Item>
                        </Descriptions>
                    </Card>
                </Col>

                {/* Registration Forms Card */}
                <Col xs={24} lg={8}>
                    <Card
                        title="Registration Forms"
                        extra={
                            <Button
                                type="primary"
                                icon={<FormOutlined />}
                                onClick={() => onNavigate?.('forms')}
                            >
                                Go to Forms
                            </Button>
                        }
                    >
                        <div style={{ marginBottom: 16 }}>
                            <Text type="secondary">Completion Progress</Text>
                            <div style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
                                <Progress
                                    percent={completionPercent}
                                    strokeColor={{ '0%': '#f97316', '100%': '#ea580c' }}
                                    style={{ flex: 1, marginRight: 12 }}
                                />
                                <Text strong>{exhibitor.formsCompleted}/{exhibitor.totalForms}</Text>
                            </div>
                        </div>

                        <Divider />

                        <div style={{ marginBottom: 16 }}>
                            <Text strong style={{ fontSize: 16 }}>Forms Status</Text>
                        </div>

                        <Space direction="vertical" style={{ width: '100%' }} size="small">
                            {formProgress.map((form, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '8px 0'
                                    }}
                                >
                                    <Text style={{ fontSize: 13 }}>{form.name}</Text>
                                    {form.status === 'completed' ? (
                                        <CheckCircleOutlined style={{ color: '#10b981', fontSize: 16 }} />
                                    ) : (
                                        <ClockCircleOutlined style={{ color: '#f59e0b', fontSize: 16 }} />
                                    )}
                                </div>
                            ))}
                        </Space>

                        <Button
                            type="primary"
                            block
                            icon={<FormOutlined />}
                            style={{ marginTop: 16 }}
                            onClick={() => onNavigate?.('forms')}
                        >
                            Complete Pending Forms
                        </Button>
                    </Card>
                </Col>

                {/* Quick Actions Card */}
                <Col xs={24}>
                    <Card title="Quick Actions">
                        <Row gutter={16}>
                            <Col xs={24} sm={12} md={6}>
                                <Button
                                    type="default"
                                    block
                                    icon={<FormOutlined />}
                                    onClick={() => onNavigate?.('forms')}
                                    size="large"
                                >
                                    Registration Forms
                                </Button>
                            </Col>
                            <Col xs={24} sm={12} md={6}>
                                <Button
                                    type="default"
                                    block
                                    icon={<EditOutlined />}
                                    size="large"
                                >
                                    Update Profile
                                </Button>
                            </Col>
                            <Col xs={24} sm={12} md={6}>
                                <Button
                                    type="default"
                                    block
                                    onClick={() => onNavigate?.('booth-booking')}
                                    size="large"
                                >
                                    Booth Details
                                </Button>
                            </Col>
                            <Col xs={24} sm={12} md={6}>
                                <Button
                                    type="default"
                                    block
                                    onClick={() => onNavigate?.('leads')}
                                    size="large"
                                >
                                    Lead Management
                                </Button>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ExhibitorProfile;
