import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Progress, Tooltip, Badge, Statistic, Descriptions, Tabs, InputNumber, Upload, Checkbox, Radio, Typography, Divider } from 'antd';
import { CheckOutlined, CloseOutlined, EyeOutlined, UserOutlined, ShopOutlined, PhoneOutlined, MailOutlined, FileTextOutlined, WarningOutlined, PlusOutlined, EditOutlined, UploadOutlined, DownloadOutlined } from '@ant-design/icons';
import { mockExhibitors } from '@/data/mockData';

const { Option } = Select;
const { TextArea } = Input;
const { Title, Text, Paragraph } = Typography;

const ExhibitorManagement = () => {
    const [exhibitors, setExhibitors] = useState(mockExhibitors);
    const [selectedExhibitor, setSelectedExhibitor] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [form] = Form.useForm();

    // Statistics
    const stats = {
        total: exhibitors.length,
        approved: exhibitors.filter(e => e.status === 'approved').length,
        pending: exhibitors.filter(e => e.status === 'pending').length,
        rejected: exhibitors.filter(e => e.status === 'rejected').length,
    };

    // Filter exhibitors
    const filteredExhibitors = filterStatus === 'all'
        ? exhibitors
        : exhibitors.filter(e => e.status === filterStatus);

    // Approve exhibitor
    const handleApprove = (exhibitor) => {
        Modal.confirm({
            title: 'Approve Exhibitor?',
            content: `Approve ${exhibitor.companyName}? They will be able to access exhibitor portal.`,
            okText: 'Approve',
            okType: 'primary',
            onOk: () => {
                const updated = exhibitors.map(e =>
                    e.id === exhibitor.id ? { ...e, status: 'approved' } : e
                );
                setExhibitors(updated);
                message.success(`${exhibitor.companyName} approved successfully!`);
            },
        });
    };

    // Reject exhibitor
    const handleReject = (exhibitor) => {
        Modal.confirm({
            title: 'Reject Exhibitor?',
            content: `Reject ${exhibitor.companyName}? They will be notified.`,
            okText: 'Reject',
            okType: 'danger',
            onOk: () => {
                const updated = exhibitors.map(e =>
                    e.id === exhibitor.id ? { ...e, status: 'rejected' } : e
                );
                setExhibitors(updated);
                message.warning(`${exhibitor.companyName} rejected`);
            },
        });
    };

    // View exhibitor details
    const viewDetails = (exhibitor) => {
        setSelectedExhibitor(exhibitor);
        setIsDetailModalVisible(true);
    };

    // Add new exhibitor
    const handleAddExhibitor = () => {
        form.resetFields();
        setIsAddModalVisible(true);
    };

    // Submit new exhibitor
    const handleSubmitExhibitor = async () => {
        try {
            const values = await form.validateFields();
            const newExhibitor = {
                id: `EXH-${Date.now()}`,
                companyName: values.companyName,
                contactPerson: values.contactPerson,
                email: values.email,
                phone: values.phone,
                boothPreference: values.boothPreference || 'Any',
                industry: values.industry || 'Technology',
                status: 'pending',
                applicationDate: new Date().toISOString().split('T')[0],
                formCompletion: 10,
                leads: 0,
            };
            setExhibitors([...exhibitors, newExhibitor]);
            message.success('Exhibitor added successfully!');
            setIsAddModalVisible(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const columns = [
        {
            title: 'Company Name',
            dataIndex: 'companyName',
            key: 'companyName',
            render: (text, record) => (
                <Space>
                    <ShopOutlined style={{ color: '#f97316' }} />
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
                    <div><UserOutlined /> {text}</div>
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
            title: 'Booth',
            dataIndex: 'boothId',
            key: 'boothId',
            render: (boothId) => (
                boothId ? <Tag color="blue">{boothId}</Tag> : <Tag color="default">Not Assigned</Tag>
            ),
        },
        {
            title: 'Forms Completed',
            key: 'forms',
            render: (_, record) => {
                const percentage = Math.round((record.formsCompleted / record.totalForms) * 100);
                return (
                    <Tooltip title={`${record.formsCompleted}/${record.totalForms} forms completed`}>
                        <Progress
                            percent={percentage}
                            size="small"
                            strokeColor={percentage === 100 ? '#10b981' : '#f97316'}
                            status={percentage === 100 ? 'success' : 'active'}
                        />
                    </Tooltip>
                );
            },
        },
        {
            title: 'Leads',
            dataIndex: 'leads',
            key: 'leads',
            render: (leads) => (
                <Badge count={leads.length} showZero style={{ backgroundColor: '#f97316' }} />
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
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
                            title="Total Exhibitors"
                            value={stats.total}
                            prefix={<ShopOutlined style={{ color: '#f97316' }} />}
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
                            prefix={<WarningOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ color: '#f59e0b' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Rejected"
                            value={stats.rejected}
                            prefix={<CloseOutlined style={{ color: '#ef4444' }} />}
                            valueStyle={{ color: '#ef4444' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Table */}
            <Card
                title="Exhibitor Applications"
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
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={handleAddExhibitor}
                        >
                            Add Exhibitor
                        </Button>
                    </Space>
                }
            >
                <Table
                    dataSource={filteredExhibitors}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title="Exhibitor Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={800}
            >
                {selectedExhibitor && (
                    <div>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Company Name" span={2}>
                                <strong>{selectedExhibitor.companyName}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Contact Person">
                                {selectedExhibitor.contactPerson}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                {selectedExhibitor.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                {selectedExhibitor.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color={selectedExhibitor.status === 'approved' ? 'success' : 'warning'}>
                                    {selectedExhibitor.status.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Booth Assigned">
                                {selectedExhibitor.boothId || 'Not Assigned'}
                            </Descriptions.Item>
                            <Descriptions.Item label="Registration Date">
                                {selectedExhibitor.createdAt}
                            </Descriptions.Item>
                            <Descriptions.Item label="Forms Progress" span={2}>
                                <Progress
                                    percent={Math.round((selectedExhibitor.formsCompleted / selectedExhibitor.totalForms) * 100)}
                                    strokeColor="#f97316"
                                />
                                <div style={{ marginTop: 8 }}>
                                    {selectedExhibitor.formsCompleted} of {selectedExhibitor.totalForms} forms completed
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="Leads Collected" span={2}>
                                <Badge count={selectedExhibitor.leads.length} showZero style={{ backgroundColor: '#f97316' }} />
                                <div style={{ marginTop: 8 }}>
                                    {selectedExhibitor.leads.map((lead, idx) => (
                                        <Tag key={idx} color={lead.quality === 'hot' ? 'red' : lead.quality === 'warm' ? 'orange' : 'blue'}>
                                            {lead.visitorName}
                                        </Tag>
                                    ))}
                                </div>
                            </Descriptions.Item>
                        </Descriptions>

                        <Space style={{ marginTop: 16 }}>
                            {selectedExhibitor.status === 'pending' && (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<CheckOutlined />}
                                        onClick={() => {
                                            handleApprove(selectedExhibitor);
                                            setIsDetailModalVisible(false);
                                        }}
                                    >
                                        Approve
                                    </Button>
                                    <Button
                                        danger
                                        icon={<CloseOutlined />}
                                        onClick={() => {
                                            handleReject(selectedExhibitor);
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

            {/* Add Exhibitor Modal with All Forms */}
            <Modal
                title="Add New Exhibitor - Complete Profile & Forms"
                open={isAddModalVisible}
                onOk={handleSubmitExhibitor}
                onCancel={() => {
                    setIsAddModalVisible(false);
                    form.resetFields();
                }}
                width={900}
                okText="Add Exhibitor"
            >
                <Form form={form} layout="vertical">
                    <Tabs
                        defaultActiveKey="1"
                        items={[
                            {
                                key: '1',
                                label: 'Form 1: User Profile',
                                children: (
                                    <>
                                        <Title level={5}>Basic Information</Title>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                                                    <Input placeholder="Full Name" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="email" label="Email Address" rules={[{ required: true, type: 'email' }]}>
                                                    <Input placeholder="email@example.com" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="onsitePhone" label="Onsite Phone Number">
                                                    <Input placeholder="+1 234 567 8900" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}>
                                                    <Input placeholder="+1 234 567 8900" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="companyName" label="Company Name" rules={[{ required: true }]}>
                                                    <Input placeholder="Company Name" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="contactPerson" label="Contact Person" rules={[{ required: true }]}>
                                                    <Input placeholder="Contact Person" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="addressLine1" label="Address Line 1" rules={[{ required: true }]}>
                                            <Input placeholder="Street Address" />
                                        </Form.Item>
                                        <Form.Item name="addressLine2" label="Address Line 2">
                                            <Input placeholder="Apartment, suite, etc." />
                                        </Form.Item>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="city" label="City" rules={[{ required: true }]}>
                                                    <Input placeholder="City" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="pincode" label="Pincode" rules={[{ required: true }]}>
                                                    <Input placeholder="Postal Code" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="state" label="State" rules={[{ required: true }]}>
                                                    <Input placeholder="State/Province" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="country" label="Country" rules={[{ required: true }]}>
                                                    <Input placeholder="Country" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="companyWebsite" label="Company Website">
                                            <Input placeholder="https://www.company.com" />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '2',
                                label: 'Form 2: Facia Name',
                                children: (
                                    <>
                                        <Title level={5}>Exhibitor Facia Name</Title>
                                        <Paragraph type="secondary">
                                            Company name and stand number to appear on BOOTH/STAND FASCIA (Max 100 characters)
                                        </Paragraph>
                                        <Form.Item name="faciaName" label="Facia Text" rules={[{ max: 100 }]}>
                                            <Input.TextArea
                                                placeholder="e.g., Infivent - Stand A12"
                                                maxLength={100}
                                                showCount
                                                rows={3}
                                            />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '3',
                                label: 'Form 3: Power & Internet',
                                children: (
                                    <>
                                        <Title level={5}>Power Connection & Internet</Title>
                                        <Form.Item name="powerSetupDay" label="Power Requirement for Setup Day">
                                            <Select placeholder="Select power requirement">
                                                <Option value="5kw">5 KW</Option>
                                                <Option value="10kw">10 KW</Option>
                                                <Option value="15kw">15 KW</Option>
                                                <Option value="20kw">20 KW</Option>
                                                <Option value="custom">Custom</Option>
                                            </Select>
                                        </Form.Item>
                                        <Form.Item name="powerEventDay" label="Power Requirement for Event Day">
                                            <Select placeholder="Select power requirement">
                                                <Option value="5kw">5 KW</Option>
                                                <Option value="10kw">10 KW</Option>
                                                <Option value="15kw">15 KW</Option>
                                                <Option value="20kw">20 KW</Option>
                                                <Option value="custom">Custom</Option>
                                            </Select>
                                        </Form.Item>
                                        <Form.Item name="internetRequired" label="Internet Connection Required">
                                            <Radio.Group>
                                                <Radio value="yes">Yes</Radio>
                                                <Radio value="no">No</Radio>
                                            </Radio.Group>
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '4',
                                label: 'Form 4: Badges',
                                children: (
                                    <>
                                        <Title level={5}>Exhibitor Badges</Title>
                                        <Paragraph type="secondary">
                                            Insert details of badges for company representatives
                                        </Paragraph>
                                        <Form.Item name="badgeCount" label="Number of Badges Required">
                                            <InputNumber min={1} max={50} style={{ width: '100%' }} placeholder="e.g., 5" />
                                        </Form.Item>
                                        <Form.Item name="badgeNames" label="Badge Holder Names">
                                            <TextArea
                                                rows={4}
                                                placeholder="Enter names separated by commas&#10;e.g., John Doe, Jane Smith, Bob Johnson"
                                            />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '5',
                                label: 'Form 5: Furniture & AV',
                                children: (
                                    <>
                                        <Title level={5}>Furniture Form and AV</Title>
                                        <Form.Item name="furnitureRequired" label="Furniture Requirements">
                                            <Checkbox.Group style={{ width: '100%' }}>
                                                <Row>
                                                    <Col span={12}><Checkbox value="tables">Tables</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="chairs">Chairs</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="counter">Reception Counter</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="display">Display Stands</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="storage">Storage Units</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="lighting">Spot Lights</Checkbox></Col>
                                                </Row>
                                            </Checkbox.Group>
                                        </Form.Item>
                                        <Form.Item name="avEquipment" label="AV Equipment Required">
                                            <Checkbox.Group style={{ width: '100%' }}>
                                                <Row>
                                                    <Col span={12}><Checkbox value="tv">LED TV/Screen</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="projector">Projector</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="sound">Sound System</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="mic">Microphone</Checkbox></Col>
                                                </Row>
                                            </Checkbox.Group>
                                        </Form.Item>
                                        <Form.Item name="furnitureNotes" label="Additional Notes">
                                            <TextArea rows={3} placeholder="Any specific requirements..." />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '6',
                                label: 'Form 6: Host/Hostess',
                                children: (
                                    <>
                                        <Title level={5}>Host and Hostess</Title>
                                        <Form.Item name="hostessRequired" label="Host/Hostess Required">
                                            <Radio.Group>
                                                <Radio value="yes">Yes</Radio>
                                                <Radio value="no">No</Radio>
                                            </Radio.Group>
                                        </Form.Item>
                                        <Form.Item name="hostessCount" label="Number of Host/Hostess Required">
                                            <InputNumber min={0} max={10} style={{ width: '100%' }} />
                                        </Form.Item>
                                        <Form.Item name="hostessShifts" label="Shift Timing">
                                            <Select placeholder="Select shift">
                                                <Option value="full">Full Day</Option>
                                                <Option value="morning">Morning Only</Option>
                                                <Option value="afternoon">Afternoon Only</Option>
                                                <Option value="custom">Custom</Option>
                                            </Select>
                                        </Form.Item>
                                        <Form.Item name="hostessRequirements" label="Special Requirements">
                                            <TextArea rows={3} placeholder="Language skills, dress code, etc." />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '7',
                                label: 'Form 7: Catalogue',
                                children: (
                                    <>
                                        <Title level={5}>Catalogue Entry</Title>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="catalogueOrgName" label="Organisation Name">
                                                    <Input placeholder="Official Organisation Name" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="boothPreference" label="Booth Number">
                                                    <Input placeholder="e.g., A12" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="catalogueAddress1" label="Address Line 1">
                                            <Input placeholder="Street Address" />
                                        </Form.Item>
                                        <Form.Item name="catalogueAddress2" label="Address Line 2">
                                            <Input placeholder="Additional Address" />
                                        </Form.Item>
                                        <Form.Item name="catalogueAddress3" label="Address Line 3">
                                            <Input placeholder="Additional Address" />
                                        </Form.Item>
                                        <Row gutter={16}>
                                            <Col span={8}>
                                                <Form.Item name="catalogueCity" label="City">
                                                    <Input placeholder="City" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={8}>
                                                <Form.Item name="cataloguePostcode" label="Postcode">
                                                    <Input placeholder="Postcode" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={8}>
                                                <Form.Item name="catalogueCountry" label="Country">
                                                    <Input placeholder="Country" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="cataloguePhone" label="Telephone">
                                                    <Input placeholder="Phone Number" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="catalogueEmail" label="Email">
                                                    <Input placeholder="email@example.com" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="catalogueWebsite" label="Website">
                                            <Input placeholder="https://www.company.com" />
                                        </Form.Item>
                                        <Divider />
                                        <Title level={5}>Contact Person</Title>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="catalogueContactPerson" label="Contact Person">
                                                    <Input placeholder="Full Name" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="catalogueDesignation" label="Designation">
                                                    <Input placeholder="Job Title" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="catalogueDescription" label="Company/Product Description">
                                            <TextArea rows={4} placeholder="General description for catalogue..." />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '8',
                                label: 'Form 8: Heavy Equipment',
                                children: (
                                    <>
                                        <Title level={5}>Heavy Equipment Form</Title>
                                        <Form.Item name="equipmentName" label="Equipment Name">
                                            <Input placeholder="Equipment name" />
                                        </Form.Item>
                                        <Form.Item name="equipmentType" label="Equipment Type">
                                            <Select placeholder="Select equipment type">
                                                <Option value="machinery">Machinery</Option>
                                                <Option value="vehicle">Vehicle</Option>
                                                <Option value="display">Display Unit</Option>
                                                <Option value="other">Other</Option>
                                            </Select>
                                        </Form.Item>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="equipmentHeight" label="Height (meters)">
                                                    <InputNumber min={0} step={0.1} style={{ width: '100%' }} placeholder="e.g., 2.5" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="equipmentWidth" label="Width (meters)">
                                                    <InputNumber min={0} step={0.1} style={{ width: '100%' }} placeholder="e.g., 1.5" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="equipmentLogo" label="Company Logo (High-resolution)">
                                            <Upload>
                                                <Button icon={<UploadOutlined />}>Upload Logo</Button>
                                            </Upload>
                                        </Form.Item>
                                        <Form.Item name="equipmentImages" label="Equipment Images (High-resolution)">
                                            <Upload multiple>
                                                <Button icon={<UploadOutlined />}>Upload Images</Button>
                                            </Upload>
                                        </Form.Item>
                                        <Form.Item name="equipmentContactPerson" label="Contact Person">
                                            <Input placeholder="Full Name" />
                                        </Form.Item>
                                        <Row gutter={16}>
                                            <Col span={12}>
                                                <Form.Item name="equipmentContactEmail" label="Contact Email">
                                                    <Input placeholder="email@example.com" />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item name="equipmentContactPhone" label="Contact Phone">
                                                    <Input placeholder="Phone Number" />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                        <Form.Item name="stabilityCertificate" label="Structure Stability Certificate Required">
                                            <Radio.Group>
                                                <Radio value="yes">Yes</Radio>
                                                <Radio value="no">No</Radio>
                                            </Radio.Group>
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '9',
                                label: 'Form 9: Stall Design',
                                children: (
                                    <>
                                        <Title level={5}>Bare Space and Stall Design</Title>
                                        <Paragraph type="secondary">
                                            Upload your stall design (PPT, PDF, or Image files)
                                        </Paragraph>
                                        <Form.Item name="stallDesign" label="Stall Design Upload">
                                            <Upload>
                                                <Button icon={<UploadOutlined />}>Upload Stall Design</Button>
                                            </Upload>
                                        </Form.Item>
                                        <Form.Item name="stallNotes" label="Additional Notes">
                                            <TextArea rows={4} placeholder="Special requirements or notes about stall design..." />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '10',
                                label: 'Form 10: Contractor',
                                children: (
                                    <>
                                        <Title level={5}>Booth Contractor Details</Title>
                                        <Paragraph type="secondary">
                                            For Bare Space exhibitors - Contractor Information
                                        </Paragraph>
                                        <Form.Item name="contractorName" label="Contractor Name">
                                            <Input placeholder="Contractor/Company Name" />
                                        </Form.Item>
                                        <Form.Item name="contractorEmail" label="Contractor Email">
                                            <Input placeholder="contractor@example.com" />
                                        </Form.Item>
                                        <Form.Item name="contractorPhone" label="Contractor Phone">
                                            <Input placeholder="Phone Number" />
                                        </Form.Item>
                                        <Form.Item name="contractorMessage" label="Message (Optional)">
                                            <TextArea rows={3} placeholder="Any special instructions..." />
                                        </Form.Item>
                                        <Form.Item name="contractorDesign" label="Upload Stall Design (PPT/PDF)">
                                            <Upload>
                                                <Button icon={<UploadOutlined />}>Upload Design</Button>
                                            </Upload>
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '11',
                                label: 'Form 11: Undertaking',
                                children: (
                                    <>
                                        <Title level={5}>Undertaking Form</Title>
                                        <Card style={{ backgroundColor: '#f9fafb', marginBottom: 16 }}>
                                            <Paragraph>
                                                <strong>Dear Sir/Madam,</strong>
                                            </Paragraph>
                                            <Paragraph>
                                                I/We the undersigned, hereby declare that I/We have read and understood the Rules and
                                                Regulations of participation in the Exhibitor Contract and that I/We agree to abide by
                                                the said Rules and Regulations without reservation.
                                            </Paragraph>
                                            <Paragraph>
                                                I/We further declare that I/We indemnify Steel Construction Expo against payment of
                                                taxes, penalties, charges, levies, octroi, cess import duties, etc. or any other
                                                statutory payments which Steel Construction Expo may be called upon to pay on my/our
                                                behalf now or in the near future.
                                            </Paragraph>
                                        </Card>
                                        <Form.Item
                                            name="undertakingAccepted"
                                            valuePropName="checked"
                                            rules={[{ required: true, message: 'You must accept the undertaking' }]}
                                        >
                                            <Checkbox>I accept the above terms and conditions</Checkbox>
                                        </Form.Item>
                                        <Form.Item name="undertakingSignature" label="Authorized Signatory Name">
                                            <Input placeholder="Full Name" />
                                        </Form.Item>
                                        <Form.Item name="undertakingDate" label="Date">
                                            <Input type="date" />
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '12',
                                label: 'Form 12: Participation',
                                children: (
                                    <>
                                        <Title level={5}>Participation Letter</Title>
                                        <Paragraph type="secondary">
                                            Download your participation certificate
                                        </Paragraph>
                                        <Card style={{ textAlign: 'center', padding: 40 }}>
                                            <Button
                                                type="primary"
                                                icon={<DownloadOutlined />}
                                                size="large"
                                            >
                                                Download Participation Certificate
                                            </Button>
                                            <Paragraph type="secondary" style={{ marginTop: 16 }}>
                                                This certificate will be available after approval
                                            </Paragraph>
                                        </Card>
                                    </>
                                ),
                            },
                            {
                                key: '13',
                                label: 'Form 13: Advertisement',
                                children: (
                                    <>
                                        <Title level={5}>Advertisement Undertaking</Title>
                                        <Paragraph type="secondary">
                                            Get advertised on Expo Collaterals
                                        </Paragraph>
                                        <Form.Item name="advertisementInterest" label="Interested in Advertisement">
                                            <Radio.Group>
                                                <Radio value="yes">Yes</Radio>
                                                <Radio value="no">No</Radio>
                                            </Radio.Group>
                                        </Form.Item>
                                        <Form.Item name="advertisementType" label="Advertisement Type">
                                            <Checkbox.Group style={{ width: '100%' }}>
                                                <Row>
                                                    <Col span={12}><Checkbox value="brochure">Event Brochure</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="website">Website Banner</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="email">Email Campaign</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="social">Social Media</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="signage">Event Signage</Checkbox></Col>
                                                    <Col span={12}><Checkbox value="program">Event Program</Checkbox></Col>
                                                </Row>
                                            </Checkbox.Group>
                                        </Form.Item>
                                        <Form.Item name="advertisementLogo" label="Upload Logo for Advertisement">
                                            <Upload>
                                                <Button icon={<UploadOutlined />}>Upload High-Res Logo</Button>
                                            </Upload>
                                        </Form.Item>
                                    </>
                                ),
                            },
                            {
                                key: '14',
                                label: 'Form 14: Sponsorship',
                                children: (
                                    <>
                                        <Title level={5}>Sponsorship Form</Title>
                                        <Paragraph type="secondary">
                                            Interested in becoming a sponsor?
                                        </Paragraph>
                                        <Form.Item name="sponsorshipInterest" label="Interested in Sponsorship">
                                            <Radio.Group>
                                                <Radio value="yes">Yes</Radio>
                                                <Radio value="no">No</Radio>
                                            </Radio.Group>
                                        </Form.Item>
                                        <Form.Item name="industry" label="Sponsorship Tier">
                                            <Select placeholder="Select sponsorship tier">
                                                <Option value="platinum">Platinum Sponsor</Option>
                                                <Option value="gold">Gold Sponsor</Option>
                                                <Option value="silver">Silver Sponsor</Option>
                                                <Option value="bronze">Bronze Sponsor</Option>
                                            </Select>
                                        </Form.Item>
                                        <Form.Item name="sponsorshipBudget" label="Estimated Budget">
                                            <InputNumber
                                                style={{ width: '100%' }}
                                                min={0}
                                                formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                                placeholder="50000"
                                            />
                                        </Form.Item>
                                        <Form.Item name="sponsorshipRequirements" label="Sponsorship Requirements">
                                            <TextArea rows={4} placeholder="What are your expectations as a sponsor..." />
                                        </Form.Item>
                                    </>
                                ),
                            },
                        ]}
                    />
                </Form>
            </Modal>
        </div>
    );
};

export default ExhibitorManagement;
