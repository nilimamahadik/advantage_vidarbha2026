import React from 'react';
import { Card, Button, Space, message } from 'antd';
import { DownloadOutlined, UploadOutlined, CloudDownloadOutlined, CloudUploadOutlined } from '@ant-design/icons';

const DataManagement = () => {
    const handleExport = (type) => {
        message.success(`${type} data exported (mock)`);
    };
    const handleImport = (type) => {
        message.success(`${type} data imported (mock)`);
    };
    const handleBackup = () => {
        message.success('Platform backup created (mock)');
    };
    const handleRestore = () => {
        message.success('Platform restored from backup (mock)');
    };

    return (
        <Card title="Data Export / Import / Backup" style={{ margin: 24 }}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
                <Space>
                    <Button icon={<DownloadOutlined />} onClick={() => handleExport('Organizers')}>Export Organizers</Button>
                    <Button icon={<DownloadOutlined />} onClick={() => handleExport('Users')}>Export Users</Button>
                    <Button icon={<DownloadOutlined />} onClick={() => handleExport('Events')}>Export Events</Button>
                </Space>
                <Space>
                    <Button icon={<UploadOutlined />} onClick={() => handleImport('Organizers')}>Import Organizers</Button>
                    <Button icon={<UploadOutlined />} onClick={() => handleImport('Users')}>Import Users</Button>
                    <Button icon={<UploadOutlined />} onClick={() => handleImport('Events')}>Import Events</Button>
                </Space>
                <Space>
                    <Button icon={<CloudDownloadOutlined />} onClick={handleBackup}>Backup Now</Button>
                    <Button icon={<CloudUploadOutlined />} onClick={handleRestore}>Restore Backup</Button>
                </Space>
            </Space>
        </Card>
    );
};

export default DataManagement;
