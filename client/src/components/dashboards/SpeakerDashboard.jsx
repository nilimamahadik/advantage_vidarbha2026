import React from 'react';
import { Card, Row, Col, Typography, Tag, Space, Button, List, Avatar, Timeline, Divider } from 'antd';
import {
  CalendarOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  TeamOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { mockSpeakers } from '@/data/mockData';

const { Title, Text, Paragraph } = Typography;

const SpeakerDashboard = () => {
  const speaker = mockSpeakers[0];

  const sessions = [
    {
      id: '1',
      title: 'Keynote: The Future of AI in Business',
      date: '2025-03-15',
      time: '10:00 AM - 11:00 AM',
      hall: 'Main Auditorium',
      attendees: 500,
      status: 'confirmed',
    },
    {
      id: '2',
      title: 'Workshop: Machine Learning for Beginners',
      date: '2025-03-16',
      time: '02:00 PM - 04:00 PM',
      hall: 'Workshop Room A',
      attendees: 80,
      status: 'confirmed',
    },
    {
      id: '3',
      title: 'Panel Discussion: AI Ethics',
      date: '2025-03-17',
      time: '11:00 AM - 12:00 PM',
      hall: 'Conference Hall B',
      attendees: 200,
      status: 'pending',
    },
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Speaker Dashboard</Title>
        <Text style={{ color: 'hsl(220 10% 50%)' }}>
          Manage your sessions and presentation materials.
        </Text>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} lg={8}>
          <Card>
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Avatar
                size={100}
                style={{
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  fontSize: 36,
                }}
              >
                {speaker.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              <Title level={4} style={{ margin: '16px 0 4px' }}>{speaker.name}</Title>
              <Text type="secondary">{speaker.expertise.join(' • ')}</Text>
              <div style={{ marginTop: 16 }}>
                <Tag color="success">{speaker.status.toUpperCase()}</Tag>
              </div>
            </div>
            <Divider />
            <Paragraph style={{ fontSize: 13 }}>{speaker.bio}</Paragraph>
            <Button type="primary" block>Edit Profile</Button>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card title="My Sessions" extra={<Tag color="processing">3 Sessions</Tag>}>
            <List
              itemLayout="vertical"
              dataSource={sessions}
              renderItem={(session) => (
                <List.Item
                  actions={[
                    <Button type="link" key="view">View Details</Button>,
                    <Button type="link" key="materials">Upload Materials</Button>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <div style={{
                        width: 60,
                        padding: '12px 8px',
                        background: 'hsl(24 95% 53% / 0.1)',
                        borderRadius: 8,
                        textAlign: 'center',
                      }}>
                        <Text style={{ fontSize: 18, fontWeight: 600, color: '#f97316', display: 'block' }}>
                          {session.date.split('-')[2]}
                        </Text>
                        <Text style={{ fontSize: 10, color: '#f97316' }}>MAR</Text>
                      </div>
                    }
                    title={
                      <Space>
                        <Text strong>{session.title}</Text>
                        <Tag color={session.status === 'confirmed' ? 'success' : 'warning'}>
                          {session.status.toUpperCase()}
                        </Tag>
                      </Space>
                    }
                    description={
                      <Space direction="vertical" size={4}>
                        <Space>
                          <ClockCircleOutlined />
                          <Text type="secondary">{session.time}</Text>
                        </Space>
                        <Space>
                          <EnvironmentOutlined />
                          <Text type="secondary">{session.hall}</Text>
                        </Space>
                        <Space>
                          <TeamOutlined />
                          <Text type="secondary">{session.attendees} expected attendees</Text>
                        </Space>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]} style={{ marginTop: 20 }}>
        <Col xs={24} lg={12}>
          <Card title="Presentation Materials">
            <List
              dataSource={[
                { name: 'Keynote Presentation.pptx', size: '15.2 MB', status: 'uploaded' },
                { name: 'Workshop Handout.pdf', size: '2.1 MB', status: 'uploaded' },
                { name: 'Panel Discussion Notes.docx', size: '0.5 MB', status: 'pending' },
              ]}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button type="link" size="small" key="download">Download</Button>,
                    <Button type="link" size="small" key="replace">Replace</Button>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<FileTextOutlined style={{ fontSize: 24, color: '#f97316' }} />}
                    title={item.name}
                    description={
                      <Space>
                        <Text type="secondary">{item.size}</Text>
                        <Tag color={item.status === 'uploaded' ? 'success' : 'warning'}>
                          {item.status.toUpperCase()}
                        </Tag>
                      </Space>
                    }
                  />
                </List.Item>
              )}
            />
            <Button type="dashed" block style={{ marginTop: 16 }}>
              + Upload New Material
            </Button>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Speaker Perks">
            <Timeline
              items={[
                {
                  color: 'green',
                  dot: <CheckCircleOutlined />,
                  children: (
                    <>
                      <Text strong>VIP Access Pass</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>Full event access with priority entry</Text>
                    </>
                  ),
                },
                {
                  color: 'green',
                  dot: <CheckCircleOutlined />,
                  children: (
                    <>
                      <Text strong>Speaker Lounge Access</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>Exclusive networking area</Text>
                    </>
                  ),
                },
                {
                  color: 'green',
                  dot: <CheckCircleOutlined />,
                  children: (
                    <>
                      <Text strong>Hotel Accommodation</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>3 nights at partner hotel</Text>
                    </>
                  ),
                },
                {
                  color: 'orange',
                  children: (
                    <>
                      <Text strong>Airport Transfer</Text>
                      <br />
                      <Text type="secondary" style={{ fontSize: 12 }}>Pending confirmation</Text>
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

export default SpeakerDashboard;
