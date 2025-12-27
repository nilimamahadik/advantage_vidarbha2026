import React from 'react';
import { Card, Row, Col, Statistic, Typography, Progress, Table, Tag, Space, Button, Alert, Steps, Badge } from 'antd';
import {
  ShopOutlined,
  UserOutlined,
  FileTextOutlined,
  ScanOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  ArrowRightOutlined,
  DollarOutlined,
  FormOutlined,
  EditOutlined,
} from '@ant-design/icons';
import { mockExhibitors } from '@/data/mockData';

const { Title, Text } = Typography;

/**
 * @param {{ onNavigate?: (key: string) => void }} props
 */
const ExhibitorDashboard = ({ onNavigate }) => {
  const exhibitor = mockExhibitors[0]; // Current exhibitor

  const leadColumns = [
    { title: 'Visitor Name', dataIndex: 'visitorName', key: 'visitorName' },
    { title: 'Email', dataIndex: 'visitorEmail', key: 'visitorEmail' },
    { title: 'Interest', dataIndex: 'interest', key: 'interest' },
    {
      title: 'Quality',
      dataIndex: 'quality',
      key: 'quality',
      render: (quality) => (
        <Tag color={quality === 'hot' ? 'error' : quality === 'warm' ? 'warning' : 'default'}>
          {quality.toUpperCase()}
        </Tag>
      ),
    },
    { title: 'Date', dataIndex: 'createdAt', key: 'createdAt' },
  ];

  const formSteps = [
    { title: 'User Profile', status: 'finish' },
    { title: 'Facia Name', status: 'finish' },
    { title: 'Power & Internet', status: 'finish' },
    { title: 'Badges', status: 'finish' },
    { title: 'Furniture', status: 'finish' },
    { title: 'Host/Hostess', status: 'process' },
    { title: 'Catalogue', status: 'wait' },
    { title: 'Equipment', status: 'wait' },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Exhibitor Dashboard</Title>
        <Text style={{ color: 'hsl(220 10% 50%)' }}>
          Welcome, {exhibitor.companyName}! Manage your booth and track leads.
        </Text>
      </div>

      {exhibitor.status === 'approved' ? (
        <Alert
          message="Booth Approved!"
          description="Your booth application has been approved. Complete all required forms to finalize your participation."
          type="success"
          showIcon
          icon={<CheckCircleOutlined />}
          style={{ marginBottom: 20 }}
        />
      ) : (
        <Alert
          message="Booth Application Pending"
          description="Your booth application is under review. You'll be notified once approved."
          type="warning"
          showIcon
          icon={<ClockCircleOutlined />}
          style={{ marginBottom: 20 }}
        />
      )}

      <Row gutter={[20, 20]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 20,
              }}>
                <ShopOutlined />
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Booth Status</Text>
                <div>
                  <Tag color={exhibitor.status === 'approved' ? 'success' : 'warning'} style={{ margin: 0 }}>
                    {exhibitor.status.toUpperCase()}
                  </Tag>
                </div>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 20,
              }}>
                <FileTextOutlined />
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Forms Completed</Text>
                <Title level={4} style={{ margin: 0 }}>
                  {exhibitor.formsCompleted}/{exhibitor.totalForms}
                </Title>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 20,
              }}>
                <ScanOutlined />
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Total Leads</Text>
                <Title level={4} style={{ margin: 0 }}>{exhibitor.leads.length}</Title>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 20,
              }}>
                <UserOutlined />
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Daily Visitors</Text>
                <Title level={4} style={{ margin: 0 }}>156</Title>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={16}>
          <Card
            title="Form Completion Progress"
            extra={<Button type="primary" onClick={() => onNavigate?.('forms')}>Continue Forms <ArrowRightOutlined /></Button>}
          >
            <Progress
              percent={Math.round((exhibitor.formsCompleted / exhibitor.totalForms) * 100)}
              strokeColor={{ '0%': '#f97316', '100%': '#ea580c' }}
              style={{ marginBottom: 24 }}
            />
            <Steps
              current={5}
              size="small"
              items={formSteps}
              style={{ overflowX: 'auto' }}
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Booth Details">
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Booth Number</Text>
                <Text strong>A-101</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Booth Type</Text>
                <Tag color="purple">PREMIUM</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Size</Text>
                <Text strong>6m × 4m</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Hall</Text>
                <Text strong>Hall A - Ground Floor</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Amount</Text>
                <Text strong style={{ color: '#f97316' }}>₹2,50,000</Text>
              </div>
              {exhibitor.status === 'approved' && (
                <Button type="primary" block icon={<DollarOutlined />} style={{ marginTop: 8 }}>
                  Make Payment
                </Button>
              )}
            </Space>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24}>
          <Card title="Recent Leads" extra={<Button type="link">View All Leads</Button>}>
            <Table
              dataSource={exhibitor.leads}
              columns={leadColumns}
              pagination={false}
              rowKey="id"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={8}>
          <Card title="Lead Quality Distribution">
            <Space direction="vertical" style={{ width: '100%' }}>
              {[
                { label: 'Hot Leads', count: 5, color: '#ef4444', percent: 35 },
                { label: 'Warm Leads', count: 8, color: '#f59e0b', percent: 45 },
                { label: 'Cold Leads', count: 3, color: '#6b7280', percent: 20 },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text>{item.label}</Text>
                    <Text strong>{item.count}</Text>
                  </div>
                  <Progress percent={item.percent} showInfo={false} strokeColor={item.color} size="small" />
                </div>
              ))}
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Pending Actions">
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                  <ExclamationCircleOutlined style={{ color: '#f59e0b' }} />
                  <Text>Complete Host/Hostess form</Text>
                </Space>
                <Button type="link" size="small" onClick={() => onNavigate?.('forms')}>Start</Button>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                  <ExclamationCircleOutlined style={{ color: '#f59e0b' }} />
                  <Text>Upload catalogue entry</Text>
                </Space>
                <Button type="link" size="small" onClick={() => onNavigate?.('forms')}>Start</Button>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                  <ExclamationCircleOutlined style={{ color: '#f59e0b' }} />
                  <Text>Submit undertaking form</Text>
                </Space>
                <Button type="link" size="small" onClick={() => onNavigate?.('forms')}>Start</Button>
              </div>
              <Button
                type="primary"
                icon={<FormOutlined />}
                block
                style={{ marginTop: 16 }}
                onClick={() => onNavigate?.('forms')}
              >
                View All Forms
              </Button>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Visitor Insights">
            <div style={{ textAlign: 'center', padding: 16 }}>
              <Progress
                type="circle"
                percent={78}
                strokeColor={{ '0%': '#10b981', '100%': '#059669' }}
                format={() => (
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 600 }}>78%</div>
                    <div style={{ fontSize: 11, color: '#888' }}>Engagement Rate</div>
                  </div>
                )}
              />
            </div>
            <div style={{ marginTop: 16, textAlign: 'center' }}>
              <Text type="secondary">Average time at booth: </Text>
              <Text strong>4.5 mins</Text>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ExhibitorDashboard;
