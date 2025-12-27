import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Tabs, Drawer, Typography, Badge, Switch, Radio, Checkbox, InputNumber, Rate, Statistic, Progress, Alert, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, ShareAltOutlined, BarChartOutlined, FormOutlined, CopyOutlined, StarOutlined, UserOutlined, ShopOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;




const FeedbackSurveys = () => {
    const [activeTab, setActiveTab] = useState('forms');
    const [isFormBuilderOpen, setIsFormBuilderOpen] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [isResponseDrawerOpen, setIsResponseDrawerOpen] = useState(false);
    const [selectedForm, setSelectedForm] = useState(null);
    const [editingForm, setEditingForm] = useState(null);
    const [formFields, setFormFields] = useState([]);
    const [form] = Form.useForm();
    const [fieldForm] = Form.useForm();

    // Mock Data
    const [surveyForms, setSurveyForms] = useState([
        {
            id: 'F001',
            title: 'Exhibitor Experience Feedback',
            description: 'Collect feedback from exhibitors about their experience at the event.',
            category: 'Exhibitor',
            fields: [
                { id: 'f1', label: 'Company Name', type: 'text', required: true },
                { id: 'f2', label: 'Booth Number', type: 'text', required: true },
                { id: 'f3', label: 'Overall Experience Rating', type: 'rating', required: true },
                { id: 'f4', label: 'Hall Setup Quality', type: 'select', required: true, options: ['Excellent', 'Good', 'Average', 'Poor'] },
                { id: 'f5', label: 'Lead Generation Success', type: 'radio', required: true, options: ['Exceeded Expectations', 'Met Expectations', 'Below Expectations'] },
                { id: 'f6', label: 'Additional Comments', type: 'textarea', required: false },
            ],
            status: 'Active',
            createdDate: '2025-03-10',
            responses: 45,
            shareLink: 'https://survey.advantagevidarbha.com/f001',
        },
        {
            id: 'F002',
            title: 'Visitor Satisfaction Survey',
            description: 'Gather visitor feedback about event sessions, venue, and overall experience.',
            category: 'Visitor',
            fields: [
                { id: 'f1', label: 'Full Name', type: 'text', required: true },
                { id: 'f2', label: 'Email', type: 'email', required: true },
                { id: 'f3', label: 'Overall Event Rating', type: 'rating', required: true },
                { id: 'f4', label: 'Session Quality', type: 'rating', required: true },
                { id: 'f5', label: 'Venue Facilities', type: 'rating', required: true },
                { id: 'f6', label: 'Which sessions did you attend?', type: 'checkbox', required: false, options: ['AI Keynote', 'Tech Workshop', 'Panel Discussion', 'Networking Session'] },
                { id: 'f7', label: 'Would you recommend this event?', type: 'radio', required: true, options: ['Definitely', 'Probably', 'Not Sure', 'No'] },
                { id: 'f8', label: 'Suggestions for Improvement', type: 'textarea', required: false },
            ],
            status: 'Active',
            createdDate: '2025-03-08',
            responses: 127,
            shareLink: 'https://survey.advantagevidarbha.com/f002',
        },
        {
            id: 'F003',
            title: 'Speaker Feedback Form',
            description: 'Feedback form for speakers and panelists.',
            category: 'Speaker',
            fields: [
                { id: 'f1', label: 'Speaker Name', type: 'text', required: true },
                { id: 'f2', label: 'Session Title', type: 'text', required: true },
                { id: 'f3', label: 'Technical Setup Rating', type: 'rating', required: true },
                { id: 'f4', label: 'Audience Engagement', type: 'rating', required: true },
                { id: 'f5', label: 'Support from Organizers', type: 'rating', required: true },
                { id: 'f6', label: 'Comments', type: 'textarea', required: false },
            ],
            status: 'Draft',
            createdDate: '2025-03-12',
            responses: 0,
            shareLink: 'https://survey.advantagevidarbha.com/f003',
        },
    ]);

    const [responses, setResponses] = useState([
        {
            id: 'R001',
            formId: 'F001',
            respondent: 'Tech Solutions Inc.',
            respondentEmail: 'contact@techsolutions.com',
            submittedDate: '2025-03-15T10:30:00',
            rating: 5,
            answers: {
                'f1': 'Tech Solutions Inc.',
                'f2': 'A-101',
                'f3': 5,
                'f4': 'Excellent',
                'f5': 'Exceeded Expectations',
                'f6': 'Great event! Well organized and attracted quality leads.',
            },
        },
        {
            id: 'R002',
            formId: 'F001',
            respondent: 'Innovation Labs',
            respondentEmail: 'info@innovationlabs.com',
            submittedDate: '2025-03-15T14:20:00',
            rating: 4,
            answers: {
                'f1': 'Innovation Labs',
                'f2': 'B-205',
                'f3': 4,
                'f4': 'Good',
                'f5': 'Met Expectations',
                'f6': 'Good organization, but could improve networking opportunities.',
            },
        },
        {
            id: 'R003',
            formId: 'F002',
            respondent: 'Rajesh Kumar',
            respondentEmail: 'rajesh@example.com',
            submittedDate: '2025-03-16T09:15:00',
            rating: 5,
            answers: {
                'f1': 'Rajesh Kumar',
                'f2': 'rajesh@example.com',
                'f3': 5,
                'f4': 5,
                'f5': 4,
                'f6': ['AI Keynote', 'Tech Workshop', 'Panel Discussion'],
                'f7': 'Definitely',
                'f8': 'Excellent event! Looking forward to next year.',
            },
        },
        {
            id: 'R004',
            formId: 'F002',
            respondent: 'Priya Sharma',
            respondentEmail: 'priya@example.com',
            submittedDate: '2025-03-16T11:45:00',
            rating: 4,
            answers: {
                'f1': 'Priya Sharma',
                'f2': 'priya@example.com',
                'f3': 4,
                'f4': 5,
                'f5': 3,
                'f6': ['AI Keynote', 'Networking Session'],
                'f7': 'Probably',
                'f8': 'Great sessions but venue could be more spacious.',
            },
        },
    ]);

    // Statistics
    const stats = {
        totalForms: surveyForms.length,
        activeForms: surveyForms.filter(f => f.status === 'Active').length,
        totalResponses: responses.length,
        avgRating: (responses.reduce((sum, r) => sum + (r.rating || 0), 0) / responses.filter(r => r.rating).length).toFixed(1),
        exhibitorResponses: responses.filter(r => surveyForms.find(f => f.id === r.formId)?.category === 'Exhibitor').length,
        visitorResponses: responses.filter(r => surveyForms.find(f => f.id === r.formId)?.category === 'Visitor').length,
    };

    // Form Builder Functions
    const openFormBuilder = (form) => {
        if (form) {
            setEditingForm(form);
            setFormFields(form.fields);
            fieldForm.setFieldsValue({
                title: form.title,
                description: form.description,
                category: form.category,
                status: form.status,
            });
        } else {
            setEditingForm(null);
            setFormFields([]);
            fieldForm.resetFields();
            fieldForm.setFieldsValue({ status: 'Draft' });
        }
        setIsFormBuilderOpen(true);
    };

    const addFormField = () => {
        form.validateFields().then(values => {
            const newField = {
                id: `f${formFields.length + 1}`,
                ...values,
            };
            setFormFields([...formFields, newField]);
            form.resetFields();
            message.success('Field added!');
        });
    };

    const removeFormField = (id) => {
        setFormFields(formFields.filter(f => f.id !== id));
        message.success('Field removed!');
    };

    const handleSaveForm = async () => {
        try {
            const values = await fieldForm.validateFields();

            if (formFields.length === 0) {
                message.error('Please add at least one field to the form!');
                return;
            }

            const shareLink = `https://survey.advantagevidarbha.com/${editingForm ? editingForm.id.toLowerCase() : `f${String(surveyForms.length + 1).padStart(3, '0')}`}`;

            if (editingForm) {
                setSurveyForms(surveyForms.map(f =>
                    f.id === editingForm.id
                        ? { ...f, ...values, fields: formFields, shareLink }
                        : f
                ));
                message.success('Form updated successfully!');
            } else {
                const newForm = {
                    id: `F${String(surveyForms.length + 1).padStart(3, '0')}`,
                    ...values,
                    fields: formFields,
                    createdDate: dayjs().format('YYYY-MM-DD'),
                    responses: 0,
                    shareLink,
                };
                setSurveyForms([...surveyForms, newForm]);
                message.success('Form created successfully!');
            }

            setIsFormBuilderOpen(false);
            setFormFields([]);
            fieldForm.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deleteForm = (id) => {
        Modal.confirm({
            title: 'Delete Form?',
            content: 'Are you sure you want to delete this form? All responses will be preserved.',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setSurveyForms(surveyForms.filter(f => f.id !== id));
                message.success('Form deleted successfully!');
            },
        });
    };

    const toggleFormStatus = (id, newStatus) => {
        setSurveyForms(surveyForms.map(f =>
            f.id === id ? { ...f, status: newStatus } : f
        ));
        message.success(`Form ${newStatus.toLowerCase()} successfully!`);
    };

    const copyShareLink = (link) => {
        navigator.clipboard.writeText(link);
        message.success('Share link copied to clipboard!');
    };

    const openPreview = (form) => {
        setSelectedForm(form);
        setIsPreviewOpen(true);
    };

    const openResponses = (form) => {
        setSelectedForm(form);
        setIsResponseDrawerOpen(true);
    };

    // Form Columns
    const formColumns = [
        {
            title: 'Form Details',
            key: 'details',
            render: (_, record) => (
                <div>
                    <strong>{record.title}</strong>
                    <div style={{ fontSize: 12, color: '#888' }}>{record.description}</div>
                    <div style={{ marginTop: 4 }}>
                        <Tag color="blue">{record.category}</Tag>
                        <Text type="secondary" style={{ fontSize: 11 }}>Created: {dayjs(record.createdDate).format('DD MMM YYYY')}</Text>
                    </div>
                </div>
            ),
        },
        {
            title: 'Fields',
            dataIndex: 'fields',
            key: 'fields',
            render: (fields) => (
                <Badge count={fields.length} style={{ backgroundColor: '#3b82f6' }} />
            ),
        },
        {
            title: 'Responses',
            dataIndex: 'responses',
            key: 'responses',
            render: (responses, record) => (
                <Button
                    type="link"
                    onClick={() => openResponses(record)}
                    style={{ padding: 0 }}
                >
                    <Badge count={responses} style={{ backgroundColor: '#10b981' }} showZero />
                </Button>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const colors = {
                    'Draft': 'default',
                    'Active': 'success',
                    'Closed': 'error',
                };
                return <Tag color={colors[status]}>{status}</Tag>;
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space direction="vertical" size="small">
                    <Space>
                        <Button size="small" icon={<EyeOutlined />} onClick={() => openPreview(record)}>
                            Preview
                        </Button>
                        <Button size="small" icon={<EditOutlined />} onClick={() => openFormBuilder(record)}>
                            Edit
                        </Button>
                    </Space>
                    <Space>
                        <Button
                            size="small"
                            icon={<ShareAltOutlined />}
                            onClick={() => copyShareLink(record.shareLink)}
                        >
                            Share
                        </Button>
                        {record.status === 'Draft' && (
                            <Button
                                size="small"
                                type="primary"
                                onClick={() => toggleFormStatus(record.id, 'Active')}
                            >
                                Activate
                            </Button>
                        )}
                        {record.status === 'Active' && (
                            <Button
                                size="small"
                                onClick={() => toggleFormStatus(record.id, 'Closed')}
                            >
                                Close
                            </Button>
                        )}
                        <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => deleteForm(record.id)}
                        >
                            Delete
                        </Button>
                    </Space>
                </Space>
            ),
        },
    ];

    // Response Columns for selected form
    const getResponseColumns = () => [
        {
            title: 'Respondent',
            key: 'respondent',
            render: (_, record) => (
                <div>
                    <strong>{record.respondent}</strong>
                    <div style={{ fontSize: 12, color: '#888' }}>{record.respondentEmail}</div>
                </div>
            ),
        },
        {
            title: 'Submitted',
            dataIndex: 'submittedDate',
            key: 'submittedDate',
            render: (date) => dayjs(date).format('DD MMM YYYY, HH:mm'),
        },
        {
            title: 'Rating',
            dataIndex: 'rating',
            key: 'rating',
            render: (rating) => rating ? <Rate disabled value={rating} /> : 'N/A',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Button
                    size="small"
                    icon={<EyeOutlined />}
                    onClick={() => {
                        Modal.info({
                            title: 'Response Details',
                            width: 700,
                            content: (
                                <div>
                                    <Divider />
                                    <p><strong>Respondent:</strong> {record.respondent}</p>
                                    <p><strong>Email:</strong> {record.respondentEmail}</p>
                                    <p><strong>Submitted:</strong> {dayjs(record.submittedDate).format('DD MMM YYYY, HH:mm')}</p>
                                    <Divider />
                                    {selectedForm?.fields.map(field => (
                                        <div key={field.id} style={{ marginBottom: 16 }}>
                                            <Text strong>{field.label}:</Text>
                                            <div style={{ marginTop: 4 }}>
                                                {field.type === 'rating' ? (
                                                    <Rate disabled value={record.answers[field.id]} />
                                                ) : Array.isArray(record.answers[field.id]) ? (
                                                    record.answers[field.id].join(', ')
                                                ) : (
                                                    record.answers[field.id]
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ),
                        });
                    }}
                >
                    View Details
                </Button>
            ),
        },
    ];

    // Ratings Dashboard Data
    const getRatingsByCategory = () => {
        const categoryRatings = {};

        responses.forEach(response => {
            const form = surveyForms.find(f => f.id === response.formId);
            if (form && response.rating) {
                if (!categoryRatings[form.category]) {
                    categoryRatings[form.category] = [];
                }
                categoryRatings[form.category].push(response.rating);
            }
        });

        return Object.entries(categoryRatings).map(([category, ratings]) => ({
            category,
            avgRating: (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1),
            count: ratings.length,
            distribution: {
                5: ratings.filter(r => r === 5).length,
                4: ratings.filter(r => r === 4).length,
                3: ratings.filter(r => r === 3).length,
                2: ratings.filter(r => r === 2).length,
                1: ratings.filter(r => r === 1).length,
            },
        }));
    };

    return (
        <div>
            {/* Header */}
            <Title level={3} style={{ marginBottom: 24 }}>
                <FormOutlined style={{ marginRight: 8, color: '#f97316' }} />
                Feedback & Surveys
            </Title>

            {/* Statistics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Total Forms"
                            value={stats.totalForms}
                            valueStyle={{ color: '#3b82f6' }}
                            prefix={<FormOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Active Forms"
                            value={stats.activeForms}
                            valueStyle={{ color: '#10b981' }}
                            prefix={<CheckCircleOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Total Responses"
                            value={stats.totalResponses}
                            valueStyle={{ color: '#8b5cf6' }}
                            prefix={<UserOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Avg Rating"
                            value={stats.avgRating}
                            valueStyle={{ color: '#f59e0b' }}
                            prefix={<StarOutlined />}
                            suffix="/ 5"
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Exhibitor Feedback"
                            value={stats.exhibitorResponses}
                            valueStyle={{ color: '#06b6d4' }}
                            prefix={<ShopOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Visitor Feedback"
                            value={stats.visitorResponses}
                            valueStyle={{ color: '#ec4899' }}
                            prefix={<UserOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Content */}
            <Card>
                <Tabs
                    activeKey={activeTab}
                    onChange={setActiveTab}
                    items={[
                        {
                            key: 'forms',
                            label: (
                                <span>
                                    <FormOutlined /> Survey Forms
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openFormBuilder()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Create New Form
                                    </Button>
                                    <Table
                                        dataSource={surveyForms}
                                        columns={formColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'responses',
                            label: (
                                <span>
                                    <BarChartOutlined /> All Responses
                                </span>
                            ),
                            children: (
                                <>
                                    <Alert
                                        message="Response Overview"
                                        description={`Total ${responses.length} responses received across all survey forms.`}
                                        type="info"
                                        showIcon
                                        style={{ marginBottom: 16 }}
                                    />
                                    <Table
                                        dataSource={responses}
                                        columns={[
                                            {
                                                title: 'Form',
                                                key: 'form',
                                                render: (_, record) => {
                                                    const form = surveyForms.find(f => f.id === record.formId);
                                                    return (
                                                        <div>
                                                            <strong>{form?.title}</strong>
                                                            <div><Tag color="blue">{form?.category}</Tag></div>
                                                        </div>
                                                    );
                                                },
                                            },
                                            ...getResponseColumns().slice(0, -1),
                                            getResponseColumns()[getResponseColumns().length - 1],
                                        ]}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'ratings',
                            label: (
                                <span>
                                    <StarOutlined /> Ratings Dashboard
                                </span>
                            ),
                            children: (
                                <>
                                    <Title level={4}>Ratings by Category</Title>
                                    <Row gutter={[16, 16]}>
                                        {getRatingsByCategory().map(item => (
                                            <Col xs={24} lg={12} key={item.category}>
                                                <Card>
                                                    <Space direction="vertical" style={{ width: '100%' }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                            <Title level={5}>{item.category} Feedback</Title>
                                                            <Rate disabled value={parseFloat(item.avgRating)} allowHalf />
                                                        </div>
                                                        <Statistic
                                                            value={item.avgRating}
                                                            suffix={`/ 5 (${item.count} responses)`}
                                                            valueStyle={{ fontSize: 24 }}
                                                        />
                                                        <Divider />
                                                        <Title level={5}>Rating Distribution</Title>
                                                        {[5, 4, 3, 2, 1].map(star => (
                                                            <div key={star} style={{ marginBottom: 8 }}>
                                                                <Row align="middle" gutter={8}>
                                                                    <Col span={3}>
                                                                        <Text>{star} <StarOutlined /></Text>
                                                                    </Col>
                                                                    <Col span={16}>
                                                                        <Progress
                                                                            percent={item.count > 0 ? (item.distribution[star] / item.count) * 100 : 0}
                                                                            strokeColor={star >= 4 ? '#52c41a' : star >= 3 ? '#faad14' : '#f5222d'}
                                                                            showInfo={false}
                                                                        />
                                                                    </Col>
                                                                    <Col span={5}>
                                                                        <Text>{item.distribution[star]} votes</Text>
                                                                    </Col>
                                                                </Row>
                                                            </div>
                                                        ))}
                                                    </Space>
                                                </Card>
                                            </Col>
                                        ))}
                                    </Row>
                                </>
                            ),
                        },
                    ]}
                />
            </Card>

            {/* Form Builder Drawer */}
            <Drawer
                title={editingForm ? 'Edit Survey Form' : 'Create New Survey Form'}
                placement="right"
                width={900}
                onClose={() => {
                    setIsFormBuilderOpen(false);
                    setFormFields([]);
                    fieldForm.resetFields();
                }}
                open={isFormBuilderOpen}
                extra={
                    <Button type="primary" onClick={handleSaveForm}>
                        Save Form
                    </Button>
                }
            >
                <Form form={fieldForm} layout="vertical">
                    <Form.Item name="title" label="Form Title" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Exhibitor Experience Feedback" />
                    </Form.Item>
                    <Form.Item name="description" label="Description" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="Brief description of the survey..." />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                                <Select placeholder="Select category">
                                    <Option value="Exhibitor">Exhibitor</Option>
                                    <Option value="Visitor">Visitor</Option>
                                    <Option value="Speaker">Speaker</Option>
                                    <Option value="Sponsor">Sponsor</Option>
                                    <Option value="General">General</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                                <Select>
                                    <Option value="Draft">Draft</Option>
                                    <Option value="Active">Active</Option>
                                    <Option value="Closed">Closed</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>

                <Divider />

                <Title level={5}>Form Fields</Title>

                {/* Display existing fields */}
                {formFields.length > 0 && (
                    <div style={{ marginBottom: 24 }}>
                        {formFields.map((field, index) => (
                            <Card
                                key={field.id}
                                size="small"
                                style={{ marginBottom: 8 }}
                                extra={
                                    <Button
                                        size="small"
                                        danger
                                        icon={<DeleteOutlined />}
                                        onClick={() => removeFormField(field.id)}
                                    >
                                        Remove
                                    </Button>
                                }
                            >
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    <div>
                                        <strong>{index + 1}. {field.label}</strong>
                                        {field.required && <Tag color="red" style={{ marginLeft: 8 }}>Required</Tag>}
                                    </div>
                                    <Text type="secondary">Type: {field.type}</Text>
                                    {field.options && (
                                        <div>
                                            <Text type="secondary">Options: </Text>
                                            {field.options.map(opt => <Tag key={opt}>{opt}</Tag>)}
                                        </div>
                                    )}
                                </Space>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Add new field form */}
                <Card title="Add New Field" size="small" style={{ backgroundColor: '#f5f5f5' }}>
                    <Form form={form} layout="vertical">
                        <Form.Item name="label" label="Field Label" rules={[{ required: true }]}>
                            <Input placeholder="e.g., Overall Experience Rating" />
                        </Form.Item>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item name="type" label="Field Type" rules={[{ required: true }]}>
                                    <Select
                                        placeholder="Select type"
                                        onChange={(value) => {
                                            if (!['select', 'radio', 'checkbox'].includes(value)) {
                                                form.setFieldsValue({ options: undefined });
                                            }
                                        }}
                                    >
                                        <Option value="text">Text Input</Option>
                                        <Option value="textarea">Text Area</Option>
                                        <Option value="email">Email</Option>
                                        <Option value="phone">Phone</Option>
                                        <Option value="number">Number</Option>
                                        <Option value="select">Dropdown</Option>
                                        <Option value="radio">Radio Buttons</Option>
                                        <Option value="checkbox">Checkboxes</Option>
                                        <Option value="rating">Star Rating</Option>
                                        <Option value="date">Date</Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item name="required" label="Required?" valuePropName="checked" initialValue={false}>
                                    <Checkbox>Mark as required field</Checkbox>
                                </Form.Item>
                            </Col>
                        </Row>
                        <Form.Item
                            noStyle
                            shouldUpdate={(prevValues, currentValues) => prevValues.type !== currentValues.type}
                        >
                            {({ getFieldValue }) => {
                                const fieldType = getFieldValue('type');
                                return ['select', 'radio', 'checkbox'].includes(fieldType) ? (
                                    <Form.Item name="options" label="Options (comma-separated)" rules={[{ required: true }]}>
                                        <Select mode="tags" placeholder="Enter options and press Enter" />
                                    </Form.Item>
                                ) : null;
                            }}
                        </Form.Item>
                        <Form.Item name="placeholder" label="Placeholder Text">
                            <Input placeholder="Optional placeholder text" />
                        </Form.Item>
                        <Button type="dashed" icon={<PlusOutlined />} onClick={addFormField} block>
                            Add Field to Form
                        </Button>
                    </Form>
                </Card>
            </Drawer>

            {/* Preview Modal */}
            <Modal
                title={`Preview: ${selectedForm?.title}`}
                open={isPreviewOpen}
                onCancel={() => setIsPreviewOpen(false)}
                width={800}
                footer={[
                    <Button key="close" onClick={() => setIsPreviewOpen(false)}>
                        Close
                    </Button>,
                    <Button
                        key="share"
                        type="primary"
                        icon={<ShareAltOutlined />}
                        onClick={() => selectedForm && copyShareLink(selectedForm.shareLink)}
                    >
                        Copy Share Link
                    </Button>,
                ]}
            >
                {selectedForm && (
                    <div>
                        <Alert
                            message="Form Preview"
                            description={selectedForm.description}
                            type="info"
                            showIcon
                            style={{ marginBottom: 24 }}
                        />
                        <Card>
                            <Form layout="vertical">
                                {selectedForm.fields.map((field, index) => (
                                    <Form.Item
                                        key={field.id}
                                        label={
                                            <span>
                                                {index + 1}. {field.label}
                                                {field.required && <span style={{ color: 'red' }}> *</span>}
                                            </span>
                                        }
                                        required={field.required}
                                    >
                                        {field.type === 'text' && <Input placeholder={field.placeholder} />}
                                        {field.type === 'textarea' && <TextArea rows={4} placeholder={field.placeholder} />}
                                        {field.type === 'email' && <Input type="email" placeholder={field.placeholder} />}
                                        {field.type === 'phone' && <Input type="tel" placeholder={field.placeholder} />}
                                        {field.type === 'number' && <InputNumber style={{ width: '100%' }} placeholder={field.placeholder} />}
                                        {field.type === 'date' && <Input type="date" />}
                                        {field.type === 'select' && (
                                            <Select placeholder="Select an option">
                                                {field.options?.map(opt => (
                                                    <Option key={opt} value={opt}>{opt}</Option>
                                                ))}
                                            </Select>
                                        )}
                                        {field.type === 'radio' && (
                                            <Radio.Group>
                                                <Space direction="vertical">
                                                    {field.options?.map(opt => (
                                                        <Radio key={opt} value={opt}>{opt}</Radio>
                                                    ))}
                                                </Space>
                                            </Radio.Group>
                                        )}
                                        {field.type === 'checkbox' && (
                                            <Checkbox.Group>
                                                <Space direction="vertical">
                                                    {field.options?.map(opt => (
                                                        <Checkbox key={opt} value={opt}>{opt}</Checkbox>
                                                    ))}
                                                </Space>
                                            </Checkbox.Group>
                                        )}
                                        {field.type === 'rating' && <Rate />}
                                    </Form.Item>
                                ))}
                                <Button type="primary" size="large" block disabled>
                                    Submit (Preview Mode)
                                </Button>
                            </Form>
                        </Card>
                        <Divider />
                        <Card size="small" style={{ backgroundColor: '#f0f0f0' }}>
                            <Space direction="vertical" style={{ width: '100%' }}>
                                <Text strong>Share Link:</Text>
                                <Input
                                    value={selectedForm.shareLink}
                                    readOnly
                                    addonAfter={
                                        <CopyOutlined
                                            onClick={() => copyShareLink(selectedForm.shareLink)}
                                            style={{ cursor: 'pointer' }}
                                        />
                                    }
                                />
                            </Space>
                        </Card>
                    </div>
                )}
            </Modal>

            {/* Responses Drawer */}
            <Drawer
                title={`Responses: ${selectedForm?.title}`}
                placement="right"
                width={1000}
                onClose={() => setIsResponseDrawerOpen(false)}
                open={isResponseDrawerOpen}
            >
                {selectedForm && (
                    <>
                        <Alert
                            message={`${responses.filter(r => r.formId === selectedForm.id).length} responses received`}
                            type="success"
                            showIcon
                            style={{ marginBottom: 16 }}
                        />
                        <Table
                            dataSource={responses.filter(r => r.formId === selectedForm.id)}
                            columns={getResponseColumns()}
                            rowKey="id"
                            pagination={{ pageSize: 10 }}
                        />
                    </>
                )}
            </Drawer>
        </div>
    );
};

export default FeedbackSurveys;
