import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, DatePicker, Select, message, Row, Col, Statistic, Descriptions, Tooltip, Progress } from 'antd';
import { CalendarOutlined, EditOutlined, EyeOutlined, DeleteOutlined, PlusOutlined, RocketOutlined, CheckCircleOutlined, CloseCircleOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { mockEvents } from '@/data/mockData';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;
const { Option } = Select;
const { TextArea } = Input;

const EventManagement = () => {
    const [events, setEvents] = useState(mockEvents);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [filterStatus, setFilterStatus] = useState('all');
    const [form] = Form.useForm();

    // Statistics
    const stats = {
        total: events.length,
        draft: events.filter(e => e.status === 'draft').length,
        live: events.filter(e => e.status === 'live').length,
        closed: events.filter(e => e.status === 'closed').length,
    };

    // Filter events
    const filteredEvents = filterStatus === 'all'
        ? events
        : events.filter(e => e.status === filterStatus);

    // Status configuration
    const statusConfig = {
        draft: { color: 'default', icon: <EditOutlined />, label: 'Draft' },
        live: { color: 'success', icon: <RocketOutlined />, label: 'Live' },
        closed: { color: 'error', icon: <CloseCircleOutlined />, label: 'Closed' },
    };

    // Change event status
    const changeStatus = (event, newStatus) => {
        Modal.confirm({
            title: `Change Status to ${newStatus.toUpperCase()}?`,
            content: `Change ${event.name} status from ${event.status} to ${newStatus}?`,
            okText: 'Confirm',
            onOk: () => {
                const updated = events.map(e =>
                    e.id === event.id ? { ...e, status: newStatus } : e
                );
                setEvents(updated);
                message.success(`Event status changed to ${newStatus}`);
            },
        });
    };

    // View event details
    const viewDetails = (event) => {
        setSelectedEvent(event);
        setIsDetailModalVisible(true);
    };

    // Edit event
    const editEvent = (event) => {
        setSelectedEvent(event);
        form.setFieldsValue({
            ...event,
            dateRange: [dayjs(event.startDate), dayjs(event.endDate)],
        });
        setIsEditModalVisible(true);
    };

    // Delete event
    const deleteEvent = (event) => {
        Modal.confirm({
            title: 'Delete Event?',
            content: `Are you sure you want to delete ${event.name}? This action cannot be undone.`,
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setEvents(events.filter(e => e.id !== event.id));
                message.success('Event deleted successfully');
            },
        });
    };

    // Add new event
    const handleAddEvent = () => {
        form.validateFields().then((values) => {
            const newEvent = {
                id: `event-${Date.now()}`,
                name: values.name,
                venue: values.venue,
                city: values.city,
                startDate: values.dateRange[0].format('YYYY-MM-DD'),
                endDate: values.dateRange[1].format('YYYY-MM-DD'),
                description: values.description,
                status: 'draft',
                organizerId: 'org-1',
                themeColor: values.themeColor || '#f97316',
                halls: [],
                createdAt: new Date().toISOString().split('T')[0],
            };
            setEvents([...events, newEvent]);
            setIsAddModalVisible(false);
            form.resetFields();
            message.success('Event created successfully!');
        });
    };

    // Update event
    const handleUpdateEvent = () => {
        if (!selectedEvent) return;
        form.validateFields().then((values) => {
            const updated = events.map(e =>
                e.id === selectedEvent.id
                    ? {
                        ...e,
                        name: values.name,
                        venue: values.venue,
                        city: values.city,
                        startDate: values.dateRange[0].format('YYYY-MM-DD'),
                        endDate: values.dateRange[1].format('YYYY-MM-DD'),
                        description: values.description,
                        themeColor: values.themeColor,
                    }
                    : e
            );
            setEvents(updated);
            setIsEditModalVisible(false);
            form.resetFields();
            message.success('Event updated successfully!');
        });
    };

    const columns = [
        {
            title: 'Event Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <div>
                    <strong style={{ fontSize: 14 }}>{text}</strong>
                    <div style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
                        <EnvironmentOutlined /> {record.venue}, {record.city}
                    </div>
                </div>
            ),
        },
        {
            title: 'Dates',
            key: 'dates',
            render: (_, record) => (
                <div style={{ fontSize: 12 }}>
                    <CalendarOutlined style={{ color: '#f97316' }} /> {record.startDate}
                    <br />
                    <span style={{ color: '#888' }}>to {record.endDate}</span>
                </div>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={statusConfig[status].color} icon={statusConfig[status].icon}>
                    {statusConfig[status].label.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Halls',
            dataIndex: 'halls',
            key: 'halls',
            render: (halls) => (
                <Tag color="blue">{halls.length} Hall{halls.length !== 1 ? 's' : ''}</Tag>
            ),
        },
        {
            title: 'Created',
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
                    <Tooltip title="Edit">
                        <Button
                            size="small"
                            icon={<EditOutlined />}
                            onClick={() => editEvent(record)}
                        />
                    </Tooltip>
                    {record.status === 'draft' && (
                        <Tooltip title="Make Live">
                            <Button
                                size="small"
                                type="primary"
                                icon={<RocketOutlined />}
                                onClick={() => changeStatus(record, 'live')}
                            />
                        </Tooltip>
                    )}
                    {record.status === 'live' && (
                        <Tooltip title="Close Event">
                            <Button
                                size="small"
                                danger
                                icon={<CloseCircleOutlined />}
                                onClick={() => changeStatus(record, 'closed')}
                            />
                        </Tooltip>
                    )}
                    <Tooltip title="Delete">
                        <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => deleteEvent(record)}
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
                            title="Total Events"
                            value={stats.total}
                            prefix={<CalendarOutlined style={{ color: '#f97316' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Draft"
                            value={stats.draft}
                            prefix={<EditOutlined style={{ color: '#6b7280' }} />}
                            valueStyle={{ color: '#6b7280' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Live"
                            value={stats.live}
                            prefix={<RocketOutlined style={{ color: '#10b981' }} />}
                            valueStyle={{ color: '#10b981' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Closed"
                            value={stats.closed}
                            prefix={<CloseCircleOutlined style={{ color: '#ef4444' }} />}
                            valueStyle={{ color: '#ef4444' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Table */}
            <Card
                title="Event Management"
                extra={
                    <Space>
                        <Select
                            value={filterStatus}
                            onChange={setFilterStatus}
                            style={{ width: 150 }}
                        >
                            <Option value="all">All Status</Option>
                            <Option value="draft">Draft</Option>
                            <Option value="live">Live</Option>
                            <Option value="closed">Closed</Option>
                        </Select>
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAddModalVisible(true)}>
                            Create Event
                        </Button>
                    </Space>
                }
            >
                <Table
                    dataSource={filteredEvents}
                    columns={columns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            {/* Detail Modal */}
            <Modal
                title="Event Details"
                open={isDetailModalVisible}
                onCancel={() => setIsDetailModalVisible(false)}
                footer={null}
                width={800}
            >
                {selectedEvent && (
                    <div>
                        <Descriptions bordered column={2}>
                            <Descriptions.Item label="Event Name" span={2}>
                                <strong style={{ fontSize: 16 }}>{selectedEvent.name}</strong>
                            </Descriptions.Item>
                            <Descriptions.Item label="Venue">
                                {selectedEvent.venue}
                            </Descriptions.Item>
                            <Descriptions.Item label="City">
                                {selectedEvent.city}
                            </Descriptions.Item>
                            <Descriptions.Item label="Start Date">
                                {selectedEvent.startDate}
                            </Descriptions.Item>
                            <Descriptions.Item label="End Date">
                                {selectedEvent.endDate}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color={statusConfig[selectedEvent.status].color} icon={statusConfig[selectedEvent.status].icon}>
                                    {statusConfig[selectedEvent.status].label.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Theme Color">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 20, height: 20, borderRadius: 4, backgroundColor: selectedEvent.themeColor, border: '1px solid #d9d9d9' }} />
                                    {selectedEvent.themeColor}
                                </div>
                            </Descriptions.Item>
                            <Descriptions.Item label="Description" span={2}>
                                {selectedEvent.description}
                            </Descriptions.Item>
                            <Descriptions.Item label="Halls Configured">
                                {selectedEvent.halls.length} Hall{selectedEvent.halls.length !== 1 ? 's' : ''}
                            </Descriptions.Item>
                            <Descriptions.Item label="Created On">
                                {selectedEvent.createdAt}
                            </Descriptions.Item>
                        </Descriptions>

                        <Space style={{ marginTop: 16 }}>
                            <Button icon={<EditOutlined />} onClick={() => {
                                setIsDetailModalVisible(false);
                                editEvent(selectedEvent);
                            }}>
                                Edit Event
                            </Button>
                            {selectedEvent.status === 'draft' && (
                                <Button
                                    type="primary"
                                    icon={<RocketOutlined />}
                                    onClick={() => {
                                        changeStatus(selectedEvent, 'live');
                                        setIsDetailModalVisible(false);
                                    }}
                                >
                                    Make Live
                                </Button>
                            )}
                        </Space>
                    </div>
                )}
            </Modal>

            {/* Add Event Modal */}
            <Modal
                title="Create New Event"
                open={isAddModalVisible}
                onOk={handleAddEvent}
                onCancel={() => {
                    setIsAddModalVisible(false);
                    form.resetFields();
                }}
                width={700}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Event Name"
                        name="name"
                        rules={[{ required: true, message: 'Please enter event name' }]}
                    >
                        <Input placeholder="e.g., India Tech Expo 2025" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue"
                                name="venue"
                                rules={[{ required: true, message: 'Please enter venue' }]}
                            >
                                <Input placeholder="e.g., Pragati Maidan" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="City"
                                name="city"
                                rules={[{ required: true, message: 'Please enter city' }]}
                            >
                                <Input placeholder="e.g., New Delhi" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label="Event Dates"
                        name="dateRange"
                        rules={[{ required: true, message: 'Please select date range' }]}
                    >
                        <RangePicker style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: 'Please enter description' }]}
                    >
                        <TextArea rows={4} placeholder="Brief description of the event..." />
                    </Form.Item>
                    <Form.Item
                        label="Theme Color"
                        name="themeColor"
                        initialValue="#f97316"
                    >
                        <Input type="color" style={{ width: 100 }} />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Edit Event Modal */}
            <Modal
                title="Edit Event"
                open={isEditModalVisible}
                onOk={handleUpdateEvent}
                onCancel={() => {
                    setIsEditModalVisible(false);
                    form.resetFields();
                }}
                width={700}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Event Name"
                        name="name"
                        rules={[{ required: true, message: 'Please enter event name' }]}
                    >
                        <Input placeholder="e.g., India Tech Expo 2025" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue"
                                name="venue"
                                rules={[{ required: true, message: 'Please enter venue' }]}
                            >
                                <Input placeholder="e.g., Pragati Maidan" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="City"
                                name="city"
                                rules={[{ required: true, message: 'Please enter city' }]}
                            >
                                <Input placeholder="e.g., New Delhi" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label="Event Dates"
                        name="dateRange"
                        rules={[{ required: true, message: 'Please select date range' }]}
                    >
                        <RangePicker style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: 'Please enter description' }]}
                    >
                        <TextArea rows={4} placeholder="Brief description of the event..." />
                    </Form.Item>
                    <Form.Item
                        label="Theme Color"
                        name="themeColor"
                    >
                        <Input type="color" style={{ width: 100 }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default EventManagement;
