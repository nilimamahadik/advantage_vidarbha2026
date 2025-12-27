import React, { useState, useRef } from 'react';
import { Card, Button, Space, Select, Tabs, message, Typography, Tooltip, Row, Col, Tag, Modal, Form, Input, InputNumber, ColorPicker } from 'antd';
import { PlusOutlined, DeleteOutlined, DragOutlined, EnvironmentOutlined, HomeOutlined, CarOutlined } from '@ant-design/icons';
// import type { Hall, FloorElement, FloorElementType, Booth, Room } from '@/types';
import { mockFloorElements } from '@/data/mockData';

const { Title, Text } = Typography;
const { Option } = Select;

// interface FloorMapBuilderProps {
//     halls: Hall[];
//     booths: Booth[];
//     onHallsChange?: (halls: Hall[]) => void;
// }

// Element categories and icons
const elementCategories = {
    'Entry/Exit': {
        elements: ['gate', 'door', 'exit', 'emergency_exit'],
        icon: '🚪',
        color: '#3b82f6'
    },
    'Facilities': {
        elements: ['toilet_male', 'toilet_female', 'toilet_disabled'],
        icon: '🚻',
        color: '#8b5cf6'
    },
    'Nature': {
        elements: ['tree', 'plant', 'flower_pot', 'fountain'],
        icon: '🌳',
        color: '#10b981'
    },
    'Furniture': {
        elements: ['chair', 'table', 'bench', 'sofa'],
        icon: '🪑',
        color: '#f59e0b'
    },
    'Infrastructure': {
        elements: ['pillar', 'wall', 'stairs', 'elevator', 'escalator'],
        icon: '🏛️',
        color: '#6b7280'
    },
    'Pathways': {
        elements: ['road', 'pathway', 'walkway'],
        icon: '🛣️',
        color: '#94a3b8'
    },
    'Utilities': {
        elements: ['water_cooler', 'dustbin', 'fire_extinguisher', 'first_aid'],
        icon: '🔧',
        color: '#ef4444'
    },
    'Info Points': {
        elements: ['info_desk', 'reception', 'security_post'],
        icon: 'ℹ️',
        color: '#06b6d4'
    },
    'Parking': {
        elements: ['parking_space', 'vip_parking'],
        icon: '🚗',
        color: '#84cc16'
    }
};

