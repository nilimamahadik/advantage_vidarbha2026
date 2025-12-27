import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Tabs, InputNumber, Drawer, Typography, Badge, Statistic, DatePicker, Switch, Divider, Radio } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, HomeOutlined, UserOutlined, CheckCircleOutlined, CloseCircleOutlined, DownloadOutlined, SwapOutlined, DollarOutlined, EnvironmentOutlined, FileTextOutlined, AppstoreOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

const AccommodationManagement = () => {
    const [activeTab, setActiveTab] = useState('hotels');
    const [isHotelDrawerOpen, setIsHotelDrawerOpen] = useState(false);
    const [isRoomDrawerOpen, setIsRoomDrawerOpen] = useState(false);
    const [isGuestDrawerOpen, setIsGuestDrawerOpen] = useState(false);
    const [isAllocationDrawerOpen, setIsAllocationDrawerOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [form] = Form.useForm();
    const [allocationForm] = Form.useForm();

    // Mock Data
    const [hotels, setHotels] = useState([
        {
            id: 'H001',
            name: 'Grand Plaza Hotel',
            city: 'Mumbai',
            address: '123 Marine Drive, Mumbai',
            distanceFromVenue: 2.5,
            category: '5-Star',
            totalRooms: 150,
            availableRooms: 120,
            contactPerson: 'Rajesh Kumar',
            phone: '+91 22 1234 5678',
            email: 'info@grandplaza.com',
            status: 'active',
        },
        {
            id: 'H002',
            name: 'Business Inn',
            city: 'Mumbai',
            address: '456 Andheri East, Mumbai',
            distanceFromVenue: 5.0,
            category: '4-Star',
            totalRooms: 80,
            availableRooms: 60,
            contactPerson: 'Priya Sharma',
            phone: '+91 22 9876 5432',
            email: 'contact@businessinn.com',
            status: 'active',
        },
        {
            id: 'H003',
            name: 'Government Guest House',
            city: 'Mumbai',
            address: 'Nariman Point, Mumbai',
            distanceFromVenue: 1.5,
            category: 'Govt Guest House',
            totalRooms: 40,
            availableRooms: 30,
            contactPerson: 'Admin Office',
            phone: '+91 22 2222 3333',
            email: 'gghouse@gov.in',
            status: 'active',
        },
    ]);

    const [roomInventory, setRoomInventory] = useState([
        { id: 'R001', hotelId: 'H001', hotelName: 'Grand Plaza Hotel', roomType: 'Single', totalRooms: 50, blockedForEvent: 20, available: 30, pricePerNight: 5000 },
        { id: 'R002', hotelId: 'H001', hotelName: 'Grand Plaza Hotel', roomType: 'Double', totalRooms: 60, blockedForEvent: 25, available: 35, pricePerNight: 7500 },
        { id: 'R003', hotelId: 'H001', hotelName: 'Grand Plaza Hotel', roomType: 'Suite', totalRooms: 40, blockedForEvent: 15, available: 25, pricePerNight: 12000 },
        { id: 'R004', hotelId: 'H002', hotelName: 'Business Inn', roomType: 'Single', totalRooms: 40, blockedForEvent: 15, available: 25, pricePerNight: 3500 },
        { id: 'R005', hotelId: 'H002', hotelName: 'Business Inn', roomType: 'Double', totalRooms: 40, blockedForEvent: 20, available: 20, pricePerNight: 5000 },
        { id: 'R006', hotelId: 'H003', hotelName: 'Government Guest House', roomType: 'Single', totalRooms: 20, blockedForEvent: 10, available: 10, pricePerNight: 2000 },
        { id: 'R007', hotelId: 'H003', hotelName: 'Government Guest House', roomType: 'Double', totalRooms: 20, blockedForEvent: 10, available: 10, pricePerNight: 3000 },
    ]);

    const [guests, setGuests] = useState([
        { id: 'G001', name: 'Dr. Amit Patel', role: 'Speaker/VIP', organization: 'IIT Mumbai', mobile: '+91 98765 43210', email: 'amit@iit.ac.in', arrivalDate: '2025-03-14', departureDate: '2025-03-18', accommodationStatus: 'Allocated' },
        { id: 'G002', name: 'Sarah Johnson', role: 'Speaker/VIP', organization: 'MIT Boston', mobile: '+1 234 567 8900', email: 'sarah@mit.edu', arrivalDate: '2025-03-15', departureDate: '2025-03-19', accommodationStatus: 'Checked-In' },
        { id: 'G003', name: 'Ravi Kumar', role: 'Exhibitor', organization: 'Tech Solutions Pvt Ltd', mobile: '+91 99887 76655', email: 'ravi@techsol.com', arrivalDate: '2025-03-14', departureDate: '2025-03-17', accommodationStatus: 'Requested' },
        { id: 'G004', name: 'Priya Sharma', role: 'Sponsor', organization: 'Global Enterprises', mobile: '+91 98123 45678', email: 'priya@global.com', arrivalDate: '2025-03-15', departureDate: '2025-03-18', accommodationStatus: 'Allocated' },
    ]);

    const [accommodationRequests, setAccommodationRequests] = useState([
        { id: 'AR001', guestName: 'Dr. Amit Patel', guestId: 'G001', category: 'Speaker/VIP', checkIn: '2025-03-14', checkOut: '2025-03-18', roomTypeRequested: 'Suite', status: 'Allocated', hotelId: 'H001', hotelName: 'Grand Plaza Hotel', roomNumber: '501', totalNights: 4, totalCost: 48000 },
        { id: 'AR002', guestName: 'Sarah Johnson', guestId: 'G002', category: 'Speaker/VIP', checkIn: '2025-03-15', checkOut: '2025-03-19', roomTypeRequested: 'Suite', status: 'Checked-In', hotelId: 'H001', hotelName: 'Grand Plaza Hotel', roomNumber: '502', totalNights: 4, totalCost: 48000 },
        { id: 'AR003', guestName: 'Ravi Kumar', guestId: 'G003', category: 'Exhibitor', checkIn: '2025-03-14', checkOut: '2025-03-17', roomTypeRequested: 'Double', status: 'Requested', totalNights: 3 },
        { id: 'AR004', guestName: 'Priya Sharma', guestId: 'G004', category: 'Sponsor', checkIn: '2025-03-15', checkOut: '2025-03-18', roomTypeRequested: 'Double', status: 'Approved', totalNights: 3 },
    ]);

    // Statistics
    const stats = {
        totalHotels: hotels.filter(h => h.status === 'active').length,
        totalRooms: hotels.reduce((sum, h) => sum + h.totalRooms, 0),
        blockedRooms: roomInventory.reduce((sum, r) => sum + r.blockedForEvent, 0),
        guestsCheckedIn: accommodationRequests.filter(r => r.status === 'Checked-In').length,
        pendingRequests: accommodationRequests.filter(r => r.status === 'Requested').length,
        totalCost: accommodationRequests.filter(r => r.totalCost).reduce((sum, r) => sum + (r.totalCost || 0), 0),
    };

    // Hotel Management
    const openHotelDrawer = (hotel) => {
        if (hotel) {
            setEditingItem(hotel);
            form.setFieldsValue(hotel);
        } else {
            setEditingItem(null);
            form.resetFields();
        }
        setIsHotelDrawerOpen(true);
    };

    const handleSaveHotel = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem) {
                setHotels(hotels.map(h => h.id === editingItem.id ? { ...h, ...values } : h));
                message.success('Hotel updated successfully!');
            } else {
                const newHotel = {
                    id: `H${String(hotels.length + 1).padStart(3, '0')}`,
                    ...values,
                    availableRooms: values.totalRooms,
                    status: 'active',
                };
                setHotels([...hotels, newHotel]);
                message.success('Hotel added successfully!');
            }
            setIsHotelDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deleteHotel = (id) => {
        Modal.confirm({
            title: 'Delete Hotel?',
            content: 'Are you sure you want to delete this hotel?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setHotels(hotels.filter(h => h.id !== id));
                message.success('Hotel deleted successfully!');
            },
        });
    };

    // Room Inventory Management
    const openRoomDrawer = (room) => {
        if (room) {
            setEditingItem(room);
            form.setFieldsValue(room);
        } else {
            setEditingItem(null);
            form.resetFields();
        }
        setIsRoomDrawerOpen(true);
    };

    const handleSaveRoom = async () => {
        try {
            const values = await form.validateFields();
            const hotel = hotels.find(h => h.id === values.hotelId);

            if (editingItem) {
                setRoomInventory(roomInventory.map(r => r.id === editingItem.id ? {
                    ...r,
                    ...values,
                    hotelName: hotel?.name || '',
                    available: values.totalRooms - values.blockedForEvent,
                } : r));
                message.success('Room inventory updated!');
            } else {
                const newRoom = {
                    id: `R${String(roomInventory.length + 1).padStart(3, '0')}`,
                    ...values,
                    hotelName: hotel?.name || '',
                    available: values.totalRooms - values.blockedForEvent,
                };
                setRoomInventory([...roomInventory, newRoom]);
                message.success('Room inventory added!');
            }
            setIsRoomDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // Guest Management
    const openGuestDrawer = (guest) => {
        if (guest) {
            setEditingItem(guest);
            form.setFieldsValue(guest);
        } else {
            setEditingItem(null);
            form.resetFields();
        }
        setIsGuestDrawerOpen(true);
    };

    const handleSaveGuest = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem) {
                setGuests(guests.map(g => g.id === editingItem.id ? { ...g, ...values } : g));
                message.success('Guest updated!');
            } else {
                const newGuest = {
                    id: `G${String(guests.length + 1).padStart(3, '0')}`,
                    ...values,
                    accommodationStatus: 'Not Required',
                };
                setGuests([...guests, newGuest]);
                message.success('Guest added!');
            }
            setIsGuestDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // Accommodation Allocation
    const openAllocationDrawer = (request) => {
        setSelectedRequest(request);
        allocationForm.setFieldsValue({
            guestName: request.guestName,
            checkIn: request.checkIn,
            checkOut: request.checkOut,
            roomType: request.roomTypeRequested,
            totalNights: request.totalNights,
        });
        setIsAllocationDrawerOpen(true);
    };

    const handleAllocateRoom = async () => {
        try {
            const values = await allocationForm.validateFields();
            const hotel = hotels.find(h => h.id === values.hotelId);
            const roomInv = roomInventory.find(r => r.hotelId === values.hotelId && r.roomType === values.roomType);

            if (selectedRequest) {
                const updatedRequest = {
                    ...selectedRequest,
                    status: 'Allocated',
                    hotelId: values.hotelId,
                    hotelName: hotel?.name,
                    roomNumber: values.roomNumber,
                    totalCost: (roomInv?.pricePerNight || 0) * (selectedRequest.totalNights || 0),
                };

                setAccommodationRequests(accommodationRequests.map(r =>
                    r.id === selectedRequest.id ? updatedRequest : r
                ));

                // Update guest status
                setGuests(guests.map(g =>
                    g.id === selectedRequest.guestId ? { ...g, accommodationStatus: 'Allocated' } : g
                ));

                message.success('Room allocated successfully!');
                setIsAllocationDrawerOpen(false);
                allocationForm.resetFields();
            }
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // Check-in / Check-out
    const handleCheckIn = (requestId) => {
        setAccommodationRequests(accommodationRequests.map(r =>
            r.id === requestId ? { ...r, status: 'Checked-In' } : r
        ));
        setGuests(guests.map(g => {
            const request = accommodationRequests.find(r => r.id === requestId);
            return request && g.id === request.guestId ? { ...g, accommodationStatus: 'Checked-In' } : g;
        }));
        message.success('Guest checked in successfully!');
    };

    const handleCheckOut = (requestId) => {
        setAccommodationRequests(accommodationRequests.map(r =>
            r.id === requestId ? { ...r, status: 'Checked-Out' } : r
        ));
        setGuests(guests.map(g => {
            const request = accommodationRequests.find(r => r.id === requestId);
            return request && g.id === request.guestId ? { ...g, accommodationStatus: 'Checked-Out' } : g;
        }));
        message.success('Guest checked out successfully!');
    };

    // Approve/Reject Request
    const handleApproveRequest = (requestId) => {
        setAccommodationRequests(accommodationRequests.map(r =>
            r.id === requestId ? { ...r, status: 'Approved' } : r
        ));
        message.success('Request approved!');
    };

    const handleRejectRequest = (requestId) => {
        Modal.confirm({
            title: 'Reject Request?',
            content: 'Are you sure you want to reject this accommodation request?',
            okText: 'Reject',
            okType: 'danger',
            onOk: () => {
                setAccommodationRequests(accommodationRequests.map(r =>
                    r.id === requestId ? { ...r, status: 'Rejected' } : r
                ));
                message.warning('Request rejected');
            },
        });
    };

    // Hotel Columns
    const hotelColumns = [
        {
            title: 'Hotel Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space>
                    <HomeOutlined style={{ color: '#f97316' }} />
                    <div>
                        <strong>{text}</strong>
                        <div style={{ fontSize: 12, color: '#888' }}>
                            <EnvironmentOutlined /> {record.city}
                        </div>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Distance from Venue',
            dataIndex: 'distanceFromVenue',
            key: 'distance',
            render: (distance) => `${distance} km`,
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => {
                const colors = {
                    '5-Star': 'gold',
                    '4-Star': 'blue',
                    '3-Star': 'cyan',
                    'Govt Guest House': 'purple',
                };
                return <Tag color={colors[category]}>{category}</Tag>;
            },
        },
        {
            title: 'Total Rooms',
            dataIndex: 'totalRooms',
            key: 'totalRooms',
        },
        {
            title: 'Available',
            dataIndex: 'availableRooms',
            key: 'availableRooms',
            render: (available) => (
                <span style={{ color: available < 20 ? '#ef4444' : '#10b981' }}>
                    {available}
                </span>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'active' ? 'success' : 'default'}>
                    {status === 'active' ? 'Active' : 'Inactive'}
                </Tag>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openHotelDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deleteHotel(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    // Room Inventory Columns
    const roomColumns = [
        {
            title: 'Hotel',
            dataIndex: 'hotelName',
            key: 'hotelName',
        },
        {
            title: 'Room Type',
            dataIndex: 'roomType',
            key: 'roomType',
            render: (type) => (
                <Tag icon={<AppstoreOutlined />} color="blue">{type}</Tag>
            ),
        },
        {
            title: 'Total Rooms',
            dataIndex: 'totalRooms',
            key: 'totalRooms',
        },
        {
            title: 'Blocked for Event',
            dataIndex: 'blockedForEvent',
            key: 'blockedForEvent',
            render: (blocked) => (
                <Tag color="orange">{blocked}</Tag>
            ),
        },
        {
            title: 'Available',
            dataIndex: 'available',
            key: 'available',
            render: (available) => (
                <Tag color="green">{available}</Tag>
            ),
        },
        {
            title: 'Price/Night',
            dataIndex: 'pricePerNight',
            key: 'pricePerNight',
            render: (price) => `₹${price.toLocaleString()}`,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openRoomDrawer(record)}>
                        Edit
                    </Button>
                </Space>
            ),
        },
    ];

    // Guest Columns
    const guestColumns = [
        {
            title: 'Guest Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space>
                    <UserOutlined style={{ color: '#f97316' }} />
                    <div>
                        <strong>{text}</strong>
                        <div style={{ fontSize: 12, color: '#888' }}>{record.mobile}</div>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
            render: (role) => {
                const colors = {
                    'Speaker/VIP': 'purple',
                    'Exhibitor': 'blue',
                    'Sponsor': 'gold',
                    'Organizer Staff': 'cyan',
                    'Government Delegate': 'green',
                };
                return <Tag color={colors[role]}>{role}</Tag>;
            },
        },
        {
            title: 'Organization',
            dataIndex: 'organization',
            key: 'organization',
        },
        {
            title: 'Arrival',
            dataIndex: 'arrivalDate',
            key: 'arrivalDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Departure',
            dataIndex: 'departureDate',
            key: 'departureDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Accommodation Status',
            dataIndex: 'accommodationStatus',
            key: 'accommodationStatus',
            render: (status) => {
                const colors = {
                    'Not Required': 'default',
                    'Requested': 'blue',
                    'Allocated': 'cyan',
                    'Checked-In': 'green',
                    'Checked-Out': 'purple',
                };
                return <Tag color={colors[status]}>{status}</Tag>;
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openGuestDrawer(record)}>
                        Edit
                    </Button>
                    {record.accommodationStatus !== 'Not Required' && record.accommodationStatus !== 'Allocated' && record.accommodationStatus !== 'Checked-In' && record.accommodationStatus !== 'Checked-Out' && (
                        <Button
                            size="small"
                            type="primary"
                            icon={<HomeOutlined />}
                            onClick={() => {
                                // Create or find accommodation request for this guest
                                const existingRequest = accommodationRequests.find(r => r.guestId === record.id);
                                if (existingRequest) {
                                    openAllocationDrawer(existingRequest);
                                } else {
                                    // Create a new request on the fly
                                    const totalNights = dayjs(record.departureDate).diff(dayjs(record.arrivalDate), 'day');
                                    const newRequest = {
                                        id: `REQ${String(accommodationRequests.length + 1).padStart(3, '0')}`,
                                        guestName: record.name,
                                        guestId: record.id,
                                        category: record.role,
                                        checkIn: record.arrivalDate,
                                        checkOut: record.departureDate,
                                        roomTypeRequested: 'Double',
                                        status: 'Requested',
                                        totalNights: totalNights,
                                    };
                                    setAccommodationRequests([...accommodationRequests, newRequest]);
                                    openAllocationDrawer(newRequest);
                                }
                            }}
                        >
                            Assign Room
                        </Button>
                    )}
                    {record.accommodationStatus === 'Allocated' && (
                        <Tag color="success">Room Assigned</Tag>
                    )}
                </Space>
            ),
        },
    ];

    // Accommodation Request Columns
    const requestColumns = [
        {
            title: 'Guest Name',
            dataIndex: 'guestName',
            key: 'guestName',
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => <Tag color="blue">{category}</Tag>,
        },
        {
            title: 'Check-in',
            dataIndex: 'checkIn',
            key: 'checkIn',
            render: (date) => dayjs(date).format('DD MMM'),
        },
        {
            title: 'Check-out',
            dataIndex: 'checkOut',
            key: 'checkOut',
            render: (date) => dayjs(date).format('DD MMM'),
        },
        {
            title: 'Room Type',
            dataIndex: 'roomTypeRequested',
            key: 'roomTypeRequested',
        },
        {
            title: 'Hotel',
            dataIndex: 'hotelName',
            key: 'hotelName',
            render: (name) => name || <Text type="secondary">-</Text>,
        },
        {
            title: 'Room No',
            dataIndex: 'roomNumber',
            key: 'roomNumber',
            render: (num) => num || <Text type="secondary">-</Text>,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const colors = {
                    'Requested': 'blue',
                    'Approved': 'cyan',
                    'Allocated': 'purple',
                    'Checked-In': 'green',
                    'Checked-Out': 'orange',
                    'Rejected': 'red',
                };
                return <Tag color={colors[status]}>{status}</Tag>;
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    {record.status === 'Requested' && (
                        <>
                            <Button size="small" type="primary" onClick={() => handleApproveRequest(record.id)}>
                                Approve
                            </Button>
                            <Button size="small" danger onClick={() => handleRejectRequest(record.id)}>
                                Reject
                            </Button>
                        </>
                    )}
                    {record.status === 'Approved' && (
                        <Button size="small" type="primary" onClick={() => openAllocationDrawer(record)}>
                            Allocate
                        </Button>
                    )}
                    {record.status === 'Allocated' && (
                        <Button size="small" type="primary" icon={<CheckCircleOutlined />} onClick={() => handleCheckIn(record.id)}>
                            Check-In
                        </Button>
                    )}
                    {record.status === 'Checked-In' && (
                        <Button size="small" onClick={() => handleCheckOut(record.id)}>
                            Check-Out
                        </Button>
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* Header */}
            <Title level={3} style={{ marginBottom: 24 }}>
                <HomeOutlined style={{ marginRight: 8, color: '#f97316' }} />
                Guest & Accommodation Management
            </Title>

            {/* Statistics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Total Hotels"
                            value={stats.totalHotels}
                            prefix={<HomeOutlined style={{ color: '#f97316' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Total Rooms"
                            value={stats.totalRooms}
                            prefix={<AppstoreOutlined style={{ color: '#3b82f6' }} />}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Blocked Rooms"
                            value={stats.blockedRooms}
                            prefix={<AppstoreOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ color: '#f59e0b' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Checked-In"
                            value={stats.guestsCheckedIn}
                            prefix={<CheckCircleOutlined style={{ color: '#10b981' }} />}
                            valueStyle={{ color: '#10b981' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Pending Requests"
                            value={stats.pendingRequests}
                            prefix={<UserOutlined style={{ color: '#ef4444' }} />}
                            valueStyle={{ color: '#ef4444' }}
                        />
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <Statistic
                            title="Total Cost"
                            value={stats.totalCost}
                            prefix="₹"
                            valueStyle={{ color: '#059669' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Main Content */}
            <Card>
                <Tabs
                    activeKey={activeTab}
                    onChange={setActiveTab}
                    items={[
                        {
                            key: 'hotels',
                            label: (
                                <span>
                                    <HomeOutlined /> Hotel Master
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openHotelDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Hotel
                                    </Button>
                                    <Table
                                        dataSource={hotels}
                                        columns={hotelColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'rooms',
                            label: (
                                <span>
                                    <AppstoreOutlined /> Room Inventory
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openRoomDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Room Inventory
                                    </Button>
                                    <Table
                                        dataSource={roomInventory}
                                        columns={roomColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'guests',
                            label: (
                                <span>
                                    <UserOutlined /> Guest Master
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openGuestDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Guest
                                    </Button>
                                    <Table
                                        dataSource={guests}
                                        columns={guestColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'requests',
                            label: (
                                <span>
                                    <FileTextOutlined /> Accommodation Requests
                                    <Badge count={stats.pendingRequests} style={{ marginLeft: 8 }} />
                                </span>
                            ),
                            children: (
                                <Table
                                    dataSource={accommodationRequests}
                                    columns={requestColumns}
                                    rowKey="id"
                                    pagination={{ pageSize: 10 }}
                                />
                            ),
                        },
                        {
                            key: 'billing',
                            label: (
                                <span>
                                    <DollarOutlined /> Billing Summary
                                </span>
                            ),
                            children: (
                                <div>
                                    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                                        <Col span={24}>
                                            <Card title="Billing Summary" extra={<Button icon={<DownloadOutlined />}>Download Invoice</Button>}>
                                                <Row gutter={16}>
                                                    <Col span={8}>
                                                        <Statistic title="Total Room Nights" value={accommodationRequests.reduce((sum, r) => sum + (r.totalNights || 0), 0)} />
                                                    </Col>
                                                    <Col span={8}>
                                                        <Statistic title="Total Cost" value={stats.totalCost} prefix="₹" />
                                                    </Col>
                                                    <Col span={8}>
                                                        <Statistic title="Allocated Guests" value={accommodationRequests.filter(r => r.status !== 'Requested' && r.status !== 'Rejected').length} />
                                                    </Col>
                                                </Row>
                                                <Divider />
                                                <Title level={5}>Cost by Category</Title>
                                                <Space direction="vertical" style={{ width: '100%' }}>
                                                    {['Speaker/VIP', 'Exhibitor', 'Sponsor'].map(category => {
                                                        const categoryRequests = accommodationRequests.filter(r => r.category === category && r.totalCost);
                                                        const categoryTotal = categoryRequests.reduce((sum, r) => sum + (r.totalCost || 0), 0);
                                                        return (
                                                            <div key={category} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                                                                <Text>{category}: {categoryRequests.length} guests</Text>
                                                                <Text strong>₹{categoryTotal.toLocaleString()}</Text>
                                                            </div>
                                                        );
                                                    })}
                                                </Space>
                                            </Card>
                                        </Col>
                                    </Row>
                                </div>
                            ),
                        },
                    ]}
                />
            </Card>

            {/* Hotel Drawer */}
            <Drawer
                title={editingItem ? 'Edit Hotel' : 'Add Hotel'}
                placement="right"
                width={600}
                onClose={() => {
                    setIsHotelDrawerOpen(false);
                    form.resetFields();
                }}
                open={isHotelDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSaveHotel}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="name" label="Hotel Name" rules={[{ required: true }]}>
                        <Input placeholder="Hotel Name" />
                    </Form.Item>
                    <Form.Item name="address" label="Address" rules={[{ required: true }]}>
                        <TextArea rows={2} placeholder="Full Address" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="city" label="City" rules={[{ required: true }]}>
                                <Input placeholder="City" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="distanceFromVenue" label="Distance (km)" rules={[{ required: true }]}>
                                <InputNumber min={0} step={0.1} style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                        <Select placeholder="Select category">
                            <Option value="5-Star">5-Star</Option>
                            <Option value="4-Star">4-Star</Option>
                            <Option value="3-Star">3-Star</Option>
                            <Option value="Govt Guest House">Govt Guest House</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="totalRooms" label="Total Rooms" rules={[{ required: true }]}>
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="contactPerson" label="Contact Person" rules={[{ required: true }]}>
                        <Input placeholder="Contact Person Name" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
                                <Input placeholder="+91 1234567890" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                                <Input placeholder="email@hotel.com" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="notes" label="Notes">
                        <TextArea rows={3} placeholder="Additional notes..." />
                    </Form.Item>
                </Form>
            </Drawer>

            {/* Room Inventory Drawer */}
            <Drawer
                title={editingItem ? 'Edit Room Inventory' : 'Add Room Inventory'}
                placement="right"
                width={500}
                onClose={() => {
                    setIsRoomDrawerOpen(false);
                    form.resetFields();
                }}
                open={isRoomDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSaveRoom}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="hotelId" label="Hotel" rules={[{ required: true }]}>
                        <Select placeholder="Select hotel">
                            {hotels.map(hotel => (
                                <Option key={hotel.id} value={hotel.id}>{hotel.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="roomType" label="Room Type" rules={[{ required: true }]}>
                        <Select placeholder="Select room type">
                            <Option value="Single">Single</Option>
                            <Option value="Double">Double</Option>
                            <Option value="Twin">Twin</Option>
                            <Option value="Suite">Suite</Option>
                            <Option value="Dormitory">Dormitory</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="totalRooms" label="Total Rooms" rules={[{ required: true }]}>
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="blockedForEvent" label="Blocked for Event" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="pricePerNight" label="Price per Night (₹)" rules={[{ required: true }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Drawer>

            {/* Guest Drawer */}
            <Drawer
                title={editingItem ? 'Edit Guest' : 'Add Guest'}
                placement="right"
                width={600}
                onClose={() => {
                    setIsGuestDrawerOpen(false);
                    form.resetFields();
                }}
                open={isGuestDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSaveGuest}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="name" label="Guest Name" rules={[{ required: true }]}>
                        <Input placeholder="Full Name" />
                    </Form.Item>
                    <Form.Item name="role" label="Role" rules={[{ required: true }]}>
                        <Select placeholder="Select role">
                            <Option value="Speaker/VIP">Speaker/VIP</Option>
                            <Option value="Exhibitor">Exhibitor</Option>
                            <Option value="Sponsor">Sponsor</Option>
                            <Option value="Organizer Staff">Organizer Staff</Option>
                            <Option value="Government Delegate">Government Delegate</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="organization" label="Organization" rules={[{ required: true }]}>
                        <Input placeholder="Organization Name" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="mobile" label="Mobile" rules={[{ required: true }]}>
                                <Input placeholder="+91 9876543210" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                                <Input placeholder="email@example.com" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="arrivalDate" label="Arrival Date" rules={[{ required: true }]}>
                                <Input type="date" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="departureDate" label="Departure Date" rules={[{ required: true }]}>
                                <Input type="date" />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Drawer>

            {/* Allocation Drawer */}
            <Drawer
                title="Allocate Room"
                placement="right"
                width={500}
                onClose={() => {
                    setIsAllocationDrawerOpen(false);
                    allocationForm.resetFields();
                }}
                open={isAllocationDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleAllocateRoom}>
                        Allocate
                    </Button>
                }
            >
                <Form form={allocationForm} layout="vertical">
                    <Form.Item name="guestName" label="Guest Name">
                        <Input disabled />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="checkIn" label="Check-In">
                                <Input disabled />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="checkOut" label="Check-Out">
                                <Input disabled />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="totalNights" label="Total Nights">
                        <InputNumber disabled style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="hotelId" label="Select Hotel" rules={[{ required: true }]}>
                        <Select placeholder="Select hotel">
                            {hotels.filter(h => h.status === 'active').map(hotel => (
                                <Option key={hotel.id} value={hotel.id}>{hotel.name} - {hotel.category}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="roomType" label="Room Type" rules={[{ required: true }]}>
                        <Select placeholder="Select room type">
                            <Option value="Single">Single</Option>
                            <Option value="Double">Double</Option>
                            <Option value="Twin">Twin</Option>
                            <Option value="Suite">Suite</Option>
                            <Option value="Dormitory">Dormitory</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="roomNumber" label="Room Number" rules={[{ required: true }]}>
                        <Input placeholder="e.g., 501" />
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
};

export default AccommodationManagement;
