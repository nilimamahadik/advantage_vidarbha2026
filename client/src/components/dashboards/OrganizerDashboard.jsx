import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Typography, Progress, Table, Tag, Space, Button, Timeline, Badge, Tabs, Modal, Select } from 'antd';
import {
    CalendarOutlined,
    ShopOutlined,
    UserOutlined,
    DollarOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    ArrowUpOutlined,
    EnvironmentOutlined,
    PlusOutlined,
    EditOutlined,
    AppstoreOutlined,
    LayoutOutlined,
    SettingOutlined,
} from '@ant-design/icons';
import { useAuth } from '@/context/AuthContext';
import { mockExhibitors, mockVisitors, mockSponsors, mockBooths, mockEvents } from '@/data/mockData';
import EventBuilder from '@/components/organizer/EventBuilder';
import HallsZonesManager from '@/components/organizer/HallsZonesManager';
import FloorBoothManagement from '@/components/organizer/FloorBoothManagement';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const OrganizerDashboard = () => {
    const { selectedEvent, setSelectedEvent } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [isEventBuilderVisible, setIsEventBuilderVisible] = useState(false);
    const [isEventSelectVisible, setIsEventSelectVisible] = useState(false);
    const [halls, setHalls] = useState(selectedEvent?.halls || []);
    const [booths, setBooths] = useState(mockBooths);

    // Handle event creation
    const handleEventComplete = (data) => {
        console.log('Event created:', data);
        const newEvent = {
            id: `event-${Date.now()}`,
            ...data.basicDetails,
            status: 'draft',
            organizerId: 'org-1',
            ...data.branding,
            halls: data.halls,
            createdAt: new Date().toISOString().split('T')[0],
        };
        setSelectedEvent(newEvent);
        setIsEventBuilderVisible(false);
    };

    // Update halls
    const handleHallsChange = (updatedHalls) => {
        setHalls(updatedHalls);
        if (selectedEvent) {
            setSelectedEvent({ ...selectedEvent, halls: updatedHalls });
        }
    };

    // Update booths
    const handleBoothsChange = (updatedBooths) => {
        setBooths(updatedBooths);
    };

    // Get booth statistics
    const boothStats = {
        available: booths.filter(b => b.status === 'available').length,
        interested: booths.filter(b => b.status === 'interested').length,
        approved: booths.filter(b => b.status === 'approved').length,
        booked: booths.filter(b => b.status === 'booked').length,
    };

    const totalBooths = booths.length;
    const occupancyRate = totalBooths > 0 ? Math.round(((boothStats.approved + boothStats.booked) / totalBooths) * 100) : 0;

    const exhibitorColumns = [
        { title: 'Company', dataIndex: 'companyName', key: 'companyName' },
        { title: 'Contact', dataIndex: 'contactPerson', key: 'contactPerson' },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'approved' ? 'success' : status === 'pending' ? 'warning' : 'error'}>
                    {status.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Forms',
            key: 'forms',
            render: (_, record) => (
                <Progress
                    percent={Math.round((record.formsCompleted / record.totalForms) * 100)}
                    size="small"
                    strokeColor="#f97316"
                />
            ),
        },
    ];

    // Overview Dashboard
    const renderOverview = () => (
        <div className="animate-fade-in">
            {selectedEvent && (
                <Card style={{ marginBottom: 20, background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' }}>
                    <Row gutter={24} align="middle">
                        <Col flex="auto">
                            <Title level={4} style={{ color: 'white', margin: 0 }}>{selectedEvent.name}</Title>
                            <Space style={{ marginTop: 8 }}>
                                <Text style={{ color: 'rgba(255,255,255,0.9)' }}>
                                    <EnvironmentOutlined /> {selectedEvent.venue}, {selectedEvent.city}
                                </Text>
                                <Text style={{ color: 'rgba(255,255,255,0.9)' }}>
                                    <CalendarOutlined style={{ marginLeft: 16 }} /> {selectedEvent.startDate} - {selectedEvent.endDate}
                                </Text>
                            </Space>
                        </Col>
                        <Col>
                            <Space>
                                <Badge
                                    status={selectedEvent.status === 'live' ? 'success' : selectedEvent.status === 'draft' ? 'warning' : 'default'}
                                    text={<Text style={{ color: 'white', fontWeight: 600 }}>{selectedEvent.status.toUpperCase()}</Text>}
                                />
                                <Button type="primary" ghost icon={<EditOutlined />} onClick={() => setIsEventBuilderVisible(true)}>
                                    Edit
                                </Button>
                            </Space>
                        </Col>
                    </Row>
                </Card>
            )}

            <Row gutter={[20, 20]}>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="kpi-card">
                        <Statistic
                            title="Total Registrations"
                            value={mockVisitors.length}
                            prefix={<UserOutlined style={{ color: '#f97316' }} />}
                            suffix={<Tag color="success" style={{ marginLeft: 8 }}><ArrowUpOutlined /> 25%</Tag>}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="kpi-card">
                        <Statistic
                            title="Total Exhibitors"
                            value={mockExhibitors.length}
                            prefix={<ShopOutlined style={{ color: '#3b82f6' }} />}
                            suffix={<Tag color="success" style={{ marginLeft: 8 }}><ArrowUpOutlined /> 12%</Tag>}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="kpi-card">
                        <Statistic
                            title="Active Sponsors"
                            value={mockSponsors.filter(s => s.status === 'confirmed').length}
                            prefix={<DollarOutlined style={{ color: '#10b981' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card className="kpi-card">
                        <Statistic
                            title="Revenue"
                            value="₹45L"
                            prefix={<DollarOutlined style={{ color: '#8b5cf6' }} />}
                            suffix={<Tag color="success" style={{ marginLeft: 8 }}><ArrowUpOutlined /> 18%</Tag>}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
                <Col xs={24} lg={16}>
                    <Card title="Exhibitor Applications" extra={<Button type="link">View All</Button>}>
                        <Table
                            dataSource={mockExhibitors}
                            columns={exhibitorColumns}
                            pagination={false}
                            size="small"
                            rowKey="id"
                        />
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Upcoming Tasks">
                        <Timeline
                            items={[
                                {
                                    color: 'orange',
                                    dot: <ClockCircleOutlined />,
                                    children: (
                                        <>
                                            <Text strong>Review booth applications</Text>
                                            <br />
                                            <Text type="secondary" style={{ fontSize: 12 }}>{boothStats.interested} pending approvals</Text>
                                        </>
                                    ),
                                },
                                {
                                    color: 'blue',
                                    children: (
                                        <>
                                            <Text strong>Finalize floor plan</Text>
                                            <br />
                                            <Text type="secondary" style={{ fontSize: 12 }}>Due in 2 days</Text>
                                        </>
                                    ),
                                },
                                {
                                    color: 'green',
                                    dot: <CheckCircleOutlined />,
                                    children: (
                                        <>
                                            <Text strong>Sponsor contracts signed</Text>
                                            <br />
                                            <Text type="secondary" style={{ fontSize: 12 }}>Completed yesterday</Text>
                                        </>
                                    ),
                                },
                            ]}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
                <Col xs={24} lg={8}>
                    <Card title="Visitor Registration Status">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>Approved</Text>
                                <Text strong style={{ color: '#10b981' }}>
                                    {mockVisitors.filter(v => v.registrationStatus === 'approved').length}
                                </Text>
                            </div>
                            <Progress
                                percent={66}
                                showInfo={false}
                                strokeColor="#10b981"
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>Pending</Text>
                                <Text strong style={{ color: '#f59e0b' }}>
                                    {mockVisitors.filter(v => v.registrationStatus === 'pending').length}
                                </Text>
                            </div>
                            <Progress
                                percent={34}
                                showInfo={false}
                                strokeColor="#f59e0b"
                            />
                        </Space>
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Booth Occupancy">
                        <div style={{ textAlign: 'center', padding: 20 }}>
                            <Progress
                                type="circle"
                                percent={occupancyRate}
                                strokeColor={{ '0%': '#f97316', '100%': '#ea580c' }}
                                format={(percent) => (
                                    <div>
                                        <div style={{ fontSize: 24, fontWeight: 600 }}>{percent}%</div>
                                        <div style={{ fontSize: 11, color: '#888' }}>Booked</div>
                                    </div>
                                )}
                            />
                        </div>
                        <Row gutter={16} style={{ marginTop: 16 }}>
                            <Col span={6} style={{ textAlign: 'center' }}>
                                <Text type="secondary" style={{ fontSize: 11 }}>Available</Text>
                                <div style={{ fontWeight: 600, color: '#6b7280' }}>{boothStats.available}</div>
                            </Col>
                            <Col span={6} style={{ textAlign: 'center' }}>
                                <Text type="secondary" style={{ fontSize: 11 }}>Interested</Text>
                                <div style={{ fontWeight: 600, color: '#f59e0b' }}>{boothStats.interested}</div>
                            </Col>
                            <Col span={6} style={{ textAlign: 'center' }}>
                                <Text type="secondary" style={{ fontSize: 11 }}>Approved</Text>
                                <div style={{ fontWeight: 600, color: '#10b981' }}>{boothStats.approved}</div>
                            </Col>
                            <Col span={6} style={{ textAlign: 'center' }}>
                                <Text type="secondary" style={{ fontSize: 11 }}>Booked</Text>
                                <div style={{ fontWeight: 600, color: '#8b5cf6' }}>{boothStats.booked}</div>
                            </Col>
                        </Row>
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Sponsor Breakdown">
                        <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            {[
                                { tier: 'Platinum', count: 2, color: '#8b5cf6' },
                                { tier: 'Gold', count: 5, color: '#f59e0b' },
                                { tier: 'Silver', count: 8, color: '#6b7280' },
                                { tier: 'Bronze', count: 12, color: '#92400e' },
                            ].map((item) => (
                                <div key={item.tier} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Space>
                                        <div style={{ width: 12, height: 12, borderRadius: 3, background: item.color }} />
                                        <Text>{item.tier}</Text>
                                    </Space>
                                    <Text strong>{item.count}</Text>
                                </div>
                            ))}
                        </Space>
                    </Card>
                </Col>
            </Row>
        </div>
    );


    return (
        <div className="animate-fade-in">
            <div
                style={{
                    marginBottom: 24,
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 16,
                }}
            >
                <div style={{ minWidth: 0, flex: 1 }}>
                    <Space align="center" wrap>
                        <Title level={3} style={{ margin: 0, fontSize: '1.3rem', wordBreak: 'break-word' }}>Organizer Dashboard</Title>
                        {selectedEvent && (
                            <Tag color="processing" style={{ fontSize: 13, padding: '4px 12px', wordBreak: 'break-word' }}>
                                <CalendarOutlined style={{ marginRight: 4 }} />
                                {selectedEvent.name}
                            </Tag>
                        )}
                    </Space>
                    <Text style={{ color: 'hsl(220 10% 50%)', display: 'block', marginTop: 4, fontSize: 14 }}>
                        Manage your event operations and track performance.
                    </Text>
                </div>
                <Space wrap style={{ marginTop: 8, flexShrink: 0 }}>
                    <Button onClick={() => setIsEventSelectVisible(true)}>
                        Switch Event
                    </Button>
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsEventBuilderVisible(true)}>
                        Create Event
                    </Button>
                </Space>
            </div>

            <Tabs activeKey={activeTab} onChange={setActiveTab} size="large">
                <TabPane
                    tab={
                        <span>
                            <AppstoreOutlined />
                            Overview
                        </span>
                    }
                    key="overview"
                >
                    {renderOverview()}
                </TabPane>
                <TabPane
                    tab={
                        <span>
                            <LayoutOutlined />
                            Halls & Zones
                        </span>
                    }
                    key="halls"
                >
                    <HallsZonesManager halls={halls} onChange={handleHallsChange} />
                </TabPane>
                <TabPane
                    tab={
                        <span>
                            <SettingOutlined />
                            Floor & Booths
                        </span>
                    }
                    key="booths"
                >
                    <FloorBoothManagement halls={halls} booths={booths} onBoothsChange={handleBoothsChange} />
                </TabPane>
            </Tabs>

            {/* Event Builder Modal */}
            <Modal
                title="Event Builder"
                open={isEventBuilderVisible}
                onCancel={() => setIsEventBuilderVisible(false)}
                footer={null}
                width="90%"
                style={{ top: 20 }}
            >
                <EventBuilder onComplete={handleEventComplete} />
            </Modal>

            {/* Event Selector Modal */}
            <Modal
                title="Select Event"
                open={isEventSelectVisible}
                onCancel={() => setIsEventSelectVisible(false)}
                onOk={() => setIsEventSelectVisible(false)}
            >
                <Select
                    style={{ width: '100%' }}
                    value={selectedEvent?.id}
                    onChange={(eventId) => {
                        const event = mockEvents.find(e => e.id === eventId);
                        if (event) {
                            setSelectedEvent(event);
                            setHalls(event.halls);
                        }
                    }}
                >
                    {mockEvents.map(event => (
                        <Select.Option key={event.id} value={event.id}>
                            <Space>
                                {event.name}
                                <Tag color={event.status === 'live' ? 'success' : event.status === 'draft' ? 'warning' : 'default'}>
                                    {event.status}
                                </Tag>
                            </Space>
                        </Select.Option>
                    ))}
                </Select>
            </Modal>
        </div>
    );
};

export default OrganizerDashboard;
