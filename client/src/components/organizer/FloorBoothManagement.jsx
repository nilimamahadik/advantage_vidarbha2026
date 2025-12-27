import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Space, Select, Modal, Form, Input, InputNumber, message, Row, Col, Tag, Typography, Tooltip, Radio } from 'antd';
import { PlusOutlined, DragOutlined, CheckOutlined, CloseOutlined, DollarOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

// Removed TypeScript interface and type annotation for props
const FloorBoothManagement = ({
    halls,
    booths,
    onBoothsChange,
}) => {
    const [selectedHall, setSelectedHall] = useState(halls[0] || null);
    const [selectedBooth, setSelectedBooth] = useState(null);
    const [isBoothModalVisible, setIsBoothModalVisible] = useState(false);
    const [isBulkBoothModalVisible, setIsBulkBoothModalVisible] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [form] = Form.useForm();
    const [bulkForm] = Form.useForm();
    const svgRef = useRef(null);

    const scale = 1.5;
    const gridSize = 20 * scale;

    // Update selected hall when halls prop changes
    useEffect(() => {
        if (halls.length > 0 && !selectedHall) {
            setSelectedHall(halls[0]);
        }
    }, [halls, selectedHall]);

    // Get booths for selected hall
    const hallBooths = booths.filter(b => b.hallId === selectedHall?.id);

    // Booth colors based on type
    const boothTypeColors = {
        shell: '#3b82f6',
        raw: '#10b981',
        premium: '#8b5cf6',
    };

    // Booth status colors
    const boothStatusColors = {
        available: '#6b7280',
        interested: '#f59e0b',
        approved: '#10b981',
        booked: '#8b5cf6',
    };

    // Add new booth
    const addBooth = () => {
        if (!selectedHall) {
            message.warning('Please select a hall first');
            return;
        }
        form.resetFields();
        form.setFieldsValue({
            type: 'shell',
            status: 'available',
            width: 50,
            height: 50,
            x: 100,
            y: 100,
            price: 150000,
        });
        setSelectedBooth(null);
        setIsBoothModalVisible(true);
    };

    // Bulk booth creation
    const addBulkBooths = () => {
        if (!selectedHall) {
            message.warning('Please select a hall first');
            return;
        }
        bulkForm.resetFields();
        bulkForm.setFieldsValue({
            quantity: 10,
            type: 'shell',
            status: 'available',
            width: 50,
            height: 50,
            startX: 50,
            startY: 50,
            spacing: 10,
            boothsPerRow: 5,
            price: 150000,
            prefix: 'B',
        });
        setIsBulkBoothModalVisible(true);
    };

    // Handle bulk booth creation
    const handleBulkBoothSubmit = () => {
        if (!selectedHall) return;

        bulkForm.validateFields().then((values) => {
            const {
                quantity,
                type,
                status,
                width,
                height,
                startX,
                startY,
                spacing,
                boothsPerRow,
                price,
                prefix,
            } = values;

            const newBooths = [];
            let currentX = startX;
            let currentY = startY;
            let boothsInCurrentRow = 0;

            for (let i = 0; i < quantity; i++) {
                const boothNumber = String(i + 1).padStart(3, '0');
                newBooths.push({
                    id: `booth-${Date.now()}-${i}`,
                    hallId: selectedHall.id,
                    name: `${prefix}${boothNumber}`,
                    type,
                    status,
                    width,
                    height,
                    x: currentX,
                    y: currentY,
                    price,
                });

                boothsInCurrentRow++;
                if (boothsInCurrentRow >= boothsPerRow) {
                    // Move to next row
                    currentX = startX;
                    currentY += height + spacing;
                    boothsInCurrentRow = 0;
                } else {
                    // Move to next column
                    currentX += width + spacing;
                }
            }

            onBoothsChange([...booths, ...newBooths]);
            setIsBulkBoothModalVisible(false);
            message.success(`${quantity} booths created successfully!`);
        });
    };

    // Edit booth
    const editBooth = (booth) => {
        form.setFieldsValue(booth);
        setSelectedBooth(booth);
        setIsBoothModalVisible(true);
    };

    // Handle booth form submission
    const handleBoothSubmit = () => {
        if (!selectedHall) return;

        form.validateFields().then((values) => {
            if (selectedBooth) {
                // Update existing booth
                const updatedBooths = booths.map(b =>
                    b.id === selectedBooth.id ? { ...b, ...values } : b
                );
                onBoothsChange(updatedBooths);
                message.success('Booth updated successfully');
            } else {
                // Create new booth
                const newBooth = {
                    id: `booth-${Date.now()}`,
                    hallId: selectedHall.id,
                    ...values,
                };
                onBoothsChange([...booths, newBooth]);
                message.success('Booth created successfully');
            }
            setIsBoothModalVisible(false);
        });
    };

    // Delete booth
    const deleteBooth = (boothId) => {
        Modal.confirm({
            title: 'Delete Booth?',
            content: 'This action cannot be undone.',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                onBoothsChange(booths.filter(b => b.id !== boothId));
                message.success('Booth deleted');
            },
        });
    };

    // Approve booth interest
    const approveBooth = (booth) => {
        Modal.confirm({
            title: 'Approve Booth Request?',
            content: `Approve booth ${booth.name} for ${booth.exhibitorName}?`,
            okText: 'Approve',
            onOk: () => {
                const updatedBooths = booths.map(b =>
                    b.id === booth.id ? { ...b, status: 'approved' } : b
                );
                onBoothsChange(updatedBooths);
                message.success('Booth approved! Payment button will appear for exhibitor.');
            },
        });
    };

    // Reject booth interest
    const rejectBooth = (booth) => {
        Modal.confirm({
            title: 'Reject Booth Request?',
            content: `Reject booth ${booth.name} request from ${booth.exhibitorName}?`,
            okText: 'Reject',
            okType: 'danger',
            onOk: () => {
                const updatedBooths = booths.map(b =>
                    b.id === booth.id
                        ? { ...b, status: 'available', exhibitorId: undefined, exhibitorName: undefined }
                        : b
                );
                onBoothsChange(updatedBooths);
                message.success('Booth request rejected');
            },
        });
    };

    // SVG drag handlers
    const handleMouseDown = (e, booth) => {
        setIsDragging(true);
        setSelectedBooth(booth);
        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
            setDragStart({ x: svgP.x - booth.x * scale, y: svgP.y - booth.y * scale });
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging || !selectedBooth) return;
        const svg = svgRef.current;
        if (svg && selectedHall) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

            const newX = Math.max(0, Math.min((svgP.x - dragStart.x) / scale, selectedHall.width - selectedBooth.width));
            const newY = Math.max(0, Math.min((svgP.y - dragStart.y) / scale, selectedHall.height - selectedBooth.height));

            // Snap to grid
            const snappedX = Math.round(newX / 10) * 10;
            const snappedY = Math.round(newY / 10) * 10;

            const updatedBooths = booths.map(b =>
                b.id === selectedBooth.id ? { ...b, x: snappedX, y: snappedY } : b
            );
            onBoothsChange(updatedBooths);
        }
    };

    const handleMouseUp = () => {
        if (isDragging) {
            setIsDragging(false);
            message.success('Booth position updated');
        }
    };

    // Render booth on SVG
    const BoothRect = ({ booth }) => {
        const statusColor = boothStatusColors[booth.status];
        const typeColor = boothTypeColors[booth.type];

        return (
            <g>
                {/* Booth rectangle */}
                <rect
                    x={booth.x * scale}
                    y={booth.y * scale}
                    width={booth.width * scale}
                    height={booth.height * scale}
                    fill={booth.status === 'available' ? typeColor : statusColor}
                    fillOpacity={0.3}
                    stroke={booth.status === 'available' ? typeColor : statusColor}
                    strokeWidth={3}
                    rx={4}
                    cursor="move"
                    onMouseDown={(e) => handleMouseDown(e, booth)}
                    style={{ transition: 'all 0.2s' }}
                />

                {/* Booth name */}
                <text
                    x={(booth.x + booth.width / 2) * scale}
                    y={(booth.y + booth.height / 2 - 10) * scale}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight="700"
                    fill="#333"
                    pointerEvents="none"
                >
                    {booth.name}
                </text>

                {/* Booth type */}
                <text
                    x={(booth.x + booth.width / 2) * scale}
                    y={(booth.y + booth.height / 2 + 5) * scale}
                    textAnchor="middle"
                    fontSize={10}
                    fill="#666"
                    pointerEvents="none"
                >
                    {booth.type.toUpperCase()}
                </text>

                {/* Price */}
                <text
                    x={(booth.x + booth.width / 2) * scale}
                    y={(booth.y + booth.height / 2 + 18) * scale}
                    textAnchor="middle"
                    fontSize={9}
                    fill="#999"
                    pointerEvents="none"
                >
                    ₹{(booth.price / 1000).toFixed(0)}K
                </text>

                {/* Status indicator */}
                {booth.status !== 'available' && (
                    <circle
                        cx={(booth.x + booth.width - 8) * scale}
                        cy={(booth.y + 8) * scale}
                        r={6}
                        fill={statusColor}
                    />
                )}

                {/* Exhibitor name if assigned */}
                {booth.exhibitorName && (
                    <text
                        x={(booth.x + booth.width / 2) * scale}
                        y={(booth.y + booth.height - 5) * scale}
                        textAnchor="middle"
                        fontSize={8}
                        fill="#555"
                        fontStyle="italic"
                        pointerEvents="none"
                    >
                        {booth.exhibitorName}
                    </text>
                )}
            </g>
        );
    };

    return (
        <div>
            <Row gutter={[20, 20]}>
                {/* Left Panel: Hall Selector & Booth List */}
                <Col xs={24} lg={8}>
                    <Space direction="vertical" style={{ width: '100%' }} size="middle">
                        <Card title="Select Hall" size="small">
                            <Select
                                style={{ width: '100%' }}
                                value={selectedHall?.id}
                                onChange={(hallId) => {
                                    const hall = halls.find(h => h.id === hallId);
                                    setSelectedHall(hall || null);
                                }}
                            >
                                {halls.map(hall => (
                                    <Option key={hall.id} value={hall.id}>
                                        {hall.name} ({hall.booths.length} booths)
                                    </Option>
                                ))}
                            </Select>
                        </Card>

                        <Card
                            title="Booths"
                            size="small"
                            extra={
                                <Space size="small">
                                    <Button type="dashed" size="small" icon={<PlusOutlined />} onClick={addBulkBooths}>
                                        Bulk Add
                                    </Button>
                                    <Button type="primary" size="small" icon={<PlusOutlined />} onClick={addBooth}>
                                        Add
                                    </Button>
                                </Space>
                            }
                        >
                            <Space direction="vertical" style={{ width: '100%' }} size="small">
                                {hallBooths.length === 0 && (
                                    <Text type="secondary">No booths in this hall</Text>
                                )}
                                {hallBooths.map(booth => (
                                    <Card key={booth.id} size="small" type="inner">
                                        <Space direction="vertical" size={4} style={{ width: '100%' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Text strong>{booth.name}</Text>
                                                <Tag color={boothStatusColors[booth.status]}>
                                                    {booth.status.toUpperCase()}
                                                </Tag>
                                            </div>
                                            <Text type="secondary" style={{ fontSize: 11 }}>
                                                {booth.type} | ₹{(booth.price / 1000).toFixed(0)}K
                                            </Text>
                                            {booth.exhibitorName && (
                                                <Text style={{ fontSize: 11, color: '#f97316' }}>
                                                    📋 {booth.exhibitorName}
                                                </Text>
                                            )}
                                            <Space size="small" style={{ marginTop: 4 }}>
                                                <Button
                                                    size="small"
                                                    icon={<EditOutlined />}
                                                    onClick={() => editBooth(booth)}
                                                />
                                                {booth.status === 'interested' && (
                                                    <>
                                                        <Tooltip title="Approve Request">
                                                            <Button
                                                                size="small"
                                                                type="primary"
                                                                icon={<CheckOutlined />}
                                                                onClick={() => approveBooth(booth)}
                                                            />
                                                        </Tooltip>
                                                        <Tooltip title="Reject Request">
                                                            <Button
                                                                size="small"
                                                                danger
                                                                icon={<CloseOutlined />}
                                                                onClick={() => rejectBooth(booth)}
                                                            />
                                                        </Tooltip>
                                                    </>
                                                )}
                                                <Button
                                                    size="small"
                                                    danger
                                                    icon={<DeleteOutlined />}
                                                    onClick={() => deleteBooth(booth.id)}
                                                />
                                            </Space>
                                        </Space>
                                    </Card>
                                ))}
                            </Space>
                        </Card>

                        {/* Legend */}
                        <Card title="Legend" size="small">
                            <Space direction="vertical" size="small" style={{ width: '100%' }}>
                                <Text strong style={{ fontSize: 12 }}>Booth Types:</Text>
                                {Object.entries(boothTypeColors).map(([type, color]) => (
                                    <Space key={type} size="small">
                                        <div style={{ width: 16, height: 16, background: color, borderRadius: 2 }} />
                                        <Text style={{ fontSize: 11 }}>{type.toUpperCase()}</Text>
                                    </Space>
                                ))}
                                <Text strong style={{ fontSize: 12, marginTop: 8, display: 'block' }}>Booth Status:</Text>
                                {Object.entries(boothStatusColors).map(([status, color]) => (
                                    <Space key={status} size="small">
                                        <div style={{ width: 16, height: 16, background: color, borderRadius: 2 }} />
                                        <Text style={{ fontSize: 11 }}>{status.toUpperCase()}</Text>
                                    </Space>
                                ))}
                            </Space>
                        </Card>
                    </Space>
                </Col>

                {/* Right Panel: Floor Map */}
                <Col xs={24} lg={16}>
                    {!selectedHall ? (
                        <Card>
                            <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                                <Title level={4} type="secondary">Select a Hall</Title>
                                <Text type="secondary">Choose a hall to manage booths</Text>
                            </div>
                        </Card>
                    ) : (
                        <Card title={`${selectedHall.name} - Floor Map`} extra={<DragOutlined />}>
                            <div style={{ marginBottom: 12 }}>
                                <Space>
                                    <Tag color="blue">Available: {hallBooths.filter(b => b.status === 'available').length}</Tag>
                                    <Tag color="orange">Interested: {hallBooths.filter(b => b.status === 'interested').length}</Tag>
                                    <Tag color="green">Approved: {hallBooths.filter(b => b.status === 'approved').length}</Tag>
                                    <Tag color="purple">Booked: {hallBooths.filter(b => b.status === 'booked').length}</Tag>
                                </Space>
                            </div>

                            <svg
                                ref={svgRef}
                                width="100%"
                                height={500}
                                viewBox={`0 0 ${selectedHall.width * scale} ${selectedHall.height * scale}`}
                                style={{ border: '2px solid #d9d9d9', borderRadius: 8, background: '#fafafa', cursor: isDragging ? 'grabbing' : 'default' }}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseUp}
                            >
                                {/* Grid */}
                                <defs>
                                    <pattern
                                        id="grid-pattern"
                                        width={gridSize}
                                        height={gridSize}
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <path
                                            d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
                                            fill="none"
                                            stroke="#e0e0e0"
                                            strokeWidth="1"
                                        />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid-pattern)" />

                                {/* Rooms/Zones (background) */}
                                {selectedHall.rooms.map(room => (
                                    <rect
                                        key={room.id}
                                        x={room.x * scale}
                                        y={room.y * scale}
                                        width={room.width * scale}
                                        height={room.height * scale}
                                        fill="#e5e7eb"
                                        fillOpacity={0.2}
                                        stroke="#9ca3af"
                                        strokeWidth={1}
                                        strokeDasharray="5,5"
                                        rx={4}
                                    />
                                ))}

                                {/* Booths */}
                                {hallBooths.map(booth => (
                                    <BoothRect key={booth.id} booth={booth} />
                                ))}

                                {/* Hint text */}
                                <text x={10} y={20} fontSize={11} fill="#999">
                                    Drag booths to reposition | Click to edit
                                </text>
                            </svg>
                        </Card>
                    )}
                </Col>
            </Row>

            {/* Booth Modal */}
            <Modal
                title={selectedBooth ? 'Edit Booth' : 'Create Booth'}
                open={isBoothModalVisible}
                onOk={handleBoothSubmit}
                onCancel={() => setIsBoothModalVisible(false)}
                width={600}
            >
                <Form form={form} layout="vertical">
                    <Row gutter={16}>
                        <Col xs={24} sm={12}>
                            <Form.Item
                                label="Booth Name"
                                name="name"
                                rules={[{ required: true, message: 'Please enter booth name' }]}
                            >
                                <Input placeholder="e.g., A-101" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                            <Form.Item
                                label="Booth Type"
                                name="type"
                                rules={[{ required: true }]}
                            >
                                <Select>
                                    <Option value="shell">Shell</Option>
                                    <Option value="raw">Raw</Option>
                                    <Option value="premium">Premium</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col xs={24} sm={12}>
                            <Form.Item
                                label="Width"
                                name="width"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={30} max={150} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                            <Form.Item
                                label="Height"
                                name="height"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={30} max={150} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col xs={24} sm={12}>
                            <Form.Item
                                label="X Position"
                                name="x"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={0} max={selectedHall ? selectedHall.width : 500} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12}>
                            <Form.Item
                                label="Y Position"
                                name="y"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={0} max={selectedHall ? selectedHall.height : 400} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        label="Price (₹)"
                        name="price"
                        rules={[{ required: true }]}
                    >
                        <InputNumber
                            min={0}
                            style={{ width: '100%' }}
                            formatter={value => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            parser={value => (value ? value.replace(/₹\s?|(,*)/g, '') : '')}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Status"
                        name="status"
                        rules={[{ required: true }]}
                    >
                        <Radio.Group>
                            <Radio value="available">Available</Radio>
                            <Radio value="interested">Interested</Radio>
                            <Radio value="approved">Approved</Radio>
                            <Radio value="booked">Booked</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Modal>

            {/* Bulk Booth Creation Modal */}
            <Modal
                title="Bulk Create Booths"
                open={isBulkBoothModalVisible}
                onOk={handleBulkBoothSubmit}
                onCancel={() => setIsBulkBoothModalVisible(false)}
                width={700}
            >
                <Form form={bulkForm} layout="vertical">
                    <Row gutter={16}>
                        <Col xs={24} sm={8}>
                            <Form.Item
                                label="Quantity"
                                name="quantity"
                                rules={[{ required: true, message: 'Please enter quantity' }]}
                            >
                                <InputNumber min={1} max={100} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={8}>
                            <Form.Item
                                label="Booth Prefix"
                                name="prefix"
                                rules={[{ required: true, message: 'Please enter prefix' }]}
                            >
                                <Input placeholder="e.g., A, B, C" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={8}>
                            <Form.Item
                                label="Booth Type"
                                name="type"
                                rules={[{ required: true }]}
                            >
                                <Select>
                                    <Option value="shell">Shell</Option>
                                    <Option value="raw">Raw</Option>
                                    <Option value="premium">Premium</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item
                                label="Booth Width"
                                name="width"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={30} max={150} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                label="Booth Height"
                                name="height"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={30} max={150} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                label="Spacing"
                                name="spacing"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={5} max={50} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item
                                label="Start X Position"
                                name="startX"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={0} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                label="Start Y Position"
                                name="startY"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={0} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                label="Booths Per Row"
                                name="boothsPerRow"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={1} max={20} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Price Per Booth (₹)"
                                name="price"
                                rules={[{ required: true }]}
                            >
                                <InputNumber
                                    min={0}
                                    style={{ width: '100%' }}
                                    formatter={value => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    parser={value => (value ? value.replace(/₹\s?|(,*)/g, '') : '')}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Status"
                                name="status"
                                rules={[{ required: true }]}
                            >
                                <Select>
                                    <Option value="available">Available</Option>
                                    <Option value="interested">Interested</Option>
                                    <Option value="approved">Approved</Option>
                                    <Option value="booked">Booked</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <div style={{
                        padding: '12px',
                        background: '#f0f9ff',
                        borderRadius: '8px',
                        border: '1px solid #bae6fd'
                    }}>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            ℹ️ Booths will be created in a grid layout. For example: With 10 booths and 5 per row,
                            you'll get 2 rows of booths automatically arranged with the specified spacing.
                        </Text>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default FloorBoothManagement;
