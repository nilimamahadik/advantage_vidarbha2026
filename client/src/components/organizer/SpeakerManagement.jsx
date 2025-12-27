import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Statistic, Descriptions, Tooltip, Avatar, Upload } from 'antd';
import { UserOutlined, SoundOutlined, EyeOutlined, PhoneOutlined, MailOutlined, CheckOutlined, CloseOutlined, StarOutlined, UploadOutlined, PlusOutlined } from '@ant-design/icons';
import { mockSpeakers } from '@/data/mockData';

const { Option } = Select;
const { TextArea } = Input;

const SpeakerManagement = () => {
    const [speakers, setSpeakers] = useState(mockSpeakers);
    const [selectedSpeaker, setSelectedSpeaker] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [form] = Form.useForm();

    // Statistics
    const stats = {
        total: speakers.length,
        confirmed: speakers.filter(s => s.status === 'confirmed').length,
        invited: speakers.filter(s => s.status === 'invited').length,
        declined: speakers.filter(s => s.status === 'declined').length,
    };

    // Filter speakers
    const filteredSpeakers = filterStatus === 'all'
        ? speakers
        : speakers.filter(s => s.status === filterStatus);

    // Confirm speaker
    const handleConfirm = (speaker) => {
        const updated = speakers.map(s =>
            s.id === speaker.id ? { ...s, status: 'confirmed' } : s
        );
        setSpeakers(updated);
        message.success(`${speaker.name} confirmed successfully!`);
    };

    // Mark as declined
    const handleDecline = (speaker) => {
        Modal.confirm({
            title: 'Mark as Declined?',
            content: `Mark ${speaker.name} as declined?`,
            okText: 'Yes',
            okType: 'danger',
            onOk: () => {
                const updated = speakers.map(s =>
                    s.id === speaker.id ? { ...s, status: 'declined' } : s
                );
                setSpeakers(updated);
                message.warning(`${speaker.name} marked as declined`);
            },
        });
    };

    // View speaker details
    const viewDetails = (speaker) => {
        setSelectedSpeaker(speaker);
        setIsDetailModalVisible(true);
    };

    // Add new speaker
    const handleAddSpeaker = () => {
        form.validateFields().then((values) => {
            const newSpeaker = {
                id: `speaker-${Date.now()}`,
                ...values,
                expertise: values.expertise ? values.expertise.split(',').map((e) => e.trim()) : [],
                sessions: [],
                status: 'invited',
                eventId: 'event-1',
            };
            setSpeakers([...speakers, newSpeaker]);
            setIsAddModalVisible(false);
            form.resetFields();
            message.success('Speaker invited successfully!');
        });
    };

    const columns = [
        {
            title: 'Speaker',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space>
                    <Avatar src={record.photo} icon={<UserOutlined />} style={{ backgroundColor: '#f97316' }} />
                    <strong>{text}</strong>
                </Space>
            ),
        },
        {
            title: 'Contact',
            key: 'contact',
            render: (_, record) => (
                <div>
                    <div style={{ fontSize: 12 }}>
                        <MailOutlined /> {record.email}
                    </div>
                    <div style={{ fontSize: 12, color: '#888' }}>
                        <PhoneOutlined /> {record.phone}
                    </div>
                </div>
            ),
        },
        {
            title: 'Expertise',
            dataIndex: 'expertise',
            key: 'expertise',
            render: (expertise) => (
                <Space size={4} wrap>
                    {expertise.slice(0, 3).map((exp, idx) => (
                        <Tag key={idx} color="blue" style={{ fontSize: 11 }}>
                            {exp}
                        </Tag>
                    ))}
                    {expertise.length > 3 && <Tag>+{expertise.length - 3}</Tag>}
                </Space>
            ),
        },
        {
            title: 'Sessions',
            dataIndex: 'sessions',
            key: 'sessions',
            render: (sessions) => (
                <Tag color={sessions.length > 0 ? 'success' : 'default'}>
                    {sessions.length} Session{sessions.length !== 1 ? 's' : ''}
                </Tag>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const colors = {
                    confirmed: 'success',
                    invited: 'warning',
                    declined: 'error',
                };
                return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>;
            },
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
                    {record.status === 'invited' && (
                        <>
                            <Tooltip title="Confirm">
                                <Button
                                    size="small"
                                    type="primary"
                                    icon={<CheckOutlined />}
                                    onClick={() => handleConfirm(record)}
                                />
                            </Tooltip>
                            <Tooltip title="Mark Declined">
                                <Button
                                    size="small"
                                    danger
                                    icon={<CloseOutlined />}
                                    onClick={() => handleDecline(record)}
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
                            title="Total Speakers"
                            value={stats.total}
                            prefix={<SoundOutlined style={{ color: '#f97316' }} />}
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
                            title="Invited"
                            value={stats.invited}
                            prefix={<StarOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ color: '#f59e0b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Declined"
                            value={stats.declined}
                            prefix={<CloseOutlined style={{ color: '#ef4444' }} />}
                            valueStyle={{ color: '#ef4444' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Table */}
            <Card
                title="Speaker & VIP Management"
                extra={
                    <Space>
                        <Select
                            value={filterStatus}
                            onChange={setFilterStatus}
                            style={{ width: 150 }}
                        >
                            <Option value="all">All Status</Option>
                            <Option value="confirmed">Confirmed</Option>
                            <Option value="invited">Invited</Option>
                            <Option value="declined">Declined</Option>
                        </Select>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAddModalVisible(true)}>
                            Invite Speaker
                        </Button>
                    </Space>
                }
            >
                <Table
                    dataSource={filteredSpeakers}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title="Speaker Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={700}
            >
                {selectedSpeaker && (
                    <div>
                        <div style={{ textAlign: 'center', marginBottom: 20 }}>
                            <Avatar size={80} src={selectedSpeaker.photo} icon={<UserOutlined />} style={{ backgroundColor: '#f97316' }} />
                            <h2 style={{ marginTop: 10, marginBottom: 0 }}>{selectedSpeaker.name}</h2>
                            <Tag color={selectedSpeaker.status === 'confirmed' ? 'success' : 'warning'}>
                                {selectedSpeaker.status.toUpperCase()}
                            </Tag>
                        </div>

                        <Descriptions bordered column={1}>
                            <Descriptions.Item label="Email">
                                {selectedSpeaker.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                {selectedSpeaker.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Bio">
                                {selectedSpeaker.bio}
                            </Descriptions.Item>
                            <Descriptions.Item label="Expertise">
                                <Space wrap>
                                    {selectedSpeaker.expertise.map((exp, idx) => (
                                        <Tag key={idx} color="blue">{exp}</Tag>
                                    ))}
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Sessions Assigned">
                                {selectedSpeaker.sessions.length} session(s)
                            </Descriptions.Item>
                        </Descriptions>

                        <Space style={{ marginTop: 16 }}>
                            {selectedSpeaker.status === 'invited' && (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<CheckOutlined />}
                                        onClick={() => {
                                            handleConfirm(selectedSpeaker);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Confirm
                                    </Button>
                                    <Button
                                        danger
                                        icon={<CloseOutlined />}
                                        onClick={() => {
                                            handleDecline(selectedSpeaker);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Mark Declined
                                    </Button>
                                </>
                            )}
                        </Space>
                    </div>
                )}
            </Modal>

            {/* Add Speaker Modal */}
            <Modal
                title="Invite New Speaker/VIP"
                open={isAddModalVisible}
                onOk={handleAddSpeaker}
                onCancel={() => {
                    setIsAddModalVisible(false);
                    form.resetFields();
                }}
                width={600}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: 'Please enter speaker name' }]}
                    >
                        <Input placeholder="e.g., Dr. John Doe" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Email"
                                name="email"
                                rules={[{ required: true, type: 'email', message: 'Please enter valid email' }]}
                            >
                                <Input placeholder="speaker@email.com" />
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
                        label="Bio"
                        name="bio"
                        rules={[{ required: true, message: 'Please enter bio' }]}
                    >
                        <TextArea rows={4} placeholder="Brief professional biography..." />
                    </Form.Item>
                    <Form.Item
                        label="Expertise (comma-separated)"
                        name="expertise"
                        rules={[{ required: true, message: 'Please enter expertise areas' }]}
                    >
                        <Input placeholder="e.g., AI, Machine Learning, Data Science" />
                    </Form.Item>
                    <Form.Item label="Profile Photo">
                        <Upload>
                            <Button icon={<UploadOutlined />}>Upload Photo</Button>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default SpeakerManagement;
