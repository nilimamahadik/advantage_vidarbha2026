import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Space, Select, Tabs, message, Typography, Tooltip, Row, Col, Tag, Modal, Form, Input, InputNumber, Radio, Slider } from 'antd';
import { PlusOutlined, DeleteOutlined, DragOutlined, FontSizeOutlined, BgColorsOutlined, EditOutlined, BorderOutlined, SaveOutlined, DownloadOutlined } from '@ant-design/icons';

import { mockFloorElements } from '@/data/mockData';



const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;



// Extended element categories with shapes and text
const elementCategories = {
    'Custom Shapes': {
        elements: ['polygon', 'circle', 'ellipse', 'free_shape'],
        icon: '⬡',
        color: '#8b5cf6'
    },
    'Text Overlays': {
        elements: ['text_label', 'text_heading', 'text_info'],
        icon: '📝',
        color: '#3b82f6'
    },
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
    'Pathways': {
        elements: ['road', 'pathway', 'walkway'],
        icon: '🛣️',
        color: '#94a3b8'
    },
};

// Extended element configuration


const elementConfig = {
    // Custom Shapes
    polygon: { label: 'Polygon', icon: '⬡', defaultWidth: 100, defaultHeight: 100, color: '#8b5cf6' },
    circle: { label: 'Circle', icon: '⭕', defaultWidth: 50, defaultHeight: 50, color: '#3b82f6' },
    ellipse: { label: 'Ellipse', icon: '⬭', defaultWidth: 80, defaultHeight: 50, color: '#06b6d4' },
    free_shape: { label: 'Free Shape', icon: '✏️', defaultWidth: 100, defaultHeight: 100, color: '#f59e0b' },

    // Text Overlays
    text_label: { label: 'Text Label', icon: '📝', defaultWidth: 100, defaultHeight: 30, color: '#3b82f6' },
    text_heading: { label: 'Heading', icon: '📰', defaultWidth: 200, defaultHeight: 40, color: '#1e40af' },
    text_info: { label: 'Info Box', icon: '💬', defaultWidth: 150, defaultHeight: 60, color: '#10b981' },

    // Standard elements (abbreviated)
    gate: { label: 'Gate', icon: '🚪', defaultWidth: 40, defaultHeight: 10, color: '#3b82f6' },
    door: { label: 'Door', icon: '🚪', defaultWidth: 20, defaultHeight: 8, color: '#3b82f6' },
    exit: { label: 'Exit', icon: '🚪', defaultWidth: 20, defaultHeight: 8, color: '#ef4444' },
    emergency_exit: { label: 'Emergency Exit', icon: '🆘', defaultWidth: 25, defaultHeight: 8, color: '#dc2626' },
    toilet_male: { label: 'Men Toilet', icon: '🚹', defaultWidth: 40, defaultHeight: 40, color: '#3b82f6' },
    toilet_female: { label: 'Women Toilet', icon: '🚺', defaultWidth: 40, defaultHeight: 40, color: '#ec4899' },
    toilet_disabled: { label: 'Accessible Toilet', icon: '♿', defaultWidth: 40, defaultHeight: 40, color: '#8b5cf6' },
    tree: { label: 'Tree', icon: '🌳', defaultWidth: 30, defaultHeight: 30, color: '#10b981' },
    plant: { label: 'Plant', icon: '🪴', defaultWidth: 15, defaultHeight: 15, color: '#10b981' },
    flower_pot: { label: 'Flower Pot', icon: '🌺', defaultWidth: 12, defaultHeight: 12, color: '#f59e0b' },
    fountain: { label: 'Fountain', icon: '⛲', defaultWidth: 50, defaultHeight: 50, color: '#06b6d4' },
    chair: { label: 'Chair', icon: '🪑', defaultWidth: 15, defaultHeight: 15, color: '#f59e0b' },
    table: { label: 'Table', icon: '🪑', defaultWidth: 40, defaultHeight: 40, color: '#f59e0b' },
    bench: { label: 'Bench', icon: '🪑', defaultWidth: 50, defaultHeight: 20, color: '#f59e0b' },
    sofa: { label: 'Sofa', icon: '🛋️', defaultWidth: 60, defaultHeight: 25, color: '#8b5cf6' },
    pillar: { label: 'Pillar', icon: '🏛️', defaultWidth: 20, defaultHeight: 20, color: '#6b7280' },
    wall: { label: 'Wall', icon: '🧱', defaultWidth: 10, defaultHeight: 100, color: '#6b7280' },
    stairs: { label: 'Stairs', icon: '🪜', defaultWidth: 40, defaultHeight: 60, color: '#6b7280' },
    elevator: { label: 'Elevator', icon: '🛗', defaultWidth: 50, defaultHeight: 50, color: '#6b7280' },
    escalator: { label: 'Escalator', icon: '〰️', defaultWidth: 40, defaultHeight: 80, color: '#6b7280' },
    road: { label: 'Road', icon: '🛣️', defaultWidth: 600, defaultHeight: 30, color: '#94a3b8' },
    pathway: { label: 'Pathway', icon: '🛤️', defaultWidth: 20, defaultHeight: 200, color: '#cbd5e1' },
    walkway: { label: 'Walkway', icon: '🚶', defaultWidth: 50, defaultHeight: 200, color: '#e2e8f0' },
    water_cooler: { label: 'Water Cooler', icon: '💧', defaultWidth: 15, defaultHeight: 15, color: '#06b6d4' },
    dustbin: { label: 'Dustbin', icon: '🗑️', defaultWidth: 10, defaultHeight: 10, color: '#6b7280' },
    fire_extinguisher: { label: 'Fire Extinguisher', icon: '🧯', defaultWidth: 12, defaultHeight: 12, color: '#ef4444' },
    first_aid: { label: 'First Aid', icon: '🏥', defaultWidth: 25, defaultHeight: 25, color: '#ef4444' },
    info_desk: { label: 'Info Desk', icon: 'ℹ️', defaultWidth: 50, defaultHeight: 30, color: '#06b6d4' },
    reception: { label: 'Reception', icon: '🏨', defaultWidth: 60, defaultHeight: 35, color: '#8b5cf6' },
    security_post: { label: 'Security', icon: '👮', defaultWidth: 40, defaultHeight: 30, color: '#f59e0b' },
    parking_space: { label: 'Parking', icon: '🅿️', defaultWidth: 25, defaultHeight: 50, color: '#84cc16' },
    vip_parking: { label: 'VIP Parking', icon: '⭐', defaultWidth: 30, defaultHeight: 50, color: '#f59e0b' },
    curved_path: { label: 'Curved Path', icon: '〰️', defaultWidth: 100, defaultHeight: 100, color: '#94a3b8' },
};

