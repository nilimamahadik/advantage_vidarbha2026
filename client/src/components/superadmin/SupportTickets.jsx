import React from 'react';
import { Card, Table, Tag, Space, Button, Modal, Select } from 'antd';
import { UserOutlined, MessageOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const mockTickets = [
    {
        id: 1,
        user: 'Amit Patel',
        type: 'Support',
        status: 'Open',
        subject: 'Unable to access dashboard',
        message: 'Dashboard is not loading after login.',
        date: '2025-12-21',
        response: ''
    },
    {
        id: 2,
        user: 'Priya Sharma',
        type: 'Feedback',
        status: 'Resolved',
        subject: 'Great event experience',
        message: 'Loved the new features in the event app.',
        date: '2025-12-20',
        response: 'Thank you for your feedback!'
    },
    {
        id: 3,
        user: 'Sneha Reddy',
        type: 'Complaint',
        status: 'In Progress',
        subject: 'Booth allocation issue',
        message: 'My booth was not allocated as per request.',
        date: '2025-12-19',
        response: ''
    }
];

const SupportTickets = () => {
    const [selectedTicket, setSelectedTicket] = React.useState(null);
    const [isModalVisible, setIsModalVisible] = React.useState(false);

    const columns = [
        { title: 'User', dataIndex: 'user', key: 'user', render: (text) => <span><UserOutlined /> {text}</span> },
        { title: 'Type', dataIndex: 'type', key: 'type', render: (type) => <Tag color={type === 'Support' ? 'blue' : type === 'Feedback' ? 'green' : 'red'}>{type}</Tag> },
        { title: 'Status', dataIndex: 'status', key: 'status', render: (status) => status === 'Open' ? <Tag color="orange">Open</Tag> : status === 'Resolved' ? <Tag color="green">Resolved</Tag> : <Tag color="blue">In Progress</Tag> },
        { title: 'Subject', dataIndex: 'subject', key: 'subject' },
        { title: 'Date', dataIndex: 'date', key: 'date' },
        { title: 'Action', key: 'action', render: (_, record) => <Button size="small" icon={<MessageOutlined />} onClick={() => { setSelectedTicket(record); setIsModalVisible(true); }}>View</Button> }
    ];

    return (
        <Card title="Support Tickets / Feedbacks / Complaints" style={{ margin: 24 }}>
            <Space style={{ marginBottom: 16 }}>
                <Select defaultValue="all" style={{ width: 150 }}>
                    <Select.Option value="all">All Types</Select.Option>
                    <Select.Option value="Support">Support</Select.Option>
                    <Select.Option value="Feedback">Feedback</Select.Option>
                    <Select.Option value="Complaint">Complaint</Select.Option>
                </Select>
                <Select defaultValue="all" style={{ width: 150 }}>
                    <Select.Option value="all">All Status</Select.Option>
                    <Select.Option value="Open">Open</Select.Option>
                    <Select.Option value="In Progress">In Progress</Select.Option>
                    <Select.Option value="Resolved">Resolved</Select.Option>
                </Select>
            </Space>
            <Table columns={columns} dataSource={mockTickets} rowKey="id" pagination={{ pageSize: 5 }} />
            <Modal
                title="Ticket Details"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
            >
                {selectedTicket && (
                    <div>
                        <p><b>User:</b> {selectedTicket.user}</p>
                        <p><b>Type:</b> {selectedTicket.type}</p>
                        <p><b>Status:</b> {selectedTicket.status}</p>
                        <p><b>Subject:</b> {selectedTicket.subject}</p>
                        <p><b>Message:</b> {selectedTicket.message}</p>
                        <p><b>Date:</b> {selectedTicket.date}</p>
                        <p><b>Response:</b> {selectedTicket.response || <span style={{ color: '#888' }}>No response yet</span>}</p>
                        {selectedTicket.status !== 'Resolved' && (
                            <Button type="primary" icon={<CheckCircleOutlined />} style={{ marginTop: 8 }}>Mark as Resolved</Button>
                        )}
                    </div>
                )}
            </Modal>
        </Card>
    );
};

export default SupportTickets;
