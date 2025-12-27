import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, message, Row, Col, Statistic, Descriptions, Tooltip, Upload } from 'antd';
import { DollarOutlined, TrophyOutlined, EyeOutlined, PhoneOutlined, MailOutlined, CheckOutlined, CloseOutlined, CrownOutlined, UploadOutlined } from '@ant-design/icons';
import { mockSponsors } from '@/data/mockData';

const { Option } = Select;

const SponsorManagement = () => {
    const [sponsors, setSponsors] = useState(mockSponsors);
    const [selectedSponsor, setSelectedSponsor] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [filterTier, setFilterTier] = useState('all');
    const [form] = Form.useForm();

    // Statistics
    const stats = {
        total: sponsors.length,
        confirmed: sponsors.filter(s => s.status === 'confirmed').length,
        pending: sponsors.filter(s => s.status === 'pending').length,
        totalRevenue: sponsors.filter(s => s.status === 'confirmed').reduce((sum, s) => sum + s.amount, 0),
    };

    // Tier colors and icons
    const tierConfig = {
        platinum: { color: '#e5e7eb', icon: <CrownOutlined />, label: 'Platinum' },
        gold: { color: '#fbbf24', icon: <TrophyOutlined />, label: 'Gold' },
        silver: { color: '#9ca3af', icon: <TrophyOutlined />, label: 'Silver' },
        bronze: { color: '#cd7f32', icon: <TrophyOutlined />, label: 'Bronze' },
    };

    // Filter sponsors
    const filteredSponsors = filterTier === 'all'
        ? sponsors
        : sponsors.filter(s => s.tier === filterTier);

    // Confirm sponsor
    const handleConfirm = (sponsor) => {
        Modal.confirm({
            title: 'Confirm Sponsor?',
            content: `Confirm ${sponsor.companyName} as ${sponsor.tier} sponsor?`,
            okText: 'Confirm',
            okType: 'primary',
            onOk: () => {
                const updated = sponsors.map(s =>
                    s.id === sponsor.id ? { ...s, status: 'confirmed' } : s
                );
                setSponsors(updated);
                message.success(`${sponsor.companyName} confirmed successfully!`);
            },
        });
    };

    // Reject sponsor
    const handleReject = (sponsor) => {
        Modal.confirm({
            title: 'Reject Sponsor?',
            content: `Reject ${sponsor.companyName}? They will be notified.`,
            okText: 'Reject',
            okType: 'danger',
            onOk: () => {
                setSponsors(sponsors.filter(s => s.id !== sponsor.id));
                message.warning(`${sponsor.companyName} rejected`);
            },
        });
    };

    // View sponsor details
    const viewDetails = (sponsor) => {
        setSelectedSponsor(sponsor);
        setIsDetailModalVisible(true);
    };

    // Add new sponsor
    const handleAddSponsor = () => {
        form.validateFields().then((values) => {
            const newSponsor = {
                id: `sponsor-${Date.now()}`,
                ...values,
                status: 'pending',
                eventId: 'event-1',
                createdAt: new Date().toISOString().split('T')[0],
            };
            setSponsors([...sponsors, newSponsor]);
            setIsAddModalVisible(false);
            form.resetFields();
            message.success('Sponsor added successfully!');
        });
    };

    const columns = [
        {
            title: 'Company',
            dataIndex: 'companyName',
            key: 'companyName',
            render: (text, record) => (
                <Space>
                    {tierConfig[record.tier].icon}
                    <strong>{text}</strong>
                </Space>
            ),
        },
        {
            title: 'Contact Person',
            dataIndex: 'contactPerson',
            key: 'contactPerson',
            render: (text, record) => (
                <div>
                    <div>{text}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>
                        <PhoneOutlined /> {record.phone}
                    </div>
                </div>
            ),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            render: (text) => (
                <span style={{ fontSize: 12 }}>
                    <MailOutlined /> {text}
                </span>
            ),
        },
        {
            title: 'Tier',
            dataIndex: 'tier',
            key: 'tier',
            render: (tier) => (
                <Tag color={tierConfig[tier].color} style={{ fontWeight: 600 }}>
                    {tierConfig[tier].icon} {tierConfig[tier].label.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Amount',
            dataIndex: 'amount',
            key: 'amount',
            render: (amount) => (
                <strong style={{ color: '#10b981' }}>
                    ₹{(amount / 100000).toFixed(2)}L
                </strong>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'confirmed' ? 'success' : 'warning'}>
                    {status.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Date',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => <span style={{ fontSize: 12 }}>{date}</span>,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Tooltip title="View Details">
                        <Button
                            size="small"
                            icon={<EyeOutlined />}
                            onClick={() => viewDetails(record)}
                        />
                    </Tooltip>
                    {record.status === 'pending' && (
                        <>
                            <Tooltip title="Confirm">
                                <Button
                                    size="small"
                                    type="primary"
                                    icon={<CheckOutlined />}
                                    onClick={() => handleConfirm(record)}
                                />
                            </Tooltip>
                            <Tooltip title="Reject">
                                <Button
                                    size="small"
                                    danger
                                    icon={<CloseOutlined />}
                                    onClick={() => handleReject(record)}
                                />
                            </Tooltip>
                        </>
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* Statistics Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Sponsors"
                            value={stats.total}
                            prefix={<TrophyOutlined style={{ color: '#f97316' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Confirmed"
                            value={stats.confirmed}
                            prefix={<CheckOutlined style={{ color: '#10b981' }} />}
                            valueStyle={{ color: '#10b981' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Pending"
                            value={stats.pending}
                            prefix={<CloseOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ color: '#f59e0b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Revenue"
                            value={`₹${(stats.totalRevenue / 100000).toFixed(2)}L`}
                            prefix={<DollarOutlined style={{ color: '#8b5cf6' }} />}
                            valueStyle={{ color: '#8b5cf6' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Table */}
            <Card
                title="Sponsor Management"
                extra={
                    <Space>
                        <Select
                            value={filterTier}
                            onChange={setFilterTier}
                            style={{ width: 150 }}
                        >
                            <Option value="all">All Tiers</Option>
                            <Option value="platinum">Platinum</Option>
                            <Option value="gold">Gold</Option>
                            <Option value="silver">Silver</Option>
                            <Option value="bronze">Bronze</Option>
                        </Select>
                        <Button type="primary" onClick={() => setIsAddModalVisible(true)}>
                            Add Sponsor
                        </Button>
                    </Space>
                }
            >
                <Table
                    dataSource={filteredSponsors}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title="Sponsor Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={700}
            >
                {selectedSponsor && (
                    <div>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Company Name" span={2}>
                                <strong>{selectedSponsor.companyName}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Contact Person">
                                {selectedSponsor.contactPerson}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                {selectedSponsor.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                {selectedSponsor.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Tier">
                                <Tag color={tierConfig[selectedSponsor.tier].color} style={{ fontWeight: 600 }}>
                                    {tierConfig[selectedSponsor.tier].icon} {tierConfig[selectedSponsor.tier].label.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Amount">
                                <strong style={{ color: '#10b981', fontSize: 18 }}>
                                    ₹{(selectedSponsor.amount / 100000).toFixed(2)} Lakhs
                                </strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color={selectedSponsor.status === 'confirmed' ? 'success' : 'warning'}>
                                    {selectedSponsor.status.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Registration Date">
                                {selectedSponsor.createdAt}
                            </Descriptions.Item>
                        </Descriptions>

                        <Space style={{ marginTop: 16 }}>
                            {selectedSponsor.status === 'pending' && (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<CheckOutlined />}
                                        onClick={() => {
                                            handleConfirm(selectedSponsor);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Confirm
                                    </Button>
                                    <Button
                                        danger
                                        icon={<CloseOutlined />}
                                        onClick={() => {
                                            handleReject(selectedSponsor);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Reject
                                    </Button>
                                </>
                            )}
                        </Space>
                    </div>
                )}
            </Modal>

            {/* Add Sponsor Modal */}
            <Modal
                title="Add New Sponsor"
                open={isAddModalVisible}
                onOk={handleAddSponsor}
                onCancel={() => {
                    setIsAddModalVisible(false);
                    form.resetFields();
                }}
                width={600}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Company Name"
                        name="companyName"
                        rules={[{ required: true, message: 'Please enter company name' }]}
                    >
                        <Input placeholder="e.g., TechCorp Industries" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Contact Person"
                                name="contactPerson"
                                rules={[{ required: true, message: 'Please enter contact person' }]}
                            >
                                <Input placeholder="e.g., John Doe" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Phone"
                                name="phone"
                                rules={[{ required: true, message: 'Please enter phone' }]}
                            >
                                <Input placeholder="+91 9876543210" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, type: 'email', message: 'Please enter valid email' }]}
                    >
                        <Input placeholder="contact@company.com" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Sponsorship Tier"
                                name="tier"
                                rules={[{ required: true, message: 'Please select tier' }]}
                            >
                                <Select placeholder="Select tier">
                                    <Option value="platinum">Platinum</Option>
                                    <Option value="gold">Gold</Option>
                                    <Option value="silver">Silver</Option>
                                    <Option value="bronze">Bronze</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Amount (₹)"
                                name="amount"
                                rules={[{ required: true, message: 'Please enter amount' }]}
                            >
                                <InputNumber
                                    style={{ width: '100%' }}
                                    min={0}
                                    formatter={value => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    parser={value => value && value.replace(/₹\s?|(,*)/g, '')}
                                    placeholder="5000000"
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item label="Company Logo">
                        <Upload>
                            <Button icon={<UploadOutlined />}>Upload Logo</Button>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default SponsorManagement;
