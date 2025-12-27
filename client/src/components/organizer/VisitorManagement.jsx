import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Statistic, Switch, Descriptions, Tooltip } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined, UserOutlined, PhoneOutlined, MailOutlined, IdcardOutlined, LoginOutlined, LogoutOutlined } from '@ant-design/icons';
import { mockVisitors } from '@/data/mockData';

const { Option } = Select;

const VisitorManagement = () => {
    const [visitors, setVisitors] = useState(mockVisitors);
    const [selectedVisitor, setSelectedVisitor] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');

    // Statistics
    const stats = {
        total: visitors.length,
        approved: visitors.filter(v => v.registrationStatus === 'approved').length,
        pending: visitors.filter(v => v.registrationStatus === 'pending').length,
        checkedIn: visitors.filter(v => v.checkedIn).length,
    };

    // Filter visitors
    const filteredVisitors = filterStatus === 'all'
        ? visitors
        : visitors.filter(v => v.registrationStatus === filterStatus);

    // Approve visitor
    const handleApprove = (visitor) => {
        const updated = visitors.map(v =>
            v.id === visitor.id ? { ...v, registrationStatus: 'approved' } : v
        );
        setVisitors(updated);
        message.success(`${visitor.name} approved successfully!`);
    };

    // Reject visitor
    const handleReject = (visitor) => {
        Modal.confirm({
            title: 'Reject Visitor?',
            content: `Reject ${visitor.name}? They will be notified.`,
            okText: 'Reject',
            okType: 'danger',
            onOk: () => {
                const updated = visitors.map(v =>
                    v.id === visitor.id ? { ...v, registrationStatus: 'rejected' } : v
                );
                setVisitors(updated);
                message.warning(`${visitor.name} rejected`);
            },
        });
    };

    // Toggle check-in
    const toggleCheckIn = (visitor) => {
        const updated = visitors.map(v =>
            v.id === visitor.id ? { ...v, checkedIn: !v.checkedIn } : v
        );
        setVisitors(updated);
        message.success(`${visitor.name} ${!visitor.checkedIn ? 'checked in' : 'checked out'}`);
    };

    // View visitor details
    const viewDetails = (visitor) => {
        setSelectedVisitor(visitor);
        setIsDetailModalVisible(true);
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => (
                <Space>
                    <UserOutlined style={{ color: '#f97316' }} />
                    <strong>{text}</strong>
                </Space>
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
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
            render: (text) => (
                <span style={{ fontSize: 12 }}>
                    <PhoneOutlined /> {text}
                </span>
            ),
        },
        {
            title: 'Organization',
            dataIndex: 'organization',
            key: 'organization',
            render: (text) => text || <Tag color="default">Individual</Tag>,
        },
        {
            title: 'Registration Status',
            dataIndex: 'registrationStatus',
            key: 'registrationStatus',
            render: (status) => {
                const colors = {
                    approved: 'success',
                    pending: 'warning',
                    rejected: 'error',
                };
                return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Check-In',
            dataIndex: 'checkedIn',
            key: 'checkedIn',
            render: (checkedIn, record) => (
                <Space>
                    {checkedIn ? (
                        <Tag icon={<LoginOutlined />} color="success">Checked In</Tag>
                    ) : (
                        <Tag icon={<LogoutOutlined />} color="default">Not Checked In</Tag>
                    )}
                    {record.registrationStatus === 'approved' && (
                        <Switch
                            size="small"
                            checked={checkedIn}
                            onChange={() => toggleCheckIn(record)}
                        />
                    )}
                </Space>
            ),
        },
        {
            title: 'Registration Date',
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
                    {record.registrationStatus === 'pending' && (
                        <>
                            <Tooltip title="Approve">
                                <Button
                                    size="small"
                                    type="primary"
                                    icon={<CheckOutlined />}
                                    onClick={() => handleApprove(record)}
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
                            title="Total Visitors"
                            value={stats.total}
                            prefix={<UserOutlined style={{ color: '#f97316' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Approved"
                            value={stats.approved}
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
                            prefix={<IdcardOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ color: '#f59e0b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Checked In"
                            value={stats.checkedIn}
                            prefix={<LoginOutlined style={{ color: '#3b82f6' }} />}
                            valueStyle={{ color: '#3b82f6' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Table */}
            <Card
                title="Visitor Registrations"
                extra={
                    <Space>
                        <Select
                            value={filterStatus}
                            onChange={setFilterStatus}
                            style={{ width: 150 }}
                        >
                            <Option value="all">All Status</Option>
                            <Option value="approved">Approved</Option>
                            <Option value="pending">Pending</Option>
                            <Option value="rejected">Rejected</Option>
                        </Select>
                    </Space>
                }
            >
                <Table
                    dataSource={filteredVisitors}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title="Visitor Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={700}
            >
                {selectedVisitor && (
                    <div>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Name" span={2}>
                                <strong>{selectedVisitor.name}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                {selectedVisitor.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                {selectedVisitor.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Organization" span={2}>
                                {selectedVisitor.organization || 'Individual Visitor'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Registration Status">
                                <Tag color={selectedVisitor.registrationStatus === 'approved' ? 'success' : 'warning'}>
                                    {selectedVisitor.registrationStatus.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Check-In Status">
                                {selectedVisitor.checkedIn ? (
                                    <Tag icon={<LoginOutlined />} color="success">Checked In</Tag>
                                ) : (
                                    <Tag icon={<LogoutOutlined />} color="default">Not Checked In</Tag>
                                )}
                            </Descriptions.Item>
                            <Descriptions.Item label="Registration Date">
                                {selectedVisitor.createdAt}
                            </Descriptions.Item>
                            <Descriptions.Item label="Event ID">
                                {selectedVisitor.eventId}
                            </Descriptions.Item>
                        </Descriptions>

                        <Space style={{ marginTop: 16 }}>
                            {selectedVisitor.registrationStatus === 'pending' && (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<CheckOutlined />}
                                        onClick={() => {
                                            handleApprove(selectedVisitor);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Approve
                                    </Button>
                                    <Button
                                        danger
                                        icon={<CloseOutlined />}
                                        onClick={() => {
                                            handleReject(selectedVisitor);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Reject
                                    </Button>
                                </>
                            )}
                            {selectedVisitor.registrationStatus === 'approved' && (
                                <Button
                                    type="primary"
                                    icon={selectedVisitor.checkedIn ? <LogoutOutlined /> : <LoginOutlined />}
                                    onClick={() => {
                                        toggleCheckIn(selectedVisitor);
                                        setIsDetailModalVisible(false);
                                    }}
                                >
                                    {selectedVisitor.checkedIn ? 'Check Out' : 'Check In'}
                                </Button>
                            )}
                        </Space>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default VisitorManagement;