const AdvancedFloorMapBuilder = ({
    halls,
    booths,
    onHallsChange,
}) => {
    const [selectedHall, setSelectedHall] = useState(null);
    const [floorElements, setFloorElements] = useState(mockFloorElements);
    const [selectedElement, setSelectedElement] = useState(null);
    const [selectedElementId, setSelectedElementId] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const [resizeHandle, setResizeHandle] = useState(null);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [isElementModalVisible, setIsElementModalVisible] = useState(false);
    const [drawingMode, setDrawingMode] = useState('none');
    const [polygonPoints, setPolygonPoints] = useState([]);
    const [form] = Form.useForm();
    const svgRef = useRef(null);

    // State for dragging rooms and booths
    const [draggingRoom, setDraggingRoom] = useState(null);
    const [draggingBooth, setDraggingBooth] = useState(null);
    const [zoomLevel, setZoomLevel] = useState(1.2);

    // State for polygon vertex editing
    const [editingVertex, setEditingVertex] = useState(null);

    const scale = zoomLevel;
    const gridSize = 20 * scale;

    // Default canvas size when no hall is selected
    const defaultCanvasWidth = 800;
    const defaultCanvasHeight = 600;
    const canvasWidth = selectedHall?.width || defaultCanvasWidth;
    const canvasHeight = selectedHall?.height || defaultCanvasHeight;

    const handleZoomIn = () => {
        setZoomLevel(prev => Math.min(prev + 0.2, 3.0));
    };

    const handleZoomOut = () => {
        setZoomLevel(prev => Math.max(prev - 0.2, 0.4));
    };

    const handleZoomReset = () => {
        setZoomLevel(1.2);
    };

    // Save floor plan
    const saveFloorPlan = () => {
        const floorPlanData = {
            hallId: selectedHall?.id || null,
            hallName: selectedHall?.name || 'Custom Floor Plan',
            canvasWidth: canvasWidth,
            canvasHeight: canvasHeight,
            elements: floorElements,
            rooms: selectedHall?.rooms || [],
            booths: hallBooths,
            createdAt: new Date().toISOString(),
        };

        // Save to localStorage (replace if exists for same hall)
        const savedPlans = JSON.parse(localStorage.getItem('floorPlans') || '[]');
        const existingIndex = savedPlans.findIndex((plan) => plan.hallId === floorPlanData.hallId);

        if (existingIndex >= 0) {
            savedPlans[existingIndex] = floorPlanData;
            message.success('Floor plan updated successfully!');
        } else {
            savedPlans.push(floorPlanData);
            message.success('Floor plan saved successfully!');
        }

        localStorage.setItem('floorPlans', JSON.stringify(savedPlans));

        // Download as JSON file
        const dataStr = JSON.stringify(floorPlanData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `floor-plan-${selectedHall?.name || 'custom'}-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    // Export as image (SVG)
    const exportAsImage = () => {
        const svg = svgRef.current;
        if (!svg) return;

        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svg);
        const blob = new Blob([svgString], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `floor-plan-${selectedHall?.name || 'custom'}-${Date.now()}.svg`;
        link.click();
        URL.revokeObjectURL(url);

        message.success('Floor plan exported as SVG!');
    };

    // Clear canvas
    const clearCanvas = () => {
        Modal.confirm({
            title: 'Clear Canvas?',
            content: 'Are you sure you want to clear all floor elements? This will not affect saved plans.',
            okText: 'Clear',
            okType: 'danger',
            onOk: () => {
                setFloorElements([]);
                message.success('Canvas cleared');
            },
        });
    };

    const hallBooths = booths.filter(b => b.hallId === selectedHall?.id);

    // Load saved floor plan when hall is selected
    useEffect(() => {
        if (selectedHall?.id) {
            const savedPlans = JSON.parse(localStorage.getItem('floorPlans') || '[]');
            const hallPlan = savedPlans.find((plan) => plan.hallId === selectedHall.id);

            if (hallPlan && hallPlan.elements && hallPlan.elements.length > 0) {
                setFloorElements(hallPlan.elements);
                message.success(`Loaded saved floor plan for ${selectedHall.name}`);
            } else {
                // Reset to empty if no saved plan found
                setFloorElements([]);
            }
        } else {
            // When no hall is selected, keep current elements or reset
            // setFloorElements([]);
        }
    }, [selectedHall]);    // Add text overlay
    const addTextOverlay = (type) => {

        const config = elementConfig[type];
        const newElement = {
            id: `text-${Date.now()}`,
            type,
            x: 100,
            y: 100,
            width: config.defaultWidth,
            height: config.defaultHeight,
            rotation: 0,
            text: 'Double-click to edit',
            fontSize: type === 'text_heading' ? 24 : type === 'text_label' ? 16 : 14,
            fontWeight: type === 'text_heading' ? 'bold' : '600',
            textColor: config.color,
            textAlign: 'center',
            fontStyle: 'normal',
            isClickable: false,
        };

        setFloorElements([...floorElements, newElement]);
        message.success(`${config.label} added`);
    };

    // Add shape
    const addShape = (type) => {

        const config = elementConfig[type];
        let newElement;

        if (type === 'circle') {
            newElement = {
                id: `shape-${Date.now()}`,
                type,
                x: 150,
                y: 150,
                radius: 40,
                color: config.color,
                label: 'Circle Area',
                rotation: 0,
                isClickable: false,
            };
        } else if (type === 'ellipse') {
            newElement = {
                id: `shape-${Date.now()}`,
                type,
                x: 150,
                y: 150,
                radiusX: 60,
                radiusY: 35,
                color: config.color,
                label: 'Ellipse Area',
                rotation: 0,
                isClickable: false,
            };
        } else if (type === 'polygon') {
            // Start polygon drawing mode
            setDrawingMode('polygon');
            setPolygonPoints([]);
            message.info('Click on canvas to draw polygon. Right-click to finish.');
            return;
        } else {
            newElement = {
                id: `shape-${Date.now()}`,
                type,
                x: 100,
                y: 100,
                width: config.defaultWidth,
                height: config.defaultHeight,
                color: config.color,
                rotation: 0,
                isClickable: false,
            };
        }

        setFloorElements([...floorElements, newElement]);
        message.success(`${config.label} added`);
    };

    // Handle canvas click for polygon drawing
    const handleCanvasClick = (e) => {
        if (drawingMode !== 'polygon') return;

        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

            const newPoint = { x: svgP.x / scale, y: svgP.y / scale };
            setPolygonPoints([...polygonPoints, newPoint]);
        }
    };

    // Finish polygon drawing
    const finishPolygon = () => {
        if (polygonPoints.length < 3) {
            message.warning('Need at least 3 points to create a polygon');
            return;
        }

        const newElement = {
            id: `polygon-${Date.now()}`,
            type: 'polygon',
            x: 0,
            y: 0,
            points: polygonPoints,
            color: '#8b5cf6',
            label: 'Custom Area',
            isClickable: false,
        };

        setFloorElements([...floorElements, newElement]);
        setPolygonPoints([]);
        setDrawingMode('none');
        message.success('Polygon created!');
    };

    // Edit element
    const editElement = (element) => {
        form.setFieldsValue({
            ...element,
            label: element.label || '',
            text: element.text || '',
            fontSize: element.fontSize || 16,
            fontWeight: element.fontWeight || 'normal',
            textColor: element.textColor || '#000000',
            backgroundColor: element.backgroundColor || 'transparent',
            rotation: element.rotation || 0,
            opacity: element.opacity || 1,
            color: element.color || '#8b5cf6',
            radius: element.radius || 30,
            radiusX: element.radiusX || 60,
            radiusY: element.radiusY || 35,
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

    // Delete element - all elements can be deleted including predefined ones
    const deleteElement = (elementId) => {
        Modal.confirm({
            title: 'Delete Element?',
            content: 'Are you sure you want to delete this element? This action cannot be undone.',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setFloorElements(floorElements.filter(e => e.id !== elementId));
                setSelectedElementId(null);
                setSelectedElement(null);
                message.success('Element deleted successfully');
            },
        });
    };

    // Quick delete without confirmation
    const quickDeleteElement = (e, elementId) => {
        e.stopPropagation();
        setFloorElements(floorElements.filter(el => el.id !== elementId));
        setSelectedElementId(null);
        setSelectedElement(null);
        message.success('Element deleted');
    };

    // Drag handlers
    const handleElementMouseDown = (e, element) => {
        e.stopPropagation();
        setIsDragging(true);
        setSelectedElement(element);
        setSelectedElementId(element.id);
        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
            setDragStart({ x: svgP.x - element.x * scale, y: svgP.y - element.y * scale });
        }
    };

    // Handle resize start
    const handleResizeStart = (e, element, handle) => {
        e.stopPropagation();
        setIsResizing(true);
        setResizeHandle(handle);
        setSelectedElement(element);
        setSelectedElementId(element.id);
        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
            setDragStart({ x: svgP.x, y: svgP.y });
        }
    };

    // Click to select element (without dragging)
    const handleElementClick = (e, element) => {
        e.stopPropagation();
        if (!isDragging && !isResizing) {
            setSelectedElementId(element.id);
            setSelectedElement(element);
        }
    };

    const handleMouseMove = (e) => {
        // Handle floor element resizing
        if (isResizing && selectedElement && resizeHandle) {
            const svg = svgRef.current;
            if (svg) {
                const pt = svg.createSVGPoint();
                pt.x = e.clientX;
                pt.y = e.clientY;
                const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

                const deltaX = (svgP.x - dragStart.x) / scale;
                const deltaY = (svgP.y - dragStart.y) / scale;

                const updatedElements = floorElements.map(el => {
                    if (el.id === selectedElement.id) {
                        const currentWidth = el.width || el.radius || el.radiusX || 50;
                        const currentHeight = el.height || el.radius || el.radiusY || 50;

                        let newWidth = currentWidth;
                        let newHeight = currentHeight;
                        let newX = el.x;
                        let newY = el.y;

                        if (resizeHandle === 'se') {
                            newWidth = Math.max(10, currentWidth + deltaX);
                            newHeight = Math.max(10, currentHeight + deltaY);
                        } else if (resizeHandle === 'ne') {
                            newWidth = Math.max(10, currentWidth + deltaX);
                            newHeight = Math.max(10, currentHeight - deltaY);
                            newY = el.y + deltaY;
                        } else if (resizeHandle === 'sw') {
                            newWidth = Math.max(10, currentWidth - deltaX);
                            newHeight = Math.max(10, currentHeight + deltaY);
                            newX = el.x + deltaX;
                        } else if (resizeHandle === 'nw') {
                            newWidth = Math.max(10, currentWidth - deltaX);
                            newHeight = Math.max(10, currentHeight - deltaY);
                            newX = el.x + deltaX;
                            newY = el.y + deltaY;
                        }

                        // Update based on element type
                        if (el.type === 'circle') {
                            return { ...el, radius: Math.max(5, (newWidth + newHeight) / 4) };
                        } else if (el.type === 'ellipse') {
                            return { ...el, radiusX: Math.max(5, newWidth / 2), radiusY: Math.max(5, newHeight / 2) };
                        } else {
                            return { ...el, width: newWidth, height: newHeight, x: newX, y: newY };
                        }
                    }
                    return el;
                });
                setFloorElements(updatedElements);
                setDragStart({ x: svgP.x, y: svgP.y });
            }
        }
        // Handle floor element dragging
        else if (isDragging && selectedElement) {
            const svg = svgRef.current;
            if (svg) {
                const pt = svg.createSVGPoint();
                pt.x = e.clientX;
                pt.y = e.clientY;
                const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

                const newX = Math.max(0, Math.min((svgP.x - dragStart.x) / scale, canvasWidth - (selectedElement.width || 20)));
                const newY = Math.max(0, Math.min((svgP.y - dragStart.y) / scale, canvasHeight - (selectedElement.height || 20)));

                const snappedX = Math.round(newX / 5) * 5;
                const snappedY = Math.round(newY / 5) * 5;

                const updatedElements = floorElements.map(el =>
                    el.id === selectedElement.id ? { ...el, x: snappedX, y: snappedY } : el
                );
                setFloorElements(updatedElements);
            }
        }
        // Handle room dragging
        else if (draggingRoom) {
            handleRoomDrag(e);
        }
        // Handle booth dragging
        else if (draggingBooth) {
            handleBoothDrag(e);
        }
        // Handle polygon vertex dragging
        else if (editingVertex) {
            const svg = svgRef.current;
            if (svg) {
                const pt = svg.createSVGPoint();
                pt.x = e.clientX;
                pt.y = e.clientY;
                const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

                const newX = Math.max(0, Math.min(svgP.x / scale, canvasWidth));
                const newY = Math.max(0, Math.min(svgP.y / scale, canvasHeight));

                const snappedX = Math.round(newX / 5) * 5;
                const snappedY = Math.round(newY / 5) * 5;

                const updatedElements = floorElements.map(el => {
                    if (el.id === editingVertex.elementId && el.points) {
                        const updatedPoints = [...el.points];
                        updatedPoints[editingVertex.vertexIndex] = { x: snappedX, y: snappedY };
                        return { ...el, points: updatedPoints };
                    }
                    return el;
                });
                setFloorElements(updatedElements);
            }
        }
    };

    const handleMouseUp = () => {
        if (isDragging) {
            setIsDragging(false);
        }
        if (isResizing) {
            setIsResizing(false);
            setResizeHandle(null);
        }
        setDraggingRoom(null);
        setDraggingBooth(null);
        setEditingVertex(null);
    };

    // Deselect element when clicking canvas
    const handleCanvasMouseDown = (e) => {
        const target = e.target;
        if (e.target === e.currentTarget || target.tagName === 'rect') {
            setSelectedElementId(null);
            setSelectedElement(null);
        }
    };

    // Room drag handlers
    const handleRoomMouseDown = (e, roomId) => {
        e.stopPropagation();
        setDraggingRoom(roomId);
        const room = selectedHall?.rooms.find(r => r.id === roomId);
        if (!room) return;

        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
            setDragStart({ x: svgP.x - room.x * scale, y: svgP.y - room.y * scale });
        }
    };

    const handleRoomDrag = (e) => {
        if (!draggingRoom || !selectedHall) return;
        const room = selectedHall.rooms.find(r => r.id === draggingRoom);
        if (!room) return;

        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

            const newX = Math.max(0, Math.min((svgP.x - dragStart.x) / scale, selectedHall.width - room.width));
            const newY = Math.max(0, Math.min((svgP.y - dragStart.y) / scale, selectedHall.height - room.height));

            const snappedX = Math.round(newX / 10) * 10;
            const snappedY = Math.round(newY / 10) * 10;

            const updatedRooms = selectedHall.rooms.map(r =>
                r.id === draggingRoom ? { ...r, x: snappedX, y: snappedY } : r
            );
            setSelectedHall({ ...selectedHall, rooms: updatedRooms });
        }
    };

    // Booth drag handlers
    const handleBoothMouseDown = (e, boothId) => {
        e.stopPropagation();
        setDraggingBooth(boothId);
        const booth = hallBooths.find(b => b.id === boothId);
        if (!booth) return;

        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
            setDragStart({ x: svgP.x - booth.x * scale, y: svgP.y - booth.y * scale });
        }
    };

    const handleBoothDrag = (e) => {
        if (!draggingBooth || !selectedHall) return;
        const booth = hallBooths.find(b => b.id === draggingBooth);
        if (!booth) return;

        const svg = svgRef.current;
        if (svg) {
            const pt = svg.createSVGPoint();
            pt.x = e.clientX;
            pt.y = e.clientY;
            const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());

            const newX = Math.max(0, Math.min((svgP.x - dragStart.x) / scale, selectedHall.width - booth.width));
            const newY = Math.max(0, Math.min((svgP.y - dragStart.y) / scale, selectedHall.height - booth.height));

            const snappedX = Math.round(newX / 10) * 10;
            const snappedY = Math.round(newY / 10) * 10;

            // Note: In a real app, you'd update the booth position in the parent state
            // For now we'll just show visual feedback
            message.info(`Booth ${booth.name} moved to (${snappedX}, ${snappedY})`);
        }
    };

    // Render different element types
    const renderFloorElement = (element) => {
        const config = elementConfig[element.type];

        // Text overlay rendering
        if (element.type.startsWith('text_')) {
            const isSelected = element.id === selectedElementId;
            return (
                <g
                    key={element.id}
                    transform={`translate(${element.x * scale}, ${element.y * scale}) rotate(${element.rotation || 0})`}
                    onMouseDown={(e) => handleElementMouseDown(e, element)}
                    onClick={(e) => handleElementClick(e, element)}
                    onDoubleClick={() => editElement(element)}
                    style={{ cursor: 'move', opacity: isSelected ? 0.8 : 1 }}
                >
                    {element.backgroundColor && element.backgroundColor !== 'transparent' && (
                        <rect
                            x={0}
                            y={0}
                            width={(element.width || 100) * scale}
                            height={(element.height || 30) * scale}
                            fill={element.backgroundColor}
                            opacity={element.opacity || 1}
                            rx={(element.borderRadius || 0) * scale}
                        />
                    )}
                    <text
                        x={((element.width || 100) / 2) * scale}
                        y={((element.height || 30) / 2) * scale}
                        textAnchor={element.textAlign || 'center'}
                        dominantBaseline="middle"
                        fontSize={(element.fontSize || 16) * scale * 0.8}
                        fontWeight={element.fontWeight || 'normal'}
                        fontStyle={element.fontStyle || 'normal'}
                        fill={element.textColor || '#000'}
                        style={{ userSelect: 'none' }}
                    >
                        {(element.text || 'Text').split('\n').map((line, i) => (
                            <tspan key={i} x={((element.width || 100) / 2) * scale} dy={i === 0 ? 0 : (element.fontSize || 16) * scale * 0.9}>
                                {line}
                            </tspan>
                        ))}
                    </text>
                </g>
            );
        }

        // Circle rendering
        if (element.type === 'circle') {
            const isSelected = element.id === selectedElementId;
            return (
                <g
                    key={element.id}
                    onMouseDown={(e) => handleElementMouseDown(e, element)}
                    onClick={(e) => handleElementClick(e, element)}
                    onDoubleClick={() => editElement(element)}
                    style={{ cursor: 'move', opacity: isSelected ? 0.8 : 1 }}
                >
                    <circle
                        cx={element.x * scale}
                        cy={element.y * scale}
                        r={(element.radius || 40) * scale}
                        fill={element.color || '#3b82f6'}
                        fillOpacity={0.4}
                        stroke={element.color || '#3b82f6'}
                        strokeWidth={2}
                    />
                    {element.label && (
                        <text
                            x={element.x * scale}
                            y={element.y * scale}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={12}
                            fontWeight="600"
                            fill="#333"
                        >
                            {element.label}
                        </text>
                    )}
                </g>
            );
        }

        // Ellipse rendering
        if (element.type === 'ellipse') {
            const isSelected = element.id === selectedElementId;
            return (
                <g
                    key={element.id}
                    onMouseDown={(e) => handleElementMouseDown(e, element)}
                    onClick={(e) => handleElementClick(e, element)}
                    onDoubleClick={() => editElement(element)}
                    style={{ cursor: 'move', opacity: isSelected ? 0.8 : 1 }}
                >
                    <ellipse
                        cx={element.x * scale}
                        cy={element.y * scale}
                        rx={(element.radiusX || 60) * scale}
                        ry={(element.radiusY || 35) * scale}
                        fill={element.color || '#06b6d4'}
                        fillOpacity={0.4}
                        stroke={element.color || '#06b6d4'}
                        strokeWidth={2}
                    />
                    {element.label && (
                        <text
                            x={element.x * scale}
                            y={element.y * scale}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={12}
                            fontWeight="600"
                            fill="#333"
                        >
                            {element.label}
                        </text>
                    )}
                </g>
            );
        }

        // Polygon rendering
        if (element.type === 'polygon' && element.points) {
            const isSelected = element.id === selectedElementId;
            const pointsString = element.points.map(p => `${p.x * scale},${p.y * scale}`).join(' ');
            return (
                <g
                    key={element.id}
                    onMouseDown={(e) => handleElementMouseDown(e, element)}
                    onClick={(e) => handleElementClick(e, element)}
                    onDoubleClick={() => editElement(element)}
                    style={{ cursor: 'move', opacity: isSelected ? 0.8 : 1 }}
                >
                    <polygon
                        points={pointsString}
                        fill={element.color || '#8b5cf6'}
                        fillOpacity={0.4}
                        stroke={element.color || '#8b5cf6'}
                        strokeWidth={2}
                    />
                    {element.label && element.points.length > 0 && (
                        <text
                            x={(element.points.reduce((sum, p) => sum + p.x, 0) / element.points.length) * scale}
                            y={(element.points.reduce((sum, p) => sum + p.y, 0) / element.points.length) * scale}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={12}
                            fontWeight="600"
                            fill="#333"
                        >
                            {element.label}
                        </text>
                    )}
                </g>
            );
        }

        // Standard rectangular elements
        const isSelected = element.id === selectedElementId;
        const width = element.width || config.defaultWidth;
        const height = element.height || config.defaultHeight;
        const color = element.color || config.color;

        return (
            <g
                key={element.id}
                onMouseDown={(e) => handleElementMouseDown(e, element)}
                onClick={(e) => handleElementClick(e, element)}
                onDoubleClick={() => editElement(element)}
                style={{ cursor: 'move', opacity: isSelected ? 0.8 : 1 }}
            >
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
                <text
                    x={(element.x + width / 2) * scale}
                    y={(element.y + height / 2) * scale}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize={Math.min(width, height) * scale * 0.4}
                    fill="#fff"
                    fontWeight="600"
                    style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                >
                    {config.icon}
                </text>
                {element.label && (
                    <text
                        x={(element.x + width / 2) * scale}
                        y={(element.y + height + 12) * scale}
                        textAnchor="middle"
                        fontSize={10}
                        fill="#333"
                        fontWeight="500"
                    >
                        {element.label}
                    </text>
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
                                }}
                                onClick={() => {
                                    if (elementType.startsWith('text_')) {
                                        addTextOverlay(elementType);
                                    } else {
                                        addShape(elementType);
                                    }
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
            {/* Top Section - Hall Selector and Controls */}
            <Row gutter={[20, 20]} style={{ marginBottom: 20 }}>
                <Col xs={24} md={6}>
                    <Card title="Select Hall (Optional)" size="small">
                        <Select
                            style={{ width: '100%' }}
                            placeholder="Design without hall or select one"
                            allowClear
                            value={selectedHall?.id}
                            onChange={(hallId) => {
                                const hall = halls.find(h => h.id === hallId);
                                setSelectedHall(hall || null);
                            }}
                        >
                            {halls.map(hall => (
                                <Option key={hall.id} value={hall.id}>{hall.name}</Option>
                            ))}
                        </Select>
                        {!selectedHall && (
                            <Text style={{ fontSize: 11, color: '#999', marginTop: 8, display: 'block' }}>
                                📐 Canvas: {defaultCanvasWidth} × {defaultCanvasHeight}px
                            </Text>
                        )}
                    </Card>
                </Col>
                <Col xs={24} md={12}>
                    <Card title="🎨 Elements & Shapes" size="small">
                        {drawingMode === 'polygon' && (
                            <div style={{ marginBottom: 12, padding: 8, background: '#fef3c7', borderRadius: 4 }}>
                                <Text style={{ fontSize: 11 }}>
                                    🖱️ Drawing Polygon: Click to add points ({polygonPoints.length} points)
                                </Text>
                                <br />
                                <Button size="small" type="primary" onClick={finishPolygon} style={{ marginTop: 8 }}>
                                    Finish Polygon
                                </Button>
                                <Button size="small" onClick={() => { setDrawingMode('none'); setPolygonPoints([]); }} style={{ marginLeft: 8 }}>
                                    Cancel
                                </Button>
                            </div>
                        )}
                        <Tabs items={elementPaletteTabs} size="small" tabPosition="top" />
                    </Card>
                </Col>
                <Col xs={24} md={6}>
                    <Card title="📋 Quick Tips" size="small">
                        <Space direction="vertical" size="extra-small" style={{ fontSize: 11 }}>
                            <Text>✏️ Polygon: Click points, then finish</Text>
                            <Text>🔵 Polygon Vertices: Drag to adjust shape</Text>
                            <Text>⭕ Circle/Ellipse: Click to add</Text>
                            <Text>📝 Text: Double-click to edit content</Text>
                            <Text>🎯 Click element to select</Text>
                            <Text>🗑️ Delete: Click × button when selected</Text>
                            <Text>📏 Resize: Drag corner handles</Text>
                            <Text>🏢 Rooms & Booths: Drag to move</Text>
                            <Text>📐 All items: Auto-snap to grid</Text>
                            <Text>🎨 Layer Order: Floor → Rooms → Booths</Text>
                        </Space>
                    </Card>
                </Col>
            </Row>

            {/* Bottom Section - Full Width Canvas */}
            <Row>
                <Col xs={24}>
                    <Card
                        title={selectedHall ? `${selectedHall.name} - Advanced Floor Designer` : 'Advanced Floor Designer'}
                        extra={
                            <Space>
                                <Button.Group>
                                    <Button
                                        icon={<span>🔍−</span>}
                                        onClick={handleZoomOut}
                                        disabled={zoomLevel <= 0.4}
                                        title="Zoom Out"
                                    >
                                        Out
                                    </Button>
                                    <Button
                                        onClick={handleZoomReset}
                                        title="Reset Zoom (1.2x)"
                                    >
                                        {Math.round(zoomLevel * 100)}%
                                    </Button>
                                    <Button
                                        icon={<span>🔍+</span>}
                                        onClick={handleZoomIn}
                                        disabled={zoomLevel >= 3.0}
                                        title="Zoom In"
                                    >
                                        In
                                    </Button>
                                </Button.Group>
                                <Button
                                    type="primary"
                                    icon={<SaveOutlined />}
                                    onClick={saveFloorPlan}
                                    style={{ backgroundColor: '#10b981', borderColor: '#10b981' }}
                                >
                                    Save Floor Plan
                                </Button>
                                <Button
                                    icon={<DownloadOutlined />}
                                    onClick={exportAsImage}
                                >
                                    Export SVG
                                </Button>
                                <Button
                                    danger
                                    icon={<DeleteOutlined />}
                                    onClick={clearCanvas}
                                >
                                    Clear Canvas
                                </Button>
                                <Tag color="purple">{floorElements.length} Elements</Tag>
                                {selectedHall && <Tag color="blue">{hallBooths.length} Booths</Tag>}
                                <Tag color="green">{canvasWidth} × {canvasHeight}</Tag>
                            </Space>
                        }
                    >
                        <div
                            style={{
                                width: '100%',
                                height: '900px',
                                overflow: 'auto',
                                border: '2px solid #d9d9d9',
                                borderRadius: 8,
                                background: '#fafafa',
                            }}
                        >
                            <svg
                                ref={svgRef}
                                width={canvasWidth * scale}
                                height={canvasHeight * scale}
                                viewBox={`0 0 ${canvasWidth * scale} ${canvasHeight * scale}`}
                                style={{
                                    display: 'block',
                                    minWidth: '100%',
                                    minHeight: '100%',
                                    cursor: drawingMode === 'polygon' ? 'crosshair' : isDragging ? 'grabbing' : isResizing ? 'nwse-resize' : 'default'
                                }}
                                onClick={handleCanvasClick}
                                onMouseDown={handleCanvasMouseDown}
                                onContextMenu={(e) => {
                                    e.preventDefault();
                                    if (drawingMode === 'polygon') finishPolygon();
                                }}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseUp}
                            >
                                <defs>
                                    <pattern id="grid-advanced" width={gridSize} height={gridSize} patternUnits="userSpaceOnUse">
                                        <path d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`} fill="none" stroke="#e0e0e0" strokeWidth="1" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid-advanced)" />

                                {/* Floor Elements - render FIRST (bottom layer) */}
                                {floorElements.map(element => renderFloorElement(element))}

                                {/* Rooms/Zones - render second (middle layer) with drag support */}
                                {selectedHall?.rooms.map(room => (
                                    <g
                                        key={room.id}
                                        onMouseDown={(e) => handleRoomMouseDown(e, room.id)}
                                        style={{ cursor: draggingRoom === room.id ? 'grabbing' : 'move' }}
                                    >
                                        <rect
                                            x={room.x * scale}
                                            y={room.y * scale}
                                            width={room.width * scale}
                                            height={room.height * scale}
                                            fill={room.color || '#e5e7eb'}
                                            fillOpacity={0.3}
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
                                            style={{ pointerEvents: 'none' }}
                                        >
                                            {room.name}
                                        </text>
                                    </g>
                                ))}

                                {/* Booths - render third (top layer) with drag support */}
                                {hallBooths.map(booth => (
                                    <g
                                        key={booth.id}
                                        onMouseDown={(e) => handleBoothMouseDown(e, booth.id)}
                                        style={{ cursor: draggingBooth === booth.id ? 'grabbing' : 'move' }}
                                    >
                                        <rect
                                            x={booth.x * scale}
                                            y={booth.y * scale}
                                            width={booth.width * scale}
                                            height={booth.height * scale}
                                            fill="#3b82f6"
                                            fillOpacity={0.4}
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
                                            style={{ pointerEvents: 'none' }}
                                        >
                                            {booth.name}
                                        </text>
                                    </g>
                                ))}

                                {/* Drawing preview for polygon - render last (top) */}
                                {drawingMode === 'polygon' && polygonPoints.length > 0 && (
                                    <>
                                        <polyline
                                            points={polygonPoints.map(p => `${p.x * scale},${p.y * scale}`).join(' ')}
                                            fill="none"
                                            stroke="#8b5cf6"
                                            strokeWidth={2}
                                            strokeDasharray="5,5"
                                        />
                                        {polygonPoints.map((p, i) => (
                                            <circle key={i} cx={p.x * scale} cy={p.y * scale} r={4} fill="#8b5cf6" />
                                        ))}
                                    </>
                                )}

                                {/* Selection Controls - Delete button and resize handles */}
                                {selectedElementId && (() => {
                                    const selectedEl = floorElements.find(e => e.id === selectedElementId);
                                    if (!selectedEl) return null;

                                    let boundsX = selectedEl.x;
                                    let boundsY = selectedEl.y;
                                    let boundsWidth = selectedEl.width || selectedEl.radius || selectedEl.radiusX || 50;
                                    let boundsHeight = selectedEl.height || selectedEl.radius || selectedEl.radiusY || 50;

                                    // Adjust bounds for circle/ellipse (center-based)
                                    if (selectedEl.type === 'circle') {
                                        boundsX = selectedEl.x - (selectedEl.radius || 40);
                                        boundsY = selectedEl.y - (selectedEl.radius || 40);
                                        boundsWidth = (selectedEl.radius || 40) * 2;
                                        boundsHeight = (selectedEl.radius || 40) * 2;
                                    } else if (selectedEl.type === 'ellipse') {
                                        boundsX = selectedEl.x - (selectedEl.radiusX || 60);
                                        boundsY = selectedEl.y - (selectedEl.radiusY || 35);
                                        boundsWidth = (selectedEl.radiusX || 60) * 2;
                                        boundsHeight = (selectedEl.radiusY || 35) * 2;
                                    } else if (selectedEl.type === 'polygon' && selectedEl.points && selectedEl.points.length > 0) {
                                        const xs = selectedEl.points.map(p => p.x);
                                        const ys = selectedEl.points.map(p => p.y);
                                        boundsX = Math.min(...xs);
                                        boundsY = Math.min(...ys);
                                        boundsWidth = Math.max(...xs) - boundsX;
                                        boundsHeight = Math.max(...ys) - boundsY;
                                    }

                                    const handleSize = 8;

                                    return (
                                        <g key="selection-controls">
                                            {/* Selection outline */}
                                            <rect
                                                x={boundsX * scale}
                                                y={boundsY * scale}
                                                width={boundsWidth * scale}
                                                height={boundsHeight * scale}
                                                fill="none"
                                                stroke="#3b82f6"
                                                strokeWidth={2}
                                                strokeDasharray="4,4"
                                                style={{ pointerEvents: 'none' }}
                                            />

                                            {/* Delete button */}
                                            <g
                                                transform={`translate(${(boundsX + boundsWidth) * scale + 5}, ${boundsY * scale - 25})`}
                                                onClick={(e) => quickDeleteElement(e, selectedElementId)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <rect x={0} y={0} width={24} height={24} rx={4} fill="#ef4444" />
                                                <text x={12} y={16} textAnchor="middle" fontSize={14} fill="#fff" fontWeight="bold">×</text>
                                            </g>

                                            {/* Resize handles - only for non-text, non-polygon elements */}
                                            {!selectedEl.type.startsWith('text_') && selectedEl.type !== 'polygon' && (
                                                <>
                                                    {/* SE handle */}
                                                    <circle
                                                        cx={(boundsX + boundsWidth) * scale}
                                                        cy={(boundsY + boundsHeight) * scale}
                                                        r={handleSize}
                                                        fill="#fff"
                                                        stroke="#3b82f6"
                                                        strokeWidth={2}
                                                        style={{ cursor: 'nwse-resize' }}
                                                        onMouseDown={(e) => handleResizeStart(e, selectedEl, 'se')}
                                                    />
                                                    {/* NE handle */}
                                                    <circle
                                                        cx={(boundsX + boundsWidth) * scale}
                                                        cy={boundsY * scale}
                                                        r={handleSize}
                                                        fill="#fff"
                                                        stroke="#3b82f6"
                                                        strokeWidth={2}
                                                        style={{ cursor: 'nesw-resize' }}
                                                        onMouseDown={(e) => handleResizeStart(e, selectedEl, 'ne')}
                                                    />
                                                    {/* SW handle */}
                                                    <circle
                                                        cx={boundsX * scale}
                                                        cy={(boundsY + boundsHeight) * scale}
                                                        r={handleSize}
                                                        fill="#fff"
                                                        stroke="#3b82f6"
                                                        strokeWidth={2}
                                                        style={{ cursor: 'nesw-resize' }}
                                                        onMouseDown={(e) => handleResizeStart(e, selectedEl, 'sw')}
                                                    />
                                                    {/* NW handle */}
                                                    <circle
                                                        cx={boundsX * scale}
                                                        cy={boundsY * scale}
                                                        r={handleSize}
                                                        fill="#fff"
                                                        stroke="#3b82f6"
                                                        strokeWidth={2}
                                                        style={{ cursor: 'nwse-resize' }}
                                                        onMouseDown={(e) => handleResizeStart(e, selectedEl, 'nw')}
                                                    />
                                                </>
                                            )}

                                            {/* Vertex handles for polygons */}
                                            {selectedEl.type === 'polygon' && selectedEl.points && selectedEl.points.map((point, index) => (
                                                <circle
                                                    key={`vertex-${index}`}
                                                    cx={point.x * scale}
                                                    cy={point.y * scale}
                                                    r={6}
                                                    fill="#fff"
                                                    stroke="#3b82f6"
                                                    strokeWidth={2}
                                                    style={{ cursor: 'move' }}
                                                    onMouseDown={(e) => {
                                                        e.stopPropagation();
                                                        setEditingVertex({ elementId: selectedEl.id, vertexIndex: index });
                                                    }}
                                                />
                                            ))}

                                            {/* Size display */}
                                            <g transform={`translate(${boundsX * scale}, ${(boundsY + boundsHeight) * scale + 20})`}>
                                                <rect x={0} y={0} width={80} height={20} rx={4} fill="#1e40af" opacity={0.9} />
                                                <text x={40} y={14} textAnchor="middle" fontSize={10} fill="#fff" fontWeight="600">
                                                    {Math.round(boundsWidth)} × {Math.round(boundsHeight)}
                                                </text>
                                            </g>
                                        </g>
                                    );
                                })()}
                            </svg>
                        </div>
                        <div style={{ marginTop: 8, fontSize: 11, color: '#999', textAlign: 'center' }}>
                            💡 Custom shapes support any form - not limited to rectangles!
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* Edit Element Modal */}
            <Modal
                title={selectedElement ? `Edit ${elementConfig[selectedElement.type]?.label}` : 'Edit Element'}
                open={isElementModalVisible}
                onOk={handleElementSubmit}
                onCancel={() => setIsElementModalVisible(false)}
                width={600}
            >
                <Form form={form} layout="vertical">
                    {/* Text content for text elements */}
                    {selectedElement?.type.startsWith('text_') && (
                        <>
                            <Form.Item label="Text Content" name="text" rules={[{ required: true }]}>
                                <TextArea rows={3} placeholder="Enter text (use \n for new lines)" />
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item label="Font Size" name="fontSize">
                                        <Slider min={10} max={48} marks={{ 10: '10', 24: '24', 48: '48' }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item label="Font Weight" name="fontWeight">
                                        <Select>
                                            <Option value="normal">Normal</Option>
                                            <Option value="600">Semi-Bold</Option>
                                            <Option value="bold">Bold</Option>
                                            <Option value="800">Extra Bold</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item label="Text Color" name="textColor">
                                        <Input type="color" />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item label="Background Color" name="backgroundColor">
                                        <Input type="color" />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item label="Text Align" name="textAlign">
                                        <Radio.Group>
                                            <Radio.Button value="left">Left</Radio.Button>
                                            <Radio.Button value="center">Center</Radio.Button>
                                            <Radio.Button value="right">Right</Radio.Button>
                                        </Radio.Group>
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item label="Font Style" name="fontStyle">
                                        <Radio.Group>
                                            <Radio.Button value="normal">Normal</Radio.Button>
                                            <Radio.Button value="italic">Italic</Radio.Button>
                                        </Radio.Group>
                                    </Form.Item>
                                </Col>
                            </Row>
                        </>
                    )}

                    {/* Common properties */}
                    <Form.Item label="Label" name="label">
                        <Input placeholder="Optional label" />
                    </Form.Item>

                    {/* Color for custom shapes */}
                    {(selectedElement?.type === 'circle' || selectedElement?.type === 'ellipse' || selectedElement?.type === 'polygon') && (
                        <Form.Item label="Color" name="color">
                            <Input type="color" />
                        </Form.Item>
                    )}

                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item label="X Position" name="x">
                                <InputNumber min={0} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item label="Y Position" name="y">
                                <InputNumber min={0} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item label="Rotation (°)" name="rotation">
                                <InputNumber min={-180} max={180} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>

                    {/* Circle radius */}
                    {selectedElement?.type === 'circle' && (
                        <Form.Item label="Radius" name="radius">
                            <InputNumber min={5} style={{ width: '100%' }} />
                        </Form.Item>
                    )}

                    {/* Ellipse radii */}
                    {selectedElement?.type === 'ellipse' && (
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item label="Radius X" name="radiusX">
                                    <InputNumber min={5} style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item label="Radius Y" name="radiusY">
                                    <InputNumber min={5} style={{ width: '100%' }} />
                                </Form.Item>
                            </Col>
                        </Row>
                    )}

                    {/* Regular width/height for non-text and non-custom shapes */}
                    {!selectedElement?.type.startsWith('text_') && selectedElement?.type !== 'circle' && selectedElement?.type !== 'ellipse' && selectedElement?.type !== 'polygon' && (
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
                    )}

                    <Form.Item label="Opacity" name="opacity">
                        <Slider min={0} max={1} step={0.1} marks={{ 0: '0%', 0.5: '50%', 1: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default AdvancedFloorMapBuilder;
