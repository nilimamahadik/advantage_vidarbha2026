import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Statistic, Descriptions, Tooltip, Badge, Tabs, DatePicker, InputNumber } from 'antd';
import { CarOutlined, EyeOutlined, PhoneOutlined, MailOutlined, CheckOutlined, CloseOutlined, PlusOutlined, ToolOutlined, SafetyOutlined, ShoppingOutlined, FileTextOutlined, CalendarOutlined, TeamOutlined, CoffeeOutlined, DeleteOutlined } from '@ant-design/icons';
import { mockVendors } from '@/data/mockData';
import dayjs from 'dayjs';

const { Option } = Select;
const { TextArea } = Input;

const VendorManagement = () => {
    const [vendors, setVendors] = useState(mockVendors);
    const [selectedVendor, setSelectedVendor] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [isAssignModalVisible, setIsAssignModalVisible] = useState(false);
    const [filterCategory, setFilterCategory] = useState('all');
    const [activeTab, setActiveTab] = useState('vendors');
    const [form] = Form.useForm();
    const [assignForm] = Form.useForm();


    const [assignments, setAssignments] = useState([
        {
            id: 'ASN-001',
            vendorId: 'V001',
            vendorName: 'SpeedyLogistics Pvt Ltd',
            title: 'Material Transportation',
            type: 'logistics',
            description: 'Transport exhibition materials from warehouse to venue',
            status: 'in-progress',
            priority: 'high',
            assignedDate: '2024-01-15',
            dueDate: '2024-01-20',
            location: 'Main Hall',
            progress: 65
        },
        {
            id: 'ASN-002',
            vendorId: 'V002',
            vendorName: 'Gourmet Catering Services',
            title: 'Lunch Catering - Day 1',
            type: 'food',
            description: 'Provide lunch catering for 500 attendees',
            status: 'completed',
            priority: 'high',
            assignedDate: '2024-01-10',
            dueDate: '2024-01-18',
            location: 'Dining Area',
            progress: 100
        }
    ]);

    // Category configuration
    const categoryConfig = {
        logistics: { color: '#3b82f6', icon: <CarOutlined />, label: 'Logistics' },
        food: { color: '#10b981', icon: <ShoppingOutlined />, label: 'Food & Catering' },
        security: { color: '#ef4444', icon: <SafetyOutlined />, label: 'Security' },
        cleaning: { color: '#8b5cf6', icon: <ToolOutlined />, label: 'Cleaning' },
        technical: { color: '#f59e0b', icon: <ToolOutlined />, label: 'Technical' },
    };

    // Statistics
    const stats = {
        total: vendors.length,
        active: vendors.filter(v => v.status === 'active').length,
        inactive: vendors.filter(v => v.status === 'inactive').length,
        totalServices: vendors.reduce((sum, v) => sum + v.services.length, 0),
    };

    // Filter vendors
    const filteredVendors = filterCategory === 'all'
        ? vendors
        : vendors.filter(v => v.category === filterCategory);

    // Toggle vendor status
    const toggleStatus = (vendor) => {
        const newStatus = vendor.status === 'active' ? 'inactive' : 'active';
        const updated = vendors.map(v =>
            v.id === vendor.id ? { ...v, status: newStatus } : v
        );
        setVendors(updated);
        message.success(`${vendor.companyName} marked as ${newStatus}`);
    };

    // View vendor details
    const viewDetails = (vendor) => {
        setSelectedVendor(vendor);
        setIsDetailModalVisible(true);
    };

    // Add new vendor
    const handleAddVendor = () => {
        form.validateFields().then((values) => {
            const newVendor = {
                id: `vendor-${Date.now()}`,
                ...values,
                services: values.services ? values.services.split(',').map((s) => s.trim()) : [],
                status: 'active',
                eventId: 'event-1',
            };
            setVendors([...vendors, newVendor]);
            setIsAddModalVisible(false);
            form.resetFields();
            message.success('Vendor added successfully!');
        });
    };

    const columns = [
        {
            title: 'Company',
            dataIndex: 'companyName',
            key: 'companyName',
            render: (text, record) => (
                <Space>
                    {categoryConfig[record.category].icon}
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
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => (
                <Tag color={categoryConfig[category].color} style={{ fontWeight: 600 }}>
                    {categoryConfig[category].icon} {categoryConfig[category].label}
                </Tag>
            ),
        },
        {
            title: 'Services',
            dataIndex: 'services',
            key: 'services',
            render: (services) => (
                <Space size={4} wrap>
                    {services.slice(0, 2).map((service, idx) => (
                        <Tag key={idx} style={{ fontSize: 11 }}>
                            {service}
                        </Tag>
                    ))}
                    {services.length > 2 && (
                        <Badge count={`+${services.length - 2}`} style={{ backgroundColor: '#f97316' }} />
                    )}
                </Space>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'active' ? 'success' : 'default'}>
                    {status.toUpperCase()}
                </Tag>
            ),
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
                        <Button
                            size="small"
                            type={record.status === 'active' ? 'default' : 'primary'}
                            icon={record.status === 'active' ? <CloseOutlined /> : <CheckOutlined />}
                            onClick={() => toggleStatus(record)}
                        />
                    </Tooltip>
                </Space>
            ),
        },
    ];

    // Handle assignment submission
    const handleAssignWork = () => {
        assignForm.validateFields().then((values) => {
            const selectedVendorObj = vendors.find(v => v.id === values.vendorId);
            const newAssignment = {
                id: `ASN-${String(assignments.length + 1).padStart(3, '0')}`,
                vendorId: values.vendorId,
                vendorName: selectedVendorObj?.companyName || '',
                title: values.title,
                type: values.type,
                description: values.description,
                status: 'pending',
                priority: values.priority,
                assignedDate: dayjs().format('YYYY-MM-DD'),
                dueDate: dayjs(values.dueDate).format('YYYY-MM-DD'),
                location: values.location,
                progress: 0,
            };
            setAssignments([...assignments, newAssignment]);
            setIsAssignModalVisible(false);
            assignForm.resetFields();
            message.success('Work assigned successfully!');
        });
    };

    const assignmentColumns = [
        {
            title: 'Assignment ID',
            dataIndex: 'id',
            key: 'id',
            render: (text) => <strong>{text}</strong>,
        },
        {
            title: 'Vendor',
            dataIndex: 'vendorName',
            key: 'vendorName',
        },
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            render: (type) => {
                const config = categoryConfig[type];
                return (
                    <Tag color={config?.color || 'default'}>
                        {config?.icon} {config?.label || type}
                    </Tag>
                );
            },
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const statusColors = {
                    'pending': 'orange',
                    'in-progress': 'blue',
                    'completed': 'green',
                    'cancelled': 'red'
                };
                return <Tag color={statusColors[status]}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Priority',
            dataIndex: 'priority',
            key: 'priority',
            render: (priority) => {
                const priorityColors = {
                    'high': 'red',
                    'medium': 'orange',
                    'low': 'green'
                };
                return <Tag color={priorityColors[priority]}>{priority.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Due Date',
            dataIndex: 'dueDate',
            key: 'dueDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Progress',
            dataIndex: 'progress',
            key: 'progress',
            render: (progress) => (
                <div style={{ width: 120 }}>
                    <div style={{ marginBottom: 4, fontSize: 12, color: '#666' }}>
                        {progress}%
                    </div>
                    <div style={{
                        width: '100%',
                        height: 8,
                        backgroundColor: '#f0f0f0',
                        borderRadius: 4,
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            width: `${progress}%`,
                            height: '100%',
                            backgroundColor: progress === 100 ? '#52c41a' : progress >= 50 ? '#1890ff' : '#faad14',
                            transition: 'width 0.3s ease'
                        }} />
                    </div>
                </div>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Tooltip title="View Details">
                        <Button size="small" icon={<EyeOutlined />} />
                    </Tooltip>
                    <Tooltip title="Delete">
                        <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => {
                                setAssignments(assignments.filter(a => a.id !== record.id));
                                message.success('Assignment deleted');
                            }}
                        />
                    </Tooltip>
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
                            title="Total Vendors"
                            value={stats.total}
                            prefix={<CarOutlined style={{ color: '#f97316' }} />}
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
                            title="Total Services"
                            value={stats.totalServices}
                            prefix={<ToolOutlined style={{ color: '#8b5cf6' }} />}
                            valueStyle={{ color: '#8b5cf6' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Tabs for Vendor Management and Work Assignment */}
            <Tabs activeKey={activeTab} onChange={setActiveTab}>
                <Tabs.TabPane tab={<span><TeamOutlined /> Manage Vendors</span>} key="vendors">
                    {/* Main Table */}
                    <Card
                        title="Vendor Management"
                        extra={
                            <Space>
                                <Select
                                    value={filterCategory}
                                    onChange={setFilterCategory}
                                    style={{ width: 180 }}
                                >
                                    <Option value="all">All Categories</Option>
                                    <Option value="logistics">Logistics</Option>
                                    <Option value="food">Food & Catering</Option>
                                    <Option value="security">Security</Option>
                                    <Option value="cleaning">Cleaning</Option>
                                    <Option value="technical">Technical</Option>
                                </Select>
                                <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAddModalVisible(true)}>
                                    Add Vendor
                                </Button>
                            </Space>
                        }
                    >
                        <Table
                            dataSource={filteredVendors}
                            columns={columns}
                            rowKey="id"
                            pagination={{ pageSize: 10 }}
                        />
                    </Card>
                </Tabs.TabPane>

                <Tabs.TabPane tab={<span><FileTextOutlined /> Assign Work</span>} key="assign">
                    <Card
                        title="Work Assignments"
                        extra={
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={() => setIsAssignModalVisible(true)}
                            >
                                Assign New Work
                            </Button>
                        }
                    >
                        <Table
                            dataSource={assignments}
                            columns={assignmentColumns}
                            rowKey="id"
                            pagination={{ pageSize: 10 }}
                        />
                    </Card>
                </Tabs.TabPane>
            </Tabs>

            {/* Detail Modal */}
            <Modal
                title="Vendor Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={700}
            >
                {selectedVendor && (
                    <div>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Company Name" span={2}>
                                <strong>{selectedVendor.companyName}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Contact Person">
                                {selectedVendor.contactPerson}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                {selectedVendor.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                {selectedVendor.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Category">
                                <Tag color={categoryConfig[selectedVendor.category].color} style={{ fontWeight: 600 }}>
                                    {categoryConfig[selectedVendor.category].icon} {categoryConfig[selectedVendor.category].label}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Status" span={2}>
                                <Tag color={selectedVendor.status === 'active' ? 'success' : 'default'}>
                                    {selectedVendor.status.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Services Provided" span={2}>
                                <Space wrap>
                                    {selectedVendor.services.map((service, idx) => (
                                        <Tag key={idx} color="blue">{service}</Tag>
                                    ))}
                                </Space>
                            </Descriptions.Item>
                        </Descriptions>

                        <Space style={{ marginTop: 16 }}>
                            <Button
                                type={selectedVendor.status === 'active' ? 'default' : 'primary'}
                                icon={selectedVendor.status === 'active' ? <CloseOutlined /> : <CheckOutlined />}
                                onClick={() => {
                                    toggleStatus(selectedVendor);
                                    setIsDetailModalVisible(false);
                                }}
                            >
                                {selectedVendor.status === 'active' ? 'Deactivate' : 'Activate'}
                            </Button>
                        </Space>
                    </div>
                )}
            </Modal>

            {/* Add Vendor Modal */}
            <Modal
                title="Add New Vendor"
                open={isAddModalVisible}
                onOk={handleAddVendor}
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
                        <Input placeholder="e.g., Royal Catering Co." />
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
                        <Input placeholder="contact@vendor.com" />
                    </Form.Item>
                    <Form.Item
                        label="Category"
                        name="category"
                        rules={[{ required: true, message: 'Please select category' }]}
                    >
                        <Select placeholder="Select category">
                            <Option value="logistics">Logistics</Option>
                            <Option value="food">Food & Catering</Option>
                            <Option value="security">Security</Option>
                            <Option value="cleaning">Cleaning</Option>
                            <Option value="technical">Technical</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        label="Services (comma-separated)"
                        name="services"
                        rules={[{ required: true, message: 'Please enter services' }]}
                    >
                        <Input placeholder="e.g., Breakfast, Lunch, Dinner, Snacks" />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Assign Work Modal */}
            <Modal
                title="Assign Work to Vendor"
                open={isAssignModalVisible}
                onCancel={() => {
                    setIsAssignModalVisible(false);
                    assignForm.resetFields();
                }}
                onOk={handleAssignWork}
                width={700}
            >
                <Form form={assignForm} layout="vertical">
                    <Form.Item
                        label="Select Vendor"
                        name="vendorId"
                        rules={[{ required: true, message: 'Please select a vendor' }]}
                    >
                        <Select
                            placeholder="Choose vendor"
                            showSearch
                            optionFilterProp="children"
                        >
                            {vendors
                                .filter(v => v.status === 'active')
                                .map(vendor => (
                                    <Option key={vendor.id} value={vendor.id}>
                                        {vendor.companyName} - {categoryConfig[vendor.category].label}
                                    </Option>
                                ))
                            }
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Work Type"
                        name="type"
                        rules={[{ required: true, message: 'Please select work type' }]}
                    >
                        <Select placeholder="Select work type">
                            <Option value="logistics">
                                <CarOutlined /> Logistics
                            </Option>
                            <Option value="food">
                                <CoffeeOutlined /> Food & Catering
                            </Option>
                            <Option value="security">
                                <SafetyOutlined /> Security
                            </Option>
                            <Option value="cleaning">
                                <ToolOutlined /> Cleaning
                            </Option>
                            <Option value="technical">
                                <ToolOutlined /> Technical
                            </Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="Assignment Title"
                        name="title"
                        rules={[{ required: true, message: 'Please enter assignment title' }]}
                    >
                        <Input placeholder="e.g., Lunch Catering - Day 1" />
                    </Form.Item>

                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: 'Please enter description' }]}
                    >
                        <Input.TextArea
                            rows={4}
                            placeholder="Provide detailed description of the work to be done..."
                        />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Priority"
                                name="priority"
                                rules={[{ required: true, message: 'Please select priority' }]}
                            >
                                <Select placeholder="Select priority">
                                    <Option value="high">High</Option>
                                    <Option value="medium">Medium</Option>
                                    <Option value="low">Low</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Due Date"
                                name="dueDate"
                                rules={[{ required: true, message: 'Please select due date' }]}
                            >
                                <DatePicker
                                    style={{ width: '100%' }}
                                    format="DD-MM-YYYY"
                                    placeholder="Select due date"
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        label="Location"
                        name="location"
                        rules={[{ required: true, message: 'Please enter location' }]}
                    >
                        <Input placeholder="e.g., Main Hall, Conference Room A" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default VendorManagement;