// Element display configuration
const elementConfig = {
    // Entry/Exit
    gate: { label: 'Gate', icon: '🚪', defaultWidth: 40, defaultHeight: 10, color: '#3b82f6' },
    door: { label: 'Door', icon: '🚪', defaultWidth: 20, defaultHeight: 8, color: '#3b82f6' },
    exit: { label: 'Exit', icon: '🚪', defaultWidth: 20, defaultHeight: 8, color: '#ef4444' },
    emergency_exit: { label: 'Emergency Exit', icon: '🆘', defaultWidth: 25, defaultHeight: 8, color: '#dc2626' },

    // Facilities
    toilet_male: { label: 'Men Toilet', icon: '🚹', defaultWidth: 40, defaultHeight: 40, color: '#3b82f6' },
    toilet_female: { label: 'Women Toilet', icon: '🚺', defaultWidth: 40, defaultHeight: 40, color: '#ec4899' },
    toilet_disabled: { label: 'Accessible Toilet', icon: '♿', defaultWidth: 40, defaultHeight: 40, color: '#8b5cf6' },

    // Nature
    tree: { label: 'Tree', icon: '🌳', defaultWidth: 30, defaultHeight: 30, color: '#10b981' },
    plant: { label: 'Plant', icon: '🪴', defaultWidth: 15, defaultHeight: 15, color: '#10b981' },
    flower_pot: { label: 'Flower Pot', icon: '🌺', defaultWidth: 12, defaultHeight: 12, color: '#f59e0b' },
    fountain: { label: 'Fountain', icon: '⛲', defaultWidth: 50, defaultHeight: 50, color: '#06b6d4' },

    // Furniture
    chair: { label: 'Chair', icon: '🪑', defaultWidth: 15, defaultHeight: 15, color: '#f59e0b' },
    table: { label: 'Table', icon: '🪑', defaultWidth: 40, defaultHeight: 40, color: '#f59e0b' },
    bench: { label: 'Bench', icon: '🪑', defaultWidth: 50, defaultHeight: 20, color: '#f59e0b' },
    sofa: { label: 'Sofa', icon: '🛋️', defaultWidth: 60, defaultHeight: 25, color: '#8b5cf6' },

    // Infrastructure
    pillar: { label: 'Pillar', icon: '🏛️', defaultWidth: 20, defaultHeight: 20, color: '#6b7280' },
    wall: { label: 'Wall', icon: '🧱', defaultWidth: 10, defaultHeight: 100, color: '#6b7280' },
    stairs: { label: 'Stairs', icon: '🪜', defaultWidth: 40, defaultHeight: 60, color: '#6b7280' },
    elevator: { label: 'Elevator', icon: '🛗', defaultWidth: 50, defaultHeight: 50, color: '#6b7280' },
    escalator: { label: 'Escalator', icon: '〰️', defaultWidth: 40, defaultHeight: 80, color: '#6b7280' },

    // Pathways
    road: { label: 'Road', icon: '🛣️', defaultWidth: 600, defaultHeight: 30, color: '#94a3b8' },
    pathway: { label: 'Pathway', icon: '🛤️', defaultWidth: 20, defaultHeight: 200, color: '#cbd5e1' },
    walkway: { label: 'Walkway', icon: '🚶', defaultWidth: 50, defaultHeight: 200, color: '#e2e8f0' },

    // Utilities
    water_cooler: { label: 'Water Cooler', icon: '💧', defaultWidth: 15, defaultHeight: 15, color: '#06b6d4' },
    dustbin: { label: 'Dustbin', icon: '🗑️', defaultWidth: 10, defaultHeight: 10, color: '#6b7280' },
    fire_extinguisher: { label: 'Fire Extinguisher', icon: '🧯', defaultWidth: 12, defaultHeight: 12, color: '#ef4444' },
    first_aid: { label: 'First Aid', icon: '🏥', defaultWidth: 25, defaultHeight: 25, color: '#ef4444' },

    // Info Points
    info_desk: { label: 'Info Desk', icon: 'ℹ️', defaultWidth: 50, defaultHeight: 30, color: '#06b6d4' },
    reception: { label: 'Reception', icon: '🏨', defaultWidth: 60, defaultHeight: 35, color: '#8b5cf6' },
    security_post: { label: 'Security', icon: '👮', defaultWidth: 40, defaultHeight: 30, color: '#f59e0b' },

    // Parking
    parking_space: { label: 'Parking', icon: '🅿️', defaultWidth: 25, defaultHeight: 50, color: '#84cc16' },
    vip_parking: { label: 'VIP Parking', icon: '⭐', defaultWidth: 30, defaultHeight: 50, color: '#f59e0b' },
};

