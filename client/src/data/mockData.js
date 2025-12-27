// Mock Users
export const mockUsers = [
  {
    id: 'admin-1',
    name: 'Rajesh Kumar',
    email: 'admin@tradefairos.com',
    phone: '+91 9876543210',
    role: 'admin',
    organization: 'Advantage Vidarbha',
    createdAt: '2024-01-15',
  },
  {
    id: 'manager-1',
    name: 'Priya Sharma',
    email: 'priya@eventspro.com',
    phone: '+91 9876543211',
    role: 'manager',
    organization: 'EventsPro India',
    createdAt: '2024-02-10',
  },
  {
    id: 'staff-1',
    name: 'Amit Patel',
    email: 'amit@techcorp.com',
    phone: '+91 9876543212',
    role: 'staff',
    organization: 'TechCorp Solutions',
    createdAt: '2024-03-05',
  },
  {
    id: 'data-entry-1',
    name: 'Sunita Reddy',
    email: 'sunita@gmail.com',
    phone: '+91 9876543213',
    role: 'data_entry_operator',
    createdAt: '2024-03-15',
  },
  {
    id: 'viewer-1',
    name: 'Vikram Singh',
    email: 'vikram@megacorp.com',
    phone: '+91 9876543214',
    role: 'viewer',
    organization: 'MegaCorp Industries',
    createdAt: '2024-02-20',
  },
];

// Mock Events
export const mockEvents = [
  {
    id: 'event-1',
    name: 'India Tech Expo 2025',
    venue: 'Pragati Maidan',
    city: 'New Delhi',
    startDate: '2025-03-15',
    endDate: '2025-03-18',
    description: 'India\'s largest technology exhibition showcasing innovations across AI, IoT, and emerging technologies.',
    status: 'live',
    organizerId: 'org-1',
    themeColor: '#f97316',
    halls: [
      {
        id: 'hall-1',
        name: 'Hall A - Main Exhibition',
        width: 600,
        height: 400,
        rooms: [
          {
            id: 'room-1',
            name: 'Conference Zone',
            x: 50,
            y: 50,
            width: 150,
            height: 120,
            type: 'conference',
            color: '#3b82f6',
          },
          {
            id: 'room-2',
            name: 'VIP Lounge',
            x: 250,
            y: 50,
            width: 100,
            height: 80,
            type: 'meeting',
            color: '#8b5cf6',
          },
          {
            id: 'room-3',
            name: 'Exhibition Area',
            x: 400,
            y: 50,
            width: 150,
            height: 300,
            type: 'exhibition',
            color: '#10b981',
          },
        ],
        booths: [],
      },
      {
        id: 'hall-2',
        name: 'Hall B - Startup Zone',
        width: 500,
        height: 350,
        rooms: [],
        booths: [],
      },
    ],
    createdAt: '2024-12-01',
  },
  {
    id: 'event-2',
    name: 'Auto World 2025',
    venue: 'BKC Exhibition Center',
    city: 'Mumbai',
    startDate: '2025-04-10',
    endDate: '2025-04-14',
    description: 'Premium automobile exhibition featuring luxury cars, EVs, and automotive technology.',
    status: 'draft',
    organizerId: 'org-1',
    themeColor: '#3b82f6',
    halls: [
      {
        id: 'hall-3',
        name: 'Main Display Hall',
        width: 700,
        height: 450,
        rooms: [],
        booths: [],
      },
    ],
    createdAt: '2024-12-10',
  },
  {
    id: 'event-3',
    name: 'Food & Hospitality Expo',
    venue: 'HITEX Convention Center',
    city: 'Hyderabad',
    startDate: '2025-05-05',
    endDate: '2025-05-08',
    description: 'Premier food industry trade fair with culinary demonstrations and hospitality innovations.',
    status: 'draft',
    organizerId: 'org-1',
    halls: [],
    createdAt: '2024-12-15',
  },
];

// Mock Organizers
export const mockOrganizers = [
  {
    id: 'organizer-1',
    userId: 'org-1',
    companyName: 'EventsPro India',
    contactPerson: 'Priya Sharma',
    email: 'priya@eventspro.com',
    phone: '+91 9876543211',
    status: 'active',
    eventsCount: 12,
    createdAt: '2024-02-10',
  },
  {
    id: 'organizer-2',
    userId: 'org-2',
    companyName: 'ExpoMasters',
    contactPerson: 'Rahul Joshi',
    email: 'rahul@expomasters.in',
    phone: '+91 9876543220',
    status: 'active',
    eventsCount: 8,
    createdAt: '2024-01-20',
  },
  {
    id: 'organizer-3',
    userId: 'org-3',
    companyName: 'TradeShow Solutions',
    contactPerson: 'Kavita Nair',
    email: 'kavita@tradeshows.com',
    phone: '+91 9876543221',
    status: 'suspended',
    eventsCount: 3,
    createdAt: '2024-03-01',
  },
];

