import React, { useState } from 'react';
import {
    Card,
    Row,
    Col,
    Typography,
    Button,
    Tag,
    Space,
    Table,
    Modal,
    Descriptions,
    Timeline,
    Divider,
    Badge,
    Statistic,
    Progress,
    message,
    Tabs,
    Upload,
    Input,
    Form
} from 'antd';
import {
    FileTextOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    CalendarOutlined,
    EnvironmentOutlined,
    UserOutlined,
    PhoneOutlined,
    MailOutlined,
    UploadOutlined,
    FileOutlined,
    DownloadOutlined,
    EditOutlined,
    CheckOutlined,
    ToolOutlined,
    EyeOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

/* Assignment type definition removed for JS compatibility */

const VendorAssignments = () => {
    const [assignments, setAssignments] = useState([
        {
            id: 'VND-001',
            title: 'Main Hall Stage Setup',
            type: 'setup',
            description: 'Setup main stage with backdrop, podium, and audio-visual equipment for keynote sessions',
            status: 'in-progress',
            priority: 'high',
            assignedDate: '2024-01-15',
            dueDate: '2024-01-20',
            startTime: '06:00 AM',
            endTime: '10:00 AM',
            location: 'Main Hall A',
            contactPerson: 'Rajesh Kumar',
            contactPhone: '+91 98765 43210',
            contactEmail: 'rajesh.k@event.com',
            requirements: [
                'Stage dimensions: 20m x 10m',
                'LED backdrop with event branding',
                'Professional audio system',
                'Wireless microphones (4 units)',
                'Podium with integrated display',
                'Stage lighting setup'
            ],
            deliverables: [
                'Complete stage setup',
                'Sound check completed',
                'Lighting test completed',
                'Safety inspection certificate'
            ],
            progress: 60,
            notes: 'Stage construction 60% complete. Lighting installation pending.',
            documents: ['Stage_Layout.pdf', 'Audio_Specs.pdf']
        },
        {
            id: 'VND-002',
            title: 'Exhibition Hall Decoration',
            type: 'decoration',
            description: 'Complete decoration of exhibition hall including booth areas, entrance, and common spaces',
            status: 'pending',
            priority: 'medium',
            assignedDate: '2024-01-16',
            dueDate: '2024-01-22',
            startTime: '08:00 AM',
            endTime: '06:00 PM',
            location: 'Exhibition Hall B',
            contactPerson: 'Priya Sharma',
            contactPhone: '+91 87654 32109',
            contactEmail: 'priya.s@event.com',
            requirements: [
                'Theme: Modern Tech',
                'Color scheme: Blue and White',
                'Entrance archway with LED lighting',
                'Booth backdrop banners (50 units)',
                'Hanging decorations',
                'Floral arrangements at key points'
            ],
            deliverables: [
                'Complete decoration setup',
                'Photo documentation',
                'Material invoice',
                'Post-event cleanup plan'
            ],
            progress: 0,
            documents: ['Theme_Guide.pdf', 'Layout_Plan.pdf']
        },
        {
            id: 'VND-003',
            title: 'Catering Service - Day 1',
            type: 'catering',
            description: 'Provide catering services for lunch and refreshments for 500 attendees',
            status: 'completed',
            priority: 'high',
            assignedDate: '2024-01-10',
            dueDate: '2024-01-18',
            startTime: '10:00 AM',
            endTime: '04:00 PM',
            location: 'Dining Area',
            contactPerson: 'Amit Patel',
            contactPhone: '+91 76543 21098',
            contactEmail: 'amit.p@event.com',
            requirements: [
                'Lunch for 500 people',
                'Tea/Coffee breaks (Morning & Evening)',
                'Vegetarian options: 60%',
                'Non-vegetarian options: 40%',
                'Special dietary requirements handled',
                'Serve ware and cutlery included'
            ],
            deliverables: [
                'Menu approval',
                'Food quality certificate',
                'Service completion report',
                'Feedback collection'
            ],
            progress: 100,
            notes: 'Successfully completed. Received excellent feedback from attendees.',
            documents: ['Menu_Approved.pdf', 'Food_Safety_Certificate.pdf', 'Completion_Report.pdf']
        },
        {
            id: 'VND-004',
            title: 'AV Equipment Management',
            type: 'av',
            description: 'Manage audio-visual equipment for all conference rooms throughout the event',
            status: 'in-progress',
            priority: 'high',
            assignedDate: '2024-01-14',
            dueDate: '2024-01-25',
            startTime: '07:00 AM',
            endTime: '07:00 PM',
            location: 'All Conference Rooms',
            contactPerson: 'Sneha Reddy',
            contactPhone: '+91 65432 10987',
            contactEmail: 'sneha.r@event.com',
            requirements: [
                'Projectors and screens (10 rooms)',
                'Wireless presentation systems',
                'Audio systems with mics',
                'Recording equipment',
                'Technical support staff (3 persons)',
                'Backup equipment standby'
            ],
            deliverables: [
                'Equipment installation',
                'Testing and commissioning',
                'On-site technical support',
                'Daily maintenance report',
                'Equipment retrieval plan'
            ],
            progress: 45,
            notes: 'Equipment installed in 5 rooms. Testing in progress.',
            documents: ['Equipment_List.pdf', 'Technical_Specs.pdf']
        },
        {
            id: 'VND-005',
            title: 'Logistics & Material Handling',
            type: 'logistics',
            description: 'Handle logistics for exhibitor materials, booth setup materials, and event supplies',
            status: 'on-hold',
            priority: 'medium',
            assignedDate: '2024-01-17',
            dueDate: '2024-01-23',
            startTime: '06:00 AM',
            endTime: '08:00 PM',
            location: 'Loading Bay & Storage',
            contactPerson: 'Vikram Singh',
            contactPhone: '+91 54321 09876',
            contactEmail: 'vikram.s@event.com',
            requirements: [
                'Loading/unloading crew (6 persons)',
                'Forklifts and trolleys',
                'Secure storage area',
                'Material tracking system',
                'Delivery scheduling',
                'Safety equipment'
            ],
            deliverables: [
                'Material receipt documentation',
                'Storage inventory',
                'Delivery confirmation',
                'Damage/loss report (if any)',
                'Final clearance certificate'
            ],
            progress: 15,
            notes: 'Waiting for storage area access approval.',
            documents: ['Logistics_Plan.pdf']
        }
    ]);

    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
    const [form] = Form.useForm();

    const statusColors = {
        pending: 'orange',
        'in-progress': 'blue',
        completed: 'green',
        'on-hold': 'red'
    };

    const priorityColors = {
        high: 'red',
        medium: 'orange',
        low: 'default'
    };

    const typeIcons = {
        catering: <ToolOutlined />,
        decoration: <ToolOutlined />,
        av: <ToolOutlined />,
        logistics: <ToolOutlined />,
        setup: <ToolOutlined />,
        cleanup: <ToolOutlined />
    };

    const stats = {
        total: assignments.length,
        pending: assignments.filter(a => a.status === 'pending').length,
        inProgress: assignments.filter(a => a.status === 'in-progress').length,
        completed: assignments.filter(a => a.status === 'completed').length,
        avgProgress: Math.round(assignments.reduce((sum, a) => sum + a.progress, 0) / assignments.length)
    };

    const handleViewDetails = (assignment) => {
        setSelectedAssignment(assignment);
        setIsModalVisible(true);
    };

    const handleUpdateProgress = (assignment) => {
        setSelectedAssignment(assignment);
        form.setFieldsValue({
            progress: assignment.progress,
            notes: assignment.notes
        });
        setIsUpdateModalVisible(true);
    };

    const handleSubmitUpdate = () => {
        form.validateFields().then(values => {
            if (selectedAssignment) {
                setAssignments(assignments.map(a =>
                    a.id === selectedAssignment.id
                        ? {
                            ...a,
                            progress: values.progress,
                            notes: values.notes,
                            status: values.progress === 100 ? 'completed' : 'in-progress'
                        }
                        : a
                ));
                message.success('Assignment updated successfully');
                setIsUpdateModalVisible(false);
                form.resetFields();
            }
        });
    };

    const columns = [
        {
            title: 'Assignment ID',
            dataIndex: 'id',
            key: 'id',
            width: 120,
            fixed: 'left'
        },
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            width: 250,
            render: (text, record) => (
                <Space direction="vertical" size="small">
                    <Text strong>{text}</Text>
                    <Tag>{record.type.toUpperCase()}</Tag>
                </Space>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 130,
            render: (status) => (
                <Tag color={statusColors[status]}>
                    {status === 'in-progress' ? 'IN PROGRESS' : status.toUpperCase()}
                </Tag>
            ),
            filters: [
                { text: 'Pending', value: 'pending' },
                { text: 'In Progress', value: 'in-progress' },
                { text: 'Completed', value: 'completed' },
                { text: 'On Hold', value: 'on-hold' }
            ],
            onFilter: (value, record) => record.status === value
        },
        {
            title: 'Priority',
            dataIndex: 'priority',
            key: 'priority',
            width: 100,
            render: (priority) => (
                <Tag color={priorityColors[priority]}>
                    {priority.toUpperCase()}
                </Tag>
            )
        },
        {
            title: 'Progress',
            dataIndex: 'progress',
            key: 'progress',
            width: 150,
            render: (progress) => (
                <Progress
                    percent={progress}
                    size="small"
                    status={progress === 100 ? 'success' : 'active'}
                />
            )
        },
        {
            title: 'Due Date',
            dataIndex: 'dueDate',
            key: 'dueDate',
            width: 120,
            render: (date) => dayjs(date).format('DD MMM YYYY'),
            sorter: (a, b) => dayjs(a.dueDate).unix() - dayjs(b.dueDate).unix()
        },
        {
            title: 'Location',
            dataIndex: 'location',
            key: 'location',
            width: 150
        },
        {
            title: 'Actions',
            key: 'actions',
            width: 150,
            fixed: 'right',
            render: (_, record) => (
                <Space>
                    <Button
                        icon={<EyeOutlined />}
                        size="small"
                        onClick={() => handleViewDetails(record)}
                    >
                        View
                    </Button>
                    {record.status !== 'completed' && (
                        <Button
                            icon={<EditOutlined />}
                            type="primary"
                            size="small"
                            onClick={() => handleUpdateProgress(record)}
                        >
                            Update
                        </Button>
                    )}
                </Space>
            )
        }
    ];

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>My Assignments</Title>
                <Text type="secondary">View and manage your assigned tasks for the event</Text>
            </div>

            {/* Statistics Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={6}>
                    <Card>
                        <Statistic
                            title="Total Assignments"
                            value={stats.total}
                            prefix={<FileTextOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card>
                        <Statistic
                            title="In Progress"
                            value={stats.inProgress}
                            prefix={<ClockCircleOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card>
                        <Statistic
                            title="Completed"
                            value={stats.completed}
                            prefix={<CheckCircleOutlined />}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card>
                        <Statistic
                            title="Avg. Progress"
                            value={stats.avgProgress}
                            suffix="%"
                            prefix={<CheckOutlined />}
                            valueStyle={{ color: '#faad14' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Assignments Table */}
            <Card>
                <Table
                    columns={columns}
                    dataSource={assignments}
                    rowKey="id"
                    scroll={{ x: 1200 }}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showTotal: (total) => `Total ${total} assignments`
                    }}
                />
            </Card>

            {/* Assignment Details Modal */}
            <Modal
                title={
                    <Space>
                        <FileTextOutlined />
                        <span>{selectedAssignment?.title}</span>
                    </Space>
                }
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                width={900}
                footer={[
                    <Button key="close" onClick={() => setIsModalVisible(false)}>
                        Close
                    </Button>,
                    selectedAssignment?.status !== 'completed' && (
                        <Button
                            key="update"
                            type="primary"
                            icon={<EditOutlined />}
                            onClick={() => {
                                setIsModalVisible(false);
                                if (selectedAssignment) {
                                    handleUpdateProgress(selectedAssignment);
                                }
                            }}
                        >
                            Update Progress
                        </Button>
                    )
                ]}
            >
                {selectedAssignment && (
                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                        {/* Status Overview */}
                        <Card size="small" style={{ background: '#f5f5f5' }}>
                            <Row gutter={[16, 16]}>
                                <Col xs={24} sm={6}>
                                    <Space direction="vertical" size="small">
                                        <Text type="secondary">Status</Text>
                                        <Tag color={statusColors[selectedAssignment.status]}>
                                            {selectedAssignment.status.toUpperCase()}
                                        </Tag>
                                    </Space>
                                </Col>
                                <Col xs={24} sm={6}>
                                    <Space direction="vertical" size="small">
                                        <Text type="secondary">Priority</Text>
                                        <Tag color={priorityColors[selectedAssignment.priority]}>
                                            {selectedAssignment.priority.toUpperCase()}
                                        </Tag>
                                    </Space>
                                </Col>
                                <Col xs={24} sm={6}>
                                    <Space direction="vertical" size="small">
                                        <Text type="secondary">Due Date</Text>
                                        <Text strong>{dayjs(selectedAssignment.dueDate).format('DD MMM YYYY')}</Text>
                                    </Space>
                                </Col>
                                <Col xs={24} sm={6}>
                                    <Space direction="vertical" size="small">
                                        <Text type="secondary">Progress</Text>
                                        <Progress
                                            percent={selectedAssignment.progress}
                                            size="small"
                                            status={selectedAssignment.progress === 100 ? 'success' : 'active'}
                                        />
                                    </Space>
                                </Col>
                            </Row>
                        </Card>

                        {/* Description */}
                        <div>
                            <Title level={5}>Description</Title>
                            <Paragraph>{selectedAssignment.description}</Paragraph>
                        </div>

                        {/* Contact Information */}
                        <Descriptions title="Contact Information" bordered column={2}>
                            <Descriptions.Item label="Contact Person">
                                <UserOutlined /> {selectedAssignment.contactPerson}
                            </Descriptions.Item>
                            <Descriptions.Item label="Location">
                                <EnvironmentOutlined /> {selectedAssignment.location}
                            </Descriptions.Item>
                            <Descriptions.Item label="Phone">
                                <PhoneOutlined /> {selectedAssignment.contactPhone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                <MailOutlined /> {selectedAssignment.contactEmail}
                            </Descriptions.Item>
                            {selectedAssignment.startTime && (
                                <Descriptions.Item label="Work Hours" span={2}>
                                    <CalendarOutlined /> {selectedAssignment.startTime} - {selectedAssignment.endTime}
                                </Descriptions.Item>
                            )}
                        </Descriptions>

                        {/* Requirements */}
                        <div>
                            <Title level={5}>Requirements</Title>
                            <Timeline>
                                {selectedAssignment.requirements.map((req, idx) => (
                                    <Timeline.Item key={idx}>
                                        <Text>{req}</Text>
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        </div>

                        {/* Deliverables */}
                        <div>
                            <Title level={5}>Deliverables</Title>
                            <Timeline>
                                {selectedAssignment.deliverables.map((del, idx) => (
                                    <Timeline.Item key={idx} color="green">
                                        <Text>{del}</Text>
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        </div>

                        {/* Documents */}
                        {selectedAssignment.documents && selectedAssignment.documents.length > 0 && (
                            <div>
                                <Title level={5}>Documents</Title>
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    {selectedAssignment.documents.map((doc, idx) => (
                                        <Card key={idx} size="small">
                                            <Space>
                                                <FileOutlined />
                                                <Text>{doc}</Text>
                                                <Button
                                                    type="link"
                                                    icon={<DownloadOutlined />}
                                                    size="small"
                                                >
                                                    Download
                                                </Button>
                                            </Space>
                                        </Card>
                                    ))}
                                </Space>
                            </div>
                        )}

                        {/* Notes */}
                        {selectedAssignment.notes && (
                            <div>
                                <Title level={5}>Notes</Title>
                                <Card size="small" style={{ background: '#fffbe6' }}>
                                    <Text>{selectedAssignment.notes}</Text>
                                </Card>
                            </div>
                        )}
                    </Space>
                )}
            </Modal>

            {/* Update Progress Modal */}
            <Modal
                title="Update Assignment Progress"
                open={isUpdateModalVisible}
                onCancel={() => setIsUpdateModalVisible(false)}
                onOk={handleSubmitUpdate}
                okText="Update"
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        name="progress"
                        label="Progress Percentage"
                        rules={[{ required: true, message: 'Please enter progress' }]}
                    >
                        <Input
                            type="number"
                            min={0}
                            max={100}
                            suffix="%"
                            placeholder="Enter progress (0-100)"
                        />
                    </Form.Item>

                    <Form.Item
                        name="notes"
                        label="Update Notes"
                        rules={[{ required: true, message: 'Please add notes' }]}
                    >
                        <TextArea
                            rows={4}
                            placeholder="Add notes about the current progress..."
                        />
                    </Form.Item>

                    <Form.Item label="Upload Progress Photos">
                        <Upload>
                            <Button icon={<UploadOutlined />}>Click to Upload</Button>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default VendorAssignments;