const FloorMapBuilder = ({
    halls,
    booths,
    onHallsChange,
}) => {
    const [selectedHall, setSelectedHall] = useState(halls[0] || null);
    const [floorElements, setFloorElements] = useState(mockFloorElements);
    const [selectedElement, setSelectedElement] = useState(null);
    const [selectedElementType, setSelectedElementType] = useState('gate');
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [isElementModalVisible, setIsElementModalVisible] = useState(false);
    const [form] = Form.useForm();
    const svgRef = useRef(null);

    const scale = 1.2;
    const gridSize = 20 * scale;

    // Get booths for selected hall
    const hallBooths = booths.filter(b => b.hallId === selectedHall?.id);

    // Add new floor element
    const addFloorElement = (type) => {
        if (!selectedHall) {
            message.warning('Please select a hall first');
            return;
        }

        const config = elementConfig[type];
        const newElement = {
            id: `element-${Date.now()}`,
            type,
            x: 100,
            y: 100,
            width: config.defaultWidth,
            height: config.defaultHeight,
            rotation: 0,
            color: config.color,
            isClickable: false,
        };

        setFloorElements([...floorElements, newElement]);
        message.success(`${config.label} added to floor map`);
    };

    // Edit floor element
    const editElement = (element) => {
        form.setFieldsValue({
            ...element,
            label: element.label || '',
        });
        setSelectedElement(element);
        setIsElementModalVisible(true);
    };

    // Handle element form submission
    const handleElementSubmit = () => {
        form.validateFields().then((values) => {
            if (selectedElement) {
                const updatedElements = floorElements.map(e =>
                    e.id === selectedElement.id ? { ...e, ...values } : e
                );
                setFloorElements(updatedElements);
                message.success('Element updated successfully');
            }
            setIsElementModalVisible(false);
        });
    };

    // Delete element
    const deleteElement = (elementId) => {
        Modal.confirm({
            title: 'Delete Element?',
            content: 'This action cannot be undone.',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setFloorElements(floorElements.filter(e => e.id !== elementId));
                message.success('Element deleted');
            },
        });
    };

    // Drag handlers
    const handleElementMouseDown = (e, element) => {
        e.stopPropagation();
        setIsDragging(true);
        setSelectedElement(element);
        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
            setDragStart({ x: svgP.x - element.x * scale, y: svgP.y - element.y * scale });
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging || !selectedElement) return;
        const svg = svgRef.current;
        if (svg && selectedHall) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

            const newX = Math.max(0, Math.min((svgP.x - dragStart.x) / scale, selectedHall.width - (selectedElement.width || 20)));
            const newY = Math.max(0, Math.min((svgP.y - dragStart.y) / scale, selectedHall.height - (selectedElement.height || 20)));

            // Snap to grid
            const snappedX = Math.round(newX / 5) * 5;
            const snappedY = Math.round(newY / 5) * 5;

            const updatedElements = floorElements.map(e =>
                e.id === selectedElement.id ? { ...e, x: snappedX, y: snappedY } : e
            );
            setFloorElements(updatedElements);
        }
    };

    const handleMouseUp = () => {
        if (isDragging) {
            setIsDragging(false);
            message.success('Element repositioned');
        }
    };

    // Render floor element
    const renderFloorElement = (element) => {
        const config = elementConfig[element.type];
        const width = element.width || config.defaultWidth;
        const height = element.height || config.defaultHeight;
        const color = element.color || config.color;

        return (
            <g
                key={element.id}
                onMouseDown={(e) => handleElementMouseDown(e, element)}
                style={{ cursor: 'move' }}
                onDoubleClick={() => editElement(element)}
            >
                {/* Element background */}
                <rect
                    x={element.x * scale}
                    y={element.y * scale}
                    width={width * scale}
                    height={height * scale}
                    fill={color}
                    fillOpacity={element.type.includes('road') || element.type.includes('pathway') ? 0.4 : 0.6}
                    stroke={color}
                    strokeWidth={2}
                    rx={4}
                />

                {/* Element icon/label */}
                <text
                    x={(element.x + width / 2) * scale}
                    y={(element.y + height / 2) * scale}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={Math.min(width, height) * scale * 0.4}
                    fill="#fff"
                    fontWeight="600"
                    pointerEvents="none"
                    style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                >
                    {config.icon}
                </text>

                {/* Element label text */}
                {element.label && (
                    <text
                        x={(element.x + width / 2) * scale}
                        y={(element.y + height + 12) * scale}
                        textAnchor="middle"
                        fontSize={10}
                        fill="#333"
                        fontWeight="500"
                        pointerEvents="none"
                    >
                        {element.label}
                    </text>
                )}

                {/* Delete button on hover */}
                {selectedElement?.id === element.id && (
                    <circle
                        cx={(element.x + width - 8) * scale}
                        cy={(element.y + 8) * scale}
                        r={6}
                        fill="#ef4444"
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteElement(element.id);
                        }}
                        style={{ cursor: 'pointer' }}
                    />
                )}
            </g>
        );
    };

    // Element palette tabs
    const elementPaletteTabs = Object.entries(elementCategories).map(([category, { elements, icon, color }]) => ({
        key: category,
        label: `${icon} ${category}`,
        children: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                {elements.map(elementType => {
                    const config = elementConfig[elementType];
                    return (
                        <Tooltip key={elementType} title={`Add ${config.label}`}>
                            <Button
                                size="small"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'flex-start',
                                    gap: 8,
                                    borderColor: selectedElementType === elementType ? color : undefined,
                                    backgroundColor: selectedElementType === elementType ? `${color}10` : undefined
                                }}
                                onClick={() => {
                                    setSelectedElementType(elementType);
                                    addFloorElement(elementType);
                                }}
                            >
                                <span style={{ fontSize: 16 }}>{config.icon}</span>
                                <span style={{ fontSize: 11 }}>{config.label}</span>
                            </Button>
                        </Tooltip>
                    );
                })}
            </div>
        ),
    }));

    return (
        <div>
            <Row gutter={[20, 20]}>
                {/* Left Panel: Element Palette */}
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
                                        {hall.name}
                                    </Option>
                                ))}
                            </Select>
                        </Card>

                        <Card title="🎨 Floor Elements Palette" size="small">
                            <Tabs
                                items={elementPaletteTabs}
                                size="small"
                                tabPosition="top"
                            />
                        </Card>

                        <Card title="📋 Instructions" size="small">
                            <Space direction="vertical" size="small" style={{ fontSize: 11 }}>
                                <Text>• Click on any element to add it to the floor</Text>
                                <Text>• Drag elements to reposition them</Text>
                                <Text>• Double-click to edit element properties</Text>
                                <Text>• Elements are non-clickable decorations</Text>
                                <Text>• Use these before adding booths & halls</Text>
                            </Space>
                        </Card>
                    </Space>
                </Col>

                {/* Right Panel: Floor Map Canvas */}
                <Col xs={24} lg={16}>
                    {!selectedHall ? (
                        <Card>
                            <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>
                                <Title level={4} type="secondary">Select a Hall</Title>
                                <Text type="secondary">Choose a hall to design the floor map</Text>
                            </div>
                        </Card>
                    ) : (
                        <Card
                            title={`${selectedHall.name} - Floor Map Designer`}
                            extra={
                                <Space>
                                    <Tag color="green">{floorElements.length} Elements</Tag>
                                    <Tag color="blue">{hallBooths.length} Booths</Tag>
                                    <Tag color="purple">{selectedHall.rooms.length} Zones</Tag>
                                </Space>
                            }
                        >
                            <svg
                                ref={svgRef}
                                width="100%"
                                height={600}
                                viewBox={`0 0 ${selectedHall.width * scale} ${selectedHall.height * scale}`}
                                style={{
                                    border: '2px solid #d9d9d9',
                                    borderRadius: 8,
                                    background: '#fafafa',
                                    cursor: isDragging ? 'grabbing' : 'default'
                                }}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseUp}
                            >
                                {/* Grid */}
                                <defs>
                                    <pattern
                                        id="grid-pattern-builder"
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
                                <rect width="100%" height="100%" fill="url(#grid-pattern-builder)" />

                                {/* Floor Elements (drawn first, in background) */}
                                {floorElements.map(element => renderFloorElement(element))}

                                {/* Rooms/Zones */}
                                {selectedHall.rooms.map(room => (
                                    <g key={room.id}>
                                        <rect
                                            x={room.x * scale}
                                            y={room.y * scale}
                                            width={room.width * scale}
                                            height={room.height * scale}
                                            fill={room.color || '#e5e7eb'}
                                            fillOpacity={0.2}
                                            stroke={room.color || '#9ca3af'}
                                            strokeWidth={2}
                                            strokeDasharray="5,5"
                                            rx={4}
                                        />
                                        <text
                                            x={(room.x + room.width / 2) * scale}
                                            y={(room.y + 20) * scale}
                                            textAnchor="middle"
                                            fontSize={12}
                                            fontWeight="600"
                                            fill="#666"
                                        >
                                            {room.name}
                                        </text>
                                    </g>
                                ))}

                                {/* Booths (drawn on top) */}
                                {hallBooths.map(booth => (
                                    <g key={booth.id}>
                                        <rect
                                            x={booth.x * scale}
                                            y={booth.y * scale}
                                            width={booth.width * scale}
                                            height={booth.height * scale}
                                            fill="#3b82f6"
                                            fillOpacity={0.3}
                                            stroke="#3b82f6"
                                            strokeWidth={2}
                                            rx={4}
                                        />
                                        <text
                                            x={(booth.x + booth.width / 2) * scale}
                                            y={(booth.y + booth.height / 2) * scale}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            fontSize={11}
                                            fontWeight="600"
                                            fill="#333"
                                        >
                                            {booth.name}
                                        </text>
                                    </g>
                                ))}

                                {/* Hint text */}
                                <text x={10} y={20} fontSize={11} fill="#999">
                                    💡 Add decorative elements first, then place booths and zones on top
                                </text>
                            </svg>
                        </Card>
                    )}
                </Col>
            </Row>

            {/* Edit Element Modal */}
            <Modal
                title="Edit Floor Element"
                open={isElementModalVisible}
                onOk={handleElementSubmit}
                onCancel={() => setIsElementModalVisible(false)}
                width={500}
            >
                <Form form={form} layout="vertical">
                    <Form.Item label="Label" name="label">
                        <Input placeholder="Optional label (e.g., Main Entrance)" />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item label="X Position" name="x" rules={[{ required: true }]}>
                                <InputNumber min={0} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Y Position" name="y" rules={[{ required: true }]}>
                                <InputNumber min={0} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item label="Width" name="width">
                                <InputNumber min={5} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item label="Height" name="height">
                                <InputNumber min={5} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item label="Rotation (degrees)" name="rotation">
                        <InputNumber min={0} max={360} style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default FloorMapBuilder;