// Mock Exhibitors
export const mockExhibitors = [
  {
    id: 'exhib-1',
    userId: 'exhib-1',
    companyName: 'TechCorp Solutions',
    contactPerson: 'Amit Patel',
    email: 'amit@techcorp.com',
    phone: '+91 9876543212',
    status: 'approved',
    boothId: 'booth-1',
    formsCompleted: 10,
    totalForms: 14,
    leads: [
      { id: 'lead-1', visitorName: 'John Doe', visitorEmail: 'john@example.com', visitorPhone: '+91 9999999999', interest: 'Software Solutions', notes: 'Interested in enterprise package', createdAt: '2025-03-15', quality: 'hot' },
      { id: 'lead-2', visitorName: 'Jane Smith', visitorEmail: 'jane@example.com', visitorPhone: '+91 8888888888', interest: 'Cloud Services', notes: 'Follow up next week', createdAt: '2025-03-16', quality: 'warm' },
    ],
    createdAt: '2024-03-05',
  },
  {
    id: 'exhib-2',
    userId: 'exhib-2',
    companyName: 'Green Energy Ltd',
    contactPerson: 'Sanjay Gupta',
    email: 'sanjay@greenenergy.com',
    phone: '+91 9876543230',
    status: 'pending',
    formsCompleted: 5,
    totalForms: 14,
    leads: [],
    createdAt: '2024-03-10',
  },
  {
    id: 'exhib-3',
    userId: 'exhib-3',
    companyName: 'AutoParts India',
    contactPerson: 'Ravi Kumar',
    email: 'ravi@autoparts.in',
    phone: '+91 9876543231',
    status: 'approved',
    boothId: 'booth-2',
    formsCompleted: 14,
    totalForms: 14,
    leads: [
      { id: 'lead-3', visitorName: 'Mike Johnson', visitorEmail: 'mike@auto.com', visitorPhone: '+91 7777777777', interest: 'Spare Parts', notes: 'Bulk order inquiry', createdAt: '2025-03-15', quality: 'hot' },
    ],
    createdAt: '2024-03-08',
  },
];

// Mock Visitors
export const mockVisitors = [
  {
    id: 'vis-1',
    name: 'Sunita Reddy',
    email: 'sunita@gmail.com',
    phone: '+91 9876543213',
    organization: 'Tech Startup Inc',
    registrationStatus: 'approved',
    checkedIn: true,
    eventId: 'event-1',
    createdAt: '2025-03-10',
  },
  {
    id: 'vis-2',
    name: 'Arjun Mehta',
    email: 'arjun@company.com',
    phone: '+91 9876543240',
    organization: 'Big Corp',
    registrationStatus: 'approved',
    checkedIn: false,
    eventId: 'event-1',
    createdAt: '2025-03-11',
  },
  {
    id: 'vis-3',
    name: 'Neha Kapoor',
    email: 'neha@startup.io',
    phone: '+91 9876543241',
    registrationStatus: 'pending',
    checkedIn: false,
    eventId: 'event-1',
    createdAt: '2025-03-12',
  },
];

// Mock Sponsors
export const mockSponsors = [
  {
    id: 'sponsor-1',
    companyName: 'MegaCorp Industries',
    contactPerson: 'Vikram Singh',
    email: 'vikram@megacorp.com',
    phone: '+91 9876543214',
    tier: 'platinum',
    amount: 5000000,
    status: 'confirmed',
    eventId: 'event-1',
    createdAt: '2024-12-15',
  },
  {
    id: 'sponsor-2',
    companyName: 'TechGiant Solutions',
    contactPerson: 'Anita Desai',
    email: 'anita@techgiant.com',
    phone: '+91 9876543250',
    tier: 'gold',
    amount: 2500000,
    status: 'confirmed',
    eventId: 'event-1',
    createdAt: '2024-12-20',
  },
  {
    id: 'sponsor-3',
    companyName: 'StartupHub',
    contactPerson: 'Karan Malhotra',
    email: 'karan@startuphub.in',
    phone: '+91 9876543251',
    tier: 'silver',
    amount: 1000000,
    status: 'pending',
    eventId: 'event-1',
    createdAt: '2025-01-05',
  },
];

// Mock Speakers
export const mockSpeakers = [
  {
    id: 'speaker-1',
    name: 'Dr. Anjali Verma',
    email: 'anjali@university.edu',
    phone: '+91 9876543215',
    bio: 'Leading researcher in AI and Machine Learning with 15+ years of experience.',
    expertise: ['AI', 'Machine Learning', 'Data Science'],
    sessions: [],
    status: 'confirmed',
    eventId: 'event-1',
  },
  {
    id: 'speaker-2',
    name: 'Rajiv Menon',
    email: 'rajiv@techleader.com',
    phone: '+91 9876543260',
    bio: 'CEO of TechLeader, serial entrepreneur with multiple successful exits.',
    expertise: ['Entrepreneurship', 'Business Strategy', 'Innovation'],
    sessions: [],
    status: 'confirmed',
    eventId: 'event-1',
  },
];

