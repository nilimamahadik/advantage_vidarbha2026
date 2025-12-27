import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, message, Row, Col, Statistic, Descriptions, Tooltip, Badge, Switch } from 'antd';
import { UserOutlined, EyeOutlined, PhoneOutlined, MailOutlined, CheckOutlined, CloseOutlined, PlusOutlined, TeamOutlined, CalendarOutlined, ShopOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Option } = Select;
import { Select } from 'antd';

const mockOrganizers = [
    {
        id: 'ORG-001',
        name: 'Rajesh Kumar',
        email: 'rajesh@eventpro.com',
        phone: '+91 98765 43210',
        companyName: 'EventPro Solutions',
        website: 'https://eventpro.com',
        totalEvents: 12,
        activeEvents: 3,
        status: 'active',
        registrationDate: '2024-01-15',
        lastLogin: '2024-12-19'
    },
    {
        id: 'ORG-002',
        name: 'Priya Sharma',
        email: 'priya@tradeexpo.in',
        phone: '+91 98765 43211',
        companyName: 'TradeExpo India',
        website: 'https://tradeexpo.in',
        totalEvents: 8,
        activeEvents: 2,
        status: 'active',
        registrationDate: '2024-02-10',
        lastLogin: '2024-12-18'
    },
    {
        id: 'ORG-003',
        name: 'Amit Patel',
        email: 'amit@megaevents.com',
        phone: '+91 98765 43212',
        companyName: 'Mega Events Corporation',
        website: undefined,
        totalEvents: 5,
        activeEvents: 1,
        status: 'inactive',
        registrationDate: '2024-03-05',
        lastLogin: '2024-11-20'
    },
    {
        id: 'ORG-004',
        name: 'Sneha Reddy',
        email: 'sneha@globalfairs.com',
        phone: '+91 98765 43213',
        companyName: 'Global Fairs & Exhibitions',
        website: 'https://globalfairs.com',
        totalEvents: 15,
        activeEvents: 4,
        status: 'active',
        registrationDate: '2023-12-01',
        lastLogin: '2024-12-20'
    },
    {
        id: 'ORG-005',
        name: 'Vikram Singh',
        email: 'vikram@suspended.com',
        phone: '+91 98765 43214',
        companyName: 'Suspended Events Ltd',
        totalEvents: 2,
        activeEvents: 0,
        status: 'suspended',
        registrationDate: '2024-06-15',
        lastLogin: '2024-10-05'
    }
];

