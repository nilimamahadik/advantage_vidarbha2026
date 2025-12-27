import React from 'react';
import { Card, Row, Col, Statistic, Typography, Progress, Table, Tag, Space, Button } from 'antd';
import {
  CalendarOutlined,
  TeamOutlined,
  ShopOutlined,
  UserOutlined,
  DollarOutlined,
  RiseOutlined,
  ArrowUpOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { mockDashboardStats, mockOrganizers, mockEvents } from '@/data/mockData';

const { Title, Text } = Typography;

const KPICard = ({ title, value, icon, trend, color }) => (
  <Card className="kpi-card" style={{ height: '100%' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <Text style={{ color: 'hsl(220 10% 50%)', fontSize: 13 }}>{title}</Text>
        <Title level={2} style={{ margin: '8px 0 0', color: 'hsl(220 60% 15%)' }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </Title>
        {trend && (
          <Space style={{ marginTop: 8 }}>
            <Tag color="success" style={{ borderRadius: 12 }}>
              <ArrowUpOutlined /> {trend}%
            </Tag>
            <Text style={{ fontSize: 11, color: 'hsl(220 10% 50%)' }}>vs last month</Text>
          </Space>
        )}
      </div>
      <div style={{
        width: 56,
        height: 56,
        borderRadius: 12,
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        color: 'white',
      }}>
        {icon}
      </div>
    </div>
  </Card>
);

const SuperAdminDashboard = () => {
  const organizerColumns = [
    { title: 'Company', dataIndex: 'companyName', key: 'companyName' },
    { title: 'Contact', dataIndex: 'contactPerson', key: 'contactPerson' },
    { title: 'Events', dataIndex: 'eventsCount', key: 'eventsCount' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'success' : 'error'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: () => <Button type="link" size="small">View <ArrowRightOutlined /></Button>,
    },
  ];

  const eventColumns = [
    { title: 'Event Name', dataIndex: 'name', key: 'name' },
    { title: 'City', dataIndex: 'city', key: 'city' },
    { title: 'Dates', dataIndex: 'startDate', key: 'startDate', render: (d, r) => `${d} - ${r.endDate}` },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'live' ? 'success' : status === 'draft' ? 'warning' : 'default'}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Platform Dashboard</Title>
        <Text style={{ color: 'hsl(220 10% 50%)' }}>Welcome back! Here's your platform overview.</Text>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} sm={12} lg={6}>
          <KPICard
            title="Total Events"
            value={mockDashboardStats.totalEvents}
            icon={<CalendarOutlined />}
            trend={8}
            color="linear-gradient(135deg, #f97316 0%, #ea580c 100%)"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <KPICard
            title="Total Organizers"
            value={mockDashboardStats.totalOrganizers}
            icon={<TeamOutlined />}
            trend={12}
            color="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <KPICard
            title="Total Exhibitors"
            value={mockDashboardStats.totalExhibitors}
            icon={<ShopOutlined />}
            trend={15}
            color="linear-gradient(135deg, #10b981 0%, #059669 100%)"
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <KPICard
            title="Total Revenue"
            value={`₹${(mockDashboardStats.totalRevenue / 10000000).toFixed(1)}Cr`}
            icon={<DollarOutlined />}
            trend={22}
            color="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)"
          />
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={12}>
          <Card title="Recent Organizers" extra={<Button type="link">View All</Button>}>
            <Table
              dataSource={mockOrganizers}
              columns={organizerColumns}
              pagination={false}
              size="small"
              rowKey="id"
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Recent Events" extra={<Button type="link">View All</Button>}>
            <Table
              dataSource={mockEvents}
              columns={eventColumns}
              pagination={false}
              size="small"
              rowKey="id"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={8}>
          <Card title="Platform Growth">
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Progress
                type="dashboard"
                percent={mockDashboardStats.monthlyGrowth}
                strokeColor={{ '0%': '#f97316', '100%': '#ea580c' }}
                format={(percent) => (
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 600 }}>{percent}%</div>
                    <div style={{ fontSize: 12, color: '#888' }}>Monthly Growth</div>
                  </div>
                )}
              />
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Quick Stats">
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Active Events</Text>
                <Tag color="success">12</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Pending Approvals</Text>
                <Tag color="warning">5</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Total Visitors</Text>
                <Tag color="processing">{mockDashboardStats.totalVisitors.toLocaleString()}</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Total Sponsors</Text>
                <Tag color="purple">{mockDashboardStats.totalSponsors}</Tag>
              </div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Revenue Distribution">
            <Space direction="vertical" style={{ width: '100%' }} size="small">
              {[
                { label: 'Event Licenses', value: 45, color: '#f97316' },
                { label: 'Exhibitor Fees', value: 30, color: '#3b82f6' },
                { label: 'Sponsorships', value: 20, color: '#10b981' },
                { label: 'Other', value: 5, color: '#8b5cf6' },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text style={{ fontSize: 13 }}>{item.label}</Text>
                    <Text style={{ fontSize: 13, fontWeight: 500 }}>{item.value}%</Text>
                  </div>
                  <Progress percent={item.value} showInfo={false} strokeColor={item.color} size="small" />
                </div>
              ))}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SuperAdminDashboard;
