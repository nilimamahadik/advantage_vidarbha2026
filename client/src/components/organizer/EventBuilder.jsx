import React, { useState } from 'react';
import { Steps, Form, Input, DatePicker, Button, Card, Space, message, ColorPicker, Upload, Select, TimePicker, InputNumber, Slider, Row, Col, Typography } from 'antd';
import { PlusOutlined, UploadOutlined, DeleteOutlined, SaveOutlined } from '@ant-design/icons';
// import type { EventBuilderData, EventScheduleDay, SessionTrack, TicketCategory } from '@/types';
import dayjs from 'dayjs';
const { TextArea } = Input;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

// interface EventBuilderProps {
//     onComplete: (data: EventBuilderData) => void;
//     initialData?: Partial<EventBuilderData>;
// }

const EventBuilder = ({ onComplete, initialData }) => {
    const [current, setCurrent] = useState(0);
    const [formData, setFormData] = useState({
        basicDetails: initialData?.basicDetails || {
            name: '',
            venue: '',
            city: '',
            startDate: '',
            endDate: '',
            description: '',
        },
        schedule: initialData?.schedule || [],
        halls: initialData?.halls || [],
        tracks: initialData?.tracks || [],
        tickets: initialData?.tickets || [],
        branding: initialData?.branding || {
            themeColor: '#f97316',
        },
    });

    const [form] = Form.useForm();

    const next = () => {
        form.validateFields().then(() => {
            setCurrent(current + 1);
        }).catch(() => {
            message.error('Please fill in all required fields');
        });
    };

    const prev = () => {
        setCurrent(current - 1);
    };

    const handleComplete = () => {
        form.validateFields().then(() => {
            onComplete(formData);
            message.success('Event created successfully!');
        }).catch(() => {
            message.error('Please complete all required fields');
        });
    };

    // Step 1: Basic Details
    const renderBasicDetails = () => (
        <Card title="Event Basic Details" className="animate-fade-in">
            <Form
                form={form}
                layout="vertical"
                initialValues={formData.basicDetails}
                onValuesChange={(_, allValues) => {
                    setFormData({ ...formData, basicDetails: allValues });
                }}
            >
                <Form.Item
                    label="Event Name"
                    name="name"
                    rules={[{ required: true, message: 'Please enter event name' }]}
                >
                    <Input size="large" placeholder="e.g., India Tech Expo 2025" />
                </Form.Item>

                <Row gutter={16}>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Venue"
                            name="venue"
                            rules={[{ required: true, message: 'Please enter venue' }]}
                        >
                            <Input size="large" placeholder="e.g., Pragati Maidan" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="City"
                            name="city"
                            rules={[{ required: true, message: 'Please enter city' }]}
                        >
                            <Input size="large" placeholder="e.g., New Delhi" />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item
                    label="Event Dates"
                    name="dateRange"
                    rules={[{ required: true, message: 'Please select event dates' }]}
                >
                    <RangePicker
                        size="large"
                        style={{ width: '100%' }}
                        format="YYYY-MM-DD"
                        onChange={(dates) => {
                            if (dates && dates[0] && dates[1]) {
                                setFormData({
                                    ...formData,
                                    basicDetails: {
                                        ...formData.basicDetails,
                                        startDate: dates[0].format('YYYY-MM-DD'),
                                        endDate: dates[1].format('YYYY-MM-DD'),
                                    },
                                });
                            }
                        }}
                    />
                </Form.Item>

                <Form.Item
                    label="Description"
                    name="description"
                    rules={[{ required: true, message: 'Please enter description' }]}
                >
                    <TextArea rows={4} placeholder="Describe your event..." />
                </Form.Item>
            </Form>
        </Card>
    );

    // Step 2: Multi-Day Schedule
    const renderSchedule = () => {
        const addDay = () => {
            const newDay = {
                id: `day-${Date.now()}`,
                day: formData.schedule.length + 1,
                date: '',
                timeSlots: [],
            };
            setFormData({ ...formData, schedule: [...formData.schedule, newDay] });
        };

        const addTimeSlot = (dayId) => {
            const updatedSchedule = formData.schedule.map(day => {
                if (day.id === dayId) {
                    const newSlot = {
                        id: `slot-${Date.now()}`,
                        startTime: '09:00',
                        endTime: '10:00',
                        sessions: [],
                    };
                    return { ...day, timeSlots: [...day.timeSlots, newSlot] };
                }
                return day;
            });
            setFormData({ ...formData, schedule: updatedSchedule });
        };

        const removeDay = (dayId) => {
            setFormData({
                ...formData,
                schedule: formData.schedule.filter(d => d.id !== dayId),
            });
        };

        return (
            <Card title="Multi-Day Schedule" className="animate-fade-in">
                <Space direction="vertical" style={{ width: '100%' }} size="large">
                    {formData.schedule.map((day, index) => (
                        <Card
                            key={day.id}
                            type="inner"
                            title={`Day ${index + 1}`}
                            extra={
                                <Button
                                    danger
                                    size="small"
                                    icon={<DeleteOutlined />}
                                    onClick={() => removeDay(day.id)}
                                >
                                    Remove
                                </Button>
                            }
                        >
                            <Form.Item label="Date">
                                <DatePicker
                                    style={{ width: '100%' }}
                                    value={day.date ? dayjs(day.date) : null}
                                    onChange={(date) => {
                                        const updatedSchedule = formData.schedule.map(d =>
                                            d.id === day.id ? { ...d, date: date?.format('YYYY-MM-DD') || '' } : d
                                        );
                                        setFormData({ ...formData, schedule: updatedSchedule });
                                    }}
                                />
                            </Form.Item>

                            <div style={{ marginBottom: 16 }}>
                                <Text strong>Time Slots ({day.timeSlots.length})</Text>
                                <Button
                                    type="dashed"
                                    size="small"
                                    icon={<PlusOutlined />}
                                    onClick={() => addTimeSlot(day.id)}
                                    style={{ marginLeft: 8 }}
                                >
                                    Add Slot
                                </Button>
                            </div>

                            {day.timeSlots.map((slot, slotIndex) => (
                                <div key={slot.id} style={{ marginBottom: 8, padding: 8, background: '#f5f5f5', borderRadius: 4 }}>
                                    <Space>
                                        <TimePicker
                                            format="HH:mm"
                                            placeholder="Start"
                                            value={dayjs(slot.startTime, 'HH:mm')}
                                            onChange={(time) => {
                                                const updatedSchedule = formData.schedule.map(d => {
                                                    if (d.id === day.id) {
                                                        const updatedSlots = d.timeSlots.map(s =>
                                                            s.id === slot.id ? { ...s, startTime: time?.format('HH:mm') || '' } : s
                                                        );
                                                        return { ...d, timeSlots: updatedSlots };
                                                    }
                                                    return d;
                                                });
                                                setFormData({ ...formData, schedule: updatedSchedule });
                                            }}
                                        />
                                        <TimePicker
                                            format="HH:mm"
                                            placeholder="End"
                                            value={dayjs(slot.endTime, 'HH:mm')}
                                            onChange={(time) => {
                                                const updatedSchedule = formData.schedule.map(d => {
                                                    if (d.id === day.id) {
                                                        const updatedSlots = d.timeSlots.map(s =>
                                                            s.id === slot.id ? { ...s, endTime: time?.format('HH:mm') || '' } : s
                                                        );
                                                        return { ...d, timeSlots: updatedSlots };
                                                    }
                                                    return d;
                                                });
                                                setFormData({ ...formData, schedule: updatedSchedule });
                                            }}
                                        />
                                        <Text type="secondary">Sessions: {slot.sessions.length}</Text>
                                    </Space>
                                </div>
                            ))}
                        </Card>
                    ))}

                    <Button type="dashed" block icon={<PlusOutlined />} onClick={addDay}>
                        Add Day
                    </Button>
                </Space>
            </Card>
        );
    };

    // Step 4: Session Tracks
    const renderTracks = () => {
        const addTrack = () => {
            const newTrack = {
                id: `track-${Date.now()}`,
                name: '',
                type: 'conference',
                color: '#3b82f6',
                description: '',
            };
            setFormData({ ...formData, tracks: [...formData.tracks, newTrack] });
        };

        const removeTrack = (trackId) => {
            setFormData({
                ...formData,
                tracks: formData.tracks.filter(t => t.id !== trackId),
            });
        };

        const updateTrack = (trackId, field, value) => {
            const updatedTracks = formData.tracks.map(track =>
                track.id === trackId ? { ...track, [field]: value } : track
            );
            setFormData({ ...formData, tracks: updatedTracks });
        };

        return (
            <Card title="Session Tracks" className="animate-fade-in">
                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    {formData.tracks.map((track) => (
                        <Card
                            key={track.id}
                            type="inner"
                            size="small"
                            extra={
                                <Button
                                    danger
                                    size="small"
                                    icon={<DeleteOutlined />}
                                    onClick={() => removeTrack(track.id)}
                                />
                            }
                        >
                            <Row gutter={16}>
                                <Col xs={24} sm={8}>
                                    <Input
                                        placeholder="Track Name"
                                        value={track.name}
                                        onChange={(e) => updateTrack(track.id, 'name', e.target.value)}
                                    />
                                </Col>
                                <Col xs={24} sm={6}>
                                    <Select
                                        style={{ width: '100%' }}
                                        value={track.type}
                                        onChange={(value) => updateTrack(track.id, 'type', value)}
                                    >
                                        <Select.Option value="conference">Conference</Select.Option>
                                        <Select.Option value="expo">Expo</Select.Option>
                                    </Select>
                                </Col>
                                <Col xs={24} sm={4}>
                                    <ColorPicker
                                        value={track.color}
                                        onChange={(color) => updateTrack(track.id, 'color', color.toHexString())}
                                    />
                                </Col>
                                <Col xs={24} sm={6}>
                                    <Input
                                        placeholder="Description"
                                        value={track.description}
                                        onChange={(e) => updateTrack(track.id, 'description', e.target.value)}
                                    />
                                </Col>
                            </Row>
                        </Card>
                    ))}

                    <Button type="dashed" block icon={<PlusOutlined />} onClick={addTrack}>
                        Add Track
                    </Button>
                </Space>
            </Card>
        );
    };

    // Step 5: Ticket Categories
    const renderTickets = () => {
        const addTicket = () => {
            const newTicket = {
                id: `ticket-${Date.now()}`,
                name: '',
                price: 0,
                quantity: 100,
                description: '',
                isFree: true,
            };
            setFormData({ ...formData, tickets: [...formData.tickets, newTicket] });
        };

        const removeTicket = (ticketId) => {
            setFormData({
                ...formData,
                tickets: formData.tickets.filter(t => t.id !== ticketId),
            });
        };

        const updateTicket = (ticketId, field, value) => {
            const updatedTickets = formData.tickets.map(ticket =>
                ticket.id === ticketId ? { ...ticket, [field]: value } : ticket
            );
            setFormData({ ...formData, tickets: updatedTickets });
        };

        return (
            <Card title="Ticket Categories (Free Only)" className="animate-fade-in">
                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    {formData.tickets.map((ticket) => (
                        <Card
                            key={ticket.id}
                            type="inner"
                            size="small"
                            extra={
                                <Button
                                    danger
                                    size="small"
                                    icon={<DeleteOutlined />}
                                    onClick={() => removeTicket(ticket.id)}
                                />
                            }
                        >
                            <Row gutter={16}>
                                <Col xs={24} sm={8}>
                                    <Input
                                        placeholder="Ticket Name"
                                        value={ticket.name}
                                        onChange={(e) => updateTicket(ticket.id, 'name', e.target.value)}
                                    />
                                </Col>
                                <Col xs={24} sm={6}>
                                    <InputNumber
                                        style={{ width: '100%' }}
                                        placeholder="Quantity"
                                        value={ticket.quantity}
                                        onChange={(value) => updateTicket(ticket.id, 'quantity', value || 0)}
                                    />
                                </Col>
                                <Col xs={24} sm={10}>
                                    <Input
                                        placeholder="Description"
                                        value={ticket.description}
                                        onChange={(e) => updateTicket(ticket.id, 'description', e.target.value)}
                                    />
                                </Col>
                            </Row>
                            <Text type="secondary" style={{ fontSize: 12 }}>Free Ticket (₹0)</Text>
                        </Card>
                    ))}

                    <Button type="dashed" block icon={<PlusOutlined />} onClick={addTicket}>
                        Add Ticket Category
                    </Button>
                </Space>
            </Card>
        );
    };

    // Step 6: Branding
    const renderBranding = () => (
        <Card title="Event Branding" className="animate-fade-in">
            <Space direction="vertical" style={{ width: '100%' }} size="large">
                <Form.Item label="Theme Color">
                    <ColorPicker
                        value={formData.branding.themeColor}
                        onChange={(color) => {
                            setFormData({
                                ...formData,
                                branding: { ...formData.branding, themeColor: color.toHexString() },
                            });
                        }}
                        showText
                        size="large"
                    />
                </Form.Item>

                <Form.Item label="Event Logo">
                    <Upload
                        listType="picture-card"
                        maxCount={1}
                        beforeUpload={() => false}
                        onChange={(info) => {
                            if (info.fileList.length > 0) {
                                message.info('Logo preview only (upload not implemented)');
                            }
                        }}
                    >
                        <div>
                            <UploadOutlined />
                            <div style={{ marginTop: 8 }}>Upload</div>
                        </div>
                    </Upload>
                    <Text type="secondary">Preview only. Upload functionality to be implemented.</Text>
                </Form.Item>

                <Card
                    style={{
                        background: `linear-gradient(135deg, ${formData.branding.themeColor} 0%, ${formData.branding.themeColor}dd 100%)`,
                        color: 'white',
                    }}
                >
                    <Title level={4} style={{ color: 'white', margin: 0 }}>
                        {formData.basicDetails.name || 'Event Preview'}
                    </Title>
                    <Text style={{ color: 'rgba(255,255,255,0.9)' }}>
                        {formData.basicDetails.venue && formData.basicDetails.city
                            ? `${formData.basicDetails.venue}, ${formData.basicDetails.city}`
                            : 'Venue and City'}
                    </Text>
                </Card>
            </Space>
        </Card>
    );

    const steps = [
        {
            title: 'Basic Details',
            content: renderBasicDetails(),
        },
        {
            title: 'Schedule',
            content: renderSchedule(),
        },
        {
            title: 'Session Tracks',
            content: renderTracks(),
        },
        {
            title: 'Tickets',
            content: renderTickets(),
        },
        {
            title: 'Branding',
            content: renderBranding(),
        },
    ];

    return (
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <Card>
                <Steps current={current} style={{ marginBottom: 32 }}
                    items={steps.map((item) => ({
                        title: item.title
                    }))}
                />

                <div style={{ minHeight: 400 }}>{steps[current].content}</div>

                <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between' }}>
                    <Button disabled={current === 0} onClick={prev}>
                        Previous
                    </Button>
                    <div>
                        {current < steps.length - 1 && (
                            <Button type="primary" onClick={next}>
                                Next
                            </Button>
                        )}
                        {current === steps.length - 1 && (
                            <Button type="primary" icon={<SaveOutlined />} onClick={handleComplete}>
                                Complete Event
                            </Button>
                        )}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default EventBuilder;
