import React, { useState } from 'react';
import { Card, Button } from 'antd';
import { ExtensivePopup } from '../ui/extensive-popup';

const SuperAdminContentManagement = () => {
    const [popupOpen, setPopupOpen] = useState(false);
    const [popupTitle, setPopupTitle] = useState('Extensive Popup');
    const [popupDescription, setPopupDescription] = useState('This is an extensive popup for SuperAdmin Content Management.');

    return (
        <Card title="Content Management (SuperAdmin)" style={{ margin: 24 }}>
            <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
                <Button type="primary" onClick={() => {
                    setPopupTitle('Add Announcement');
                    setPopupDescription('Add a new announcement for all users.');
                    setPopupOpen(true);
                }}>
                    Add Announcement
                </Button>
                <Button onClick={() => {
                    setPopupTitle('Upload Document');
                    setPopupDescription('Upload a new document for the event.');
                    setPopupOpen(true);
                }}>
                    Upload Document
                </Button>
                <Button onClick={() => {
                    setPopupTitle('General Action');
                    setPopupDescription('Perform a general content management action.');
                    setPopupOpen(true);
                }}>
                    General Action
                </Button>
            </div>
            <ExtensivePopup
                open={popupOpen}
                onOpenChange={setPopupOpen}
                title={popupTitle}
                description={popupDescription}
                footer={<Button onClick={() => setPopupOpen(false)}>Close</Button>}
            >
                {/* Add your extensive popup content here */}
                <div>
                    <p>SuperAdmin can manage content here with advanced options.</p>
                </div>
            </ExtensivePopup>
        </Card>
    );
};

export default SuperAdminContentManagement;