const OrganizerManagement = () => {
    const [organizers, setOrganizers] = useState(mockOrganizers);
    const [selectedOrganizer, setSelectedOrganizer] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [form] = Form.useForm();

    // Statistics
    const stats = {
        total: organizers.length,
        active: organizers.filter(o => o.status === 'active').length,
        inactive: organizers.filter(o => o.status === 'inactive').length,
        suspended: organizers.filter(o => o.status === 'suspended').length,
        totalEvents: organizers.reduce((sum, o) => sum + o.totalEvents, 0),
    };

    // Filter organizers
    const filteredOrganizers = filterStatus === 'all'
        ? organizers
        : organizers.filter(o => o.status === filterStatus);

    // Toggle organizer status
    const toggleStatus = (organizer) => {
        const newStatus = organizer.status === 'active' ? 'inactive' : 'active';
        const updated = organizers.map(o =>
            o.id === organizer.id ? { ...o, status: newStatus } : o
        );
        setOrganizers(updated);
        message.success(`${organizer.name} marked as ${newStatus}`);
    };

    // Suspend organizer
    const suspendOrganizer = (organizer) => {
        Modal.confirm({
            title: 'Suspend Organizer',
            content: `Are you sure you want to suspend ${organizer.name}? They won't be able to access the platform.`,
            okText: 'Suspend',
            okType: 'danger',
            onOk: () => {
                const updated = organizers.map(o =>
                    o.id === organizer.id ? { ...o, status: 'suspended' } : o
                );
                setOrganizers(updated);
                message.warning(`${organizer.name} has been suspended`);
            }
        });
    };

    // View organizer details
    const viewDetails = (organizer) => {
        setSelectedOrganizer(organizer);
        setIsDetailModalVisible(true);
    };

    // Add new organizer
    const handleAddOrganizer = () => {
        form.validateFields().then((values) => {
            const newOrganizer = {
                id: `ORG-${String(organizers.length + 1).padStart(3, '0')}`,
                ...values,
                totalEvents: 0,
                activeEvents: 0,
                status: 'active',
                registrationDate: dayjs().format('YYYY-MM-DD'),
            };
            setOrganizers([...organizers, newOrganizer]);
            setIsAddModalVisible(false);
            form.resetFields();
            message.success('Organizer added successfully!');
        });
    };

    // Delete organizer
    const deleteOrganizer = (organizer) => {
        Modal.confirm({
            title: 'Delete Organizer',
            content: `Are you sure you want to delete ${organizer.name}? This action cannot be undone.`,
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setOrganizers(organizers.filter(o => o.id !== organizer.id));
                message.success('Organizer deleted successfully');
            }
        });
    };

    const columns = [
        {
            title: 'Organizer',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space direction="vertical" size={0}>
                    <strong>{text}</strong>
                    <span style={{ fontSize: 12, color: '#888' }}>{record.companyName}</span>
                </Space>
            ),
        },
        {
            title: 'Contact',
            key: 'contact',
            render: (_, record) => (
                <Space direction="vertical" size={0}>
                    <div style={{ fontSize: 12 }}>
                        <MailOutlined /> {record.email}
                    </div>
                    <div style={{ fontSize: 12, color: '#888' }}>
                        <PhoneOutlined /> {record.phone}
                    </div>
                </Space>
            ),
        },
        {
            title: 'Events',
            key: 'events',
            render: (_, record) => (
                <Space direction="vertical" size={0}>
                    <div>
                        <CalendarOutlined style={{ color: '#f97316' }} /> Total: <strong>{record.totalEvents}</strong>
                    </div>
                    <div style={{ fontSize: 12, color: '#888' }}>
                        Active: {record.activeEvents}
                    </div>
                </Space>
            ),
        },
        {
            title: 'Registration Date',
            dataIndex: 'registrationDate',
            key: 'registrationDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Last Login',
            dataIndex: 'lastLogin',
            key: 'lastLogin',
            render: (date) => date ? dayjs(date).format('DD MMM YYYY') : 'Never',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const colors = {
                    active: 'success',
                    inactive: 'default',
                    suspended: 'error'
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
                    <Tooltip title={record.status === 'active' ? 'Deactivate' : 'Activate'}>
                        <Switch
                            size="small"
                            checked={record.status === 'active'}
                            onChange={() => toggleStatus(record)}
                            disabled={record.status === 'suspended'}
                        />
                    </Tooltip>
                    {record.status !== 'suspended' && (
                        <Tooltip title="Suspend">
                            <Button
                                size="small"
                                danger
                                icon={<CloseOutlined />}
                                onClick={() => suspendOrganizer(record)}
                            />
                        </Tooltip>
                    )}
                    {/* <Tooltip title="Delete">
                        <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => deleteOrganizer(record)}
                        />
                    </Tooltip> */}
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
                            title="Total Organizers"
                            value={stats.total}
                            prefix={<TeamOutlined style={{ color: '#f97316' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Active"
                            value={stats.active}
                            prefix={<CheckOutlined style={{ color: '#10b981' }} />}
                            valueStyle={{ color: '#10b981' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Inactive"
                            value={stats.inactive}
                            prefix={<CloseOutlined style={{ color: '#6b7280' }} />}
                            valueStyle={{ color: '#6b7280' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Events Created"
                            value={stats.totalEvents}
                            prefix={<CalendarOutlined style={{ color: '#8b5cf6' }} />}
                            valueStyle={{ color: '#8b5cf6' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Table */}
            <Card
                title="Organizer Management"
                extra={
                    <Space>
                        <Select
                            value={filterStatus}
                            onChange={setFilterStatus}
                            style={{ width: 150 }}
                        >
                            <Option value="all">All Status</Option>
                            <Option value="active">Active</Option>
                            <Option value="inactive">Inactive</Option>
                            <Option value="suspended">Suspended</Option>
                        </Select>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAddModalVisible(true)}>
                            Add Organizer
                        </Button>
                    </Space>
                }
            >
                <Table
                    dataSource={filteredOrganizers}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title="Organizer Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={700}
            >
                {selectedOrganizer && (
                    <div>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Name" span={2}>
                                <strong>{selectedOrganizer.name}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Company">
                                {selectedOrganizer.companyName}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                {selectedOrganizer.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                {selectedOrganizer.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Website">
                                {selectedOrganizer.website || 'N/A'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Total Events">
                                <Badge count={selectedOrganizer.totalEvents} style={{ backgroundColor: '#f97316' }} />
                            </Descriptions.Item>
                            <Descriptions.Item label="Active Events">
                                <Badge count={selectedOrganizer.activeEvents} style={{ backgroundColor: '#10b981' }} />
                            </Descriptions.Item>
                            <Descriptions.Item label="Registration Date">
                                {dayjs(selectedOrganizer.registrationDate).format('DD MMMM YYYY')}
                            </Descriptions.Item>
                            <Descriptions.Item label="Last Login">
                                {selectedOrganizer.lastLogin ? dayjs(selectedOrganizer.lastLogin).format('DD MMMM YYYY') : 'Never'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status" span={2}>
                                <Tag color={selectedOrganizer.status === 'active' ? 'success' : selectedOrganizer.status === 'suspended' ? 'error' : 'default'}>
                                    {selectedOrganizer.status.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                        </Descriptions>
                    </div>
                )}
            </Modal>

            {/* Add Modal */}
            <Modal
                title="Add New Organizer"
                open={isAddModalVisible}
                onCancel={() => {
                    setIsAddModalVisible(false);
                    form.resetFields();
                }}
                onOk={handleAddOrganizer}
                width={600}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Full Name"
                        name="name"
                        rules={[{ required: true, message: 'Please enter name' }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder="Enter organizer name" />
                    </Form.Item>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Please enter email' },
                            { type: 'email', message: 'Please enter valid email' }
                        ]}
                    >
                        <Input prefix={<MailOutlined />} placeholder="organizer@company.com" />
                    </Form.Item>
                    <Form.Item
                        label="Phone"
                        name="phone"
                        rules={[{ required: true, message: 'Please enter phone' }]}
                    >
                        <Input prefix={<PhoneOutlined />} placeholder="+91 98765 43210" />
                    </Form.Item>
                    <Form.Item
                        label="Company Name"
                        name="companyName"
                        rules={[{ required: true, message: 'Please enter company name' }]}
                    >
                        <Input placeholder="Company/Organization name" />
                    </Form.Item>
                    <Form.Item
                        label="Website (Optional)"
                        name="website"
                    >
                        <Input placeholder="https://company.com" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default OrganizerManagement;
