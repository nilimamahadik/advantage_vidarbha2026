import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Tag, Select, Space, Typography } from 'antd';
import {
    UserOutlined,
    ShopOutlined,
    DollarOutlined,
    TrophyOutlined,
    SoundOutlined,
    CarOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
    TeamOutlined,
    CalendarOutlined,
    EyeOutlined,
    ThunderboltOutlined,
    RiseOutlined,
    LineChartOutlined,
} from '@ant-design/icons';
import { mockExhibitors, mockVisitors, mockSponsors, mockSpeakers, mockVendors, mockBooths } from '@/data/mockData';

const { Title, Text } = Typography;
const { Option } = Select;

const AnalyticsDashboard = () => {
    const [timeRange, setTimeRange] = useState('month');

    // Calculate KPIs
    const kpis = {
        totalRegistrations: mockVisitors.length,
        registrationGrowth: 25.5,
        totalExhibitors: mockExhibitors.length,
        exhibitorGrowth: 12.3,
        totalSponsors: mockSponsors.length,
        sponsorRevenue: mockSponsors.filter(s => s.status === 'confirmed').reduce((sum, s) => sum + s.amount, 0),
        sponsorGrowth: 18.7,
        totalSpeakers: mockSpeakers.length,
        speakerConfirmation: (mockSpeakers.filter(s => s.status === 'confirmed').length / mockSpeakers.length) * 100,
        totalVendors: mockVendors.length,
        vendorActive: mockVendors.filter(v => v.status === 'active').length,
        boothOccupancy: (mockBooths.filter(b => b.status !== 'available').length / mockBooths.length) * 100,
        checkedInVisitors: mockVisitors.filter(v => v.checkedIn).length,
    };

    // Top performing exhibitors (by leads)
    const topExhibitors = mockExhibitors
        .sort((a, b) => b.leads.length - a.leads.length)
        .slice(0, 5)
        .map(e => ({
            key: e.id,
            company: e.companyName,
            leads: e.leads.length,
            formsProgress: Math.round((e.formsCompleted / e.totalForms) * 100),
            status: e.status,
        }));

    // Visitor registration trend (mock data)
    const visitorTrend = [
        { date: 'Week 1', registrations: 450, checkIns: 0 },
        { date: 'Week 2', registrations: 780, checkIns: 0 },
        { date: 'Week 3', registrations: 1200, checkIns: 0 },
        { date: 'Week 4', registrations: 1650, checkIns: 890 },
    ];

    // Revenue breakdown
    const revenueBreakdown = [
        { source: 'Booth Sales', amount: 45000000, percentage: 60 },
        { source: 'Sponsorships', amount: 22500000, percentage: 30 },
        { source: 'Tickets', amount: 7500000, percentage: 10 },
    ];

    // Exhibitor columns
    const exhibitorColumns = [
        {
            title: 'Company',
            dataIndex: 'company',
            key: 'company',
            render: (text) => <strong>{text}</strong>,
        },
        {
            title: 'Leads',
            dataIndex: 'leads',
            key: 'leads',
            render: (leads) => (
                <Tag color="orange" style={{ fontSize: 12, fontWeight: 600 }}>
                    {leads} Leads
                </Tag>
            ),
        },
        {
            title: 'Form Progress',
            dataIndex: 'formsProgress',
            key: 'formsProgress',
            render: (progress) => (
                <Progress percent={progress} size="small" strokeColor="#f97316" />
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'approved' ? 'success' : 'warning'}>
                    {status.toUpperCase()}
                </Tag>
            ),
        },
    ];

    return (
        <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <Title level={3} style={{ margin: 0 }}>
                    <LineChartOutlined style={{ marginRight: 8, color: '#f97316' }} />
                    Analytics Dashboard
                </Title>
                <Select value={timeRange} onChange={setTimeRange} style={{ width: 150 }}>
                    <Option value="week">Last Week</Option>
                    <Option value="month">Last Month</Option>
                    <Option value="quarter">Last Quarter</Option>
                    <Option value="year">Last Year</Option>
                </Select>
            </div>

            {/* Primary KPIs */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Registrations"
                            value={kpis.totalRegistrations}
                            prefix={<UserOutlined style={{ color: '#f97316' }} />}
                            suffix={
                                <span style={{ fontSize: 14, color: '#10b981' }}>
                                    <ArrowUpOutlined /> {kpis.registrationGrowth}%
                                </span>
                            }
                        />
                        <Progress
                            percent={75}
                            size="small"
                            strokeColor="#f97316"
                            showInfo={false}
                            style={{ marginTop: 8 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            Target: 5000 registrations
                        </Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Total Exhibitors"
                            value={kpis.totalExhibitors}
                            prefix={<ShopOutlined style={{ color: '#3b82f6' }} />}
                            suffix={
                                <span style={{ fontSize: 14, color: '#10b981' }}>
                                    <ArrowUpOutlined /> {kpis.exhibitorGrowth}%
                                </span>
                            }
                        />
                        <Progress
                            percent={kpis.boothOccupancy}
                            size="small"
                            strokeColor="#3b82f6"
                            showInfo={false}
                            style={{ marginTop: 8 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            Booth Occupancy: {kpis.boothOccupancy.toFixed(0)}%
                        </Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Sponsor Revenue"
                            value={`₹${(kpis.sponsorRevenue / 10000000).toFixed(1)}Cr`}
                            prefix={<DollarOutlined style={{ color: '#10b981' }} />}
                            suffix={
                                <span style={{ fontSize: 14, color: '#10b981' }}>
                                    <ArrowUpOutlined /> {kpis.sponsorGrowth}%
                                </span>
                            }
                        />
                        <Progress
                            percent={85}
                            size="small"
                            strokeColor="#10b981"
                            showInfo={false}
                            style={{ marginTop: 8 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            {kpis.totalSponsors} sponsors confirmed
                        </Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="Check-In Rate"
                            value={`${((kpis.checkedInVisitors / kpis.totalRegistrations) * 100).toFixed(1)}%`}
                            prefix={<ThunderboltOutlined style={{ color: '#8b5cf6' }} />}
                            suffix={
                                <span style={{ fontSize: 14, color: '#10b981' }}>
                                    <ArrowUpOutlined /> Live
                                </span>
                            }
                        />
                        <Progress
                            percent={(kpis.checkedInVisitors / kpis.totalRegistrations) * 100}
                            size="small"
                            strokeColor="#8b5cf6"
                            showInfo={false}
                            style={{ marginTop: 8 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            {kpis.checkedInVisitors} / {kpis.totalRegistrations} checked in
                        </Text>
                    </Card>
                </Col>
            </Row>

            {/* Secondary Metrics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Speakers"
                            value={kpis.totalSpeakers}
                            prefix={<SoundOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ fontSize: 20 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            {kpis.speakerConfirmation.toFixed(0)}% confirmed
                        </Text>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Vendors"
                            value={kpis.vendorActive}
                            prefix={<CarOutlined style={{ color: '#06b6d4' }} />}
                            valueStyle={{ fontSize: 20 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            {kpis.totalVendors} total vendors
                        </Text>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Avg Leads"
                            value={(mockExhibitors.reduce((sum, e) => sum + e.leads.length, 0) / mockExhibitors.length).toFixed(1)}
                            prefix={<TeamOutlined style={{ color: '#ec4899' }} />}
                            valueStyle={{ fontSize: 20 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            per exhibitor
                        </Text>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Booth Fill"
                            value={`${kpis.boothOccupancy.toFixed(0)}%`}
                            prefix={<CalendarOutlined style={{ color: '#14b8a6' }} />}
                            valueStyle={{ fontSize: 20 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            {mockBooths.filter(b => b.status !== 'available').length}/{mockBooths.length} booths
                        </Text>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Pending"
                            value={mockExhibitors.filter(e => e.status === 'pending').length + mockVisitors.filter(v => v.registrationStatus === 'pending').length}
                            prefix={<EyeOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ fontSize: 20 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            approvals needed
                        </Text>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Revenue"
                            value="₹7.5Cr"
                            prefix={<RiseOutlined style={{ color: '#10b981' }} />}
                            valueStyle={{ fontSize: 20 }}
                        />
                        <Text type="secondary" style={{ fontSize: 11 }}>
                            total collected
                        </Text>
                    </Card>
                </Col>
            </Row>

            {/* Content Row */}
            <Row gutter={[16, 16]}>
                {/* Top Exhibitors */}
                <Col xs={24} lg={12}>
                    <Card title="Top Performing Exhibitors" extra={<Text type="secondary">By Leads Collected</Text>}>
                        <Table
                            dataSource={topExhibitors}
                            columns={exhibitorColumns}
                            pagination={false}
                            size="small"
                        />
                    </Card>
                </Col>

                {/* Revenue Breakdown */}
                <Col xs={24} lg={12}>
                    <Card title="Revenue Breakdown" extra={<Text type="secondary">Total: ₹7.5 Cr</Text>}>
                        <Space direction="vertical" style={{ width: '100%' }} size="large">
                            {revenueBreakdown.map((item, idx) => (
                                <div key={idx}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                        <Text strong>{item.source}</Text>
                                        <Text strong style={{ color: '#10b981' }}>
                                            ₹{(item.amount / 10000000).toFixed(2)}Cr
                                        </Text>
                                    </div>
                                    <Progress
                                        percent={item.percentage}
                                        strokeColor={idx === 0 ? '#f97316' : idx === 1 ? '#3b82f6' : '#10b981'}
                                        format={(percent) => `${percent}%`}
                                    />
                                </div>
                            ))}
                        </Space>
                    </Card>
                </Col>

                {/* Visitor Trend */}
                <Col xs={24}>
                    <Card title="Visitor Registration Trend" extra={<Text type="secondary">Last 4 Weeks</Text>}>
                        <Row gutter={16}>
                            {visitorTrend.map((week, idx) => (
                                <Col key={idx} xs={24} sm={12} lg={6}>
                                    <Card size="small" style={{ background: '#f9fafb' }}>
                                        <Statistic
                                            title={week.date}
                                            value={week.registrations}
                                            prefix={<UserOutlined />}
                                            valueStyle={{ fontSize: 20 }}
                                        />
                                        {week.checkIns > 0 && (
                                            <Text type="secondary" style={{ fontSize: 11 }}>
                                                {week.checkIns} checked in
                                            </Text>
                                        )}
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Card>
                </Col>

                {/* Engagement Metrics */}
                <Col xs={24} lg={12}>
                    <Card title="Engagement Metrics">
                        <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text>Exhibitor Form Completion</Text>
                                    <Text strong>{Math.round((mockExhibitors.reduce((sum, e) => sum + (e.formsCompleted / e.totalForms), 0) / mockExhibitors.length) * 100)}%</Text>
                                </div>
                                <Progress
                                    percent={Math.round((mockExhibitors.reduce((sum, e) => sum + (e.formsCompleted / e.totalForms), 0) / mockExhibitors.length) * 100)}
                                    strokeColor="#f97316"
                                />
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text>Visitor Approval Rate</Text>
                                    <Text strong>{Math.round((mockVisitors.filter(v => v.registrationStatus === 'approved').length / mockVisitors.length) * 100)}%</Text>
                                </div>
                                <Progress
                                    percent={Math.round((mockVisitors.filter(v => v.registrationStatus === 'approved').length / mockVisitors.length) * 100)}
                                    strokeColor="#3b82f6"
                                />
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                    <Text>Speaker Confirmation Rate</Text>
                                    <Text strong>{kpis.speakerConfirmation.toFixed(0)}%</Text>
                                </div>
                                <Progress
                                    percent={kpis.speakerConfirmation}
                                    strokeColor="#10b981"
                                />
                            </div>
                        </Space>
                    </Card>
                </Col>

                {/* Quick Stats */}
                <Col xs={24} lg={12}>
                    <Card title="Quick Statistics">
                        <Row gutter={[16, 16]}>
                            <Col span={12}>
                                <div style={{ textAlign: 'center', padding: '16px', background: '#fef3e2', borderRadius: 8 }}>
                                    <Title level={2} style={{ margin: 0, color: '#f97316' }}>
                                        {mockExhibitors.reduce((sum, e) => sum + e.leads.length, 0)}
                                    </Title>
                                    <Text type="secondary">Total Leads Generated</Text>
                                </div>
                            </Col>
                            <Col span={12}>
                                <div style={{ textAlign: 'center', padding: '16px', background: '#e0f2fe', borderRadius: 8 }}>
                                    <Title level={2} style={{ margin: 0, color: '#3b82f6' }}>
                                        {mockBooths.filter(b => b.status === 'interested').length}
                                    </Title>
                                    <Text type="secondary">Booth Inquiries</Text>
                                </div>
                            </Col>
                            <Col span={12}>
                                <div style={{ textAlign: 'center', padding: '16px', background: '#dcfce7', borderRadius: 8 }}>
                                    <Title level={2} style={{ margin: 0, color: '#10b981' }}>
                                        {((mockVisitors.filter(v => v.organization).length / mockVisitors.length) * 100).toFixed(0)}%
                                    </Title>
                                    <Text type="secondary">Corporate Visitors</Text>
                                </div>
                            </Col>
                            <Col span={12}>
                                <div style={{ textAlign: 'center', padding: '16px', background: '#f3e8ff', borderRadius: 8 }}>
                                    <Title level={2} style={{ margin: 0, color: '#8b5cf6' }}>
                                        {mockVendors.filter(v => v.status === 'active').length}
                                    </Title>
                                    <Text type="secondary">Active Vendors</Text>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default AnalyticsDashboard;
