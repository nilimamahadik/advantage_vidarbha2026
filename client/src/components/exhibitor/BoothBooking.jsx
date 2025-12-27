import React, { useState } from 'react';
import {
    Card,
    Row,
    Col,
    Typography,
    Button,
    Select,
    Tag,
    Space,
    Modal,
    Descriptions,
    message,
    Empty,
    Radio,
    Input,
    Divider,
    Badge,
    Tabs
} from 'antd';
import {
    ShopOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    EyeOutlined,
    HeartOutlined,
    DollarOutlined,
    EnvironmentOutlined,
    ExpandOutlined,
    FilterOutlined,
    StopOutlined
} from '@ant-design/icons';


const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;



const BoothBooking = ({ halls, booths, onBoothInterest }) => {
    const [selectedHall, setSelectedHall] = useState(halls[0]?.id || '');
    const [selectedBooth, setSelectedBooth] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('map');
    const [hoveredBooth, setHoveredBooth] = useState(null);

    const scale = 1.5;
    const gridSize = 20 * scale;

    // Get current hall
    const currentHall = halls.find(h => h.id === selectedHall);

    // Filter booths
    const filteredBooths = booths.filter(booth => {
        if (booth.hallId !== selectedHall) return false;
        if (filterType !== 'all' && booth.type !== filterType) return false;
        if (filterStatus !== 'all' && booth.status !== filterStatus) return false;
        if (searchQuery && !booth.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    // Get statistics
    const stats = {
        total: booths.filter(b => b.hallId === selectedHall).length,
        available: booths.filter(b => b.hallId === selectedHall && b.status === 'available').length,
        interested: booths.filter(b => b.hallId === selectedHall && b.status === 'interested').length,
        booked: booths.filter(b => b.hallId === selectedHall && b.status === 'booked').length,
    };

    // Booth type colors
    const boothTypeColors = {
        shell: '#3b82f6',
        raw: '#10b981',
        premium: '#8b5cf6',
    };

    // Booth status colors and labels
    const boothStatusConfig = {
        available: { color: 'success', label: 'Available', icon: <CheckCircleOutlined /> },
        interested: { color: 'warning', label: 'Interest Shown', icon: <ClockCircleOutlined /> },
        approved: { color: 'processing', label: 'Approved', icon: <CheckCircleOutlined /> },
        booked: { color: 'default', label: 'Booked', icon: <StopOutlined /> },
    };
    const handleShowInterest = (booth) => {
        Modal.confirm({
            title: 'Show Interest',
            content: `Are you sure you want to show interest in booth ${booth.name}?`,
            okText: 'Yes, Show Interest',
            cancelText: 'Cancel',
            onOk: () => {
                onBoothInterest?.(booth.id);
                message.success(`Interest shown in booth ${booth.name}`);
                setIsModalVisible(false);
            },
        });
    };

    const handleViewDetails = (booth) => {
        setSelectedBooth(booth);
        setIsModalVisible(true);
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(price);
    };

    const renderBoothCard = (booth) => {
        const statusConfig = boothStatusConfig[booth.status];
        const isAvailable = booth.status === 'available';

        return (
            <Card
                key={booth.id}
                hoverable
                style={{ height: '100%' }}
                styles={{
                    body: { padding: 16 }
                }}
            >
                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <Title level={5} style={{ margin: 0 }}>
                                <ShopOutlined style={{ marginRight: 8 }} />
                                {booth.name}
                            </Title>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                                {currentHall?.name}
                            </Text>
                        </div>
                        <Tag color={statusConfig.color}>
                            {statusConfig.icon}
                            <span style={{ marginLeft: 4 }}>{statusConfig.label}</span>
                        </Tag>
                    </div>

                    <div>
                        <Tag color={boothTypeColors[booth.type]}>
                            {booth.type.toUpperCase()}
                        </Tag>
                        <Tag icon={<ExpandOutlined />}>
                            {booth.width}m × {booth.height}m
                        </Tag>
                    </div>

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px',
                        background: '#f5f5f5',
                        borderRadius: 8
                    }}>
                        <Text strong style={{ fontSize: 18, color: '#1890ff' }}>
                            {formatPrice(booth.price)}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            per event
                        </Text>
                    </div>

                    <Space style={{ width: '100%' }}>
                        <Button
                            icon={<EyeOutlined />}
                            onClick={() => handleViewDetails(booth)}
                            block
                        >
                            View Details
                        </Button>
                        {isAvailable && (
                            <Button
                                type="primary"
                                icon={<HeartOutlined />}
                                onClick={() => handleShowInterest(booth)}
                            >
                                Show Interest
                            </Button>
                        )}
                    </Space>
                </Space>
            </Card>
        );
    };

    const renderBoothList = (booth) => {
        const statusConfig = boothStatusConfig[booth.status];
        const isAvailable = booth.status === 'available';

        return (
            <Card key={booth.id} style={{ marginBottom: 16 }}>
                <Row gutter={[16, 16]} align="middle">
                    <Col xs={24} sm={8} md={6}>
                        <Space direction="vertical" size="small">
                            <Title level={5} style={{ margin: 0 }}>
                                <ShopOutlined style={{ marginRight: 8 }} />
                                {booth.name}
                            </Title>
                            <Text type="secondary">{currentHall?.name}</Text>
                        </Space>
                    </Col>
                    <Col xs={12} sm={8} md={4}>
                        <Space direction="vertical" size="small">
                            <Text type="secondary">Type</Text>
                            <Tag color={boothTypeColors[booth.type]}>
                                {booth.type.toUpperCase()}
                            </Tag>
                        </Space>
                    </Col>
                    <Col xs={12} sm={8} md={4}>
                        <Space direction="vertical" size="small">
                            <Text type="secondary">Size</Text>
                            <Text strong>{booth.width}m × {booth.height}m</Text>
                        </Space>
                    </Col>
                    <Col xs={12} sm={8} md={4}>
                        <Space direction="vertical" size="small">
                            <Text type="secondary">Price</Text>
                            <Text strong style={{ color: '#1890ff' }}>{formatPrice(booth.price)}</Text>
                        </Space>
                    </Col>
                    <Col xs={12} sm={8} md={3}>
                        <Tag color={statusConfig.color}>
                            {statusConfig.icon}
                            <span style={{ marginLeft: 4 }}>{statusConfig.label}</span>
                        </Tag>
                    </Col>
                    <Col xs={24} sm={8} md={3}>
                        <Space>
                            <Button
                                icon={<EyeOutlined />}
                                onClick={() => handleViewDetails(booth)}
                                size="small"
                            >
                                Details
                            </Button>
                            {isAvailable && (
                                <Button
                                    type="primary"
                                    icon={<HeartOutlined />}
                                    onClick={() => handleShowInterest(booth)}
                                    size="small"
                                >
                                    Interest
                                </Button>
                            )}
                        </Space>
                    </Col>
                </Row>
            </Card>
        );
    };

    const getBoothStatusColor = (booth) => {
        if (booth.status === 'booked') return '#d9d9d9';
        if (booth.status === 'interested') return '#faad14';
        if (booth.status === 'approved') return '#1890ff';
        return boothTypeColors[booth.type];
    };

    const renderFloorMap = () => {
        const hallBooths = booths.filter(b => b.hallId === selectedHall);

        if (hallBooths.length === 0) {
            return (
                <Empty
                    description="No booths available in this hall"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
            );
        }

        const maxX = Math.max(...hallBooths.map(b => b.x + b.width));
        const maxY = Math.max(...hallBooths.map(b => b.y + b.height));
        const width = Math.max(maxX * scale + 100, 800);
        const height = Math.max(maxY * scale + 100, 600);

        return (
            <div style={{
                width: '100%',
                overflow: 'auto',
                border: '1px solid #d9d9d9',
                borderRadius: 8,
                background: '#fafafa'
            }}>
                <svg
                    width={width}
                    height={height}
                    style={{ display: 'block', minWidth: '100%' }}
                >
                    {/* Grid background */}
                    <defs>
                        <pattern
                            id="grid"
                            width={gridSize}
                            height={gridSize}
                            patternUnits="userSpaceOnUse"
                        >
                            <path
                                d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
                                fill="none"
                                stroke="#e0e0e0"
                                strokeWidth="0.5"
                            />
                        </pattern>
                    </defs>
                    <rect width={width} height={height} fill="url(#grid)" />

                    {/* Hall label */}
                    <text
                        x={20}
                        y={30}
                        fontSize="20"
                        fontWeight="bold"
                        fill="#1890ff"
                    >
                        {currentHall?.name}
                    </text>

                    {/* Render booths */}
                    {hallBooths.map(booth => {
                        const isHovered = hoveredBooth === booth.id;
                        const isSelected = selectedBooth?.id === booth.id;
                        const boothColor = getBoothStatusColor(booth);
                        const isAvailable = booth.status === 'available';
                        const isInterested = booth.status === 'interested';

                        return (
                            <g
                                key={booth.id}
                                onMouseEnter={() => setHoveredBooth(booth.id)}
                                onMouseLeave={() => setHoveredBooth(null)}
                                onClick={() => handleViewDetails(booth)}
                                style={{ cursor: isAvailable ? 'pointer' : 'default' }}
                            >
                                {/* Booth rectangle */}
                                <rect
                                    x={booth.x * scale + 50}
                                    y={booth.y * scale + 50}
                                    width={booth.width * scale}
                                    height={booth.height * scale}
                                    fill={boothColor}
                                    stroke={isSelected ? '#ff4d4f' : isHovered ? '#1890ff' : '#fff'}
                                    strokeWidth={isSelected ? 4 : isHovered ? 3 : 2}
                                    opacity={booth.status === 'booked' ? 0.4 : 0.8}
                                    rx={4}
                                />

                                {/* Booth number */}
                                <text
                                    x={booth.x * scale + 50 + (booth.width * scale) / 2}
                                    y={booth.y * scale + 50 + (booth.height * scale) / 2 - 8}
                                    textAnchor="middle"
                                    fontSize="14"
                                    fontWeight="bold"
                                    fill="#fff"
                                >
                                    {booth.name}
                                </text>

                                {/* Booth size */}
                                <text
                                    x={booth.x * scale + 50 + (booth.width * scale) / 2}
                                    y={booth.y * scale + 50 + (booth.height * scale) / 2 + 8}
                                    textAnchor="middle"
                                    fontSize="11"
                                    fill="#fff"
                                    opacity={0.9}
                                >
                                    {booth.width}m × {booth.height}m
                                </text>

                                {/* Price tag */}
                                <text
                                    x={booth.x * scale + 50 + (booth.width * scale) / 2}
                                    y={booth.y * scale + 50 + (booth.height * scale) / 2 + 24}
                                    textAnchor="middle"
                                    fontSize="11"
                                    fontWeight="bold"
                                    fill="#fff"
                                >
                                    {formatPrice(booth.price)}
                                </text>

                                {/* Status indicator */}
                                {isInterested && (
                                    <circle
                                        cx={booth.x * scale + 50 + booth.width * scale - 15}
                                        cy={booth.y * scale + 50 + 15}
                                        r={8}
                                        fill="#faad14"
                                        stroke="#fff"
                                        strokeWidth={2}
                                    />
                                )}

                                {/* Hover tooltip area */}
                                {isHovered && (
                                    <g>
                                        <rect
                                            x={booth.x * scale + 50 + booth.width * scale / 2 - 80}
                                            y={booth.y * scale + 30}
                                            width={160}
                                            height={40}
                                            fill="#fff"
                                            stroke="#1890ff"
                                            strokeWidth={2}
                                            rx={4}
                                            opacity={0.95}
                                        />
                                        <text
                                            x={booth.x * scale + 50 + booth.width * scale / 2}
                                            y={booth.y * scale + 45}
                                            textAnchor="middle"
                                            fontSize="12"
                                            fontWeight="bold"
                                            fill="#000"
                                        >
                                            {boothStatusConfig[booth.status].label}
                                        </text>
                                        <text
                                            x={booth.x * scale + 50 + booth.width * scale / 2}
                                            y={booth.y * scale + 60}
                                            textAnchor="middle"
                                            fontSize="10"
                                            fill="#666"
                                        >
                                            Click for details
                                        </text>
                                    </g>
                                )}
                            </g>
                        );
                    })}
                </svg>
            </div>
        );
    };

    if (halls.length === 0) {
        return (
            <div style={{ padding: 24 }}>
                <Empty
                    description="No halls available yet. Please check back later."
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
            </div>
        );
    }

    return (
        <div style={{ padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>Booth Booking</Title>
                <Text type="secondary">
                    Select booths from the interactive floor map or browse in grid/list view
                </Text>
            </div>

            {/* Statistics Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={6}>
                    <Card>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text type="secondary">Total Booths</Text>
                            <Title level={3} style={{ margin: 0, color: '#1890ff' }}>{stats.total}</Title>
                        </Space>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text type="secondary">Available</Text>
                            <Title level={3} style={{ margin: 0, color: '#52c41a' }}>{stats.available}</Title>
                        </Space>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text type="secondary">Your Interest</Text>
                            <Title level={3} style={{ margin: 0, color: '#faad14' }}>{stats.interested}</Title>
                        </Space>
                    </Card>
                </Col>
                <Col xs={12} sm={6}>
                    <Card>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text type="secondary">Booked</Text>
                            <Title level={3} style={{ margin: 0, color: '#8c8c8c' }}>{stats.booked}</Title>
                        </Space>
                    </Card>
                </Col>
            </Row>

            {/* Filters */}
            <Card style={{ marginBottom: 24 }}>
                <Row gutter={[16, 16]} align="middle">
                    <Col xs={24} sm={12} md={6}>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text strong>Select Hall</Text>
                            <Select
                                value={selectedHall}
                                onChange={setSelectedHall}
                                style={{ width: '100%' }}
                                size="large"
                            >
                                {halls.map(hall => (
                                    <Option key={hall.id} value={hall.id}>
                                        <EnvironmentOutlined /> {hall.name}
                                    </Option>
                                ))}
                            </Select>
                        </Space>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text strong>Booth Type</Text>
                            <Select
                                value={filterType}
                                onChange={setFilterType}
                                style={{ width: '100%' }}
                                size="large"
                            >
                                <Option value="all">All Types</Option>
                                <Option value="shell">Shell Scheme</Option>
                                <Option value="raw">Raw Space</Option>
                                <Option value="premium">Premium</Option>
                            </Select>
                        </Space>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text strong>Status</Text>
                            <Select
                                value={filterStatus}
                                onChange={setFilterStatus}
                                style={{ width: '100%' }}
                                size="large"
                            >
                                <Option value="all">All Status</Option>
                                <Option value="available">Available</Option>
                                <Option value="interested">Interest Shown</Option>
                                <Option value="booked">Booked</Option>
                            </Select>
                        </Space>
                    </Col>
                    <Col xs={24} sm={12} md={6}>
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                            <Text strong>Search Booth</Text>
                            <Search
                                placeholder="Search by name..."
                                onChange={(e) => setSearchQuery(e.target.value)}
                                size="large"
                                allowClear
                            />
                        </Space>
                    </Col>
                </Row>
                <Divider />
                <Row justify="space-between" align="middle">
                    <Col>
                        <Text strong>{filteredBooths.length} booths found</Text>
                    </Col>
                    <Col>
                        <Radio.Group value={viewMode} onChange={(e) => setViewMode(e.target.value)}>
                            <Radio.Button value="map">Map View</Radio.Button>
                            <Radio.Button value="grid">Grid View</Radio.Button>
                            <Radio.Button value="list">List View</Radio.Button>
                        </Radio.Group>
                    </Col>
                </Row>
            </Card>

            {/* Booths Display */}
            {filteredBooths.length === 0 ? (
                <Empty
                    description="No booths match your filters"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
            ) : viewMode === 'map' ? (
                <Card title="Floor Map" extra={<Text type="secondary">Click on any booth for details</Text>}>
                    {renderFloorMap()}
                    <Divider />
                    <Row gutter={[16, 16]} justify="center">
                        <Col><Badge color="#3b82f6" text="Shell Scheme" /></Col>
                        <Col><Badge color="#10b981" text="Raw Space" /></Col>
                        <Col><Badge color="#8b5cf6" text="Premium" /></Col>
                        <Col><Badge color="#d9d9d9" text="Booked" /></Col>
                        <Col><Badge color="#faad14" text="Your Interest" /></Col>
                    </Row>
                </Card>
            ) : viewMode === 'grid' ? (
                <Row gutter={[16, 16]}>
                    {filteredBooths.map(booth => (
                        <Col key={booth.id} xs={24} sm={12} md={8} lg={6}>
                            {renderBoothCard(booth)}
                        </Col>
                    ))}
                </Row>
            ) : (
                <div>
                    {filteredBooths.map(booth => renderBoothList(booth))}
                </div>
            )}

            {/* Booth Details Modal */}
            <Modal
                title={
                    <Space>
                        <ShopOutlined />
                        <span>{selectedBooth?.name}</span>
                    </Space>
                }
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                width={600}
                footer={[
                    <Button key="close" onClick={() => setIsModalVisible(false)}>
                        Close
                    </Button>,
                    selectedBooth?.status === 'available' && (
                        <Button
                            key="interest"
                            type="primary"
                            icon={<HeartOutlined />}
                            onClick={() => selectedBooth && handleShowInterest(selectedBooth)}
                        >
                            Show Interest
                        </Button>
                    ),
                ]}
            >
                {selectedBooth && (
                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                        <div style={{
                            textAlign: 'center',
                            padding: 24,
                            background: '#f5f5f5',
                            borderRadius: 8
                        }}>
                            <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
                                {formatPrice(selectedBooth.price)}
                            </Title>
                            <Text type="secondary">per event</Text>
                        </div>

                        <Descriptions bordered column={1}>
                            <Descriptions.Item label="Hall">
                                {currentHall?.name}
                            </Descriptions.Item>
                            <Descriptions.Item label="Booth Number">
                                <Text strong>{selectedBooth.name}</Text>
                            </Descriptions.Item>
                            <Descriptions.Item label="Type">
                                <Tag color={boothTypeColors[selectedBooth.type]}>
                                    {selectedBooth.type.toUpperCase()}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Size">
                                <Space>
                                    <ExpandOutlined />
                                    <Text strong>{selectedBooth.width}m × {selectedBooth.height}m</Text>
                                    <Text type="secondary">
                                        ({selectedBooth.width * selectedBooth.height} sq.m)
                                    </Text>
                                </Space>
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                <Tag color={boothStatusConfig[selectedBooth.status].color}>
                                    {boothStatusConfig[selectedBooth.status].icon}
                                    <span style={{ marginLeft: 4 }}>
                                        {boothStatusConfig[selectedBooth.status].label}
                                    </span>
                                </Tag>
                            </Descriptions.Item>
                            {selectedBooth.exhibitorName && (
                                <Descriptions.Item label="Exhibitor">
                                    <Text>{selectedBooth.exhibitorName}</Text>
                                </Descriptions.Item>
                            )}
                        </Descriptions>

                        <Card title="Booth Features" size="small">
                            <Space direction="vertical" size="small">
                                {selectedBooth.type === 'shell' && (
                                    <>
                                        <Text>• Basic shell scheme structure</Text>
                                        <Text>• Standard lighting</Text>
                                        <Text>• Company name board</Text>
                                        <Text>• Basic furniture included</Text>
                                    </>
                                )}
                                {selectedBooth.type === 'raw' && (
                                    <>
                                        <Text>• Open space for custom design</Text>
                                        <Text>• No pre-installed infrastructure</Text>
                                        <Text>• Full customization freedom</Text>
                                        <Text>• Requires own build-up</Text>
                                    </>
                                )}
                                {selectedBooth.type === 'premium' && (
                                    <>
                                        <Text>• Premium location</Text>
                                        <Text>• Enhanced visibility</Text>
                                        <Text>• Superior amenities</Text>
                                        <Text>• Priority services</Text>
                                    </>
                                )}
                            </Space>
                        </Card>
                    </Space>
                )}
            </Modal>
        </div>
    );
};

export default BoothBooking;