// Mock Vendors
export const mockVendors = [
  {
    id: 'vendor-1',
    companyName: 'Royal Catering Co.',
    contactPerson: 'Mohammed Ali',
    email: 'ali@cateringco.com',
    phone: '+91 9876543216',
    category: 'food',
    status: 'active',
    eventId: 'event-1',
    services: ['Breakfast', 'Lunch', 'Snacks', 'Beverages'],
  },
  {
    id: 'vendor-2',
    companyName: 'SecureGuard Services',
    contactPerson: 'Ramesh Yadav',
    email: 'ramesh@secureguard.com',
    phone: '+91 9876543270',
    category: 'security',
    status: 'active',
    eventId: 'event-1',
    services: ['Entry Security', 'VIP Protection', 'Crowd Management'],
  },
  {
    id: 'vendor-3',
    companyName: 'LogiMove Transport',
    contactPerson: 'Suresh Pillai',
    email: 'suresh@logimove.in',
    phone: '+91 9876543271',
    category: 'logistics',
    status: 'active',
    eventId: 'event-1',
    services: ['Equipment Transport', 'Setup Assistance', 'Warehousing'],
  },
];

// Dashboard Stats
export const mockDashboardStats = {
  totalEvents: 45,
  totalOrganizers: 28,
  totalExhibitors: 1250,
  totalVisitors: 85000,
  totalSponsors: 120,
  totalRevenue: 45000000,
  monthlyGrowth: 12.5,
};

// Sample Booths
export const mockBooths = [
  { id: 'booth-1', hallId: 'hall-1', name: 'A-101', type: 'premium', status: 'approved', x: 50, y: 200, width: 80, height: 60, price: 250000, exhibitorId: 'exhib-1', exhibitorName: 'TechCorp Solutions' },
  { id: 'booth-2', hallId: 'hall-1', name: 'A-102', type: 'shell', status: 'approved', x: 150, y: 200, width: 60, height: 60, price: 150000, exhibitorId: 'exhib-3', exhibitorName: 'AutoParts India' },
  { id: 'booth-3', hallId: 'hall-1', name: 'A-103', type: 'shell', status: 'available', x: 230, y: 200, width: 60, height: 60, price: 150000 },
  { id: 'booth-4', hallId: 'hall-1', name: 'A-104', type: 'raw', status: 'interested', x: 50, y: 280, width: 50, height: 50, price: 100000, exhibitorId: 'exhib-2', exhibitorName: 'Green Energy Ltd' },
  { id: 'booth-5', hallId: 'hall-1', name: 'B-101', type: 'premium', status: 'available', x: 120, y: 280, width: 80, height: 60, price: 280000 },
  { id: 'booth-6', hallId: 'hall-1', name: 'B-102', type: 'shell', status: 'available', x: 220, y: 280, width: 60, height: 60, price: 160000 },
  { id: 'booth-7', hallId: 'hall-1', name: 'B-103', type: 'raw', status: 'available', x: 300, y: 280, width: 50, height: 50, price: 90000 },
  { id: 'booth-8', hallId: 'hall-1', name: 'B-104', type: 'shell', status: 'booked', x: 300, y: 200, width: 60, height: 60, price: 155000, exhibitorName: 'MegaTech Inc' },
  { id: 'booth-9', hallId: 'hall-2', name: 'S-101', type: 'shell', status: 'available', x: 50, y: 50, width: 60, height: 60, price: 120000 },
  { id: 'booth-10', hallId: 'hall-2', name: 'S-102', type: 'raw', status: 'interested', x: 130, y: 50, width: 50, height: 50, price: 80000, exhibitorName: 'Startup Hub' },
];

