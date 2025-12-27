import React, { useState, useRef } from 'react';
import { Card, Row, Col, Button, Select, Input, Space, Typography, Divider, Radio, ColorPicker, Slider, message, Table, Tag, Modal, Avatar, Switch, Form } from 'antd';
import { PrinterOutlined, DownloadOutlined, UserOutlined, EyeOutlined, QrcodeOutlined, IdcardOutlined, CheckCircleOutlined, BgColorsOutlined, FontSizeOutlined, PlusOutlined } from '@ant-design/icons';
import { mockVisitors, mockExhibitors, mockSpeakers } from '@/data/mockData';

const { Title, Text } = Typography;
const { Option } = Select;


const BadgePrinting = () => {
    const [selectedType, setSelectedType] = useState('visitor');
    const [selectedItems, setSelectedItems] = useState([]);
    const [previewItem, setPreviewItem] = useState(null);
    const [isPreviewVisible, setIsPreviewVisible] = useState(false);
    const [isPrintModalVisible, setIsPrintModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [customBadges, setCustomBadges] = useState([]);
    const [form] = Form.useForm();
    const badgeRef = useRef(null);

    const [badgeDesign, setBadgeDesign] = useState({
        backgroundColor: '#ffffff',
        textColor: '#1f2937',
        accentColor: '#f97316',
        fontSize: 16,
        showQR: true,
        showPhoto: true,
        showCompany: true,
        template: 'standard',
    });

    // Convert data to badge print items
    const getBadgeItems = () => {
        const systemBadges = (() => {
            switch (selectedType) {
                case 'visitor':
                    return mockVisitors
                        .filter(v => v.registrationStatus === 'approved')
                        .map(v => ({
                            id: v.id,
                            name: v.name,
                            role: 'Visitor',
                            organization: v.organization,
                            email: v.email,
                            type: 'visitor',
                            printed: false,
                        }));
                case 'exhibitor':
                    return mockExhibitors
                        .filter(e => e.status === 'approved')
                        .map(e => ({
                            id: e.id,
                            name: e.contactPerson,
                            role: 'Exhibitor',
                            organization: e.companyName,
                            email: e.email,
                            type: 'exhibitor',
                            printed: false,
                        }));
                case 'speaker':
                    return mockSpeakers
                        .filter(s => s.status === 'confirmed')
                        .map(s => ({
                            id: s.id,
                            name: s.name,
                            role: 'Speaker',
                            organization: 'Speaker',
                            email: s.email,
                            type: 'speaker',
                            printed: false,
                        }));
                default:
                    return [];
            }
        })();

        // Merge with custom badges
        const filteredCustomBadges = customBadges.filter(badge => badge.type === selectedType);
        return [...systemBadges, ...filteredCustomBadges];
    };

    const badgeItems = getBadgeItems();

    // Statistics
    const stats = {
        total: badgeItems.length,
        selected: selectedItems.length,
        visitors: mockVisitors.filter(v => v.registrationStatus === 'approved').length + customBadges.filter(b => b.type === 'visitor').length,
        exhibitors: mockExhibitors.filter(e => e.status === 'approved').length + customBadges.filter(b => b.type === 'exhibitor').length,
        speakers: mockSpeakers.filter(s => s.status === 'confirmed').length + customBadges.filter(b => b.type === 'speaker').length,
    };

    // Template presets
    const applyTemplate = (template) => {
        const templates = {
            standard: {
                backgroundColor: '#ffffff',
                textColor: '#1f2937',
                accentColor: '#f97316',
                fontSize: 16,
                showQR: true,
                showPhoto: true,
                showCompany: true,
                template: 'standard',
            },
            vip: {
                backgroundColor: '#1f2937',
                textColor: '#ffffff',
                accentColor: '#fbbf24',
                fontSize: 18,
                showQR: true,
                showPhoto: true,
                showCompany: true,
                template: 'vip',
            },
            exhibitor: {
                backgroundColor: '#3b82f6',
                textColor: '#ffffff',
                accentColor: '#60a5fa',
                fontSize: 16,
                showQR: true,
                showPhoto: true,
                showCompany: true,
                template: 'exhibitor',
            },
            speaker: {
                backgroundColor: '#8b5cf6',
                textColor: '#ffffff',
                accentColor: '#a78bfa',
                fontSize: 18,
                showQR: true,
                showPhoto: true,
                showCompany: true,
                template: 'speaker',
            },
        };
        setBadgeDesign(templates[template]);
    };

    // Preview badge
    const previewBadge = (item) => {
        setPreviewItem(item);
        setIsPreviewVisible(true);
    };

    // Print badges
    const handlePrint = () => {
        if (selectedItems.length === 0) {
            message.warning('Please select at least one person to print badges');
            return;
        }
        setIsPrintModalVisible(true);
    };

    // Execute print
    const executePrint = () => {
        message.success(`Printing ${selectedItems.length} badge(s)...`);
        setIsPrintModalVisible(false);
        setSelectedItems([]);
    };

    // Download as PDF
    const downloadPDF = () => {
        message.success('Downloading badges as PDF...');
    };

    // Add custom badge
    const handleAddBadge = () => {
        form.resetFields();
        setIsAddModalVisible(true);
    };

    // Submit custom badge
    const handleSubmitBadge = async () => {
        try {
            const values = await form.validateFields();
            const newBadge = {
                id: `CUSTOM-${Date.now()}`,
                name: values.name,
                role: values.role,
                organization: values.organization,
                email: values.email,
                type: selectedType,
                printed: false,
            };
            setCustomBadges([...customBadges, newBadge]);
            message.success('Custom badge added successfully!');
            setIsAddModalVisible(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // Badge component
    const BadgeCard = ({ item, design }) => (
        <div
            style={{
                width: '350px',
                height: '500px',
                backgroundColor: design.backgroundColor,
                border: `4px solid ${design.accentColor}`,
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Header Strip */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '60px',
                    background: `linear-gradient(135deg, ${design.accentColor} 0%, ${design.accentColor}dd 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Text strong style={{ color: '#ffffff', fontSize: 18, letterSpacing: '2px' }}>
                    INDIA TECH EXPO 2025
                </Text>
            </div>

            {/* Content */}
            <div style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                {/* Photo */}
                {design.showPhoto && (
                    <Avatar
                        size={120}
                        icon={<UserOutlined />}
                        style={{
                            backgroundColor: design.accentColor,
                            border: `4px solid ${design.backgroundColor}`,
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            marginBottom: '20px',
                        }}
                    />
                )}

                {/* Name */}
                <Title
                    level={3}
                    style={{
                        color: design.textColor,
                        margin: '8px 0',
                        textAlign: 'center',
                        fontSize: design.fontSize + 8,
                        fontWeight: 700,
                    }}
                >
                    {item.name}
                </Title>

                {/* Role Badge */}
                <div
                    style={{
                        backgroundColor: design.accentColor,
                        color: '#ffffff',
                        padding: '6px 20px',
                        borderRadius: '20px',
                        fontSize: design.fontSize - 2,
                        fontWeight: 600,
                        marginBottom: '12px',
                    }}
                >
                    {item.role.toUpperCase()}
                </div>

                {/* Company */}
                {design.showCompany && item.organization && (
                    <Text
                        style={{
                            color: design.textColor,
                            fontSize: design.fontSize - 2,
                            textAlign: 'center',
                            marginBottom: '8px',
                            opacity: 0.8,
                        }}
                    >
                        {item.organization}
                    </Text>
                )}

                {/* Email */}
                <Text
                    style={{
                        color: design.textColor,
                        fontSize: design.fontSize - 4,
                        textAlign: 'center',
                        opacity: 0.6,
                        marginBottom: '20px',
                    }}
                >
                    {item.email}
                </Text>

                {/* QR Code */}
                {design.showQR && (
                    <div
                        style={{
                            width: '100px',
                            height: '100px',
                            backgroundColor: '#ffffff',
                            border: `2px solid ${design.accentColor}`,
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginTop: '16px',
                        }}
                    >
                        <QrcodeOutlined style={{ fontSize: 80, color: '#000000' }} />
                    </div>
                )}
            </div>

            {/* Footer */}
            <div
                style={{
                    width: '100%',
                    textAlign: 'center',
                    paddingTop: '16px',
                    borderTop: `2px solid ${design.accentColor}33`,
                }}
            >
                <Text style={{ color: design.textColor, fontSize: 11, opacity: 0.5 }}>
                    ID: {item.id} | Valid: March 15-18, 2025
                </Text>
            </div>
        </div>
    );

    // Table columns
    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space>
                    <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#f97316' }} />
                    <div>
                        <strong>{text}</strong>
                        <div style={{ fontSize: 12, color: '#888' }}>{record.email}</div>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
            render: (role) => {
                const colors = {
                    Visitor: 'blue',
                    Exhibitor: 'green',
                    Speaker: 'purple',
                };
                return <Tag color={colors[role]}>{role}</Tag>;
            },
        },
        {
            title: 'Organization',
            dataIndex: 'organization',
            key: 'organization',
            render: (org) => org || <Text type="secondary">-</Text>,
        },
        {
            title: 'Status',
            key: 'status',
            render: (_, record) => (
                record.printed ? (
                    <Tag icon={<CheckCircleOutlined />} color="success">Printed</Tag>
                ) : (
                    <Tag color="default">Not Printed</Tag>
                )
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Button
                    size="small"
                    icon={<EyeOutlined />}
                    onClick={() => previewBadge(record)}
                >
                    Preview
                </Button>
            ),
        },
    ];

    return (
        <div>
            {/* Header */}
            <Title level={3} style={{ marginBottom: 24 }}>
                <IdcardOutlined style={{ marginRight: 8, color: '#f97316' }} />
                Badge Printing System
            </Title>

            {/* Statistics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#f97316' }}>
                                {stats.total}
                            </Title>
                            <Text type="secondary">Available</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#3b82f6' }}>
                                {stats.selected}
                            </Title>
                            <Text type="secondary">Selected</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#10b981' }}>
                                {stats.visitors}
                            </Title>
                            <Text type="secondary">Visitors</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#8b5cf6' }}>
                                {stats.exhibitors + stats.speakers}
                            </Title>
                            <Text type="secondary">Others</Text>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[24, 24]}>
                {/* Left Panel - Badge Design */}
                <Col xs={24} lg={10}>
                    <Card title="Badge Design Customization">
                        {/* Template Selection */}
                        <div style={{ marginBottom: 20 }}>
                            <Text strong>Template:</Text>
                            <Radio.Group
                                value={badgeDesign.template}
                                onChange={(e) => applyTemplate(e.target.value)}
                                style={{ marginTop: 8, width: '100%' }}
                            >
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    <Radio value="standard">Standard (White)</Radio>
                                    <Radio value="vip">VIP (Dark)</Radio>
                                    <Radio value="exhibitor">Exhibitor (Blue)</Radio>
                                    <Radio value="speaker">Speaker (Purple)</Radio>
                                </Space>
                            </Radio.Group>
                        </div>

                        <Divider />

                        {/* Color Customization */}
                        <div style={{ marginBottom: 16 }}>
                            <Text strong><BgColorsOutlined /> Background Color:</Text>
                            <ColorPicker
                                value={badgeDesign.backgroundColor}
                                onChange={(color) => setBadgeDesign({ ...badgeDesign, backgroundColor: color.toHexString() })}
                                style={{ marginLeft: 16 }}
                            />
                        </div>

                        <div style={{ marginBottom: 16 }}>
                            <Text strong><BgColorsOutlined /> Text Color:</Text>
                            <ColorPicker
                                value={badgeDesign.textColor}
                                onChange={(color) => setBadgeDesign({ ...badgeDesign, textColor: color.toHexString() })}
                                style={{ marginLeft: 16 }}
                            />
                        </div>

                        <div style={{ marginBottom: 16 }}>
                            <Text strong><BgColorsOutlined /> Accent Color:</Text>
                            <ColorPicker
                                value={badgeDesign.accentColor}
                                onChange={(color) => setBadgeDesign({ ...badgeDesign, accentColor: color.toHexString() })}
                                style={{ marginLeft: 16 }}
                            />
                        </div>

                        <Divider />

                        {/* Font Size */}
                        <div style={{ marginBottom: 16 }}>
                            <Text strong><FontSizeOutlined /> Font Size: {badgeDesign.fontSize}px</Text>
                            <Slider
                                min={12}
                                max={24}
                                value={badgeDesign.fontSize}
                                onChange={(value) => setBadgeDesign({ ...badgeDesign, fontSize: value })}
                                style={{ marginTop: 8 }}
                            />
                        </div>

                        <Divider />

                        {/* Options */}
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>Show QR Code</Text>
                                <Switch
                                    checked={badgeDesign.showQR}
                                    onChange={(checked) => setBadgeDesign({ ...badgeDesign, showQR: checked })}
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>Show Photo</Text>
                                <Switch
                                    checked={badgeDesign.showPhoto}
                                    onChange={(checked) => setBadgeDesign({ ...badgeDesign, showPhoto: checked })}
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>Show Company</Text>
                                <Switch
                                    checked={badgeDesign.showCompany}
                                    onChange={(checked) => setBadgeDesign({ ...badgeDesign, showCompany: checked })}
                                />
                            </div>
                        </Space>

                        <Divider />

                        {/* Live Preview */}
                        <div style={{ marginTop: 20 }}>
                            <Text strong>Live Preview:</Text>
                            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center', transform: 'scale(0.6)', transformOrigin: 'top center' }}>
                                <BadgeCard
                                    item={{
                                        id: 'PREVIEW',
                                        name: 'John Doe',
                                        role: 'Visitor',
                                        organization: 'Sample Company',
                                        email: 'john@example.com',
                                        type: 'visitor',
                                        printed: false,
                                    }}
                                    design={badgeDesign}
                                />
                            </div>
                        </div>
                    </Card>
                </Col>

                {/* Right Panel - Selection & Printing */}
                <Col xs={24} lg={14}>
                    <Card
                        title="Select People for Badge Printing"
                        extra={
                            <Space wrap>
                                <Select
                                    value={selectedType}
                                    onChange={setSelectedType}
                                    style={{ width: 150 }}
                                >
                                    <Option value="visitor">Visitors</Option>
                                    <Option value="exhibitor">Exhibitors</Option>
                                    <Option value="speaker">Speakers</Option>
                                    <Option value="vendor">Vendors</Option>
                                    <Option value="sponsor">Sponsors</Option>
                                    <Option value="staff">Staff</Option>
                                    <Option value="volunteer">Volunteers</Option>
                                    <Option value="vip">VIP</Option>

                                </Select>
                                <Button
                                    icon={<PlusOutlined />}
                                    onClick={handleAddBadge}
                                >
                                    Add Custom Badge
                                </Button>
                                <Button
                                    type="primary"
                                    icon={<PrinterOutlined />}
                                    onClick={handlePrint}
                                    disabled={selectedItems.length === 0}
                                >
                                    Print Selected ({selectedItems.length})
                                </Button>
                                <Button
                                    icon={<DownloadOutlined />}
                                    onClick={downloadPDF}
                                    disabled={selectedItems.length === 0}
                                >
                                    Download PDF
                                </Button>
                            </Space>
                        }
                    >
                        <Table
                            dataSource={badgeItems}
                            columns={columns}
                            rowKey="id"
                            rowSelection={{
                                selectedRowKeys: selectedItems,
                                onChange: (keys) => setSelectedItems(keys),
                            }}
                            pagination={{ pageSize: 10 }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Preview Modal */}
            <Modal
                title="Badge Preview"
                open={isPreviewVisible}
                onCancel={() => setIsPreviewVisible(false)}
                footer={[
                    <Button key="close" onClick={() => setIsPreviewVisible(false)}>
                        Close
                    </Button>,
                    <Button
                        key="print"
                        type="primary"
                        icon={<PrinterOutlined />}
                        onClick={() => {
                            if (previewItem) {
                                setSelectedItems([previewItem.id]);
                                handlePrint();
                                setIsPreviewVisible(false);
                            }
                        }}
                    >
                        Print This Badge
                    </Button>,
                ]}
                width={500}
            >
                {previewItem && (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 0' }}>
                        <div style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}>
                            <BadgeCard item={previewItem} design={badgeDesign} />
                        </div>
                    </div>
                )}
            </Modal>

            {/* Print Confirmation Modal */}
            <Modal
                title="Confirm Print"
                open={isPrintModalVisible}
                onOk={executePrint}
                onCancel={() => setIsPrintModalVisible(false)}
                okText="Print Now"
                okButtonProps={{ icon: <PrinterOutlined /> }}
            >
                <Space direction="vertical" style={{ width: '100%' }}>
                    <Text>You are about to print <strong>{selectedItems.length}</strong> badge(s).</Text>
                    <Text type="secondary">Please ensure your printer is ready and has enough supplies.</Text>
                    <Divider />
                    <Text strong>Print Settings:</Text>
                    <Text>• Paper Size: A4</Text>
                    <Text>• Orientation: Portrait</Text>
                    <Text>• Quality: High</Text>
                    <Text>• Color: Full Color</Text>
                </Space>
            </Modal>

            {/* Add Custom Badge Modal */}
            <Modal
                title="Add Custom Badge"
                open={isAddModalVisible}
                onOk={handleSubmitBadge}
                onCancel={() => {
                    setIsAddModalVisible(false);
                    form.resetFields();
                }}
                okText="Add Badge"
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                    style={{ marginTop: 20 }}
                >
                    <Form.Item
                        name="name"
                        label="Full Name"
                        rules={[{ required: true, message: 'Please enter full name' }]}
                    >
                        <Input placeholder="e.g., John Doe" prefix={<UserOutlined />} />
                    </Form.Item>

                    <Form.Item
                        name="role"
                        label="Role/Designation"
                        rules={[{ required: true, message: 'Please enter role' }]}
                    >
                        <Input placeholder="e.g., Guest, VIP, Staff, Volunteer" />
                    </Form.Item>

                    <Form.Item
                        name="organization"
                        label="Organization/Company"
                    >
                        <Input placeholder="Optional" />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        label="Email Address"
                        rules={[
                            { required: true, message: 'Please enter email' },
                            { type: 'email', message: 'Please enter valid email' }
                        ]}
                    >
                        <Input placeholder="e.g., john@example.com" />
                    </Form.Item>

                    <div style={{ padding: 12, backgroundColor: '#f0f9ff', borderRadius: 8, border: '1px solid #bae6fd' }}>
                        <Text type="secondary">
                            <strong>Badge Type:</strong> {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}
                        </Text>
                        <br />
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            This badge will be added to the {selectedType} list.
                        </Text>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default BadgePrinting;
