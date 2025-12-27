import React from 'react';
import { Button, Badge } from 'antd';
import { BellOutlined } from '@ant-design/icons';

const notifications = [
    { id: 1, title: 'Organizer Suspended', desc: 'Organizer Priya Sharma has been suspended.', time: '2 min ago' },
    { id: 2, title: 'New Support Ticket', desc: 'A new support ticket has been submitted.', time: '10 min ago' },
    { id: 3, title: 'Event Created', desc: 'Event "Tech Expo 2026" created by Rajesh Kumar.', time: '1 hour ago' },
];

export const NotificationBell = ({ onClick }) => (
    <Badge count={notifications.length} size="small">
        <Button
            type="text"
            icon={<BellOutlined />}
            style={{ fontSize: 18 }}
            onClick={onClick}
        />
    </Badge>
);

const NotificationPanel = ({ open, onClose }) => {
    if (!open) return null;
    return (
        <div
            style={{
                position: 'absolute',
                top: 60,
                right: 40,
                width: 340,
                background: 'white',
                boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
                borderRadius: 12,
                zIndex: 3000,
                padding: 0,
                maxHeight: 400,
                overflowY: 'auto',
            }}
        >
            <div style={{ padding: '10px', borderBottom: '1px solid #eee', fontWeight: 600, fontSize: 16 }}>
                Notifications
                <Button
                    type="text"
                    size="small"
                    style={{ float: 'right', marginTop: -2 }}
                    onClick={onClose}
                >
                    Close
                </Button>
            </div>
            {notifications.length === 0 ? (
                <div style={{ padding: 10, textAlign: 'center', color: '#888' }}>No notifications</div>
            ) : (
                notifications.map(n => (
                    <div key={n.id} style={{ padding: '8px', borderBottom: '1px solid #f5f5f5' }}>
                        <div style={{ fontWeight: 500 }}>{n.title}</div>
                        <div style={{ fontSize: 13, color: '#666', margin: '1px 0 2px 0' }}>{n.desc}</div>
                        <div style={{ fontSize: 11, color: '#aaa' }}>{n.time}</div>
                    </div>
                ))
            )}
        </div>
    );
};

export default NotificationPanel;
