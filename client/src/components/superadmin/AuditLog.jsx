import React from 'react';
import { Card, Table, Tag, Space, Button, DatePicker, Select, Modal } from 'antd';
import { UserOutlined, ClockCircleOutlined, FileTextOutlined } from '@ant-design/icons';

const mockLogs = [
    {
        id: 1,
        action: 'Delete Organizer',
        user: 'Superadmin',
        role: 'super_admin',
        resource: 'Organizer: Rajesh Kumar',
        date: '2025-12-22 10:15',
        details: 'Deleted organizer Rajesh Kumar (ORG-001)'
    },
    {
        id: 2,
        action: 'Suspend Organizer',
        user: 'Superadmin',
        role: 'super_admin',
        resource: 'Organizer: Priya Sharma',
        date: '2025-12-21 16:40',
        details: 'Suspended organizer Priya Sharma (ORG-002)'
    },
    {
        id: 3,
        action: 'Add Organizer',
        user: 'Superadmin',
        role: 'super_admin',
        resource: 'Organizer: New Organizer',
        date: '2025-12-20 09:00',
        details: 'Added new organizer New Organizer (ORG-006)'
    }
];

const AuditLog = () => {
    const [selectedLog, setSelectedLog] = React.useState(null);
    const [isModalVisible, setIsModalVisible] = React.useState(false);

    const columns = [
        { title: 'Action', dataIndex: 'action', key: 'action', render: (text) => <Tag color="blue">{text}</Tag> },
        { title: 'User', dataIndex: 'user', key: 'user', render: (text) => <span><UserOutlined /> {text}</span> },
        { title: 'Role', dataIndex: 'role', key: 'role', render: (role) => <Tag color={role === 'super_admin' ? 'volcano' : 'default'}>{role}</Tag> },
        { title: 'Resource', dataIndex: 'resource', key: 'resource' },
        { title: 'Date', dataIndex: 'date', key: 'date', render: (text) => <span><ClockCircleOutlined /> {text}</span> },
        { title: 'Details', key: 'details', render: (_, record) => <Button size="small" icon={<FileTextOutlined />} onClick={() => { setSelectedLog(record); setIsModalVisible(true); }}>View</Button> }
    ];

    return (
        <Card title="Audit Log (Activity Log)" style={{ margin: 24 }}>
            <Space style={{ marginBottom: 16 }}>
                <DatePicker.RangePicker />
                <Select defaultValue="all" style={{ width: 150 }}>
                    <Select.Option value="all">All Actions</Select.Option>
                    <Select.Option value="Add Organizer">Add Organizer</Select.Option>
                    <Select.Option value="Delete Organizer">Delete Organizer</Select.Option>
                    <Select.Option value="Suspend Organizer">Suspend Organizer</Select.Option>
                </Select>
            </Space>
            <Table columns={columns} dataSource={mockLogs} rowKey="id" pagination={{ pageSize: 5 }} />
            <Modal
                title="Log Details"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
            >
                {selectedLog && (
                    <div>
                        <p><b>Action:</b> {selectedLog.action}</p>
                        <p><b>User:</b> {selectedLog.user}</p>
                        <p><b>Role:</b> {selectedLog.role}</p>
                        <p><b>Resource:</b> {selectedLog.resource}</p>
                        <p><b>Date:</b> {selectedLog.date}</p>
                        <p><b>Details:</b> {selectedLog.details}</p>
                    </div>
                )}
            </Modal>
        </Card>
    );
};

export default AuditLog;
