import React, { useState } from 'react';
import {
    Card,
    Row,
    Col,
    Typography,
    Button,
    Tag,
    Space,
    Modal,
    Descriptions,
    message,
    Empty,
    List,
    Divider,
    Badge,
    Statistic
} from 'antd';
import {
    DollarOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    EyeOutlined,
    HeartOutlined,
    TrophyOutlined,
    StarOutlined,
    FireOutlined,
    CrownOutlined,
    GiftOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;

const SponsorshipPackages = ({ onShowInterest }) => {
    const [packages, setPackages] = useState([
        {
            id: 'SPO-001',
            name: 'Bronze Sponsor Package',
            tier: 'Bronze',
            price: 150000,
            currency: 'INR',
            description: 'Entry-level sponsorship with essential brand visibility. Perfect for companies looking to establish their presence at the event.',
            features: [
                { feature: 'Logo on event website', included: true },
                { feature: 'Logo on event banners', included: true },
                { feature: '2 complimentary passes', included: true },
                { feature: 'Social media mentions (2 posts)', included: true },
                { feature: 'Company listing in event directory', included: true },
                { feature: 'Email blast to attendees', included: false },
                { feature: 'Booth space', included: false },
                { feature: 'Speaking opportunity', included: false },
            ],
            logoPlacement: ['Website', 'Banners'],
            status: 'active',
            soldCount: 5,
            maxAvailable: 10,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'SPO-002',
            name: 'Silver Sponsor Package',
            tier: 'Silver',
            price: 300000,
            currency: 'INR',
            description: 'Enhanced sponsorship with increased brand visibility and engagement opportunities. Ideal for companies seeking meaningful connections.',
            features: [
                { feature: 'Logo on event website (prominent placement)', included: true },
                { feature: 'Logo on all event banners', included: true },
                { feature: '5 complimentary passes', included: true },
                { feature: 'Social media mentions (5 posts)', included: true },
                { feature: 'Email blast to all attendees (1)', included: true },
                { feature: 'Small booth space (3m x 2m)', included: true },
                { feature: 'Speaking opportunity (15 minutes)', included: true },
                { feature: 'Branding on event app', included: true },
                { feature: 'Networking session participation', included: true },
            ],
            boothSize: '3m x 2m',
            logoPlacement: ['Website', 'Banners', 'Email', 'Social Media', 'App'],
            speakingSlots: 1,
            status: 'active',
            soldCount: 3,
            maxAvailable: 8,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'SPO-003',
            name: 'Gold Sponsor Package',
            tier: 'Gold',
            price: 500000,
            currency: 'INR',
            description: 'Premium sponsorship with maximum exposure and exclusive benefits. Best for industry leaders seeking maximum visibility.',
            features: [
                { feature: 'Prominent logo placement (all marketing materials)', included: true },
                { feature: 'Logo on main stage backdrop', included: true },
                { feature: '10 complimentary passes', included: true },
                { feature: 'Dedicated social media campaign', included: true },
                { feature: 'Multiple email blasts to attendees (3)', included: true },
                { feature: 'Premium booth space (6m x 3m)', included: true },
                { feature: 'Keynote speaking opportunity (30 minutes)', included: true },
                { feature: 'VIP dinner invitation (2 seats)', included: true },
                { feature: 'Exclusive networking lounge branding', included: true },
                { feature: 'Pre-event attendee list access', included: true },
                { feature: 'Post-event attendee analytics', included: true },
            ],
            boothSize: '6m x 3m',
            boothLocation: 'Premium Zone',
            logoPlacement: ['Website', 'Banners', 'Email', 'Social Media', 'Stage', 'App', 'Lounge'],
            speakingSlots: 1,
            status: 'active',
            soldCount: 2,
            maxAvailable: 5,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
        {
            id: 'SPO-004',
            name: 'Platinum Sponsor Package',
            tier: 'Platinum',
            price: 1000000,
            currency: 'INR',
            description: 'Ultimate sponsorship package with exclusive benefits and maximum ROI. The highest level of partnership available.',
            features: [
                { feature: 'Co-branding opportunities with event', included: true },
                { feature: 'Title sponsor naming rights (selected areas)', included: true },
                { feature: '20 complimentary VIP passes', included: true },
                { feature: 'Comprehensive social media campaign', included: true },
                { feature: 'Unlimited email communications', included: true },
                { feature: 'Exclusive premium booth (9m x 3m)', included: true },
                { feature: 'Multiple speaking slots (keynote + panel)', included: true },
                { feature: 'VIP dinner hosting rights', included: true },
                { feature: 'Exclusive sponsor lounge', included: true },
                { feature: 'Press conference opportunity', included: true },
                { feature: 'Complete attendee data access', included: true },
                { feature: 'Year-long partnership benefits', included: true },
                { feature: 'Exclusive workshop hosting rights', included: true },
            ],
            boothSize: '9m x 3m',
            boothLocation: 'Exclusive Premium Zone',
            logoPlacement: ['All Marketing Materials', 'Stage', 'Website', 'App', 'Email', 'Social Media', 'Press'],
            speakingSlots: 3,
            status: 'active',
            soldCount: 1,
            maxAvailable: 3,
            validFrom: '2025-01-01',
            validUntil: '2025-03-15',
        },
    ]);

    const [selectedPackage, setSelectedPackage] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const tierColors = {
        Bronze: '#cd7f32',
        Silver: '#c0c0c0',
        Gold: '#ffd700',
        Platinum: '#e5e4e2'
    };

    const tierIcons = {
        Bronze: <GiftOutlined />,
        Silver: <StarOutlined />,
        Gold: <TrophyOutlined />,
        Platinum: <CrownOutlined />
    };

    const formatPrice = (price, currency) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: currency,
            maximumFractionDigits: 0,
        }).format(price);
    };

    const handleViewDetails = (pkg) => {
        setSelectedPackage(pkg);
        setIsModalVisible(true);
    };

    const handleShowInterest = (pkg) => {
        Modal.confirm({
            title: 'Show Interest in Sponsorship',
            content: (
                <div>
                    <p>Are you interested in the <strong>{pkg.name}</strong>?</p>
                    <p>Our team will contact you with more details and next steps.</p>
                </div>
            ),
            okText: 'Yes, I\'m Interested',
            cancelText: 'Cancel',
            onOk: () => {
                onShowInterest?.(pkg.id);
                setPackages(packages.map(p =>
                    p.id === pkg.id ? { ...p, interestShown: true } : p
                ));
                message.success(`Interest shown in ${pkg.name}. Our team will contact you soon!`);
                setIsModalVisible(false);
            },
        });
    };

    const getAvailability = (pkg) => {
        if (!pkg.maxAvailable) return 'Unlimited';
        const remaining = pkg.maxAvailable - pkg.soldCount;
        return remaining > 0 ? `${remaining} available` : 'Sold Out';
    };

    const isAvailable = (pkg) => {
        if (!pkg.maxAvailable) return true;
        return pkg.soldCount < pkg.maxAvailable;
    };

    if (packages.length === 0) {
        return (
            <div style={{ padding: 24 }}>
                <Empty
                    description="No sponsorship packages available yet"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
            </div>
        );
    }

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>Sponsorship Packages</Title>
                <Text type="secondary">
                    Explore sponsorship opportunities and show your interest in packages that align with your brand
                </Text>
            </div>

            {/* Statistics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Total Packages"
                            value={packages.length}
                            prefix={<GiftOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Available Packages"
                            value={packages.filter(p => isAvailable(p)).length}
                            prefix={<CheckCircleOutlined />}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Your Interest Shown"
                            value={packages.filter(p => p.interestShown).length}
                            prefix={<HeartOutlined />}
                            valueStyle={{ color: '#ff4d4f' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Package Cards */}
            <Row gutter={[24, 24]}>
                {packages.map(pkg => {
                    const available = isAvailable(pkg);
                    const tierColor = tierColors[pkg.tier];

                    return (
                        <Col key={pkg.id} xs={24} sm={12} lg={6}>
                            <Badge.Ribbon
                                text={pkg.tier}
                                color={tierColor}
                            >
                                <Card
                                    hoverable={available}
                                    style={{
                                        height: '100%',
                                        border: pkg.interestShown ? '2px solid #ff4d4f' : undefined
                                    }}
                                    styles={{
                                        body: { padding: 24 }
                                    }}
                                >
                                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                                        {/* Header */}
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ fontSize: 48, color: tierColor }}>
                                                {tierIcons[pkg.tier]}
                                            </div>
                                            <Title level={4} style={{ margin: '8px 0' }}>
                                                {pkg.name}
                                            </Title>
                                            {pkg.interestShown && (
                                                <Tag color="red" icon={<HeartOutlined />}>
                                                    Interest Shown
                                                </Tag>
                                            )}
                                        </div>

                                        {/* Price */}
                                        <div style={{
                                            textAlign: 'center',
                                            padding: '16px',
                                            background: '#f5f5f5',
                                            borderRadius: 8
                                        }}>
                                            <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
                                                {formatPrice(pkg.price, pkg.currency)}
                                            </Title>
                                            <Text type="secondary">One-time investment</Text>
                                        </div>

                                        {/* Availability */}
                                        <div style={{ textAlign: 'center' }}>
                                            <Tag color={available ? 'green' : 'red'}>
                                                {getAvailability(pkg)}
                                            </Tag>
                                        </div>

                                        {/* Description */}
                                        <Paragraph
                                            type="secondary"
                                            ellipsis={{ rows: 3 }}
                                            style={{ minHeight: 60 }}
                                        >
                                            {pkg.description}
                                        </Paragraph>

                                        {/* Key Features Preview */}
                                        <div>
                                            <Text strong>Key Benefits:</Text>
                                            <List
                                                size="small"
                                                dataSource={pkg.features.filter(f => f.included).slice(0, 3)}
                                                renderItem={item => (
                                                    <List.Item style={{ border: 'none', padding: '4px 0' }}>
                                                        <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                                                        <Text style={{ fontSize: 12 }}>{item.feature}</Text>
                                                    </List.Item>
                                                )}
                                            />
                                            <Text type="secondary" style={{ fontSize: 12 }}>
                                                +{pkg.features.filter(f => f.included).length - 3} more benefits
                                            </Text>
                                        </div>

                                        {/* Actions */}
                                        <Space style={{ width: '100%' }} direction="vertical">
                                            <Button
                                                icon={<EyeOutlined />}
                                                onClick={() => handleViewDetails(pkg)}
                                                block
                                            >
                                                View Details
                                            </Button>
                                            {available && !pkg.interestShown && (
                                                <Button
                                                    type="primary"
                                                    icon={<HeartOutlined />}
                                                    onClick={() => handleShowInterest(pkg)}
                                                    block
                                                >
                                                    Show Interest
                                                </Button>
                                            )}
                                        </Space>
                                    </Space>
                                </Card>
                            </Badge.Ribbon>
                        </Col>
                    );
                })}
            </Row>

            {/* Package Details Modal */}
            <Modal
                title={
                    <Space>
                        {selectedPackage && tierIcons[selectedPackage.tier]}
                        <span>{selectedPackage?.name}</span>
                    </Space>
                }
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                width={800}
                footer={[
                    <Button key="close" onClick={() => setIsModalVisible(false)}>
                        Close
                    </Button>,
                    selectedPackage && isAvailable(selectedPackage) && !selectedPackage.interestShown && (
                        <Button
                            key="interest"
                            type="primary"
                            icon={<HeartOutlined />}
                            onClick={() => selectedPackage && handleShowInterest(selectedPackage)}
                        >
                            Show Interest
                        </Button>
                    ),
                ]}
            >
                {selectedPackage && (
                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                        {/* Price and Availability */}
                        <Card style={{ background: '#f5f5f5' }}>
                            <Row gutter={[16, 16]} align="middle">
                                <Col span={12} style={{ textAlign: 'center' }}>
                                    <Text type="secondary">Investment</Text>
                                    <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
                                        {formatPrice(selectedPackage.price, selectedPackage.currency)}
                                    </Title>
                                </Col>
                                <Col span={12} style={{ textAlign: 'center' }}>
                                    <Text type="secondary">Availability</Text>
                                    <div style={{ marginTop: 8 }}>
                                        <Tag color={isAvailable(selectedPackage) ? 'green' : 'red'} style={{ fontSize: 14 }}>
                                            {getAvailability(selectedPackage)}
                                        </Tag>
                                    </div>
                                </Col>
                            </Row>
                        </Card>

                        {/* Description */}
                        <div>
                            <Title level={5}>Package Description</Title>
                            <Paragraph>{selectedPackage.description}</Paragraph>
                        </div>

                        {/* Features */}
                        <div>
                            <Title level={5}>Features & Benefits</Title>
                            <List
                                dataSource={selectedPackage.features}
                                renderItem={item => (
                                    <List.Item>
                                        {item.included ? (
                                            <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 16, marginRight: 12 }} />
                                        ) : (
                                            <CloseCircleOutlined style={{ color: '#d9d9d9', fontSize: 16, marginRight: 12 }} />
                                        )}
                                        <Text delete={!item.included}>{item.feature}</Text>
                                    </List.Item>
                                )}
                            />
                        </div>

                        {/* Additional Details */}
                        <Descriptions bordered column={1}>
                            <Descriptions.Item label="Package Tier">
                                <Tag color={tierColors[selectedPackage.tier]}>
                                    {selectedPackage.tier}
                                </Tag>
                            </Descriptions.Item>
                            {selectedPackage.boothSize && (
                                <Descriptions.Item label="Booth Size">
                                    {selectedPackage.boothSize}
                                </Descriptions.Item>
                            )}
                            {selectedPackage.boothLocation && (
                                <Descriptions.Item label="Booth Location">
                                    {selectedPackage.boothLocation}
                                </Descriptions.Item>
                            )}
                            {selectedPackage.logoPlacement && selectedPackage.logoPlacement.length > 0 && (
                                <Descriptions.Item label="Logo Placement">
                                    <Space wrap>
                                        {selectedPackage.logoPlacement.map((place, idx) => (
                                            <Tag key={idx}>{place}</Tag>
                                        ))}
                                    </Space>
                                </Descriptions.Item>
                            )}
                            {selectedPackage.speakingSlots && (
                                <Descriptions.Item label="Speaking Slots">
                                    {selectedPackage.speakingSlots}
                                </Descriptions.Item>
                            )}
                            <Descriptions.Item label="Valid Period">
                                {dayjs(selectedPackage.validFrom).format('DD MMM YYYY')} - {dayjs(selectedPackage.validUntil).format('DD MMM YYYY')}
                            </Descriptions.Item>
                        </Descriptions>
                    </Space>
                )}
            </Modal>
        </div>
    );
};

export default SponsorshipPackages;
