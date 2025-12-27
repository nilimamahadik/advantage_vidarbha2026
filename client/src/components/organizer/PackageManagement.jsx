import React, { useState } from 'react';
import { Card, Row, Col, Button, Table, Tag, Modal, Form, Input, InputNumber, Select, Space, Typography, Divider, Switch, message, Tabs, Checkbox, Upload, List, Radio } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, CopyOutlined, DollarOutlined, ShopOutlined, TrophyOutlined, CheckCircleOutlined, CloseCircleOutlined, UploadOutlined, GiftOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;



const PackageManagement = () => {
    const [activeTab, setActiveTab] = useState('exhibitor');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingPackage, setEditingPackage] = useState(null);
    const [form] = Form.useForm();

    // Mock data - replace with actual data
    const [packages, setPackages] = useState([
        {
            id: 'EXH-001',
            name: 'Standard Booth Package',
            type: 'exhibitor',
            tier: 'Standard',
            price: 5000,
            currency: 'INR',
            description: 'Perfect for small to medium businesses looking to showcase their products.',
            features: [
                { feature: '3m x 3m booth space', included: true },
                { feature: 'Basic furniture (table & chairs)', included: true },
                { feature: '2 exhibitor passes', included: true },
                { feature: 'Lead scanning device', included: true },
                { feature: 'Company listing in event directory', included: true },
                { feature: 'Premium booth location', included: false },
                { feature: 'Speaking opportunity', included: false },
            ],
            boothSize: '3m x 3m',
            boothLocation: 'Standard Zone',
            maxStaff: 2,
            leadScanLimit: 500,
            status: 'active',
            soldCount: 12,
            maxAvailable: 50,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'EXH-002',
            name: 'Premium Booth Package',
            type: 'exhibitor',
            tier: 'Premium',
            price: 10000,
            currency: 'INR',
            description: 'Enhanced visibility with premium location and additional features.',
            features: [
                { feature: '6m x 3m booth space', included: true },
                { feature: 'Premium furniture package', included: true },
                { feature: '5 exhibitor passes', included: true },
                { feature: 'Lead scanning devices (2)', included: true },
                { feature: 'Company listing in event directory', included: true },
                { feature: 'Premium booth location', included: true },
                { feature: 'Logo on event website', included: true },
                { feature: 'Speaking opportunity (10 mins)', included: true },
            ],
            boothSize: '6m x 3m',
            boothLocation: 'Premium Zone',
            maxStaff: 5,
            leadScanLimit: 2000,
            logoPlacement: ['Website', 'Event App'],
            speakingSlots: 1,
            status: 'active',
            soldCount: 8,
            maxAvailable: 20,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'SPO-001',
            name: 'Bronze Sponsor Package',
            type: 'sponsor',
            tier: 'Bronze',
            price: 15000,
            currency: 'INR',
            description: 'Entry-level sponsorship with essential brand visibility.',
            features: [
                { feature: 'Logo on event website', included: true },
                { feature: 'Logo on event banners', included: true },
                { feature: '2 complimentary passes', included: true },
                { feature: 'Social media mentions (2)', included: true },
                { feature: 'Company listing in directory', included: true },
                { feature: 'Booth space', included: false },
                { feature: 'Speaking opportunity', included: false },
            ],
            logoPlacement: ['Website', 'Banners'],
            status: 'active',
            soldCount: 5,
            maxAvailable: 10,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'SPO-002',
            name: 'Silver Sponsor Package',
            type: 'sponsor',
            tier: 'Silver',
            price: 30000,
            currency: 'INR',
            description: 'Enhanced sponsorship with increased brand visibility and engagement.',
            features: [
                { feature: 'Logo on event website (larger)', included: true },
                { feature: 'Logo on all event banners', included: true },
                { feature: '5 complimentary passes', included: true },
                { feature: 'Social media mentions (5)', included: true },
                { feature: 'Email blast to attendees', included: true },
                { feature: 'Small booth space (3m x 2m)', included: true },
                { feature: 'Speaking opportunity (15 mins)', included: true },
            ],
            boothSize: '3m x 2m',
            logoPlacement: ['Website', 'Banners', 'Email', 'Social Media'],
            speakingSlots: 1,
            status: 'active',
            soldCount: 3,
            maxAvailable: 8,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'SPO-003',
            name: 'Gold Sponsor Package',
            type: 'sponsor',
            tier: 'Gold',
            price: 50000,
            currency: 'INR',
            description: 'Premium sponsorship with maximum exposure and exclusive benefits.',
            features: [
                { feature: 'Prominent logo placement (all materials)', included: true },
                { feature: 'Logo on stage backdrop', included: true },
                { feature: '10 complimentary passes', included: true },
                { feature: 'Dedicated social media campaign', included: true },
                { feature: 'Multiple email blasts', included: true },
                { feature: 'Premium booth space (6m x 3m)', included: true },
                { feature: 'Keynote speaking opportunity (30 mins)', included: true },
                { feature: 'VIP dinner invitation', included: true },
            ],
            boothSize: '6m x 3m',
            boothLocation: 'Premium Zone',
            logoPlacement: ['Website', 'Banners', 'Email', 'Social Media', 'Stage', 'App'],
            speakingSlots: 1,
            status: 'active',
            soldCount: 2,
            maxAvailable: 5,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
    ]);

    // Filter packages by type
    const filteredPackages = packages.filter(pkg => pkg.type === activeTab);

    // Statistics
    const stats = {
        total: filteredPackages.length,
        active: filteredPackages.filter(p => p.status === 'active').length,
        draft: filteredPackages.filter(p => p.status === 'draft').length,
        totalRevenue: filteredPackages.reduce((sum, p) => sum + (p.price * p.soldCount), 0),
        totalSold: filteredPackages.reduce((sum, p) => sum + p.soldCount, 0),
    };

    // Open modal for add/edit
    const openModal = (pkg) => {
        if (pkg) {
            setEditingPackage(pkg);
            form.setFieldsValue({
                ...pkg,
                features: pkg.features.map(f => f.feature),
            });
        } else {
            setEditingPackage(null);
            form.resetFields();
            form.setFieldsValue({ type: activeTab, currency: 'USD', status: 'draft' });
        }
        setIsModalVisible(true);
    };

    // Handle form submission
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const newPackage = {
                id: editingPackage ? editingPackage.id : `${activeTab === 'exhibitor' ? 'EXH' : 'SPO'}-${Date.now()}`,
                name: values.name,
                type: activeTab,
                tier: values.tier,
                price: values.price,
                currency: values.currency,
                description: values.description,
                features: values.features.map((feature) => ({ feature, included: true })),
                boothSize: values.boothSize,
                boothLocation: values.boothLocation,
                maxStaff: values.maxStaff,
                leadScanLimit: values.leadScanLimit,
                logoPlacement: values.logoPlacement,
                speakingSlots: values.speakingSlots,
                status: values.status,
                soldCount: editingPackage ? editingPackage.soldCount : 0,
                maxAvailable: values.maxAvailable,
                validFrom: values.validFrom,
                validUntil: values.validUntil,
            };

            if (editingPackage) {
                setPackages(packages.map(p => p.id === editingPackage.id ? newPackage : p));
                message.success('Package updated successfully!');
            } else {
                setPackages([...packages, newPackage]);
                message.success('Package created successfully!');
            }

            setIsModalVisible(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // Delete package
    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Delete Package',
            content: 'Are you sure you want to delete this package? This action cannot be undone.',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setPackages(packages.filter(p => p.id !== id));
                message.success('Package deleted successfully!');
            },
        });
    };

    // Duplicate package
    const handleDuplicate = (pkg) => {
        const duplicated = {
            ...pkg,
            id: `${pkg.type === 'exhibitor' ? 'EXH' : 'SPO'}-${Date.now()}`,
            name: `${pkg.name} (Copy)`,
            soldCount: 0,
            status: 'draft',
        };
        setPackages([...packages, duplicated]);
        message.success('Package duplicated successfully!');
    };

    // Toggle status
    const toggleStatus = (id) => {
        setPackages(packages.map(p =>
            p.id === id
                ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' }
                : p
        ));
        message.success('Package status updated!');
    };

    // Table columns
    const columns = [
        {
            title: 'Package Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space direction="vertical" size={0}>
                    <Text strong>{text}</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>{record.id}</Text>
                </Space>
            ),
        },
        {
            title: 'Tier',
            dataIndex: 'tier',
            key: 'tier',
            render: (tier) => {
                const colors = {
                    Standard: 'blue',
                    Premium: 'purple',
                    Bronze: 'orange',
                    Silver: 'default',
                    Gold: 'gold',
                    Platinum: 'cyan',
                };
                return <Tag color={colors[tier] || 'default'}>{tier}</Tag>;
            },
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            render: (price, record) => (
                <Text strong style={{ color: '#10b981', fontSize: 16 }}>
                    ₹{price.toLocaleString()}
                </Text>
            ),
        },
        {
            title: 'Sold / Available',
            key: 'sold',
            render: (_, record) => (
                <Space direction="vertical" size={0}>
                    <Text>{record.soldCount} / {record.maxAvailable || '∞'} sold</Text>
                    {record.maxAvailable && (
                        <div style={{ width: 100, height: 6, backgroundColor: '#e5e7eb', borderRadius: 3 }}>
                            <div
                                style={{
                                    width: `${(record.soldCount / record.maxAvailable) * 100}%`,
                                    height: '100%',
                                    backgroundColor: record.soldCount >= record.maxAvailable ? '#ef4444' : '#10b981',
                                    borderRadius: 3,
                                }}
                            />
                        </div>
                    )}
                </Space>
            ),
        },
        {
            title: 'Revenue',
            key: 'revenue',
            render: (_, record) => (
                <Text style={{ color: '#059669' }}>
                    ₹{(record.price * record.soldCount).toLocaleString()}
                </Text>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => {
                const colors = {
                    active: 'success',
                    inactive: 'default',
                    draft: 'warning',
                };
                return (
                    <Switch
                        checked={status === 'active'}
                        onChange={() => toggleStatus(record.id)}
                        checkedChildren="Active"
                        unCheckedChildren="Inactive"
                    />
                );
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => openModal(record)}
                    >
                        Edit
                    </Button>
                    <Button
                        size="small"
                        icon={<CopyOutlined />}
                        onClick={() => handleDuplicate(record)}
                    >
                        Duplicate
                    </Button>
                    <Button
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(record.id)}
                    >
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* Header */}
            <Title level={3} style={{ marginBottom: 24 }}>
                <GiftOutlined style={{ marginRight: 8, color: '#f97316' }} />
                Package Management
            </Title>

            {/* Statistics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#3b82f6' }}>
                                {stats.total}
                            </Title>
                            <Text type="secondary">Total Packages</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#10b981' }}>
                                {stats.active}
                            </Title>
                            <Text type="secondary">Active</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#f59e0b' }}>
                                {stats.totalSold}
                            </Title>
                            <Text type="secondary">Total Sold</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#059669' }}>
                                ₹{(stats.totalRevenue / 1000).toFixed(0)}K
                            </Title>
                            <Text type="secondary">Revenue</Text>
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Main Content */}
            <Card>
                <Tabs
                    activeKey={activeTab}
                    onChange={(key) => setActiveTab(key)}
                    tabBarExtraContent={
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => openModal()}
                        >
                            Create New Package
                        </Button>
                    }
                    items={[
                        {
                            key: 'exhibitor',
                            label: (
                                <span>
                                    <ShopOutlined /> Exhibitor Packages
                                </span>
                            ),
                            children: (
                                <Table
                                    dataSource={filteredPackages}
                                    columns={columns}
                                    rowKey="id"
                                    pagination={{ pageSize: 10 }}
                                />
                            ),
                        },
                        {
                            key: 'sponsor',
                            label: (
                                <span>
                                    <TrophyOutlined /> Sponsor Packages
                                </span>
                            ),
                            children: (
                                <Table
                                    dataSource={filteredPackages}
                                    columns={columns}
                                    rowKey="id"
                                    pagination={{ pageSize: 10 }}
                                />
                            ),
                        },
                    ]}
                />
            </Card>

            {/* Add/Edit Package Modal */}
            <Modal
                title={editingPackage ? 'Edit Package' : 'Create New Package'}
                open={isModalVisible}
                onOk={handleSubmit}
                onCancel={() => {
                    setIsModalVisible(false);
                    form.resetFields();
                }}
                width={800}
                okText={editingPackage ? 'Update Package' : 'Create Package'}
            >
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{
                        type: activeTab,
                        currency: 'USD',
                        status: 'draft',
                    }}
                >
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="name"
                                label="Package Name"
                                rules={[{ required: true, message: 'Please enter package name' }]}
                            >
                                <Input placeholder="e.g., Premium Booth Package" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="tier"
                                label="Tier"
                                rules={[{ required: true, message: 'Please select tier' }]}
                            >
                                <Select placeholder="Select tier">
                                    {activeTab === 'exhibitor' ? (
                                        <>
                                            <Option value="Standard">Standard</Option>
                                            <Option value="Premium">Premium</Option>
                                            <Option value="VIP">VIP</Option>
                                        </>
                                    ) : (
                                        <>
                                            <Option value="Bronze">Bronze</Option>
                                            <Option value="Silver">Silver</Option>
                                            <Option value="Gold">Gold</Option>
                                            <Option value="Platinum">Platinum</Option>
                                        </>
                                    )}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="price"
                                label="Price"
                                rules={[{ required: true, message: 'Please enter price' }]}
                            >
                                <InputNumber
                                    style={{ width: '100%' }}
                                    min={0}
                                    placeholder="5000"
                                    prefix="₹"
                                />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item
                                name="currency"
                                label="Currency"
                                rules={[{ required: true }]}
                            >
                                <Select>
                                    <Option value="USD">USD</Option>
                                    <Option value="EUR">EUR</Option>
                                    <Option value="INR">INR</Option>
                                    <Option value="GBP">GBP</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item
                                name="maxAvailable"
                                label="Max Available"
                            >
                                <InputNumber
                                    style={{ width: '100%' }}
                                    min={1}
                                    placeholder="50"
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        name="description"
                        label="Description"
                        rules={[{ required: true, message: 'Please enter description' }]}
                    >
                        <TextArea
                            rows={3}
                            placeholder="Describe the package benefits and features..."
                        />
                    </Form.Item>

                    {activeTab === 'exhibitor' && (
                        <Row gutter={16}>
                            <Col span={8}>
                                <Form.Item
                                    name="boothSize"
                                    label="Booth Size"
                                >
                                    <Input placeholder="e.g., 3m x 3m" />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item
                                    name="maxStaff"
                                    label="Max Staff Passes"
                                >
                                    <InputNumber style={{ width: '100%' }} min={1} placeholder="2" />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item
                                    name="leadScanLimit"
                                    label="Lead Scan Limit"
                                >
                                    <InputNumber style={{ width: '100%' }} min={0} placeholder="500" />
                                </Form.Item>
                            </Col>
                        </Row>
                    )}

                    {activeTab === 'sponsor' && (
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    name="logoPlacement"
                                    label="Logo Placement"
                                >
                                    <Select
                                        mode="multiple"
                                        placeholder="Select logo placement locations"
                                    >
                                        <Option value="Website">Website</Option>
                                        <Option value="Banners">Banners</Option>
                                        <Option value="Email">Email Campaigns</Option>
                                        <Option value="Social Media">Social Media</Option>
                                        <Option value="Stage">Stage Backdrop</Option>
                                        <Option value="App">Mobile App</Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item
                                    name="speakingSlots"
                                    label="Speaking Slots"
                                >
                                    <InputNumber style={{ width: '100%' }} min={0} placeholder="1" />
                                </Form.Item>
                            </Col>
                        </Row>
                    )}

                    <Form.Item
                        name="features"
                        label="Package Features"
                        rules={[{ required: true, message: 'Please add at least one feature' }]}
                    >
                        <Select
                            mode="tags"
                            placeholder="Type and press Enter to add features"
                            style={{ width: '100%' }}
                        >
                            {activeTab === 'exhibitor' ? (
                                <>
                                    <Option value="Booth space with furniture">Booth space with furniture</Option>
                                    <Option value="Exhibitor passes">Exhibitor passes</Option>
                                    <Option value="Lead scanning device">Lead scanning device</Option>
                                    <Option value="Company listing">Company listing</Option>
                                    <Option value="WiFi access">WiFi access</Option>
                                    <Option value="Speaking opportunity">Speaking opportunity</Option>
                                </>
                            ) : (
                                <>
                                    <Option value="Logo on website">Logo on website</Option>
                                    <Option value="Logo on banners">Logo on banners</Option>
                                    <Option value="Social media mentions">Social media mentions</Option>
                                    <Option value="Email blast">Email blast</Option>
                                    <Option value="Complimentary passes">Complimentary passes</Option>
                                    <Option value="Speaking opportunity">Speaking opportunity</Option>
                                </>
                            )}
                        </Select>
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="validFrom"
                                label="Valid From"
                                rules={[{ required: true, message: 'Please select start date' }]}
                            >
                                <Input type="date" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="validUntil"
                                label="Valid Until"
                                rules={[{ required: true, message: 'Please select end date' }]}
                            >
                                <Input type="date" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true }]}
                    >
                        <Radio.Group>
                            <Radio value="active">Active</Radio>
                            <Radio value="inactive">Inactive</Radio>
                            <Radio value="draft">Draft</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default PackageManagement;
