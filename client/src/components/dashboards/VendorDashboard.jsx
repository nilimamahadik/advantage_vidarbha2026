import React from 'react';
import { Card, Row, Col, Typography, Tag, Space, Button, Table, Progress, Statistic, Timeline, Badge } from 'antd';
import {
  CarOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  DollarOutlined,
  FileTextOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import { mockVendors } from '@/data/mockData';

const { Title, Text } = Typography;

const VendorDashboard = () => {
  const vendor = mockVendors[0];

  const assignments = [
    { id: '1', task: 'Breakfast Service - Day 1', date: '2025-03-15', time: '07:00 AM - 10:00 AM', hall: 'Dining Area A', status: 'scheduled' },
    { id: '2', task: 'Lunch Service - Day 1', date: '2025-03-15', time: '12:00 PM - 02:00 PM', hall: 'Dining Area A & B', status: 'scheduled' },
    { id: '3', task: 'VIP Dinner Service', date: '2025-03-15', time: '07:00 PM - 10:00 PM', hall: 'VIP Lounge', status: 'scheduled' },
    { id: '4', task: 'Coffee Break Service', date: '2025-03-16', time: '03:30 PM - 04:00 PM', hall: 'All Halls', status: 'pending' },
  ];

  const invoices = [
    { id: 'INV-001', description: 'Catering Services - Advance', amount: 250000, status: 'paid', date: '2025-02-15' },
    { id: 'INV-002', description: 'Additional Equipment Rental', amount: 50000, status: 'pending', date: '2025-03-01' },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Vendor Dashboard</Title>
        <Text style={{ color: 'hsl(220 10% 50%)' }}>
          Manage your assignments and track payments.
        </Text>
      </div>

      <Card style={{
        marginBottom: 20,
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        border: 'none',
      }}>
        <Row gutter={24} align="middle">
          <Col flex="auto">
            <Space align="center" size={16}>
              <div style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <ToolOutlined style={{ fontSize: 32, color: 'white' }} />
              </div>
              <div>
                <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>Vendor Category</Text>
                <Title level={2} style={{ color: 'white', margin: 0 }}>
                  {vendor.category.toUpperCase()} SERVICES
                </Title>
                <Text style={{ color: 'rgba(255,255,255,0.9)' }}>{vendor.companyName}</Text>
              </div>
            </Space>
          </Col>
          <Col>
            <Tag color="success" style={{ fontSize: 14, padding: '4px 16px' }}>
              {vendor.status.toUpperCase()}
            </Tag>
          </Col>
        </Row>
      </Card>

      <Row gutter={[20, 20]}>
        <Col xs={24} sm={8}>
          <Card className="kpi-card">
            <Statistic
              title="Active Assignments"
              value={4}
              prefix={<CalendarOutlined style={{ color: '#f97316' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="kpi-card">
            <Statistic
              title="Total Contract Value"
              value="₹3L"
              prefix={<DollarOutlined style={{ color: '#10b981' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="kpi-card">
            <Statistic
              title="Pending Payments"
              value="₹50K"
              prefix={<FileTextOutlined style={{ color: '#f59e0b' }} />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={16}>
          <Card title="My Assignments" extra={<Button type="link">View Schedule</Button>}>
            <Table
              dataSource={assignments}
              columns={[
                { title: 'Task', dataIndex: 'task', key: 'task' },
                { title: 'Date', dataIndex: 'date', key: 'date' },
                { title: 'Time', dataIndex: 'time', key: 'time' },
                { title: 'Location', dataIndex: 'hall', key: 'hall', render: (h) => <Tag>{h}</Tag> },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  key: 'status',
                  render: (status) => (
                    <Badge
                      status={status === 'scheduled' ? 'processing' : 'warning'}
                      text={status.charAt(0).toUpperCase() + status.slice(1)}
                    />
                  ),
                },
              ]}
              pagination={false}
              rowKey="id"
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Services Provided">
            <Space direction="vertical" style={{ width: '100%' }}>
              {vendor.services.map((service, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px 16px',
                    background: 'hsl(30 30% 98%)',
                    borderRadius: 8,
                    border: '1px solid hsl(30 15% 90%)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <CheckCircleOutlined style={{ color: '#10b981' }} />
                  <Text>{service}</Text>
                </div>
              ))}
            </Space>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={12}>
          <Card title="Invoices & Payments">
            <Table
              dataSource={invoices}
              columns={[
                { title: 'Invoice', dataIndex: 'id', key: 'id' },
                { title: 'Description', dataIndex: 'description', key: 'description' },
                {
                  title: 'Amount',
                  dataIndex: 'amount',
                  key: 'amount',
                  render: (a) => `₹${(a / 1000).toFixed(0)}K`,
                },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  key: 'status',
                  render: (status) => (
                    <Tag color={status === 'paid' ? 'success' : 'warning'}>
                      {status.toUpperCase()}
                    </Tag>
                  ),
                },
              ]}
              pagination={false}
              rowKey="id"
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Upcoming Schedule">
            <Timeline
              items={[
                {
                  color: 'orange',
                  dot: <ClockCircleOutlined />,
                  children: (
                    <>
                      <Text strong>Day 1 - March 15</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>3 assignments scheduled</Text>
                    </>
                  ),
                },
                {
                  color: 'blue',
                  children: (
                    <>
                      <Text strong>Day 2 - March 16</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>1 assignment pending confirmation</Text>
                    </>
                  ),
                },
                {
                  color: 'gray',
                  children: (
                    <>
                      <Text strong>Day 3 - March 17</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>Schedule to be confirmed</Text>
                    </>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default VendorDashboard;
