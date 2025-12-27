import React from 'react';
import { Card, Row, Col, Typography, Tag, Space, Button, Table, Progress, Statistic, Badge } from 'antd';
import {
  DollarOutlined,
  TrophyOutlined,
  EyeOutlined,
  TeamOutlined,
  ArrowUpOutlined,
  CheckCircleOutlined,
  GiftOutlined,
} from '@ant-design/icons';
import { mockSponsors } from '@/data/mockData';

const { Title, Text } = Typography;

const SponsorDashboard = () => {
  const sponsor = mockSponsors[0];

  const benefitsData = [
    { benefit: 'Logo on Event Website', status: 'active', type: 'Branding' },
    { benefit: 'Booth Space (Premium Location)', status: 'active', type: 'Exhibition' },
    { benefit: 'Speaking Slot (15 mins)', status: 'pending', type: 'Visibility' },
    { benefit: 'VIP Dinner Access', status: 'active', type: 'Networking' },
    { benefit: 'Lead Access (All Registrants)', status: 'active', type: 'Data' },
    { benefit: 'Social Media Mentions', status: 'active', type: 'Marketing' },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Sponsor Dashboard</Title>
        <Text style={{ color: 'hsl(220 10% 50%)' }}>
          Track your sponsorship benefits and ROI.
        </Text>
      </div>

      <Card style={{
        marginBottom: 20,
        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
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
                <TrophyOutlined style={{ fontSize: 32, color: 'white' }} />
              </div>
              <div>
                <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>Sponsorship Tier</Text>
                <Title level={2} style={{ color: 'white', margin: 0 }}>
                  {sponsor.tier.toUpperCase()} SPONSOR
                </Title>
              </div>
            </Space>
          </Col>
          <Col>
            <div style={{ textAlign: 'right' }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>Investment</Text>
              <Title level={3} style={{ color: 'white', margin: 0 }}>
                ₹{(sponsor.amount / 100000).toFixed(0)} Lakhs
              </Title>
            </div>
          </Col>
        </Row>
      </Card>

      <Row gutter={[20, 20]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <Statistic
              title="Brand Impressions"
              value={125000}
              prefix={<EyeOutlined style={{ color: '#f97316' }} />}
              suffix={<Tag color="success" style={{ marginLeft: 8 }}><ArrowUpOutlined /> 45%</Tag>}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <Statistic
              title="Lead Access"
              value={8500}
              prefix={<TeamOutlined style={{ color: '#3b82f6' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <Statistic
              title="Booth Visits"
              value={2340}
              prefix={<EyeOutlined style={{ color: '#10b981' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="kpi-card">
            <Statistic
              title="ROI Score"
              value="4.2x"
              prefix={<DollarOutlined style={{ color: '#8b5cf6' }} />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={16}>
          <Card title="Sponsorship Benefits">
            <Table
              dataSource={benefitsData}
              columns={[
                { title: 'Benefit', dataIndex: 'benefit', key: 'benefit' },
                { title: 'Type', dataIndex: 'type', key: 'type', render: (t) => <Tag>{t}</Tag> },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  key: 'status',
                  render: (status) => (
                    <Badge
                      status={status === 'active' ? 'success' : 'processing'}
                      text={status === 'active' ? 'Active' : 'Pending Setup'}
                    />
                  ),
                },
              ]}
              pagination={false}
              rowKey="benefit"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Benefit Utilization">
            <div style={{ textAlign: 'center', padding: 20 }}>
              <Progress
                type="circle"
                percent={83}
                strokeColor={{ '0%': '#8b5cf6', '100%': '#7c3aed' }}
                format={() => (
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 600 }}>83%</div>
                    <div style={{ fontSize: 11, color: '#888' }}>Utilized</div>
                  </div>
                )}
              />
            </div>
            <Space direction="vertical" style={{ width: '100%', marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>Benefits Claimed</Text>
                <Text strong>5/6</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text>Days Remaining</Text>
                <Text strong>12 days</Text>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24}>
          <Card title="ROI Analytics">
            <Row gutter={[20, 20]}>
              <Col xs={24} sm={8}>
                <Card style={{ background: 'hsl(24 95% 53% / 0.05)', border: '1px solid hsl(24 95% 53% / 0.2)' }}>
                  <Statistic
                    title="Estimated Lead Value"
                    value={42}
                    suffix="Lakhs"
                    prefix={<DollarOutlined style={{ color: '#f97316' }} />}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card style={{ background: 'hsl(145 65% 42% / 0.05)', border: '1px solid hsl(145 65% 42% / 0.2)' }}>
                  <Statistic
                    title="Brand Value Generated"
                    value={85}
                    suffix="Lakhs"
                    prefix={<TrophyOutlined style={{ color: '#10b981' }} />}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card style={{ background: 'hsl(280 70% 60% / 0.05)', border: '1px solid hsl(280 70% 60% / 0.2)' }}>
                  <Statistic
                    title="Total ROI"
                    value={4.2}
                    suffix="x"
                    prefix={<GiftOutlined style={{ color: '#8b5cf6' }} />}
                  />
                </Card>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SponsorDashboard;