// Floor Elements (doors, plants, furniture, utilities, etc.)
export const mockFloorElements = [
  // Entry/Exit Points
  // { id: 'gate-1', type: 'gate', x: 20, y: 20, width: 40, height: 10, rotation: 0, label: 'Main Gate' },
  // { id: 'door-1', type: 'door', x: 100, y: 20, width: 20, height: 8, rotation: 0 },
  // { id: 'exit-1', type: 'exit', x: 380, y: 120, width: 20, height: 8, rotation: 90, label: 'Exit A' },
  // { id: 'emergency-1', type: 'emergency_exit', x: 380, y: 300, width: 20, height: 8, rotation: 90, label: 'Emergency Exit' },

  // Toilets
  // { id: 'toilet-m-1', type: 'toilet_male', x: 450, y: 50, width: 40, height: 40, rotation: 0, label: 'Men' },
  // { id: 'toilet-f-1', type: 'toilet_female', x: 500, y: 50, width: 40, height: 40, rotation: 0, label: 'Women' },
  // { id: 'toilet-d-1', type: 'toilet_disabled', x: 550, y: 50, width: 40, height: 40, rotation: 0, label: 'Accessible' },

  // Trees & Plants
  // { id: 'tree-1', type: 'tree', x: 50, y: 150, width: 30, height: 30, rotation: 0 },
  // { id: 'tree-2', type: 'tree', x: 350, y: 150, width: 30, height: 30, rotation: 0 },
  // { id: 'plant-1', type: 'plant', x: 100, y: 250, width: 15, height: 15, rotation: 0 },
  // { id: 'plant-2', type: 'plant', x: 280, y: 250, width: 15, height: 15, rotation: 0 },
  // { id: 'flower-1', type: 'flower_pot', x: 200, y: 100, width: 12, height: 12, rotation: 0 },

  // Furniture
  // { id: 'chair-1', type: 'chair', x: 150, y: 320, width: 15, height: 15, rotation: 0 },
  // { id: 'chair-2', type: 'chair', x: 170, y: 320, width: 15, height: 15, rotation: 0 },
  // { id: 'bench-1', type: 'bench', x: 450, y: 200, width: 50, height: 20, rotation: 0 },
  // { id: 'sofa-1', type: 'sofa', x: 450, y: 250, width: 60, height: 25, rotation: 0, label: 'VIP Lounge' },

  // Infrastructure
  // { id: 'pillar-1', type: 'pillar', x: 190, y: 100, width: 20, height: 20, rotation: 0 },
  // { id: 'pillar-2', type: 'pillar', x: 190, y: 250, width: 20, height: 20, rotation: 0 },
  // { id: 'stairs-1', type: 'stairs', x: 550, y: 150, width: 40, height: 60, rotation: 0, label: 'Stairs' },

  // Pathways & Roads
  // { id: 'road-1', type: 'road', x: 0, y: 180, width: 600, height: 30, rotation: 0, color: '#94a3b8' },
  // { id: 'pathway-1', type: 'pathway', x: 300, y: 0, width: 20, height: 400, rotation: 0, color: '#cbd5e1' },

  // Utilities
  // { id: 'water-1', type: 'water_cooler', x: 50, y: 300, width: 15, height: 15, rotation: 0 },
  // { id: 'dustbin-1', type: 'dustbin', x: 80, y: 300, width: 10, height: 10, rotation: 0 },
  // { id: 'fire-ext-1', type: 'fire_extinguisher', x: 550, y: 100, width: 12, height: 12, rotation: 0 },
  // { id: 'first-aid-1', type: 'first_aid', x: 450, y: 100, width: 25, height: 25, rotation: 0, label: 'First Aid' },

  // Info Points
  // { id: 'info-1', type: 'info_desk', x: 250, y: 50, width: 50, height: 30, rotation: 0, label: 'Information' },
  // { id: 'reception-1', type: 'reception', x: 150, y: 50, width: 60, height: 35, rotation: 0, label: 'Reception' },
  // { id: 'security-1', type: 'security_post', x: 350, y: 50, width: 40, height: 30, rotation: 0, label: 'Security' },

  // Custom Shapes - Examples
  // {
  //   id: 'polygon-1', type: 'polygon', x: 0, y: 0, points: [
  //     { x: 100, y: 350 }, { x: 150, y: 330 }, { x: 200, y: 350 }, { x: 180, y: 390 }, { x: 120, y: 390 }
  //   ], color: '#10b981', label: 'Green Zone'
  // },
  // { id: 'circle-1', type: 'circle', x: 420, y: 320, radius: 35, color: '#f59e0b', label: 'Meeting Point' },
  // { id: 'ellipse-1', type: 'ellipse', x: 250, y: 320, radiusX: 60, radiusY: 30, color: '#8b5cf6', label: 'VIP Area' },

  // Text Overlays - Examples
  // { id: 'text-1', type: 'text_heading', x: 20, y: 10, text: 'WELCOME TO EXPO 2025', fontSize: 24, fontWeight: 'bold', textColor: '#1e40af', rotation: 0 },
  // { id: 'text-2', type: 'text_label', x: 450, y: 350, text: 'Food Court →', fontSize: 16, fontWeight: '600', textColor: '#ef4444', rotation: -15, fontStyle: 'italic' },
  // { id: 'text-3', type: 'text_info', x: 100, y: 100, text: 'Hall A\nMain Exhibition Area', fontSize: 14, fontWeight: 'normal', textColor: '#fff', backgroundColor: '#3b82f6', padding: 10, borderRadius: 8 },
];
