import React, { useState, useEffect } from 'react';
import { Card, Button, Space, Input, Form, Row, Col, Slider, Select, message, Modal, Typography, Divider, Tabs } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, EyeOutlined, EnvironmentOutlined, LayoutOutlined } from '@ant-design/icons';
import AdvancedFloorMapBuilder from './AdvancedFloorMapBuilder';

const { Title, Text } = Typography;

const HallsZonesManager = ({ halls, onChange }) => {
    const [selectedHall, setSelectedHall] = useState(null);
    const [isHallModalVisible, setIsHallModalVisible] = useState(false);
    const [isRoomModalVisible, setIsRoomModalVisible] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);
    const [activeTab, setActiveTab] = useState('floorplan');
    const [form] = Form.useForm();
    const [roomForm] = Form.useForm();

    // Hall operations
    const addHall = () => {
        form.resetFields();
        setIsHallModalVisible(true);
    };

    const handleHallSubmit = () => {
        form.validateFields().then((values) => {
            const newHall = {
                id: `hall-${Date.now()}`,
                name: values.name,
                width: values.width,
                height: values.height,
                rooms: [],
                booths: [],
            };
            onChange([...halls, newHall]);
            setIsHallModalVisible(false);
            message.success('Hall created successfully');
        });
    };

    const deleteHall = (hallId) => {
        Modal.confirm({
            title: 'Delete Hall?',
            content: 'This will also delete all rooms/zones inside this hall.',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                onChange(halls.filter(h => h.id !== hallId));
                if (selectedHall?.id === hallId) {
                    setSelectedHall(null);
                }
                message.success('Hall deleted');
            },
        });
    };

    // Room/Zone operations
    const addRoom = () => {
        if (!selectedHall) {
            message.warning('Please select a hall first');
            return;
        }
        roomForm.resetFields();
        roomForm.setFieldsValue({
            type: 'zone',
            width: 100,
            height: 80,
            x: 50,
            y: 50,
        });
        setEditingRoom(null);
        setIsRoomModalVisible(true);
    };

    const editRoom = (room) => {
        roomForm.setFieldsValue(room);
        setEditingRoom(room);
        setIsRoomModalVisible(true);
    };

    const handleRoomSubmit = () => {
        if (!selectedHall) return;

        roomForm.validateFields().then((values) => {
            const updatedHalls = halls.map(hall => {
                if (hall.id === selectedHall.id) {
                    let updatedRooms;
                    if (editingRoom) {
                        updatedRooms = hall.rooms.map(room =>
                            room.id === editingRoom.id ? { ...room, ...values } : room
                        );
                    } else {
                        const newRoom = {
                            id: `room-${Date.now()}`,
                            ...values,
                        };
                        updatedRooms = [...hall.rooms, newRoom];
                    }
                    return { ...hall, rooms: updatedRooms };
                }
                return hall;
            });

            onChange(updatedHalls);
            setSelectedHall(updatedHalls.find(h => h.id === selectedHall.id) || null);
            setIsRoomModalVisible(false);
            message.success(editingRoom ? 'Room updated' : 'Room created');
        });
    };

    const deleteRoom = (roomId) => {
        if (!selectedHall) return;

        Modal.confirm({
            title: 'Delete Room/Zone?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                const updatedHalls = halls.map(hall => {
                    if (hall.id === selectedHall.id) {
                        return { ...hall, rooms: hall.rooms.filter(r => r.id !== roomId) };
                    }
                    return hall;
                });
                onChange(updatedHalls);
                setSelectedHall(updatedHalls.find(h => h.id === selectedHall.id) || null);
                message.success('Room deleted');
            },
        });
    };

    // Visual preview component
    const RoomPreview = ({ room, scale }) => {
        const colors = {
            conference: '#3b82f6',
            exhibition: '#10b981',
            meeting: '#f59e0b',
            storage: '#6b7280',
            zone: '#8b5cf6',
        };

        return (
            <g>
                <rect
                    x={room.x * scale}
                    y={room.y * scale}
                    width={room.width * scale}
                    height={room.height * scale}
                    fill={room.color || colors[room.type]}
                    fillOpacity={0.3}
                    stroke={room.color || colors[room.type]}
                    strokeWidth={2}
                    rx={4}
                />
                <text
                    x={(room.x + room.width / 2) * scale}
                    y={(room.y + room.height / 2) * scale}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={12}
                    fill="#333"
                    fontWeight="600"
                >
                    {room.name}
                </text>
                <text
                    x={(room.x + room.width / 2) * scale}
                    y={(room.y + room.height / 2 + 15) * scale}
                    textAnchor="middle"
                    fontSize={10}
                    fill="#666"
                >
                    {room.width}×{room.height}
                </text>
            </g>
        );
    };

    const FloorPreview = ({ hall }) => {
        const scale = 2;
        const gridSize = 20 * scale;
        const viewWidth = hall.width * scale;
        const viewHeight = hall.height * scale;
        const [floorElements, setFloorElements] = useState([]);

        // Load saved floor plan elements
        useEffect(() => {
            const savedPlans = JSON.parse(localStorage.getItem('floorPlans') || '[]');
            console.log('FloorPreview: Looking for hall.id:', hall.id);
            console.log('FloorPreview: Available saved plans:', savedPlans.map(p => ({ hallId: p.hallId, elementsCount: p.elements?.length })));

            const hallPlan = savedPlans.find((plan) => plan.hallId === hall.id);
            console.log('FloorPreview: Found hallPlan:', hallPlan ? `Yes (${hallPlan.elements?.length} elements)` : 'No');

            if (hallPlan && hallPlan.elements) {
                setFloorElements(hallPlan.elements);
                console.log('FloorPreview: Loaded floor elements:', hallPlan.elements.length);
            } else {
                setFloorElements([]);
                console.log('FloorPreview: No floor elements found for this hall');
            }
        }, [hall.id]);

        // Render floor element
        const renderFloorElement = (element) => {
            // Handle circle
            if (element.type === 'circle' && element.radius) {
                return (
                    <g key={element.id}>
                        <circle
                            cx={element.x * scale}
                            cy={element.y * scale}
                            r={element.radius * scale}
                            fill={element.color || '#06b6d4'}
                            fillOpacity={0.4}
                            stroke={element.color || '#06b6d4'}
                            strokeWidth={1.5}
                        />
                        {element.label && (
                            <text
                                x={element.x * scale}
                                y={element.y * scale}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize={9}
                                fontWeight="600"
                                fill="#333"
                            >
                                {element.label}
                            </text>
                        )}
                    </g>
                );
            }

            // Handle ellipse
            if (element.type === 'ellipse' && element.radiusX && element.radiusY) {
                return (
                    <g key={element.id}>
                        <ellipse
                            cx={element.x * scale}
                            cy={element.y * scale}
                            rx={element.radiusX * scale}
                            ry={element.radiusY * scale}
                            fill={element.color || '#06b6d4'}
                            fillOpacity={0.4}
                            stroke={element.color || '#06b6d4'}
                            strokeWidth={1.5}
                        />
                        {element.label && (
                            <text
                                x={element.x * scale}
                                y={element.y * scale}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize={9}
                                fontWeight="600"
                                fill="#333"
                            >
                                {element.label}
                            </text>
                        )}
                    </g>
                );
            }

            // Handle polygon
            if (element.type === 'polygon' && element.points && element.points.length > 0) {
                const pointsString = element.points.map(p => `${p.x * scale},${p.y * scale}`).join(' ');
                return (
                    <g key={element.id}>
                        <polygon
                            points={pointsString}
                            fill={element.color || '#8b5cf6'}
                            fillOpacity={0.4}
                            stroke={element.color || '#8b5cf6'}
                            strokeWidth={1.5}
                        />
                        {element.label && element.points.length > 0 && (
                            <text
                                x={(element.points.reduce((sum, p) => sum + p.x, 0) / element.points.length) * scale}
                                y={(element.points.reduce((sum, p) => sum + p.y, 0) / element.points.length) * scale}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize={9}
                                fontWeight="600"
                                fill="#333"
                            >
                                {element.label}
                            </text>
                        )}
                    </g>
                );
            }

            // Handle text overlays
            if (element.type.startsWith('text_') && element.text) {
                return (
                    <g key={element.id}>
                        {element.backgroundColor && element.backgroundColor !== 'transparent' && (
                            <rect
                                x={(element.x - (element.padding || 0)) * scale}
                                y={(element.y - (element.padding || 0)) * scale}
                                width={(element.width || 100) * scale}
                                height={(element.height || 30) * scale}
                                fill={element.backgroundColor}
                                opacity={element.opacity || 1}
                                rx={(element.borderRadius || 0) * scale}
                            />
                        )}
                        <text
                            x={element.x * scale}
                            y={element.y * scale}
                            fontSize={(element.fontSize || 14) * 0.7}
                            fontWeight={element.fontWeight || 'normal'}
                            fontFamily={element.fontFamily || 'Arial'}
                            fill={element.textColor || '#000'}
                            textAnchor={element.textAlign === 'center' ? 'middle' : element.textAlign === 'right' ? 'end' : 'start'}
                            fontStyle={element.fontStyle || 'normal'}
                        >
                            {element.text.split('\n').map((line, i) => (
                                <tspan key={i} x={element.x * scale} dy={i === 0 ? 0 : '1.2em'}>
                                    {line}
                                </tspan>
                            ))}
                        </text>
                    </g>
                );
            }

            // Handle standard rectangular elements (doors, furniture, etc.)
            const width = element.width || 20;
            const height = element.height || 20;
            const color = element.color || '#94a3b8';

            // Icon mapping for different element types
            const icons = {
                gate: '🚪', door: '🚪', exit: '🚪', emergency_exit: '🚨',
                toilet_male: '🚹', toilet_female: '🚺', toilet_disabled: '♿',
                tree: '🌳', plant: '🌿', flower_pot: '🌺',
                chair: '💺', table: '🪑', bench: '🪑', sofa: '🛋️',
                pillar: '⬛', wall: '🧱', stairs: '🪜',
                water_cooler: '💧', dustbin: '🗑️', fire_extinguisher: '🧯', first_aid: '⚕️',
                info_desk: 'ℹ️', reception: '🏨', security_post: '🔒',
            };

            const icon = icons[element.type] || '📦';

            return (
                <g key={element.id}>
                    <rect
                        x={element.x * scale}
                        y={element.y * scale}
                        width={width * scale}
                        height={height * scale}
                        fill={color}
                        fillOpacity={element.type.includes('road') || element.type.includes('pathway') ? 0.4 : 0.6}
                        stroke={color}
                        strokeWidth={1.5}
                        rx={3}
                    />
                    <text
                        x={(element.x + width / 2) * scale}
                        y={(element.y + height / 2) * scale}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize={Math.min(width, height) * scale * 0.35}
                        fill="#fff"
                        fontWeight="600"
                    >
                        {icon}
                    </text>
                    {element.label && (
                        <text
                            x={(element.x + width / 2) * scale}
                            y={(element.y + height + 10) * scale}
                            textAnchor="middle"
                            fontSize={8}
                            fill="#333"
                            fontWeight="500"
                        >
                            {element.label}
                        </text>
                    )}
                </g>
            );
        };

        return (
            <Card title="Floor Preview" size="small">
                <svg
                    width="100%"
                    height={400}
                    viewBox={`0 0 ${viewWidth} ${viewHeight}`}
                    style={{ border: '1px solid #d9d9d9', borderRadius: 8, background: '#fafafa' }}
                >
                    {/* Grid */}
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
                                stroke="#e5e5e5"
                                strokeWidth="0.5"
                            />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* Debug: Show if we have floor elements */}
                    {floorElements.length > 0 && (
                        <rect x={5} y={5} width={150} height={20} fill="#10b981" opacity={0.8} rx={4} />
                    )}
                    {floorElements.length > 0 && (
                        <text x={10} y={18} fontSize={11} fill="white" fontWeight="600">
                            🎨 {floorElements.length} Floor Elements
                        </text>
                    )}

                    {/* Floor Elements - render FIRST (bottom layer) */}
                    {floorElements.map(element => renderFloorElement(element))}

                    {/* Rooms/Zones - render on TOP of floor elements */}
                    {hall.rooms.map(room => (
                        <RoomPreview key={room.id} room={room} scale={scale} />
                    ))}

                    {/* Dimensions */}
                    <text x={10} y={20} fontSize={12} fill="#999">
                        {hall.width} × {hall.height} units
                    </text>
                    {floorElements.length > 0 && (
                        <text x={10} y={35} fontSize={10} fill="#10b981">
                            ✓ {floorElements.length} floor elements
                        </text>
                    )}
                </svg>
            </Card>
        );
    };

    return (
        <div>
            {/* Top Section - Floor Plan Designer (Always Visible) */}
            <Card style={{ marginBottom: 20 }}>
                <AdvancedFloorMapBuilder
                    halls={halls}
                    booths={[]}
                    onHallsChange={onChange}
                />
            </Card>

            {/* Bottom Section - Hall Management */}
            <Row gutter={[20, 20]}>
                {/* Left Panel: Halls List */}
                <Col xs={24} lg={8}>
                    <Card
                        title="Halls"
                        extra={
                            <Button type="primary" size="small" icon={<PlusOutlined />} onClick={addHall}>
                                New Hall
                            </Button>
                        }
                    >
                        <Space direction="vertical" style={{ width: '100%' }}>
                            {halls.length === 0 && (
                                <Text type="secondary">No halls created yet. Add your first hall.</Text>
                            )}
                            {halls.map(hall => (
                                <Card
                                    key={hall.id}
                                    size="small"
                                    hoverable
                                    onClick={() => setSelectedHall(hall)}
                                    style={{
                                        background: selectedHall?.id === hall.id ? '#fff7ed' : undefined,
                                        borderColor: selectedHall?.id === hall.id ? '#f97316' : undefined,
                                    }}
                                >
                                    <Space direction="vertical" style={{ width: '100%' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <Text strong>{hall.name}</Text>
                                            <Button
                                                danger
                                                type="text"
                                                size="small"
                                                icon={<DeleteOutlined />}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteHall(hall.id);
                                                }}
                                            />
                                        </div>
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                            {hall.width} × {hall.height} units
                                        </Text>
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                            Rooms/Zones: {hall.rooms.length}
                                        </Text>
                                    </Space>
                                </Card>
                            ))}
                        </Space>
                    </Card>
                </Col>

                {/* Right Panel: Selected Hall Details */}
                <Col xs={24} lg={16}>
                    {!selectedHall ? (
                        <Card>
                            <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                                <EyeOutlined style={{ fontSize: 48, marginBottom: 16 }} />
                                <Title level={4} type="secondary">Select a Hall</Title>
                                <Text type="secondary">Choose a hall from the left to manage rooms and zones</Text>
                            </div>
                        </Card>
                    ) : (
                        <Card
                            title={`${selectedHall.name} - Rooms & Zones`}
                            extra={
                                <Button type="primary" icon={<PlusOutlined />} onClick={addRoom}>
                                    Add Room/Zone
                                </Button>
                            }
                        >
                            <Space direction="vertical" style={{ width: '100%' }} size="middle">
                                {selectedHall.rooms.length === 0 && (
                                    <Text type="secondary">No rooms/zones added yet.</Text>
                                )}
                                {selectedHall.rooms.map(room => (
                                    <Card key={room.id} size="small" type="inner">
                                        <Row align="middle">
                                            <Col flex="auto">
                                                <Space direction="vertical" size={0}>
                                                    <Text strong>{room.name}</Text>
                                                    <Text type="secondary" style={{ fontSize: 12 }}>
                                                        Type: {room.type} | Size: {room.width}×{room.height} | Position: ({room.x}, {room.y})
                                                    </Text>
                                                </Space>
                                            </Col>
                                            <Col>
                                                <Space>
                                                    <Button
                                                        size="small"
                                                        icon={<EditOutlined />}
                                                        onClick={() => editRoom(room)}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        danger
                                                        size="small"
                                                        icon={<DeleteOutlined />}
                                                        onClick={() => deleteRoom(room.id)}
                                                    />
                                                </Space>
                                            </Col>
                                        </Row>
                                    </Card>
                                ))}
                            </Space>
                            <div style={{ marginTop: 20 }}>
                                <FloorPreview hall={selectedHall} />
                            </div>
                        </Card>
                    )}
                </Col>
            </Row>            {/* Hall Creation Modal */}
            <Modal
                title="Create New Hall"
                open={isHallModalVisible}
                onOk={handleHallSubmit}
                onCancel={() => setIsHallModalVisible(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item
                        label="Hall Name"
                        name="name"
                        rules={[{ required: true, message: 'Please enter hall name' }]}
                    >
                        <Input placeholder="e.g., Hall A" />
                    </Form.Item>
                    <Form.Item
                        label="Width (units)"
                        name="width"
                        rules={[{ required: true }]}
                        initialValue={500}
                    >
                        <Slider min={200} max={1000} step={10} />
                    </Form.Item>
                    <Form.Item
                        label="Height (units)"
                        name="height"
                        rules={[{ required: true }]}
                        initialValue={400}
                    >
                        <Slider min={200} max={800} step={10} />
                    </Form.Item>
                </Form>
            </Modal>

            {/* Room/Zone Modal */}
            <Modal
                title={editingRoom ? 'Edit Room/Zone' : 'Add Room/Zone'}
                open={isRoomModalVisible}
                onOk={handleRoomSubmit}
                onCancel={() => setIsRoomModalVisible(false)}
                width={600}
            >
                <Form form={roomForm} layout="vertical">
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: 'Please enter room name' }]}
                    >
                        <Input placeholder="e.g., Conference Room 1" />
                    </Form.Item>

                    <Form.Item
                        label="Type"
                        name="type"
                        rules={[{ required: true }]}
                    >
                        <Select>
                            <Select.Option value="zone">Zone</Select.Option>
                            <Select.Option value="conference">Conference</Select.Option>
                            <Select.Option value="exhibition">Exhibition</Select.Option>
                            <Select.Option value="meeting">Meeting</Select.Option>
                            <Select.Option value="storage">Storage</Select.Option>
                        </Select>
                    </Form.Item>

                    <Divider>Dimensions</Divider>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item label="Width" name="width" rules={[{ required: true }]}>
                                <Slider min={30} max={300} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Height" name="height" rules={[{ required: true }]}>
                                <Slider min={30} max={250} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Divider>Position</Divider>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item label="X Position" name="x" rules={[{ required: true }]}>
                                <Slider min={0} max={selectedHall ? selectedHall.width - 50 : 450} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Y Position" name="y" rules={[{ required: true }]}>
                                <Slider min={0} max={selectedHall ? selectedHall.height - 50 : 350} />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
        </div>
    );
};

export default HallsZonesManager;
