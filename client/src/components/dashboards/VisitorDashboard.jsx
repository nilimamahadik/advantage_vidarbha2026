import React from 'react';
import { Card, Row, Col, Typography, Tag, Space, Button, List, Avatar, Badge, Calendar, Timeline, Empty } from 'antd';
import {
  CalendarOutlined,
  EnvironmentOutlined,
  QrcodeOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  TeamOutlined,
  IdcardOutlined,
} from '@ant-design/icons';
import { mockEvents } from '@/data/mockData';

const { Title, Text, Paragraph } = Typography;


const VisitorDashboard = () => {
  const registeredEvent = mockEvents[0];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Visitor Dashboard</Title>
        <Text style={{ color: 'hsl(220 10% 50%)' }}>
          Explore events and manage your registrations.
        </Text>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={16}>
          <Card title="My Registered Events">
            <div style={{
              background: 'linear-gradient(135deg, hsl(30 30% 98%) 0%, hsl(30 20% 94%) 100%)',
              borderRadius: 12,
              padding: 20,
              marginBottom: 16,
              border: '1px solid hsl(30 15% 88%)',
            }}>
              <Row gutter={16} align="middle">
                <Col flex="auto">
                  <Space direction="vertical" size={4}>
                    <Title level={4} style={{ margin: 0 }}>{registeredEvent.name}</Title>
                    <Space>
                      <Tag color="success">REGISTERED</Tag>
                      <Tag color="processing">CHECK-IN PENDING</Tag>
                    </Space>
                    <Space style={{ marginTop: 8 }}>
                      <EnvironmentOutlined />
                      <Text>{registeredEvent.venue}, {registeredEvent.city}</Text>
                    </Space>
                    <Space>
                      <CalendarOutlined />
                      <Text>{registeredEvent.startDate} - {registeredEvent.endDate}</Text>
                    </Space>
                  </Space>
                </Col>
                <Col>
                  <Space direction="vertical" align="center">
                    <div style={{
                      width: 100,
                      height: 100,
                      background: 'white',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid hsl(30 15% 88%)',
                    }}>
                      <QrcodeOutlined style={{ fontSize: 60, color: '#f97316' }} />
                    </div>
                    <Text style={{ fontSize: 11 }}>Your Entry QR</Text>
                  </Space>
                </Col>
              </Row>
            </div>

            <Title level={5}>Upcoming Sessions</Title>
            <List
              itemLayout="horizontal"
              dataSource={[
                { time: '10:00 AM', title: 'Opening Keynote', speaker: 'Dr. Anjali Verma', hall: 'Main Hall' },
                { time: '11:30 AM', title: 'AI in Manufacturing', speaker: 'Rajiv Menon', hall: 'Conference Room A' },
                { time: '02:00 PM', title: 'Startup Showcase', speaker: 'Panel Discussion', hall: 'Innovation Zone' },
              ]}
              renderItem={(item) => (
                <List.Item
                  actions={[<Button type="link" key="add">Add to Schedule</Button>]}
                >
                  <List.Item.Meta
                    avatar={
                      <div style={{
                        width: 50,
                        textAlign: 'center',
                        background: 'hsl(24 95% 53% / 0.1)',
                        borderRadius: 8,
                        padding: '8px 4px',
                      }}>
                        <Text style={{ fontSize: 11, color: '#f97316', fontWeight: 600 }}>{item.time}</Text>
                      </div>
                    }
                    title={item.title}
                    description={
                      <Space>
                        <Text type="secondary">{item.speaker}</Text>
                        <Tag>{item.hall}</Tag>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="My Badge" style={{ marginBottom: 20 }}>
            <div className="badge-preview" style={{ padding: 20, textAlign: 'center' }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}>
                <IdcardOutlined style={{ fontSize: 36, color: 'white' }} />
              </div>
              <Title level={4} style={{ margin: '0 0 4px' }}>Sunita Reddy</Title>
              <Text type="secondary">Tech Startup Inc</Text>
              <div style={{ marginTop: 16 }}>
                <Tag color="processing" style={{ fontSize: 12, padding: '4px 12px' }}>VISITOR</Tag>
              </div>
              <div style={{
                marginTop: 16,
                padding: 12,
                background: 'white',
                borderRadius: 8,
                border: '1px dashed hsl(30 15% 85%)',
              }}>
                <QrcodeOutlined style={{ fontSize: 80 }} />
              </div>
              <Text style={{ fontSize: 11, color: '#888', display: 'block', marginTop: 8 }}>
                VIS-2025-001234
              </Text>
            </div>
            <Button type="primary" block style={{ marginTop: 16 }}>
              Download Badge
            </Button>
          </Card>

          <Card title="Event Highlights">
            <Timeline
              items={[
                {
                  color: 'orange',
                  children: (
                    <>
                      <Text strong>200+ Exhibitors</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>From 15 countries</Text>
                    </>
                  ),
                },
                {
                  color: 'blue',
                  children: (
                    <>
                      <Text strong>50+ Sessions</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>Keynotes & workshops</Text>
                    </>
                  ),
                },
                {
                  color: 'green',
                  children: (
                    <>
                      <Text strong>Networking Zone</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>Meet industry leaders</Text>
                    </>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24}>
          <Card title="Browse More Events">
            <Row gutter={[16, 16]}>
              {mockEvents.slice(1).map((event) => (
                <Col xs={24} sm={12} lg={8} key={event.id}>
                  <Card
                    className="interactive-card"
                    style={{ height: '100%' }}
                  >
                    <Space direction="vertical" size={8} style={{ width: '100%' }}>
                      <Title level={5} style={{ margin: 0 }}>{event.name}</Title>
                      <Space>
                        <EnvironmentOutlined />
                        <Text type="secondary">{event.city}</Text>
                      </Space>
                      <Space>
                        <CalendarOutlined />
                        <Text type="secondary">{event.startDate}</Text>
                      </Space>
                      <Tag color={event.status === 'live' ? 'success' : 'warning'}>
                        {event.status.toUpperCase()}
                      </Tag>
                      <Button type="primary" block style={{ marginTop: 8 }}>
                        Register Now
                      </Button>
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default VisitorDashboard;
