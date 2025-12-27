import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Modal, Form, Input, Select, message, Row, Col, Tabs, InputNumber, Drawer, Typography, Badge, Switch, Upload, TimePicker, Radio, Checkbox, Alert } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UserOutlined, CalendarOutlined, NotificationOutlined, EyeOutlined, CheckCircleOutlined, CloseCircleOutlined, UploadOutlined, EnvironmentOutlined, ClockCircleOutlined, PictureOutlined, FileTextOutlined, VideoCameraOutlined, LinkOutlined } from '@ant-design/icons';
import dayjs, { Dayjs } from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;


const ContentManagement = () => {
    const [activeTab, setActiveTab] = useState('guests');
    const [isGuestDrawerOpen, setIsGuestDrawerOpen] = useState(false);
    const [isSessionDrawerOpen, setIsSessionDrawerOpen] = useState(false);
    const [isNewsDrawerOpen, setIsNewsDrawerOpen] = useState(false);
    const [isPhotoDrawerOpen, setIsPhotoDrawerOpen] = useState(false);
    const [isPressDrawerOpen, setIsPressDrawerOpen] = useState(false);
    const [isVideoDrawerOpen, setIsVideoDrawerOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [form] = Form.useForm();

    // Mock Data
    const [guests, setGuests] = useState([
        {
            id: 'G001',
            name: 'Dr. Rajesh Kumar',
            designation: 'Chief Technology Officer',
            organization: 'Tech India Corp',
            guestType: 'Speaker',
            bio: 'Leading expert in AI and Machine Learning with 20+ years of experience.',
            assignedHalls: ['Hall A', 'Hall B'],
            assignedSessions: ['S001', 'S003'],
            accommodationRequired: true,
            visibility: 'Public',
            status: 'Published',
        },
        {
            id: 'G002',
            name: 'Hon. Minister Priya Sharma',
            designation: 'Minister of Commerce',
            organization: 'Government of India',
            guestType: 'Chief Guest',
            bio: 'Distinguished government official promoting trade and commerce.',
            assignedHalls: ['Main Hall'],
            assignedSessions: ['S002'],
            accommodationRequired: true,
            visibility: 'Public',
            status: 'Published',
        },
        {
            id: 'G003',
            name: 'Mr. Amit Patel',
            designation: 'Industry Expert',
            organization: 'Innovation Labs',
            guestType: 'Panelist',
            bio: 'Entrepreneur and startup mentor with focus on emerging technologies.',
            assignedHalls: ['Hall C'],
            assignedSessions: ['S004'],
            accommodationRequired: false,
            visibility: 'Public',
            status: 'Draft',
        },
    ]);

    const [sessions, setSessions] = useState([
        {
            id: 'S001',
            day: 'Day 1',
            date: '2025-03-15',
            startTime: '09:00',
            endTime: '11:00',
            sessionTitle: 'Keynote: Future of AI in Business',
            sessionDescription: 'An insightful session on how AI is transforming business operations.',
            sessionType: 'Conference',
            hall: 'Hall A',
            room: 'Room 101',
            capacity: 500,
            speakers: ['G001'],
            exhibitors: [],
            topics: ['AI', 'Machine Learning', 'Business Transformation'],
            visibility: ['Attendees', 'Exhibitors'],
            status: 'Published',
        },
        {
            id: 'S002',
            day: 'Day 1',
            date: '2025-03-15',
            startTime: '11:30',
            endTime: '12:30',
            sessionTitle: 'Inaugural Ceremony',
            sessionDescription: 'Official opening ceremony with chief guest.',
            sessionType: 'Ceremony',
            hall: 'Main Hall',
            room: 'Main Auditorium',
            capacity: 2000,
            speakers: ['G002'],
            exhibitors: [],
            topics: ['Opening', 'Welcome'],
            visibility: ['Attendees', 'Exhibitors', 'Internal'],
            status: 'Published',
        },
        {
            id: 'S003',
            day: 'Day 2',
            date: '2025-03-16',
            startTime: '14:00',
            endTime: '16:00',
            sessionTitle: 'Workshop: Hands-on Machine Learning',
            sessionDescription: 'Interactive workshop on practical ML implementation.',
            sessionType: 'Workshop',
            hall: 'Hall B',
            room: 'Room 201',
            capacity: 100,
            speakers: ['G001'],
            exhibitors: [],
            topics: ['Workshop', 'Machine Learning', 'Hands-on'],
            visibility: ['Attendees'],
            status: 'Draft',
        },
    ]);

    const [newsAnnouncements, setNewsAnnouncements] = useState([
        {
            id: 'N001',
            headline: 'Keynote Session Shifted to Hall A',
            shortSummary: 'Due to overwhelming response, the keynote has been moved to larger venue.',
            detailedContent: 'The AI keynote session originally scheduled in Hall C has been shifted to Hall A to accommodate more attendees. Please update your schedule.',
            category: 'Schedule Update',
            targetAudience: ['All'],
            pinToTop: true,
            publishDate: '2025-03-14',
            status: 'Published',
        },
        {
            id: 'N002',
            headline: 'VIP Arrival - Minister at 11:00 AM',
            shortSummary: 'Hon. Minister will arrive at the venue at 11:00 AM.',
            detailedContent: 'We are honored to welcome Hon. Minister Priya Sharma who will be arriving at 11:00 AM and will address the inaugural ceremony at 11:30 AM.',
            category: 'VIP',
            targetAudience: ['All'],
            pinToTop: true,
            publishDate: '2025-03-15',
            status: 'Published',
        },
        {
            id: 'N003',
            headline: 'Exhibitor Registration Extended',
            shortSummary: 'Last date extended to March 10th.',
            detailedContent: 'Based on popular demand, we have extended the exhibitor registration deadline to March 10th, 2025.',
            category: 'Exhibitor Notice',
            targetAudience: ['Exhibitors'],
            pinToTop: false,
            publishDate: '2025-02-28',
            status: 'Published',
        },
    ]);

    const [photos, setPhotos] = useState([
        {
            id: 'P001',
            title: 'Inaugural Ceremony - Chief Guest Lighting the Lamp',
            description: 'Hon. Minister inaugurating the event with lamp lighting ceremony.',
            category: 'Inauguration',
            imageUrl: 'https://via.placeholder.com/800x600',
            uploadDate: '2025-03-15',
            photographer: 'Event Media Team',
            tags: ['Inauguration', 'Chief Guest', 'Ceremony'],
            visibility: 'Public',
            status: 'Published',
        },
        {
            id: 'P002',
            title: 'AI Keynote Session - Hall A',
            description: 'Dr. Rajesh Kumar delivering keynote on AI in Business.',
            category: 'Sessions',
            imageUrl: 'https://via.placeholder.com/800x600',
            uploadDate: '2025-03-15',
            photographer: 'Tech Photography',
            tags: ['AI', 'Keynote', 'Speaker'],
            visibility: 'Public',
            status: 'Published',
        },
        {
            id: 'P003',
            title: 'Networking Lunch - Day 1',
            description: 'Attendees networking during lunch break.',
            category: 'Networking',
            imageUrl: 'https://via.placeholder.com/800x600',
            uploadDate: '2025-03-15',
            tags: ['Networking', 'Lunch', 'Attendees'],
            visibility: 'Public',
            status: 'Draft',
        },
    ]);

    const [pressReleases, setPressReleases] = useState([
        {
            id: 'PR001',
            title: 'Vidarbha Tech Summit 2025 Opens with Record Attendance',
            summary: 'Over 5000 attendees from 20 countries gather for three-day technology event.',
            content: 'The Vidarbha Tech Summit 2025 officially opened today with a record-breaking attendance of over 5000 participants from 20 countries. The event, held at the Vidarbha Convention Center, features keynote speeches from industry leaders, technology exhibitions, and networking opportunities.',
            releaseDate: '2025-03-15',
            contactPerson: 'Media Relations Team',
            contactEmail: 'media@vidarbhatech.com',
            contactPhone: '+91-712-2345678',
            attachments: [],
            status: 'Published',
        },
        {
            id: 'PR002',
            title: 'Hon. Minister Announces New Tech Policy at Summit',
            summary: 'Government unveils comprehensive technology development policy.',
            content: 'Hon. Minister Priya Sharma announced a comprehensive new technology development policy aimed at promoting innovation and entrepreneurship. The policy includes tax incentives, startup funding, and infrastructure development initiatives.',
            releaseDate: '2025-03-15',
            contactPerson: 'Press Office',
            contactEmail: 'press@vidarbhatech.com',
            contactPhone: '+91-712-2345679',
            attachments: [],
            status: 'Published',
        },
    ]);

    const [videos, setVideos] = useState([
        {
            id: 'V001',
            title: 'Official Event Highlights - Day 1',
            description: 'Complete highlights from the first day of Vidarbha Tech Summit 2025.',
            videoUrl: 'https://www.youtube.com/watch?v=example1',
            thumbnail: 'https://via.placeholder.com/1280x720',
            category: 'Highlights',
            duration: '15:30',
            uploadDate: '2025-03-16',
            views: 12500,
            visibility: 'Public',
            status: 'Published',
        },
        {
            id: 'V002',
            title: 'Keynote: Future of AI - Dr. Rajesh Kumar',
            description: 'Full keynote session on AI trends and business applications.',
            videoUrl: 'https://www.youtube.com/watch?v=example2',
            thumbnail: 'https://via.placeholder.com/1280x720',
            category: 'Sessions',
            duration: '45:20',
            uploadDate: '2025-03-15',
            views: 8750,
            visibility: 'Public',
            status: 'Published',
        },
        {
            id: 'V003',
            title: 'Behind the Scenes - Event Setup',
            description: 'Behind the scenes look at how the event was organized.',
            videoUrl: 'https://www.youtube.com/watch?v=example3',
            thumbnail: 'https://via.placeholder.com/1280x720',
            category: 'Behind the Scenes',
            duration: '8:45',
            uploadDate: '2025-03-14',
            views: 3200,
            visibility: 'Internal',
            status: 'Draft',
        },
    ]);

    // Available halls and rooms (mock data)
    const hallsData = [
        { name: 'Main Hall', rooms: ['Main Auditorium'], capacity: 2000 },
        { name: 'Hall A', rooms: ['Room 101', 'Room 102', 'Room 103'], capacity: 500 },
        { name: 'Hall B', rooms: ['Room 201', 'Room 202'], capacity: 300 },
        { name: 'Hall C', rooms: ['Room 301', 'Room 302', 'Room 303'], capacity: 200 },
    ];

    // Statistics
    const stats = {
        totalGuests: guests.length,
        publishedGuests: guests.filter(g => g.status === 'Published').length,
        totalSessions: sessions.length,
        publishedSessions: sessions.filter(s => s.status === 'Published').length,
        totalNews: newsAnnouncements.length,
        pinnedNews: newsAnnouncements.filter(n => n.pinToTop).length,
        totalPhotos: photos.length,
        publishedPhotos: photos.filter(p => p.status === 'Published').length,
        totalPress: pressReleases.length,
        totalVideos: videos.length,
        videoViews: videos.reduce((sum, v) => sum + v.views, 0),
    };

    // Guest Management
    const openGuestDrawer = (guest) => {
        if (guest) {
            setEditingItem(guest);
            form.setFieldsValue(guest);
        } else {
            setEditingItem(null);
            form.resetFields();
            form.setFieldsValue({ visibility: 'Public', status: 'Draft', accommodationRequired: false });
        }
        setIsGuestDrawerOpen(true);
    };

    const handleSaveGuest = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem && 'guestType' in editingItem) {
                setGuests(guests.map(g => g.id === editingItem.id ? { ...g, ...values } : g));
                message.success('Guest updated successfully!');
            } else {
                const newGuest = {
                    id: `G${String(guests.length + 1).padStart(3, '0')}`,
                    ...values,
                };
                setGuests([...guests, newGuest]);
                message.success('Guest added successfully!');

                // Auto-create accommodation request if required
                if (values.accommodationRequired) {
                    message.info('Accommodation request created automatically!');
                }
            }
            setIsGuestDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deleteGuest = (id) => {
        Modal.confirm({
            title: 'Delete Guest?',
            content: 'Are you sure you want to delete this guest?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setGuests(guests.filter(g => g.id !== id));
                message.success('Guest deleted successfully!');
            },
        });
    };

    const toggleGuestStatus = (id) => {
        setGuests(guests.map(g =>
            g.id === id ? { ...g, status: g.status === 'Published' ? 'Draft' : 'Published' } : g
        ));
        message.success('Guest status updated!');
    };

    // Session Management
    const openSessionDrawer = (session) => {
        if (session) {
            setEditingItem(session);
            form.setFieldsValue({
                ...session,
                time: [dayjs(session.startTime, 'HH:mm'), dayjs(session.endTime, 'HH:mm')],
            });
        } else {
            setEditingItem(null);
            form.resetFields();
            form.setFieldsValue({ status: 'Draft', visibility: ['Attendees'] });
        }
        setIsSessionDrawerOpen(true);
    };

    const handleSaveSession = async () => {
        try {
            const values = await form.validateFields();
            const [startTime, endTime] = values.time || [];

            // Check for time clash
            const hasClash = sessions.some(s =>
                s.hall === values.hall &&
                s.room === values.room &&
                s.date === values.date &&
                s.id !== (editingItem && 'sessionTitle' in editingItem ? editingItem.id : '') &&
                ((startTime >= s.startTime && startTime < s.endTime) ||
                    (endTime > s.startTime && endTime <= s.endTime))
            );

            if (hasClash) {
                message.warning('Time slot clash detected in the same room!');
            }

            const sessionData = {
                ...values,
                startTime: startTime.format('HH:mm'),
                endTime: endTime.format('HH:mm'),
            };
            delete sessionData.time;

            if (editingItem && 'sessionTitle' in editingItem) {
                setSessions(sessions.map(s => s.id === editingItem.id ? { ...s, ...sessionData } : s));
                message.success('Session updated successfully!');
            } else {
                const newSession = {
                    id: `S${String(sessions.length + 1).padStart(3, '0')}`,
                    ...sessionData,
                };
                setSessions([...sessions, newSession]);
                message.success('Session added successfully!');
            }
            setIsSessionDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deleteSession = (id) => {
        Modal.confirm({
            title: 'Delete Session?',
            content: 'Are you sure you want to delete this session?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setSessions(sessions.filter(s => s.id !== id));
                message.success('Session deleted successfully!');
            },
        });
    };

    const toggleSessionStatus = (id) => {
        setSessions(sessions.map(s =>
            s.id === id ? { ...s, status: s.status === 'Published' ? 'Draft' : 'Published' } : s
        ));
        message.success('Session status updated!');
    };

    // News Management
    const openNewsDrawer = (news) => {
        if (news) {
            setEditingItem(news);
            form.setFieldsValue(news);
        } else {
            setEditingItem(null);
            form.resetFields();
            form.setFieldsValue({ status: 'Draft', pinToTop: false, publishDate: dayjs().format('YYYY-MM-DD') });
        }
        setIsNewsDrawerOpen(true);
    };

    const handleSaveNews = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem && 'headline' in editingItem) {
                setNewsAnnouncements(newsAnnouncements.map(n => n.id === editingItem.id ? { ...n, ...values } : n));
                message.success('News updated successfully!');
            } else {
                const newNews = {
                    id: `N${String(newsAnnouncements.length + 1).padStart(3, '0')}`,
                    ...values,
                };
                setNewsAnnouncements([...newsAnnouncements, newNews]);
                message.success('News added successfully!');
            }
            setIsNewsDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deleteNews = (id) => {
        Modal.confirm({
            title: 'Delete News?',
            content: 'Are you sure you want to delete this announcement?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setNewsAnnouncements(newsAnnouncements.filter(n => n.id !== id));
                message.success('News deleted successfully!');
            },
        });
    };

    const toggleNewsStatus = (id) => {
        setNewsAnnouncements(newsAnnouncements.map(n =>
            n.id === id ? { ...n, status: n.status === 'Published' ? 'Draft' : 'Published' } : n
        ));
        message.success('News status updated!');
    };

    // Photo Management
    const openPhotoDrawer = (photo) => {
        if (photo) {
            setEditingItem(photo);
            form.setFieldsValue(photo);
        } else {
            setEditingItem(null);
            form.resetFields();
            form.setFieldsValue({ visibility: 'Public', status: 'Draft', uploadDate: dayjs().format('YYYY-MM-DD') });
        }
        setIsPhotoDrawerOpen(true);
    };

    const handleSavePhoto = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem && 'imageUrl' in editingItem) {
                setPhotos(photos.map(p => p.id === editingItem.id ? { ...p, ...values } : p));
                message.success('Photo updated successfully!');
            } else {
                const newPhoto = {
                    id: `P${String(photos.length + 1).padStart(3, '0')}`,
                    ...values,
                };
                setPhotos([...photos, newPhoto]);
                message.success('Photo added successfully!');
            }
            setIsPhotoDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deletePhoto = (id) => {
        Modal.confirm({
            title: 'Delete Photo?',
            content: 'Are you sure you want to delete this photo?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setPhotos(photos.filter(p => p.id !== id));
                message.success('Photo deleted successfully!');
            },
        });
    };

    const togglePhotoStatus = (id) => {
        setPhotos(photos.map(p =>
            p.id === id ? { ...p, status: p.status === 'Published' ? 'Draft' : 'Published' } : p
        ));
        message.success('Photo status updated!');
    };

    // Press Release Management
    const openPressDrawer = (press) => {
        if (press) {
            setEditingItem(press);
            form.setFieldsValue(press);
        } else {
            setEditingItem(null);
            form.resetFields();
            form.setFieldsValue({ status: 'Draft', releaseDate: dayjs().format('YYYY-MM-DD') });
        }
        setIsPressDrawerOpen(true);
    };

    const handleSavePress = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem && 'contactPerson' in editingItem) {
                setPressReleases(pressReleases.map(pr => pr.id === editingItem.id ? { ...pr, ...values } : pr));
                message.success('Press release updated successfully!');
            } else {
                const newPress = {
                    id: `PR${String(pressReleases.length + 1).padStart(3, '0')}`,
                    ...values,
                };
                setPressReleases([...pressReleases, newPress]);
                message.success('Press release added successfully!');
            }
            setIsPressDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deletePress = (id) => {
        Modal.confirm({
            title: 'Delete Press Release?',
            content: 'Are you sure you want to delete this press release?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setPressReleases(pressReleases.filter(pr => pr.id !== id));
                message.success('Press release deleted successfully!');
            },
        });
    };

    const togglePressStatus = (id) => {
        setPressReleases(pressReleases.map(pr =>
            pr.id === id ? { ...pr, status: pr.status === 'Published' ? 'Draft' : 'Published' } : pr
        ));
        message.success('Press release status updated!');
    };

    // Video Management
    const openVideoDrawer = (video) => {
        if (video) {
            setEditingItem(video);
            form.setFieldsValue(video);
        } else {
            setEditingItem(null);
            form.resetFields();
            form.setFieldsValue({ visibility: 'Public', status: 'Draft', uploadDate: dayjs().format('YYYY-MM-DD'), views: 0 });
        }
        setIsVideoDrawerOpen(true);
    };

    const handleSaveVideo = async () => {
        try {
            const values = await form.validateFields();
            if (editingItem && 'videoUrl' in editingItem) {
                setVideos(videos.map(v => v.id === editingItem.id ? { ...v, ...values } : v));
                message.success('Video updated successfully!');
            } else {
                const newVideo = {
                    id: `V${String(videos.length + 1).padStart(3, '0')}`,
                    ...values,
                };
                setVideos([...videos, newVideo]);
                message.success('Video added successfully!');
            }
            setIsVideoDrawerOpen(false);
            form.resetFields();
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    const deleteVideo = (id) => {
        Modal.confirm({
            title: 'Delete Video?',
            content: 'Are you sure you want to delete this video?',
            okText: 'Delete',
            okType: 'danger',
            onOk: () => {
                setVideos(videos.filter(v => v.id !== id));
                message.success('Video deleted successfully!');
            },
        });
    };

    const toggleVideoStatus = (id) => {
        setVideos(videos.map(v =>
            v.id === id ? { ...v, status: v.status === 'Published' ? 'Draft' : 'Published' } : v
        ));
        message.success('Video status updated!');
    };

    // Guest Columns
    const guestColumns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <Space>
                    <UserOutlined style={{ color: '#f97316' }} />
                    <div>
                        <strong>{text}</strong>
                        <div style={{ fontSize: 12, color: '#888' }}>{record.designation}</div>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Role',
            dataIndex: 'guestType',
            key: 'guestType',
            render: (type) => {
                const colors = {
                    'Speaker': 'blue',
                    'Chief Guest': 'gold',
                    'VIP': 'purple',
                    'Panelist': 'cyan',
                    'Government Delegate': 'green',
                };
                return <Tag color={colors[type]}>{type}</Tag>;
            },
        },
        {
            title: 'Organization',
            dataIndex: 'organization',
            key: 'organization',
        },
        {
            title: 'Assigned Halls',
            dataIndex: 'assignedHalls',
            key: 'assignedHalls',
            render: (halls) => (
                <>
                    {halls.map(hall => <Tag key={hall} icon={<EnvironmentOutlined />}>{hall}</Tag>)}
                </>
            ),
        },
        {
            title: 'Sessions',
            dataIndex: 'assignedSessions',
            key: 'assignedSessions',
            render: (sessions) => <Badge count={sessions.length} style={{ backgroundColor: '#3b82f6' }} />,
        },
        {
            title: 'Visibility',
            dataIndex: 'visibility',
            key: 'visibility',
            render: (visibility) => (
                <Tag color={visibility === 'Public' ? 'success' : 'default'}>{visibility}</Tag>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Switch
                    checked={status === 'Published'}
                    onChange={() => toggleGuestStatus(record.id)}
                    checkedChildren="Published"
                    unCheckedChildren="Draft"
                />
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openGuestDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deleteGuest(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    // Session Columns
    const sessionColumns = [
        {
            title: 'Day/Date',
            key: 'dayDate',
            render: (_, record) => (
                <div>
                    <strong>{record.day}</strong>
                    <div style={{ fontSize: 12, color: '#888' }}>{dayjs(record.date).format('DD MMM YYYY')}</div>
                </div>
            ),
        },
        {
            title: 'Time Slot',
            key: 'timeSlot',
            render: (_, record) => (
                <Space>
                    <ClockCircleOutlined />
                    {record.startTime} - {record.endTime}
                </Space>
            ),
        },
        {
            title: 'Session Name',
            dataIndex: 'sessionTitle',
            key: 'sessionTitle',
            render: (text, record) => (
                <div>
                    <strong>{text}</strong>
                    <div style={{ fontSize: 12, color: '#888' }}>
                        <Tag color="blue">{record.sessionType}</Tag>
                    </div>
                </div>
            ),
        },
        {
            title: 'Hall/Room',
            key: 'location',
            render: (_, record) => (
                <div>
                    <div><EnvironmentOutlined /> {record.hall}</div>
                    <Text type="secondary" style={{ fontSize: 12 }}>{record.room}</Text>
                </div>
            ),
        },
        {
            title: 'Speakers',
            dataIndex: 'speakers',
            key: 'speakers',
            render: (speakers) => (
                <Badge count={speakers.length} style={{ backgroundColor: '#8b5cf6' }} />
            ),
        },
        {
            title: 'Capacity',
            dataIndex: 'capacity',
            key: 'capacity',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Switch
                    checked={status === 'Published'}
                    onChange={() => toggleSessionStatus(record.id)}
                    checkedChildren="Published"
                    unCheckedChildren="Draft"
                />
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openSessionDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deleteSession(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    // News Columns
    const newsColumns = [
        {
            title: 'Headline',
            dataIndex: 'headline',
            key: 'headline',
            render: (text, record) => (
                <div>
                    {record.pinToTop && <Tag color="red">PINNED</Tag>}
                    <strong>{text}</strong>
                    <div style={{ fontSize: 12, color: '#888' }}>{record.shortSummary}</div>
                </div>
            ),
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => {
                const colors = {
                    'General': 'blue',
                    'Schedule Update': 'orange',
                    'VIP': 'purple',
                    'Exhibitor Notice': 'cyan',
                };
                return <Tag color={colors[category]}>{category}</Tag>;
            },
        },
        {
            title: 'Target Audience',
            dataIndex: 'targetAudience',
            key: 'targetAudience',
            render: (audience) => (
                <>
                    {audience.map(aud => <Tag key={aud}>{aud}</Tag>)}
                </>
            ),
        },
        {
            title: 'Publish Date',
            dataIndex: 'publishDate',
            key: 'publishDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Switch
                    checked={status === 'Published'}
                    onChange={() => toggleNewsStatus(record.id)}
                    checkedChildren="Published"
                    unCheckedChildren="Draft"
                />
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openNewsDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deleteNews(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    // Photo Columns
    const photoColumns = [
        {
            title: 'Photo',
            key: 'photo',
            render: (_, record) => (
                <Space>
                    <img src={record.imageUrl} alt={record.title} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 4 }} />
                    <div>
                        <strong>{record.title}</strong>
                        <div style={{ fontSize: 12, color: '#888' }}>{record.description}</div>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => {
                const colors = {
                    'Inauguration': 'gold',
                    'Sessions': 'blue',
                    'Networking': 'green',
                    'Exhibition': 'purple',
                    'Award Ceremony': 'red',
                    'Other': 'default',
                };
                return <Tag color={colors[category]}>{category}</Tag>;
            },
        },
        {
            title: 'Tags',
            dataIndex: 'tags',
            key: 'tags',
            render: (tags) => (
                <>
                    {tags.slice(0, 2).map(tag => <Tag key={tag} style={{ marginBottom: 4 }}>{tag}</Tag>)}
                    {tags.length > 2 && <Tag>+{tags.length - 2}</Tag>}
                </>
            ),
        },
        {
            title: 'Photographer',
            dataIndex: 'photographer',
            key: 'photographer',
        },
        {
            title: 'Upload Date',
            dataIndex: 'uploadDate',
            key: 'uploadDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Visibility',
            dataIndex: 'visibility',
            key: 'visibility',
            render: (visibility) => (
                <Tag color={visibility === 'Public' ? 'success' : 'default'}>{visibility}</Tag>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Switch
                    checked={status === 'Published'}
                    onChange={() => togglePhotoStatus(record.id)}
                    checkedChildren="Published"
                    unCheckedChildren="Draft"
                />
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EyeOutlined />} onClick={() => window.open(record.imageUrl, '_blank')}>
                        View
                    </Button>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openPhotoDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deletePhoto(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    // Press Release Columns
    const pressColumns = [
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            render: (text, record) => (
                <div>
                    <strong>{text}</strong>
                    <div style={{ fontSize: 12, color: '#888' }}>{record.summary}</div>
                </div>
            ),
        },
        {
            title: 'Release Date',
            dataIndex: 'releaseDate',
            key: 'releaseDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Contact Person',
            key: 'contact',
            render: (_, record) => (
                <div>
                    <div>{record.contactPerson}</div>
                    <Text type="secondary" style={{ fontSize: 11 }}>{record.contactEmail}</Text>
                </div>
            ),
        },
        {
            title: 'Attachments',
            dataIndex: 'attachments',
            key: 'attachments',
            render: (attachments) => (
                <Badge count={attachments.length} style={{ backgroundColor: '#3b82f6' }} />
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Switch
                    checked={status === 'Published'}
                    onChange={() => togglePressStatus(record.id)}
                    checkedChildren="Published"
                    unCheckedChildren="Draft"
                />
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openPressDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deletePress(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    // Video Columns
    const videoColumns = [
        {
            title: 'Video',
            key: 'video',
            render: (_, record) => (
                <Space>
                    <img src={record.thumbnail || 'https://via.placeholder.com/160x90'} alt={record.title} style={{ width: 120, height: 68, objectFit: 'cover', borderRadius: 4 }} />
                    <div>
                        <strong>{record.title}</strong>
                        <div style={{ fontSize: 12, color: '#888' }}>{record.description}</div>
                    </div>
                </Space>
            ),
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => {
                const colors = {
                    'Highlights': 'gold',
                    'Sessions': 'blue',
                    'Interviews': 'green',
                    'Behind the Scenes': 'purple',
                    'Promotional': 'red',
                };
                return <Tag color={colors[category]}>{category}</Tag>;
            },
        },
        {
            title: 'Duration',
            dataIndex: 'duration',
            key: 'duration',
            render: (duration) => duration || 'N/A',
        },
        {
            title: 'Views',
            dataIndex: 'views',
            key: 'views',
            render: (views) => (
                <Badge count={views} style={{ backgroundColor: '#10b981' }} showZero />
            ),
        },
        {
            title: 'Upload Date',
            dataIndex: 'uploadDate',
            key: 'uploadDate',
            render: (date) => dayjs(date).format('DD MMM YYYY'),
        },
        {
            title: 'Visibility',
            dataIndex: 'visibility',
            key: 'visibility',
            render: (visibility) => (
                <Tag color={visibility === 'Public' ? 'success' : 'default'}>{visibility}</Tag>
            ),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Switch
                    checked={status === 'Published'}
                    onChange={() => toggleVideoStatus(record.id)}
                    checkedChildren="Published"
                    unCheckedChildren="Draft"
                />
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button size="small" icon={<LinkOutlined />} onClick={() => window.open(record.videoUrl, '_blank')}>
                        Watch
                    </Button>
                    <Button size="small" icon={<EditOutlined />} onClick={() => openVideoDrawer(record)}>
                        Edit
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deleteVideo(record.id)}>
                        Delete
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* Header */}
            <Title level={3} style={{ marginBottom: 24 }}>
                <NotificationOutlined style={{ marginRight: 8, color: '#f97316' }} />
                Content Management System (CMS)
            </Title>

            {/* Statistics */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#3b82f6' }}>
                                {stats.totalGuests}
                            </Title>
                            <Text type="secondary">Total Guests</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#10b981' }}>
                                {stats.publishedGuests}
                            </Title>
                            <Text type="secondary">Published</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#8b5cf6' }}>
                                {stats.totalSessions}
                            </Title>
                            <Text type="secondary">Sessions</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#f59e0b' }}>
                                {stats.publishedSessions}
                            </Title>
                            <Text type="secondary">Live Sessions</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#ef4444' }}>
                                {stats.totalNews}
                            </Title>
                            <Text type="secondary">Announcements</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#ec4899' }}>
                                {stats.pinnedNews}
                            </Title>
                            <Text type="secondary">Pinned</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#06b6d4' }}>
                                {stats.totalPhotos}
                            </Title>
                            <Text type="secondary">Photos</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#84cc16' }}>
                                {stats.totalPress}
                            </Title>
                            <Text type="secondary">Press Releases</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={12} sm={8} lg={4}>
                    <Card size="small">
                        <div style={{ textAlign: 'center' }}>
                            <Title level={2} style={{ margin: 0, color: '#f43f5e' }}>
                                {stats.totalVideos}
                            </Title>
                            <Text type="secondary">Videos</Text>
                        </div>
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
                            key: 'guests',
                            label: (
                                <span>
                                    <UserOutlined /> Guests & Speakers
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
                                        Add Guest/Speaker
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
                            key: 'sessions',
                            label: (
                                <span>
                                    <CalendarOutlined /> Session Schedule
                                </span>
                            ),
                            children: (
                                <>
                                    <Alert
                                        message="Schedule Builder"
                                        description="Create sessions with specific time slots, halls, and speakers. System will warn about time clashes."
                                        type="info"
                                        showIcon
                                        style={{ marginBottom: 16 }}
                                    />
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openSessionDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Session
                                    </Button>
                                    <Table
                                        dataSource={sessions}
                                        columns={sessionColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'news',
                            label: (
                                <span>
                                    <NotificationOutlined /> News & Announcements
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openNewsDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add News/Announcement
                                    </Button>
                                    <Table
                                        dataSource={newsAnnouncements.sort((a, b) => (b.pinToTop ? 1 : 0) - (a.pinToTop ? 1 : 0))}
                                        columns={newsColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'photos',
                            label: (
                                <span>
                                    <PictureOutlined /> Event Photos
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openPhotoDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Photo
                                    </Button>
                                    <Table
                                        dataSource={photos}
                                        columns={photoColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'press',
                            label: (
                                <span>
                                    <FileTextOutlined /> Press Releases
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openPressDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Press Release
                                    </Button>
                                    <Table
                                        dataSource={pressReleases}
                                        columns={pressColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                        {
                            key: 'videos',
                            label: (
                                <span>
                                    <VideoCameraOutlined /> Video Gallery
                                </span>
                            ),
                            children: (
                                <>
                                    <Button
                                        type="primary"
                                        icon={<PlusOutlined />}
                                        onClick={() => openVideoDrawer()}
                                        style={{ marginBottom: 16 }}
                                    >
                                        Add Video Link
                                    </Button>
                                    <Table
                                        dataSource={videos}
                                        columns={videoColumns}
                                        rowKey="id"
                                        pagination={{ pageSize: 10 }}
                                    />
                                </>
                            ),
                        },
                    ]}
                />
            </Card>

            {/* Guest Drawer */}
            <Drawer
                title={editingItem && 'guestType' in editingItem ? 'Edit Guest/Speaker' : 'Add Guest/Speaker'}
                placement="right"
                width={700}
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
                    <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
                        <Input placeholder="Dr. John Doe" />
                    </Form.Item>
                    <Form.Item name="designation" label="Designation" rules={[{ required: true }]}>
                        <Input placeholder="Chief Technology Officer" />
                    </Form.Item>
                    <Form.Item name="organization" label="Organization" rules={[{ required: true }]}>
                        <Input placeholder="Company Name" />
                    </Form.Item>
                    <Form.Item name="guestType" label="Guest Type" rules={[{ required: true }]}>
                        <Select placeholder="Select guest type">
                            <Option value="Speaker">Speaker</Option>
                            <Option value="Chief Guest">Chief Guest</Option>
                            <Option value="VIP">VIP</Option>
                            <Option value="Panelist">Panelist</Option>
                            <Option value="Government Delegate">Government Delegate</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="profilePhoto" label="Profile Photo">
                        <Upload>
                            <Button icon={<UploadOutlined />}>Upload Photo</Button>
                        </Upload>
                    </Form.Item>
                    <Form.Item name="bio" label="Bio" rules={[{ required: true }]}>
                        <TextArea rows={4} placeholder="Brief biography..." />
                    </Form.Item>
                    <Form.Item name="assignedHalls" label="Assigned Halls">
                        <Select mode="multiple" placeholder="Select halls">
                            {hallsData.map(hall => (
                                <Option key={hall.name} value={hall.name}>{hall.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="assignedSessions" label="Assigned Sessions">
                        <Select mode="multiple" placeholder="Select sessions">
                            {sessions.map(session => (
                                <Option key={session.id} value={session.id}>{session.sessionTitle}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="accommodationRequired" label="Accommodation Required" valuePropName="checked">
                        <Checkbox>Yes, create accommodation request automatically</Checkbox>
                    </Form.Item>
                    <Form.Item name="visibility" label="Visibility" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Public">Public</Radio>
                            <Radio value="Internal">Internal Only</Radio>
                        </Radio.Group>
                    </Form.Item>
                    <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Draft">Draft</Radio>
                            <Radio value="Published">Published</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Drawer>

            {/* Session Drawer */}
            <Drawer
                title={editingItem && 'sessionTitle' in editingItem ? 'Edit Session' : 'Add Session'}
                placement="right"
                width={700}
                onClose={() => {
                    setIsSessionDrawerOpen(false);
                    form.resetFields();
                }}
                open={isSessionDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSaveSession}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="day" label="Day" rules={[{ required: true }]}>
                                <Select placeholder="Select day">
                                    <Option value="Day 1">Day 1</Option>
                                    <Option value="Day 2">Day 2</Option>
                                    <Option value="Day 3">Day 3</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="date" label="Date" rules={[{ required: true }]}>
                                <Input type="date" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="time" label="Time Slot" rules={[{ required: true }]}>
                        <TimePicker.RangePicker format="HH:mm" style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="sessionTitle" label="Session Title" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Keynote: Future of AI" />
                    </Form.Item>
                    <Form.Item name="sessionDescription" label="Session Description" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="Brief description..." />
                    </Form.Item>
                    <Form.Item name="sessionType" label="Session Type" rules={[{ required: true }]}>
                        <Select placeholder="Select type">
                            <Option value="Conference">Conference</Option>
                            <Option value="Expo">Expo</Option>
                            <Option value="Workshop">Workshop</Option>
                            <Option value="Ceremony">Ceremony</Option>
                        </Select>
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="hall" label="Hall" rules={[{ required: true }]}>
                                <Select
                                    placeholder="Select hall"
                                    onChange={(hall) => {
                                        const selectedHall = hallsData.find(h => h.name === hall);
                                        form.setFieldsValue({
                                            room: undefined,
                                            capacity: selectedHall?.capacity
                                        });
                                    }}
                                >
                                    {hallsData.map(hall => (
                                        <Option key={hall.name} value={hall.name}>{hall.name}</Option>
                                    ))}
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="room" label="Room" rules={[{ required: true }]}>
                                <Select placeholder="Select room">
                                    {form.getFieldValue('hall') && hallsData
                                        .find(h => h.name === form.getFieldValue('hall'))
                                        ?.rooms.map(room => (
                                            <Option key={room} value={room}>{room}</Option>
                                        ))}
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="capacity" label="Capacity">
                        <InputNumber disabled style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="speakers" label="Speakers/Guests">
                        <Select mode="multiple" placeholder="Select speakers">
                            {guests.map(guest => (
                                <Option key={guest.id} value={guest.id}>{guest.name} - {guest.guestType}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item name="topics" label="Topics/Tags">
                        <Select mode="tags" placeholder="Add topics (press enter)" />
                    </Form.Item>
                    <Form.Item name="visibility" label="Visibility">
                        <Checkbox.Group>
                            <Checkbox value="Attendees">Attendees</Checkbox>
                            <Checkbox value="Exhibitors">Exhibitors</Checkbox>
                            <Checkbox value="Internal">Internal Only</Checkbox>
                        </Checkbox.Group>
                    </Form.Item>
                    <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Draft">Draft</Radio>
                            <Radio value="Published">Published</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Drawer>

            {/* News Drawer */}
            <Drawer
                title={editingItem && 'headline' in editingItem ? 'Edit News/Announcement' : 'Add News/Announcement'}
                placement="right"
                width={700}
                onClose={() => {
                    setIsNewsDrawerOpen(false);
                    form.resetFields();
                }}
                open={isNewsDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSaveNews}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="headline" label="Headline" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Session Shifted to Hall A" />
                    </Form.Item>
                    <Form.Item name="shortSummary" label="Short Summary" rules={[{ required: true }]}>
                        <TextArea rows={2} placeholder="Brief summary for preview..." />
                    </Form.Item>
                    <Form.Item name="detailedContent" label="Detailed Content" rules={[{ required: true }]}>
                        <TextArea rows={5} placeholder="Full announcement details..." />
                    </Form.Item>
                    <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                        <Select placeholder="Select category">
                            <Option value="General">General</Option>
                            <Option value="Schedule Update">Schedule Update</Option>
                            <Option value="VIP">VIP</Option>
                            <Option value="Exhibitor Notice">Exhibitor Notice</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="targetAudience" label="Target Audience" rules={[{ required: true }]}>
                        <Checkbox.Group style={{ width: '100%' }}>
                            <Row>
                                <Col span={12}><Checkbox value="All">All</Checkbox></Col>
                                <Col span={12}><Checkbox value="Attendees">Attendees</Checkbox></Col>
                                <Col span={12}><Checkbox value="Exhibitors">Exhibitors</Checkbox></Col>
                                <Col span={12}><Checkbox value="Speakers">Speakers</Checkbox></Col>
                            </Row>
                        </Checkbox.Group>
                    </Form.Item>
                    <Form.Item name="pinToTop" label="Pin to Top" valuePropName="checked">
                        <Checkbox>Pin this announcement to the top</Checkbox>
                    </Form.Item>
                    <Form.Item name="publishDate" label="Publish Date" rules={[{ required: true }]}>
                        <Input type="date" />
                    </Form.Item>
                    <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Draft">Draft</Radio>
                            <Radio value="Published">Published</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Drawer>

            {/* Photo Drawer */}
            <Drawer
                title={editingItem && 'imageUrl' in editingItem ? 'Edit Photo' : 'Add Photo'}
                placement="right"
                width={700}
                onClose={() => {
                    setIsPhotoDrawerOpen(false);
                    form.resetFields();
                }}
                open={isPhotoDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSavePhoto}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="title" label="Photo Title" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Inaugural Ceremony - Chief Guest" />
                    </Form.Item>
                    <Form.Item name="description" label="Description" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="Brief description of the photo..." />
                    </Form.Item>
                    <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                        <Select placeholder="Select category">
                            <Option value="Inauguration">Inauguration</Option>
                            <Option value="Sessions">Sessions</Option>
                            <Option value="Networking">Networking</Option>
                            <Option value="Exhibition">Exhibition</Option>
                            <Option value="Award Ceremony">Award Ceremony</Option>
                            <Option value="Other">Other</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="imageUrl" label="Photo Upload">
                        <Upload listType="picture-card" maxCount={1}>
                            <div>
                                <PlusOutlined />
                                <div style={{ marginTop: 8 }}>Upload</div>
                            </div>
                        </Upload>
                        <Input placeholder="Or enter image URL" style={{ marginTop: 8 }} />
                    </Form.Item>
                    <Form.Item name="photographer" label="Photographer">
                        <Input placeholder="Photographer name or agency" />
                    </Form.Item>
                    <Form.Item name="tags" label="Tags">
                        <Select mode="tags" placeholder="Add tags (press enter)" />
                    </Form.Item>
                    <Form.Item name="uploadDate" label="Upload Date" rules={[{ required: true }]}>
                        <Input type="date" />
                    </Form.Item>
                    <Form.Item name="visibility" label="Visibility" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Public">Public</Radio>
                            <Radio value="Internal">Internal Only</Radio>
                        </Radio.Group>
                    </Form.Item>
                    <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Draft">Draft</Radio>
                            <Radio value="Published">Published</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Drawer>

            {/* Press Release Drawer */}
            <Drawer
                title={editingItem && 'contactPerson' in editingItem ? 'Edit Press Release' : 'Add Press Release'}
                placement="right"
                width={700}
                onClose={() => {
                    setIsPressDrawerOpen(false);
                    form.resetFields();
                }}
                open={isPressDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSavePress}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="title" label="Press Release Title" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Summit Opens with Record Attendance" />
                    </Form.Item>
                    <Form.Item name="summary" label="Summary" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="Brief summary for media..." />
                    </Form.Item>
                    <Form.Item name="content" label="Full Content" rules={[{ required: true }]}>
                        <TextArea rows={8} placeholder="Complete press release content..." />
                    </Form.Item>
                    <Form.Item name="releaseDate" label="Release Date" rules={[{ required: true }]}>
                        <Input type="date" />
                    </Form.Item>
                    <Title level={5} style={{ marginTop: 16 }}>Media Contact Information</Title>
                    <Form.Item name="contactPerson" label="Contact Person" rules={[{ required: true }]}>
                        <Input placeholder="Media Relations Officer" />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="contactEmail" label="Contact Email" rules={[{ required: true, type: 'email' }]}>
                                <Input placeholder="media@event.com" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="contactPhone" label="Contact Phone" rules={[{ required: true }]}>
                                <Input placeholder="+91-712-XXXXXXX" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="attachments" label="Attachments">
                        <Upload>
                            <Button icon={<UploadOutlined />}>Upload Attachments</Button>
                        </Upload>
                    </Form.Item>
                    <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Draft">Draft</Radio>
                            <Radio value="Published">Published</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Drawer>

            {/* Video Drawer */}
            <Drawer
                title={editingItem && 'videoUrl' in editingItem ? 'Edit Video Link' : 'Add Video Link'}
                placement="right"
                width={700}
                onClose={() => {
                    setIsVideoDrawerOpen(false);
                    form.resetFields();
                }}
                open={isVideoDrawerOpen}
                extra={
                    <Button type="primary" onClick={handleSaveVideo}>
                        Save
                    </Button>
                }
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="title" label="Video Title" rules={[{ required: true }]}>
                        <Input placeholder="e.g., Event Highlights - Day 1" />
                    </Form.Item>
                    <Form.Item name="description" label="Description" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="Brief description of the video..." />
                    </Form.Item>
                    <Form.Item name="videoUrl" label="Video URL" rules={[{ required: true, type: 'url' }]}>
                        <Input placeholder="https://www.youtube.com/watch?v=..." prefix={<LinkOutlined />} />
                    </Form.Item>
                    <Form.Item name="thumbnail" label="Thumbnail URL">
                        <Input placeholder="https://..." />
                    </Form.Item>
                    <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                        <Select placeholder="Select category">
                            <Option value="Highlights">Highlights</Option>
                            <Option value="Sessions">Sessions</Option>
                            <Option value="Interviews">Interviews</Option>
                            <Option value="Behind the Scenes">Behind the Scenes</Option>
                            <Option value="Promotional">Promotional</Option>
                        </Select>
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="duration" label="Duration">
                                <Input placeholder="e.g., 15:30" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="views" label="Views">
                                <InputNumber style={{ width: '100%' }} min={0} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item name="uploadDate" label="Upload Date" rules={[{ required: true }]}>
                        <Input type="date" />
                    </Form.Item>
                    <Form.Item name="visibility" label="Visibility" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Public">Public</Radio>
                            <Radio value="Internal">Internal Only</Radio>
                        </Radio.Group>
                    </Form.Item>
                    <Form.Item name="status" label="Status" rules={[{ required: true }]}>
                        <Radio.Group>
                            <Radio value="Draft">Draft</Radio>
                            <Radio value="Published">Published</Radio>
                        </Radio.Group>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
};

export default ContentManagement;
