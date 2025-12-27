import React, { useState } from 'react';
import {
    Card,
    Row,
    Col,
    Typography,
    Button,
    Table,
    Tag,
    Space,
    Modal,
    Form,
    Input,
    Select,
    message,
    Descriptions,
    DatePicker,
    Statistic,
    Tabs,
    Rate,
    Badge
} from 'antd';
import {
    UserAddOutlined,
    PhoneOutlined,
    MailOutlined,
    EnvironmentOutlined,
    StarOutlined,
    EditOutlined,
    DeleteOutlined,
    EyeOutlined,
    FilterOutlined,
    FileExcelOutlined,
    UsergroupAddOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    FireOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;


const LeadManagement = () => {
    const [leads, setLeads] = useState([
        {
            id: '1',
            visitorName: 'Rajesh Kumar',
            visitorEmail: 'rajesh.k@techcorp.com',
            visitorPhone: '+91 98765 43210',
            company: 'Tech Corp India',
            designation: 'CEO',
            interest: 'high',
            status: 'qualified',
            source: 'booth',
            notes: 'Very interested in our premium products. Wants a demo next week.',
            followUpDate: '2024-01-25',
            capturedAt: '2024-01-18',
            lastContact: '2024-01-19'
        },
        {
            id: '2',
            visitorName: 'Priya Sharma',
            visitorEmail: 'priya.sharma@innovate.in',
            visitorPhone: '+91 87654 32109',
            company: 'Innovate Solutions',
            designation: 'Purchase Manager',
            interest: 'high',
            status: 'contacted',
            source: 'demo',
            notes: 'Attended our product demo. Looking for bulk pricing.',
            followUpDate: '2024-01-22',
            capturedAt: '2024-01-17',
            lastContact: '2024-01-18'
        },
        {
            id: '3',
            visitorName: 'Amit Patel',
            visitorEmail: 'amit.p@enterprise.com',
            visitorPhone: '+91 76543 21098',
            company: 'Enterprise Systems',
            designation: 'CTO',
            interest: 'medium',
            status: 'new',
            source: 'scan',
            notes: 'Scanned badge at booth. Interested in technical specifications.',
            capturedAt: '2024-01-19'
        },
        {
            id: '4',
            visitorName: 'Sneha Reddy',
            visitorEmail: 'sneha.reddy@globaltech.in',
            visitorPhone: '+91 65432 10987',
            company: 'Global Tech',
            designation: 'Product Manager',
            interest: 'high',
            status: 'converted',
            source: 'presentation',
            notes: 'Converted to customer. Placed order for 50 units.',
            followUpDate: '2024-02-01',
            capturedAt: '2024-01-15',
            lastContact: '2024-01-18'
        },
        {
            id: '5',
            visitorName: 'Vikram Singh',
            visitorEmail: 'vikram.s@startupinc.com',
            visitorPhone: '+91 54321 09876',
            company: 'Startup Inc',
            designation: 'Founder',
            interest: 'medium',
            status: 'contacted',
            source: 'networking',
            notes: 'Met during networking session. Interested in partnership opportunities.',
            followUpDate: '2024-01-23',
            capturedAt: '2024-01-16',
            lastContact: '2024-01-17'
        },
        {
            id: '6',
            visitorName: 'Anita Desai',
            visitorEmail: 'anita.d@solutions.co.in',
            visitorPhone: '+91 43210 98765',
            company: 'Business Solutions',
            designation: 'VP Sales',
            interest: 'low',
            status: 'lost',
            source: 'booth',
            notes: 'Not interested at this time. Budget constraints.',
            capturedAt: '2024-01-14',
            lastContact: '2024-01-15'
        }
    ]);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedLead, setSelectedLead] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterInterest, setFilterInterest] = useState('all');

    // Statistics
    const stats = {
        total: leads.length,
        new: leads.filter(l => l.status === 'new').length,
        contacted: leads.filter(l => l.status === 'contacted').length,
        qualified: leads.filter(l => l.status === 'qualified').length,
        converted: leads.filter(l => l.status === 'converted').length,
        high: leads.filter(l => l.interest === 'high').length,
        conversionRate: leads.length > 0 ? ((leads.filter(l => l.status === 'converted').length / leads.length) * 100).toFixed(1) : '0'
    };

    const interestColors = {
        high: 'red',
        medium: 'orange',
        low: 'default'
    };

    const statusColors = {
        new: 'blue',
        contacted: 'cyan',
        qualified: 'purple',
        converted: 'green',
        lost: 'default'
    };

    const handleAddLead = () => {
        setSelectedLead(null);
        form.resetFields();
        setIsModalVisible(true);
    };

    const handleEditLead = (lead) => {
        setSelectedLead(lead);
        form.setFieldsValue({
            ...lead,
            followUpDate: lead.followUpDate ? dayjs(lead.followUpDate) : undefined
        });
        setIsModalVisible(true);
    };

    const handleViewLead = (lead) => {
        setSelectedLead(lead);
        setIsDetailModalVisible(true);
    };

    const handleDeleteLead = (leadId) => {
        Modal.confirm({
            title: 'Delete Lead',
            content: 'Are you sure you want to delete this lead?',
            okText: 'Yes, Delete',
            okType: 'danger',
            cancelText: 'Cancel',
            onOk: () => {
                setLeads(leads.filter(l => l.id !== leadId));
                message.success('Lead deleted successfully');
            }
        });
    };

    const handleSubmit = () => {
        form.validateFields().then(values => {
            if (selectedLead) {
                // Update existing lead
                setLeads(leads.map(l =>
                    l.id === selectedLead.id
                        ? {
                            ...l,
                            ...values,
                            followUpDate: values.followUpDate?.format('YYYY-MM-DD')
                        }
                        : l
                ));
                message.success('Lead updated successfully');
            } else {
                // Add new lead
                const newLead = {
                    id: String(Date.now()),
                    ...values,
                    capturedAt: dayjs().format('YYYY-MM-DD'),
                    followUpDate: values.followUpDate?.format('YYYY-MM-DD')
                };
                setLeads([newLead, ...leads]);
                message.success('Lead added successfully');
            }
            setIsModalVisible(false);
            form.resetFields();
        });
    };

    const filteredLeads = leads.filter(lead => {
        if (filterStatus !== 'all' && lead.status !== filterStatus) return false;
        if (filterInterest !== 'all' && lead.interest !== filterInterest) return false;
        return true;
    });

    const columns = [
        {
            title: 'Visitor Name',
            dataIndex: 'visitorName',
            key: 'visitorName',
            render: (text, record) => (
                <Space>
                    <Text strong>{text}</Text>
                    {record.interest === 'high' && <FireOutlined style={{ color: '#ff4d4f' }} />}
                </Space>
            ),
            sorter: (a, b) => a.visitorName.localeCompare(b.visitorName)
        },
        {
            title: 'Company',
            dataIndex: 'company',
            key: 'company',
            sorter: (a, b) => a.company.localeCompare(b.company)
        },
        {
            title: 'Contact',
            key: 'contact',
            render: (_, record) => (
                <Space direction="vertical" size="small">
                    <Text><MailOutlined /> {record.visitorEmail}</Text>
                    <Text><PhoneOutlined /> {record.visitorPhone}</Text>
                </Space>
            )
        },
        {
            title: 'Interest Level',
            dataIndex: 'interest',
            key: 'interest',
            render: (interest) => (
                <Tag color={interestColors[interest]}>
                    {interest.toUpperCase()}
                </Tag>
            ),
            filters: [
                { text: 'High', value: 'high' },
                { text: 'Medium', value: 'medium' },
                { text: 'Low', value: 'low' }
            ],
            onFilter: (value, record) => record.interest === value
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={statusColors[status]}>
                    {status.replace('_', ' ').toUpperCase()}
                </Tag>
            ),
            filters: [
                { text: 'New', value: 'new' },
                { text: 'Contacted', value: 'contacted' },
                { text: 'Qualified', value: 'qualified' },
                { text: 'Converted', value: 'converted' },
                { text: 'Lost', value: 'lost' }
            ],
            onFilter: (value, record) => record.status === value
        },
        {
            title: 'Source',
            dataIndex: 'source',
            key: 'source',
            render: (source) => (
                <Tag>{source.toUpperCase()}</Tag>
            )
        },
        {
            title: 'Captured Date',
            dataIndex: 'capturedAt',
            key: 'capturedAt',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
            sorter: (a, b) => dayjs(a.capturedAt).unix() - dayjs(b.capturedAt).unix()
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        icon={<EyeOutlined />}
                        size="small"
                        onClick={() => handleViewLead(record)}
                    />
                    <Button
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => handleEditLead(record)}
                    />
                    <Button
                        icon={<DeleteOutlined />}
                        danger
                        size="small"
                        onClick={() => handleDeleteLead(record.id)}
                    />
                </Space>
            )
        }
    ];

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>Lead Management</Title>
                <Text type="secondary">Capture and manage visitor leads from the event</Text>
            </div>

            {/* Statistics Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={8} md={6}>
                    <Card>
                        <Statistic
                            title="Total Leads"
                            value={stats.total}
                            prefix={<UsergroupAddOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} md={6}>
                    <Card>
                        <Statistic
                            title="New Leads"
                            value={stats.new}
                            prefix={<ClockCircleOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} md={6}>
                    <Card>
                        <Statistic
                            title="High Interest"
                            value={stats.high}
                            prefix={<FireOutlined />}
                            valueStyle={{ color: '#ff4d4f' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} md={6}>
                    <Card>
                        <Statistic
                            title="Converted"
                            value={stats.converted}
                            prefix={<CheckCircleOutlined />}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Filters and Actions */}
            <Card style={{ marginBottom: 24 }}>
                <Row gutter={[16, 16]} justify="space-between" align="middle">
                    <Col xs={24} sm={12} md={6}>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text strong>Filter by Status</Text>
                            <Select
                                value={filterStatus}
                                onChange={setFilterStatus}
                                style={{ width: '100%' }}
                            >
                                <Option value="all">All Status</Option>
                                <Option value="new">New</Option>
                                <Option value="contacted">Contacted</Option>
                                <Option value="qualified">Qualified</Option>
                                <Option value="converted">Converted</Option>
                                <Option value="lost">Lost</Option>
                            </Select>
                        </Space>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text strong>Filter by Interest</Text>
                            <Select
                                value={filterInterest}
                                onChange={setFilterInterest}
                                style={{ width: '100%' }}
                            >
                                <Option value="all">All Interest</Option>
                                <Option value="high">High</Option>
                                <Option value="medium">Medium</Option>
                                <Option value="low">Low</Option>
                            </Select>
                        </Space>
                    </Col>
                    <Col xs={24} sm={24} md={12} style={{ textAlign: 'right' }}>
                        <Space>
                            <Button icon={<FileExcelOutlined />}>Export to Excel</Button>
                            <Button
                                type="primary"
                                icon={<UserAddOutlined />}
                                onClick={handleAddLead}
                            >
                                Add New Lead
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Card>

            {/* Leads Table */}
            <Card>
                <Table
                    columns={columns}
                    dataSource={filteredLeads}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Total ${total} leads`
                    }}
                />
            </Card>

            {/* Add/Edit Lead Modal */}
            <Modal
                title={selectedLead ? 'Edit Lead' : 'Add New Lead'}
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onOk={handleSubmit}
                width={700}
                okText={selectedLead ? 'Update' : 'Add Lead'}
            >
                <Form form={form} layout="vertical">
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="visitorName"
                                label="Visitor Name"
                                rules={[{ required: true, message: 'Please enter visitor name' }]}
                            >
                                <Input placeholder="Enter visitor name" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="company"
                                label="Company"
                                rules={[{ required: true, message: 'Please enter company name' }]}
                            >
                                <Input placeholder="Enter company name" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="visitorEmail"
                                label="Email"
                                rules={[
                                    { required: true, message: 'Please enter email' },
                                    { type: 'email', message: 'Please enter valid email' }
                                ]}
                            >
                                <Input placeholder="email@company.com" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="visitorPhone"
                                label="Phone"
                                rules={[{ required: true, message: 'Please enter phone number' }]}
                            >
                                <Input placeholder="+91 XXXXX XXXXX" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="designation"
                                label="Designation"
                                rules={[{ required: true, message: 'Please enter designation' }]}
                            >
                                <Input placeholder="Enter designation" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="source"
                                label="Lead Source"
                                rules={[{ required: true, message: 'Please select source' }]}
                            >
                                <Select placeholder="Select source">
                                    <Option value="booth">Booth Visit</Option>
                                    <Option value="demo">Product Demo</Option>
                                    <Option value="presentation">Presentation</Option>
                                    <Option value="networking">Networking</Option>
                                    <Option value="scan">Badge Scan</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                name="interest"
                                label="Interest Level"
                                rules={[{ required: true, message: 'Please select interest level' }]}
                            >
                                <Select placeholder="Select interest level">
                                    <Option value="high">High</Option>
                                    <Option value="medium">Medium</Option>
                                    <Option value="low">Low</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="status"
                                label="Status"
                                rules={[{ required: true, message: 'Please select status' }]}
                            >
                                <Select placeholder="Select status">
                                    <Option value="new">New</Option>
                                    <Option value="contacted">Contacted</Option>
                                    <Option value="qualified">Qualified</Option>
                                    <Option value="converted">Converted</Option>
                                    <Option value="lost">Lost</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="followUpDate" label="Follow-up Date">
                        <DatePicker style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item name="notes" label="Notes">
                        <TextArea rows={4} placeholder="Add any notes or comments" />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Lead Detail Modal */}
            <Modal
                title="Lead Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={[
                    <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
                        Close
                    </Button>,
                    <Button
                        key="edit"
                        type="primary"
                        icon={<EditOutlined />}
                        onClick={() => {
                            setIsDetailModalVisible(false);
                            if (selectedLead) {
                                handleEditLead(selectedLead);
                            }
                        }}
                    >
                        Edit Lead
                    </Button>
                ]}
                width={700}
            >
                {selectedLead && (
                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Visitor Name" span={2}>
                                <Text strong>{selectedLead.visitorName}</Text>
                            </Descriptions.Item>
                            <Descriptions.Item label="Company">
                                {selectedLead.company}
                            </Descriptions.Item>
                            <Descriptions.Item label="Designation">
                                {selectedLead.designation}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                <MailOutlined /> {selectedLead.visitorEmail}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                <PhoneOutlined /> {selectedLead.visitorPhone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Interest Level">
                                <Tag color={interestColors[selectedLead.interest]}>
                                    {selectedLead.interest.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color={statusColors[selectedLead.status]}>
                                    {selectedLead.status.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Source">
                                <Tag>{selectedLead.source.toUpperCase()}</Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Captured Date">
                                {dayjs(selectedLead.capturedAt).format('DD MMM YYYY')}
                            </Descriptions.Item>
                            {selectedLead.followUpDate && (
                                <Descriptions.Item label="Follow-up Date" span={2}>
                                    {dayjs(selectedLead.followUpDate).format('DD MMM YYYY')}
                                </Descriptions.Item>
                            )}
                            {selectedLead.lastContact && (
                                <Descriptions.Item label="Last Contact" span={2}>
                                    {dayjs(selectedLead.lastContact).format('DD MMM YYYY')}
                                </Descriptions.Item>
                            )}
                            <Descriptions.Item label="Notes" span={2}>
                                {selectedLead.notes}
                            </Descriptions.Item>
                        </Descriptions>
                    </Space>
                )}
            </Modal>
        </div>
    );
};

export default LeadManagement;
